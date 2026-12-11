#!/usr/bin/env tsx
/**
 * Skill Catalog Scanner
 *
 * Scans all skills in .claude/skills/ and .agents/skills/ directories,
 * parses their SKILL.md frontmatter, and builds a searchable catalog.
 *
 * Used by write-prompt and other skills to provide intelligent
 * skill recommendations based on task intent.
 */

import * as fs from 'fs';
import * as path from 'path';

export interface SkillMetadata {
  name: string;
  description: string;
  category?: string;
  enabled?: boolean;
  tags?: string[];
  'compatible-agents'?: string[];
  'compatible-skills'?: string[];
  [key: string]: unknown;
}

export interface Skill {
  name: string;
  path: string;
  source: 'claude' | 'agents'; // .claude/skills vs .agents/skills
  metadata: SkillMetadata;
  keywords: string[]; // Keywords for matching intent
  fullText: string; // Full SKILL.md content for detailed matching
}

export interface SkillCatalog {
  skills: Skill[];
  byName: Map<string, Skill>;
  byTag: Map<string, Skill[]>;
  byCategory: Map<string, Skill[]>;
  timestamp: string;
}

/**
 * Parse YAML frontmatter from markdown
 */
function parseFrontmatter(content: string): {
  metadata: Record<string, unknown>;
  body: string;
} {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { metadata: {}, body: content };
  }

  const [, frontmatterStr, body] = match;
  const metadata: Record<string, unknown> = {};

  // Simple YAML parser for frontmatter
  frontmatterStr.split('\n').forEach((line) => {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) return;

    const key = line.substring(0, colonIndex).trim();
    const value = line.substring(colonIndex + 1).trim();

    if (key && value) {
      // Handle arrays (e.g., "tags: [tag1, tag2]")
      if (value.startsWith('[') && value.endsWith(']')) {
        metadata[key] = value
          .slice(1, -1)
          .split(',')
          .map((v) => v.trim());
      } else if (value === 'true') {
        metadata[key] = true;
      } else if (value === 'false') {
        metadata[key] = false;
      } else {
        metadata[key] = value;
      }
    }
  });

  return { metadata, body };
}

/**
 * Extract keywords from skill metadata and content
 */
function extractKeywords(skill: Skill): string[] {
  const keywords = new Set<string>();

  // Add name and description
  if (skill.metadata.name) keywords.add(skill.metadata.name.toLowerCase());
  if (skill.metadata.description) {
    skill.metadata.description
      .toLowerCase()
      .split(/[\s\-(),]+/)
      .filter((w) => w.length > 2)
      .forEach((w) => keywords.add(w));
  }

  // Add tags
  if (Array.isArray(skill.metadata.tags)) {
    skill.metadata.tags.forEach((tag) => keywords.add(tag.toLowerCase()));
  }

  // Add category
  if (skill.metadata.category) keywords.add(skill.metadata.category.toLowerCase());

  // Add compatible skills/agents
  if (Array.isArray(skill.metadata['compatible-skills'])) {
    skill.metadata['compatible-skills'].forEach((s) => keywords.add(s.toLowerCase()));
  }
  if (Array.isArray(skill.metadata['compatible-agents'])) {
    skill.metadata['compatible-agents'].forEach((a) => keywords.add(a.toLowerCase()));
  }

  // Extract common verbs/nouns from content
  const contentKeywords = skill.fullText
    .toLowerCase()
    .split(/[\s\-(),;.!?]+/)
    .filter((w) => w.length > 3 && !['this', 'that', 'with', 'from', 'when', 'your'].includes(w))
    .slice(0, 50); // Limit to first 50 to avoid bloat

  contentKeywords.forEach((w) => keywords.add(w));

  return Array.from(keywords);
}

/**
 * Load a single skill from disk
 */
function loadSkill(skillPath: string, source: 'claude' | 'agents'): Skill | null {
  try {
    const skillFile = path.join(skillPath, 'SKILL.md');
    if (!fs.existsSync(skillFile)) {
      return null;
    }

    const content = fs.readFileSync(skillFile, 'utf-8');
    const { metadata, body } = parseFrontmatter(content);

    const skill: Skill = {
      name: (metadata.name as string) || path.basename(skillPath),
      path: skillPath,
      source,
      metadata: metadata as SkillMetadata,
      keywords: [],
      fullText: content,
    };

    skill.keywords = extractKeywords(skill);
    return skill;
  } catch (err) {
    console.error(`Error loading skill from ${skillPath}:`, err);
    return null;
  }
}

/**
 * Load all skills from directories
 */
function loadAllSkills(rootDir: string): Skill[] {
  const skills: Skill[] = [];
  const loadedNames = new Set<string>(); // Track loaded skill names to avoid duplicates

  // Load from .claude/skills
  const claudeSkillsDir = path.join(rootDir, '.claude/skills');
  if (fs.existsSync(claudeSkillsDir)) {
    fs.readdirSync(claudeSkillsDir).forEach((skillName) => {
      // Skip symlinks and suffixed variants (e.g., ~origin_main)
      if (skillName.includes('~') || skillName === 'INVENTORY.md') return;

      const skillPath = path.join(claudeSkillsDir, skillName);
      try {
        const stats = fs.statSync(skillPath);
        if (stats.isDirectory()) {
          const skill = loadSkill(skillPath, 'claude');
          if (skill && !loadedNames.has(skill.name)) {
            skills.push(skill);
            loadedNames.add(skill.name);
          }
        }
      } catch (err) {
        // Skip broken symlinks
        console.warn(`Warning: skipped skill ${skillName}: ${err instanceof Error ? err.message : 'unknown error'}`);
      }
    });
  }

  // Load from .agents/skills (only if not already loaded)
  const agentSkillsDir = path.join(rootDir, '.agents/skills');
  if (fs.existsSync(agentSkillsDir)) {
    fs.readdirSync(agentSkillsDir).forEach((skillName) => {
      // Skip suffixed variants
      if (skillName.includes('~')) return;

      const skillPath = path.join(agentSkillsDir, skillName);
      try {
        const stats = fs.statSync(skillPath);
        if (stats.isDirectory()) {
          const skill = loadSkill(skillPath, 'agents');
          if (skill && !loadedNames.has(skill.name)) {
            skills.push(skill);
            loadedNames.add(skill.name);
          }
        }
      } catch (err) {
        // Skip broken symlinks
        console.warn(`Warning: skipped skill ${skillName}: ${err instanceof Error ? err.message : 'unknown error'}`);
      }
    });
  }

  return skills;
}

/**
 * Build a searchable catalog
 */
export function buildCatalog(rootDir: string): SkillCatalog {
  const skills = loadAllSkills(rootDir);

  const catalog: SkillCatalog = {
    skills,
    byName: new Map(),
    byTag: new Map(),
    byCategory: new Map(),
    timestamp: new Date().toISOString(),
  };

  // Index by name
  skills.forEach((skill) => {
    catalog.byName.set(skill.name, skill);
  });

  // Index by tags
  skills.forEach((skill) => {
    if (Array.isArray(skill.metadata.tags)) {
      skill.metadata.tags.forEach((tag) => {
        if (!catalog.byTag.has(tag)) {
          catalog.byTag.set(tag, []);
        }
        catalog.byTag.get(tag)!.push(skill);
      });
    }
  });

  // Index by category
  skills.forEach((skill) => {
    const category = (skill.metadata.category as string) || 'uncategorized';
    if (!catalog.byCategory.has(category)) {
      catalog.byCategory.set(category, []);
    }
    catalog.byCategory.get(category)!.push(skill);
  });

  return catalog;
}

/**
 * Find skills matching intent keywords
 */
export function matchSkillsByIntent(
  catalog: SkillCatalog,
  intent: string,
  maxResults: number = 5
): Skill[] {
  const intentKeywords = intent
    .toLowerCase()
    .split(/[\s\-,;.!?()]+/)
    .filter((w) => w.length > 2);

  const matches: { skill: Skill; score: number }[] = [];

  catalog.skills.forEach((skill) => {
    let score = 0;

    // Exact name match
    if (skill.name.toLowerCase() === intent.toLowerCase()) {
      score += 100;
    }

    // Keyword matches
    intentKeywords.forEach((keyword) => {
      skill.keywords.forEach((skillKeyword) => {
        if (skillKeyword.includes(keyword) || keyword.includes(skillKeyword)) {
          score += 10;
        }
      });

      // Description match
      if (skill.metadata.description) {
        const desc = (skill.metadata.description as string).toLowerCase();
        if (desc.includes(keyword)) {
          score += 5;
        }
      }
    });

    if (score > 0) {
      matches.push({ skill, score });
    }
  });

  // Sort by score (descending) and return top results
  return matches
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map((m) => m.skill);
}

/**
 * Find skills by category
 */
export function getSkillsByCategory(catalog: SkillCatalog, category: string): Skill[] {
  return catalog.byCategory.get(category) || [];
}

/**
 * Find skills by tag
 */
export function getSkillsByTag(catalog: SkillCatalog, tag: string): Skill[] {
  return catalog.byTag.get(tag) || [];
}

/**
 * Generate skill invocation syntax (cloud vs local)
 */
export function generateSkillInvocation(
  skillName: string,
  format: 'cloud' | 'local' | 'both' = 'both'
): string {
  const cloudSyntax = `\`/${skillName}\``;
  const localSyntax = `\`Skill(skill: "${skillName}")\``;

  if (format === 'cloud') return cloudSyntax;
  if (format === 'local') return localSyntax;
  return `${cloudSyntax} (cloud) or ${localSyntax} (local)`;
}

/**
 * CLI interface for testing/debugging
 */
const isMainModule = process.argv[1]?.includes('skill-catalog-scanner');

if (isMainModule) {
  const rootDir = process.cwd();
  const catalog = buildCatalog(rootDir);

  if (process.argv[2] === 'list') {
    console.log('\n📚 Skill Catalog:');
    console.log(`Total skills: ${catalog.skills.length}\n`);

    catalog.skills.forEach((skill) => {
      console.log(`  ✓ ${skill.name} (${skill.source})`);
      if (skill.metadata.description) {
        console.log(`    ${skill.metadata.description}`);
      }
    });
  } else if (process.argv[2] === 'match') {
    const intent = process.argv.slice(3).join(' ') || 'feature specification';
    const matches = matchSkillsByIntent(catalog, intent, 5);

    console.log(`\n🔍 Matching skills for: "${intent}"\n`);
    matches.forEach((skill, i) => {
      console.log(`${i + 1}. ${skill.name}`);
      console.log(`   ${skill.metadata.description}`);
      console.log(
        `   Invoke: ${generateSkillInvocation(skill.name)}\n`
      );
    });
  } else if (process.argv[2] === 'json') {
    console.log(JSON.stringify(catalog, (key, value) => {
      if (value instanceof Map) {
        return Object.fromEntries(value);
      }
      return value;
    }, 2));
  } else {
    console.log('Usage:');
    console.log('  tsx scripts/skill-catalog-scanner.ts list');
    console.log('  tsx scripts/skill-catalog-scanner.ts match <intent...>');
    console.log('  tsx scripts/skill-catalog-scanner.ts json');
  }
}

export default buildCatalog;
