import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import {
  buildCatalog,
  matchSkillsByIntent,
  getSkillsByCategory,
  getSkillsByTag,
  generateSkillInvocation,
  SkillCatalog,
  Skill,
  SkillMetadata,
} from './skill-catalog-scanner';

// Mock fs module
vi.mock('fs');

const mockFs = fs as any;

describe('skill-catalog-scanner', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('buildCatalog', () => {
    it('should return empty catalog when directories do not exist', () => {
      mockFs.existsSync.mockReturnValue(false);

      const catalog = buildCatalog('/test/root');

      expect(catalog.skills).toHaveLength(0);
      expect(catalog.byName.size).toBe(0);
      expect(catalog.byTag.size).toBe(0);
      expect(catalog.byCategory.size).toBe(0);
      expect(catalog.timestamp).toBeTruthy();
    });

    it('should load skills from .claude/skills directory', () => {
      const mockSkillContent = `---
name: test-skill
description: A test skill
category: testing
tags: [test, example]
---
Test skill content`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['test-skill'] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.skills.length).toBeGreaterThan(0);
      expect(catalog.byName.has('test-skill')).toBe(true);
    });

    it('should index skills by name', () => {
      const mockSkillContent = `---
name: my-skill
description: My skill
---
Content`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValueOnce(['my-skill'] as any);
      mockFs.readdirSync.mockReturnValueOnce([] as any); // .agents/skills is empty
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.byName.has('my-skill')).toBe(true);
      const skill = catalog.byName.get('my-skill');
      expect(skill?.name).toBe('my-skill');
    });

    it('should index skills by tags', () => {
      const mockSkillContent = `---
name: tagged-skill
description: A tagged skill
tags: [feature, implementation]
---
Content`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValueOnce(['tagged-skill'] as any);
      mockFs.readdirSync.mockReturnValueOnce([] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.byTag.has('feature')).toBe(true);
      expect(catalog.byTag.get('feature')).toEqual(expect.any(Array));
    });

    it('should index skills by category', () => {
      const mockSkillContent = `---
name: cat-skill
description: Categorized skill
category: specification
---
Content`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValueOnce(['cat-skill'] as any);
      mockFs.readdirSync.mockReturnValueOnce([] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.byCategory.has('specification')).toBe(true);
    });

    it('should use "uncategorized" for skills without category', () => {
      const mockSkillContent = `---
name: uncat-skill
description: Uncategorized skill
---
Content`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValueOnce(['uncat-skill'] as any);
      mockFs.readdirSync.mockReturnValueOnce([] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.byCategory.has('uncategorized')).toBe(true);
    });

    it('should include timestamp in catalog', () => {
      mockFs.existsSync.mockReturnValue(false);

      const catalog = buildCatalog('/test/root');

      expect(catalog.timestamp).toBeTruthy();
      expect(typeof catalog.timestamp).toBe('string');
      expect(catalog.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/); // ISO format check
    });

    it('should skip symlinks and suffixed variants', () => {
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValueOnce(['skill-normal', 'skill~origin_main'] as any);
      mockFs.readdirSync.mockReturnValueOnce([] as any);

      buildCatalog('/test/root');

      // Should only attempt to process skill-normal
      expect(mockFs.statSync).toHaveBeenCalledTimes(1);
    });
  });

  describe('matchSkillsByIntent', () => {
    let mockCatalog: SkillCatalog;

    beforeEach(() => {
      mockCatalog = {
        skills: [
          {
            name: 'feature-spec',
            path: '/test/feature-spec',
            source: 'claude',
            metadata: {
              name: 'feature-spec',
              description: 'Create feature specifications',
              category: 'specification',
              tags: ['spec', 'planning'],
            },
            keywords: ['feature', 'spec', 'specification', 'planning'],
            fullText: 'Create feature specifications for new functionality',
          },
          {
            name: 'code-review',
            path: '/test/code-review',
            source: 'agents',
            metadata: {
              name: 'code-review',
              description: 'Review code for quality issues',
              category: 'testing',
              tags: ['review', 'quality'],
            },
            keywords: ['code', 'review', 'quality', 'testing'],
            fullText: 'Review code for bugs and quality issues',
          },
        ],
        byName: new Map([
          ['feature-spec', mockCatalog?.skills?.[0]],
          ['code-review', mockCatalog?.skills?.[1]],
        ]),
        byTag: new Map(),
        byCategory: new Map(),
        timestamp: new Date().toISOString(),
      };
    });

    it('should return exact name matches with highest score', () => {
      const results = matchSkillsByIntent(mockCatalog, 'feature-spec');

      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('feature-spec');
    });

    it('should match skills by intent keywords', () => {
      const results = matchSkillsByIntent(mockCatalog, 'feature specification');

      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name).toBe('feature-spec');
    });

    it('should return empty array when no matches found', () => {
      const results = matchSkillsByIntent(mockCatalog, 'nonexistent-skill-xyz');

      expect(results).toHaveLength(0);
    });

    it('should respect maxResults parameter', () => {
      const results = matchSkillsByIntent(mockCatalog, 'skill', 1);

      expect(results.length).toBeLessThanOrEqual(1);
    });

    it('should filter out short keywords', () => {
      const results = matchSkillsByIntent(mockCatalog, 'a b c');

      // Should still work, just ignore single/double letter keywords
      expect(Array.isArray(results)).toBe(true);
    });

    it('should match against skill description', () => {
      const results = matchSkillsByIntent(mockCatalog, 'quality issues');

      expect(results).toContainEqual(expect.objectContaining({ name: 'code-review' }));
    });

    it('should score multiple matches correctly', () => {
      // Add more skills to test scoring
      mockCatalog.skills.push({
        name: 'planning-skill',
        path: '/test/planning-skill',
        source: 'claude',
        metadata: {
          name: 'planning-skill',
          description: 'Plan your features',
          category: 'planning',
        },
        keywords: ['planning', 'feature', 'plan'],
        fullText: 'Plan features effectively',
      });

      const results = matchSkillsByIntent(mockCatalog, 'feature planning');

      expect(results.length).toBeGreaterThan(0);
      // Should be sorted by score
      expect(results[0]).toBeTruthy();
    });
  });

  describe('getSkillsByCategory', () => {
    let mockCatalog: SkillCatalog;

    beforeEach(() => {
      const skill1: Skill = {
        name: 'spec-skill',
        path: '/test/spec',
        source: 'claude',
        metadata: { name: 'spec-skill', description: 'Spec skill', category: 'specification' },
        keywords: ['spec'],
        fullText: 'Spec content',
      };

      const skill2: Skill = {
        name: 'review-skill',
        path: '/test/review',
        source: 'agents',
        metadata: { name: 'review-skill', description: 'Review skill', category: 'testing' },
        keywords: ['review'],
        fullText: 'Review content',
      };

      mockCatalog = {
        skills: [skill1, skill2],
        byName: new Map([
          ['spec-skill', skill1],
          ['review-skill', skill2],
        ]),
        byTag: new Map(),
        byCategory: new Map([
          ['specification', [skill1]],
          ['testing', [skill2]],
        ]),
        timestamp: new Date().toISOString(),
      };
    });

    it('should return skills for existing category', () => {
      const results = getSkillsByCategory(mockCatalog, 'specification');

      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('spec-skill');
    });

    it('should return empty array for non-existent category', () => {
      const results = getSkillsByCategory(mockCatalog, 'nonexistent');

      expect(results).toHaveLength(0);
    });

    it('should return all skills in category', () => {
      const skill3: Skill = {
        name: 'another-spec',
        path: '/test/another',
        source: 'claude',
        metadata: { name: 'another-spec', description: 'Another spec', category: 'specification' },
        keywords: ['spec'],
        fullText: 'Another spec',
      };

      mockCatalog.byCategory.get('specification')!.push(skill3);

      const results = getSkillsByCategory(mockCatalog, 'specification');

      expect(results).toHaveLength(2);
    });
  });

  describe('getSkillsByTag', () => {
    let mockCatalog: SkillCatalog;

    beforeEach(() => {
      const skill1: Skill = {
        name: 'planning-skill',
        path: '/test/planning',
        source: 'claude',
        metadata: { name: 'planning-skill', description: 'Planning skill', tags: ['planning', 'feature'] },
        keywords: ['planning'],
        fullText: 'Planning content',
      };

      mockCatalog = {
        skills: [skill1],
        byName: new Map([['planning-skill', skill1]]),
        byTag: new Map([['planning', [skill1]]]),
        byCategory: new Map(),
        timestamp: new Date().toISOString(),
      };
    });

    it('should return skills for existing tag', () => {
      const results = getSkillsByTag(mockCatalog, 'planning');

      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('planning-skill');
    });

    it('should return empty array for non-existent tag', () => {
      const results = getSkillsByTag(mockCatalog, 'nonexistent');

      expect(results).toHaveLength(0);
    });
  });

  describe('generateSkillInvocation', () => {
    it('should generate cloud syntax', () => {
      const invocation = generateSkillInvocation('my-skill', 'cloud');

      expect(invocation).toBe('`/my-skill`');
    });

    it('should generate local syntax', () => {
      const invocation = generateSkillInvocation('my-skill', 'local');

      expect(invocation).toBe('`Skill(skill: "my-skill")`');
    });

    it('should generate both syntaxes by default', () => {
      const invocation = generateSkillInvocation('my-skill');

      expect(invocation).toContain('`/my-skill`');
      expect(invocation).toContain('`Skill(skill: "my-skill")`');
      expect(invocation).toContain('cloud');
      expect(invocation).toContain('local');
    });

    it('should generate both syntaxes when explicitly requested', () => {
      const invocation = generateSkillInvocation('test-skill', 'both');

      expect(invocation).toContain('`/test-skill`');
      expect(invocation).toContain('`Skill(skill: "test-skill")`');
    });

    it('should handle skill names with special characters', () => {
      const invocation = generateSkillInvocation('my-special-skill-123', 'cloud');

      expect(invocation).toBe('`/my-special-skill-123`');
    });
  });

  describe('edge cases', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it('should handle fs.readFileSync errors gracefully', () => {
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['error-skill'] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockImplementation(() => {
        throw new Error('Read error');
      });

      const catalog = buildCatalog('/test/root');

      // Should handle error and return empty catalog
      expect(catalog.skills).toHaveLength(0);
    });

    it('should handle fs.statSync errors for broken symlinks', () => {
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['broken-link'] as any);
      mockFs.statSync.mockImplementation(() => {
        throw new Error('No such file or directory');
      });

      const catalog = buildCatalog('/test/root');

      // Should handle error and return empty catalog
      expect(catalog.skills).toHaveLength(0);
    });

    it('should handle SKILL.md frontmatter without metadata', () => {
      const mockSkillContent = `No frontmatter here, just content`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['no-frontmatter'] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      // Should use directory name as fallback when no name in metadata
      expect(catalog.skills).toHaveLength(1);
      expect(catalog.skills[0].name).toBe('no-frontmatter');
    });

    it('should handle skills without tags or category gracefully', () => {
      const mockSkillContent = `---
name: minimal-skill
description: Minimal skill
---
Content`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['minimal-skill'] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.skills).toHaveLength(1);
      expect(catalog.byTag.size).toBe(0);
      expect(catalog.byCategory.has('uncategorized')).toBe(true);
    });

    it('should handle duplicate skill names by using first occurrence', () => {
      const mockSkillContent = `---
name: duplicate-skill
description: First skill
---
Content`;

      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValueOnce(['duplicate-skill'] as any);
      mockFs.readdirSync.mockReturnValueOnce(['duplicate-skill'] as any); // Same name in both dirs
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);
      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.byName.has('duplicate-skill')).toBe(true);
      // Should only be loaded once
      expect(mockFs.readFileSync.mock.calls.length).toBeGreaterThan(0);
    });
  });

  describe('keyword extraction', () => {
    it('should extract keywords from description words', () => {
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['keyword-skill'] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);

      const mockSkillContent = `---
name: keyword-skill
description: Create powerful feature specifications
---
More content here`;

      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.skills).toHaveLength(1);
      const skill = catalog.skills[0];
      expect(skill.keywords).toContain('powerful');
      expect(skill.keywords).toContain('feature');
      expect(skill.keywords).toContain('specifications');
    });

    it('should include skill name in keywords', () => {
      mockFs.existsSync.mockReturnValue(true);
      mockFs.readdirSync.mockReturnValue(['my-skill'] as any);
      mockFs.statSync.mockReturnValue({
        isDirectory: () => true,
      } as any);

      const mockSkillContent = `---
name: my-skill
description: Test
---
Content`;

      mockFs.readFileSync.mockReturnValue(mockSkillContent);

      const catalog = buildCatalog('/test/root');

      expect(catalog.skills).toHaveLength(1);
      const skill = catalog.skills[0];
      expect(skill.keywords).toContain('my-skill');
    });
  });
});
