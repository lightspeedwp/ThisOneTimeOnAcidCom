#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Design token mappings
const TOKEN_MAPPINGS = {
  colors: {
    '#1a1a2e': 'var(--color-deepest-dark)',
    '#16213e': 'var(--color-dark-purple)',
    '#0f3460': 'var(--color-darker-purple)',
    '#e94560': 'var(--color-accent-pink)',
    '#f9ca24': 'var(--color-accent-yellow)',
    '#6c5ce7': 'var(--color-accent-purple)',
    '#faf9f6': 'var(--color-warm-cream)',
    '#d4a574': 'var(--color-warm-tan)',
    '#8b6f47': 'var(--color-warm-brown)',
  },
  spacing: {
    '4px': 'var(--spacing-xs)',
    '8px': 'var(--spacing-sm)',
    '16px': 'var(--spacing-md)',
    '24px': 'var(--spacing-lg)',
    '32px': 'var(--spacing-xl)',
    '48px': 'var(--spacing-2xl)',
  },
};

function migrateFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;
    let changes = 0;

    // Apply token mappings
    for (const [oldValue, newValue] of Object.entries(TOKEN_MAPPINGS.colors)) {
      const regex = new RegExp(oldValue.replace(/#/g, '\\#'), 'g');
      if (regex.test(content)) {
        content = content.replace(regex, newValue);
        changes++;
      }
    }

    for (const [oldValue, newValue] of Object.entries(TOKEN_MAPPINGS.spacing)) {
      // Use negative lookbehind/lookahead to avoid matching within larger numbers (e.g., 8px in 768px)
      const escapedValue = oldValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?<!\\d)${escapedValue}(?!\\d)`, 'g');
      if (regex.test(content)) {
        content = content.replace(regex, newValue);
        changes++;
      }
    }

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      return { success: true, changes, filePath };
    }

    return { success: false, changes: 0, filePath, reason: 'No token matches found' };
  } catch (err) {
    return { success: false, error: err.message, filePath };
  }
}

function processDirectory(dir) {
  const results = [];
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      if (!file.startsWith('.') && file !== 'node_modules') {
        results.push(...processDirectory(fullPath));
      }
    } else if (file.endsWith('.css')) {
      results.push(migrateFile(fullPath));
    }
  }

  return results;
}

// Main execution
const target = process.argv[2] || 'src/styles/blocks';

console.log(`\n🚀 Migrating CSS files in: ${target}\n`);

const isFile = target.endsWith('.css');
const results = isFile ? [migrateFile(target)] : processDirectory(target);

// Report
const successful = results.filter(r => r.success);
console.log(`✅ Migrated: ${successful.length}/${results.length} files`);
successful.slice(0, 10).forEach(r => console.log(`   ✓ ${path.relative(process.cwd(), r.filePath)}`));

if (results.length > successful.length) {
  console.log(`⏭️  Skipped: ${results.length - successful.length} files (no matches)`);
}

console.log(`\n📊 Total token replacements: ${successful.reduce((sum, r) => sum + r.changes, 0)}`);
console.log('\n✨ Migration complete!\n');
