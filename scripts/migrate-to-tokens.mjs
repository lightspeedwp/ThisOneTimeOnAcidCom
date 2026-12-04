#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Design token mappings (ordered by priority: typography → colors → spacing)
const TOKEN_MAPPINGS = {
  // Note: 16px and 24px are intentionally omitted to avoid ambiguity with spacing tokens
  // In cases where 16px or 24px are used as font-size, manual updates may be needed
  typography: {
    '12px': 'var(--font-size-xs)',
    '14px': 'var(--font-size-sm)',
    '18px': 'var(--font-size-lg)',
    '20px': 'var(--font-size-xl)',
  },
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

    // FIX #3: Process in priority order (typography → colors → spacing)
    // This prevents font-size values like 16px from being replaced as spacing tokens

    // 1. Typography tokens (highest priority)
    for (const [oldValue, newValue] of Object.entries(TOKEN_MAPPINGS.typography)) {
      const escapedValue = oldValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // Match complete values only: not preceded/followed by digits
      const regex = new RegExp(`(?<!\\d)${escapedValue}(?!\\d)`, 'g');
      if (regex.test(content)) {
        content = content.replace(regex, newValue);
        changes++;
      }
    }

    // 2. Color tokens (FIX #1: add lookahead for hex digits to prevent 8-digit color matching)
    for (const [oldValue, newValue] of Object.entries(TOKEN_MAPPINGS.colors)) {
      // Escape # and add negative lookahead for hex digits to avoid matching as prefix of #1a1a2eff
      const regex = new RegExp(oldValue.replace(/#/g, '\\#') + '(?![0-9a-f])', 'g');
      if (regex.test(content)) {
        content = content.replace(regex, newValue);
        changes++;
      }
    }

    // 3. Negative spacing values (FIX #4: convert -8px to calc(-1 * var(...)) instead of -var(...))
    for (const [oldValue, newValue] of Object.entries(TOKEN_MAPPINGS.spacing)) {
      // Match negative spacing: -4px, -8px, etc. and replace with calc(-1 * var(...))
      const negValue = '-' + oldValue;
      const escapedValue = negValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const negRegex = new RegExp(escapedValue, 'g');
      if (negRegex.test(content)) {
        const calcValue = `calc(-1 * ${newValue})`;
        content = content.replace(negRegex, calcValue);
        changes++;
      }
    }

    // 4. Positive spacing tokens (FIX #2: use complete boundary matching with lookbehind/lookahead)
    for (const [oldValue, newValue] of Object.entries(TOKEN_MAPPINGS.spacing)) {
      const escapedValue = oldValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // Negative lookbehind/lookahead prevents matching within larger numbers (e.g., 8px in 768px)
      // Also prevents matching the negative value we just handled (-8px)
      const regex = new RegExp(`(?<!\\d|-)${escapedValue}(?!\\d)`, 'g');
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
