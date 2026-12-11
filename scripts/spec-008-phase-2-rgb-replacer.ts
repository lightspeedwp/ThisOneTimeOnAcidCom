#!/usr/bin/env tsx
/**
 * Spec 008 Phase 2 — RGB Opacity Replacer
 *
 * Replaces hardcoded RGB opacity colors with semantic design tokens.
 * Pattern: rgb(X Y Z / A%) → var(--rgb-category-opacity%)
 */

import fs from 'fs';
import path from 'path';
import { glob } from 'glob';

// Define replacement mappings
const REPLACEMENTS = [
  // rgb(255 255 255 / X%) → warm-cream
  {
    pattern: /rgb\(255\s+255\s+255\s*\/\s*(\d+)%\)/gi,
    replace: (match: string, opacity: string) => {
      return `var(--rgb-warm-cream-${opacity})`;
    },
    name: 'white-to-warm-cream'
  },
  // rgb(0 0 0 / X%) → deepest-dark
  {
    pattern: /rgb\(0\s+0\s+0\s*\/\s*(\d+)%\)/gi,
    replace: (match: string, opacity: string) => {
      return `var(--rgb-deepest-dark-${opacity})`;
    },
    name: 'black-to-deepest-dark'
  },
  // rgb(244 255 60 / X%) → accent-yellow
  {
    pattern: /rgb\(244\s+255\s+60\s*\/\s*(\d+)%\)/gi,
    replace: (match: string, opacity: string) => {
      return `var(--rgb-accent-yellow-${opacity})`;
    },
    name: 'yellow-to-accent-yellow'
  },
  // rgb(246 242 235 / X%) → warm-cream (exact palette match)
  {
    pattern: /rgb\(246\s+242\s+235\s*\/\s*(\d+)%\)/gi,
    replace: (match: string, opacity: string) => {
      return `var(--rgb-warm-cream-${opacity})`;
    },
    name: 'warm-cream-exact-to-token'
  },
  // rgb(11 11 16 / X%) → deepest-dark (exact palette match)
  {
    pattern: /rgb\(11\s+11\s+16\s*\/\s*(\d+)%\)/gi,
    replace: (match: string, opacity: string) => {
      return `var(--rgb-deepest-dark-${opacity})`;
    },
    name: 'deepest-dark-exact-to-token'
  }
];

interface ReplacementResult {
  file: string;
  pattern: string;
  before: number;
  after: number;
  changes: Array<{ match: string; replacement: string }>;
}

async function findCSSFiles(): Promise<string[]> {
  return await glob('src/styles/**/*.{css,scss}');
}

function processFile(filePath: string): ReplacementResult[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  const results: ReplacementResult[] = [];

  for (const replacement of REPLACEMENTS) {
    const matches = Array.from(content.matchAll(replacement.pattern));
    if (matches.length === 0) continue;

    const before = matches.length;
    let newContent = content;
    const changes: Array<{ match: string; replacement: string }> = [];

    for (const match of matches) {
      const replacement_str = replacement.replace(match[0], ...(match.slice(1) as unknown[]));
      changes.push({ match: match[0], replacement: replacement_str });
      newContent = newContent.replace(match[0], replacement_str);
    }

    // Write updated content back
    fs.writeFileSync(filePath, newContent, 'utf-8');

    results.push({
      file: filePath,
      pattern: replacement.name,
      before,
      after: 0,
      changes
    });
  }

  return results;
}

async function main() {
  console.log('🔍 Spec 008 Phase 2 — RGB Opacity Replacer');
  console.log('=' .repeat(60));
  console.log('');

  const files = await findCSSFiles();
  console.log(`Found ${files.length} CSS/SCSS files to process`);
  console.log('');

  let totalReplacements = 0;
  const fileResults: Map<string, ReplacementResult[]> = new Map();

  for (const file of files) {
    const results = processFile(file);
    if (results.length > 0) {
      fileResults.set(file, results);
      for (const result of results) {
        totalReplacements += result.before;
      }
    }
  }

  // Print summary
  console.log('📊 Replacement Summary');
  console.log('=' .repeat(60));
  console.log('');

  for (const [file, results] of fileResults) {
    const relPath = path.relative(process.cwd(), file);
    console.log(`\n${relPath}`);

    for (const result of results) {
      console.log(`  ${result.pattern}: ${result.before} replacements`);
      if (result.changes.length > 0) {
        for (const change of result.changes.slice(0, 2)) {
          console.log(`    • ${change.match} → ${change.replacement}`);
        }
        if (result.changes.length > 2) {
          console.log(`    • ... and ${result.changes.length - 2} more`);
        }
      }
    }
  }

  console.log('');
  console.log('=' .repeat(60));
  console.log(`✅ Total replacements: ${totalReplacements}`);
  console.log(`📁 Files modified: ${fileResults.size}`);
  console.log('');
  console.log('Next steps:');
  console.log('  1. Review changes: git diff');
  console.log('  2. Run tests: npm test');
  console.log('  3. Run build: npm run build');
  console.log('  4. Run linting: npm run lint:css');
  console.log('  5. Commit: git commit -m "Spec 008 Phase 2: RGB Opacity Replacements"');
}

main().catch(console.error);
