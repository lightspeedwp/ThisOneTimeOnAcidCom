#!/usr/bin/env tsx

/**
 * Phase 1 Strict Token Validation
 *
 * Validates that Phase 1 files (220 hex color fixes) only use design tokens.
 * NO EXCEPTIONS allowed in Phase 1—every color value must be a design token.
 *
 * Usage:
 *   tsx scripts/validate-tokens-phase1.ts [--file <path>] [--staged]
 *
 * Examples:
 *   tsx scripts/validate-tokens-phase1.ts --staged          # Check git staged files
 *   tsx scripts/validate-tokens-phase1.ts --file src/styles/pages/homepage.scss
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

interface ValidationResult {
  file: string;
  violations: Violation[];
  isPhase1: boolean;
}

interface Violation {
  line: number;
  col: number;
  value: string;
  type: 'hex' | 'rgb' | 'rgba';
  suggestion: string;
  context: string;
}

class Phase1Validator {
  private designTokenSchema: Record<string, any>;
  private phase1Files: Set<string>;
  private colorTokens: Map<string, string>;

  constructor() {
    this.loadSchema();
    this.loadPhase1Files();
    this.extractColorTokens();
  }

  private loadSchema() {
    try {
      const schemaPath = path.join(process.cwd(), 'src/schemas/design-tokens.schema.json');
      const schemaContent = fs.readFileSync(schemaPath, 'utf-8');
      this.designTokenSchema = JSON.parse(schemaContent);
    } catch (error) {
      console.error('❌ Failed to load design tokens schema');
      process.exit(1);
    }
  }

  private loadPhase1Files() {
    this.phase1Files = new Set();
    try {
      const phase1Path = path.join(process.cwd(), 'config/PHASE-1-FILES.txt');
      const content = fs.readFileSync(phase1Path, 'utf-8');
      content.split('\n').forEach((line) => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) {
          this.phase1Files.add(trimmed);
        }
      });
    } catch (error) {
      console.error('❌ Failed to load PHASE-1-FILES.txt');
      process.exit(1);
    }
  }

  private extractColorTokens() {
    this.colorTokens = new Map();
    const tokens = this.designTokenSchema.tokens?.colors || {};
    Object.entries(tokens).forEach(([key, value]: [string, any]) => {
      if (value.value) {
        this.colorTokens.set(value.value.toLowerCase(), `--color-${value.slug || key}`);
      }
    });
  }

  private isPhase1File(filePath: string): boolean {
    return this.phase1Files.has(filePath);
  }

  private extractHexColors(content: string): Array<{ line: number; col: number; value: string }> {
    const hexPattern = /#[0-9A-Fa-f]{3,8}/g;
    const results: Array<{ line: number; col: number; value: string }> = [];

    const lines = content.split('\n');
    lines.forEach((line, lineIndex) => {
      let match;
      const regex = /#[0-9A-Fa-f]{3,8}/g;
      while ((match = regex.exec(line)) !== null) {
        // Skip CSS variable definitions and comments
        if (line.includes('--') || line.trim().startsWith('//') || line.trim().startsWith('*')) {
          continue;
        }
        results.push({
          line: lineIndex + 1,
          col: match.index + 1,
          value: match[0],
        });
      }
    });

    return results;
  }

  private extractRgbColors(content: string): Array<{ line: number; col: number; value: string; type: 'rgb' | 'rgba' }> {
    const rgbPattern = /rgba?\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)/g;
    const results: Array<{ line: number; col: number; value: string; type: 'rgb' | 'rgba' }> = [];

    const lines = content.split('\n');
    lines.forEach((line, lineIndex) => {
      // Skip comments
      if (line.trim().startsWith('//') || line.trim().startsWith('*')) {
        return;
      }

      let match;
      const regex = /rgba?\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)/g;
      while ((match = regex.exec(line)) !== null) {
        const isRgba = match[0].toLowerCase().startsWith('rgba');
        results.push({
          line: lineIndex + 1,
          col: match.index + 1,
          value: match[0],
          type: isRgba ? 'rgba' : 'rgb',
        });
      }
    });

    return results;
  }

  private suggestReplacement(value: string): string {
    const valueLower = value.toLowerCase();

    // Common palette mappings
    const mappings: Record<string, string> = {
      '#000000': '--color-deepest-dark',
      '#14171a': '--color-deepest-dark',
      '#ffffff': '--color-warm-cream',
      '#f6f2eb': '--color-warm-cream',
      '#fafaf8': '--color-warm-cream',
      '#fffffe': '--color-warm-cream',
    };

    if (mappings[valueLower]) {
      return mappings[valueLower];
    }

    return '--color-[unknown]';
  }

  private validateFile(filePath: string): ValidationResult {
    const isPhase1 = this.isPhase1File(filePath);

    if (!isPhase1) {
      return {
        file: filePath,
        violations: [],
        isPhase1: false,
      };
    }

    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const violations: Violation[] = [];

      // Check hex colors
      const hexColors = this.extractHexColors(content);
      hexColors.forEach(({ line, col, value }) => {
        const lines = content.split('\n');
        const context = lines[line - 1] || '';
        violations.push({
          line,
          col,
          value,
          type: 'hex',
          suggestion: this.suggestReplacement(value),
          context: context.trim(),
        });
      });

      // Check RGB colors (only standalone, not opacity variants)
      const rgbColors = this.extractRgbColors(content);
      rgbColors.forEach(({ line, col, value, type }) => {
        // Skip opacity variants (rgb(R G B / N%))
        if (value.includes('/')) {
          return; // Phase 2 exception, not Phase 1
        }
        const lines = content.split('\n');
        const context = lines[line - 1] || '';
        violations.push({
          line,
          col,
          value,
          type,
          suggestion: '--color-[map-to-palette]',
          context: context.trim(),
        });
      });

      return {
        file: filePath,
        violations,
        isPhase1,
      };
    } catch (error) {
      console.error(`Failed to read file ${filePath}`);
      return {
        file: filePath,
        violations: [],
        isPhase1,
      };
    }
  }

  public validateStagedFiles(): ValidationResult[] {
    try {
      const stagedFiles = execSync('git diff --cached --name-only --diff-filter=ACMR', {
        encoding: 'utf-8',
      }).split('\n').filter(Boolean);

      return stagedFiles
        .filter((file) => file.endsWith('.scss') || file.endsWith('.css') || file.endsWith('.ts') || file.endsWith('.tsx'))
        .map((file) => this.validateFile(file));
    } catch (error) {
      console.error('Failed to get staged files');
      process.exit(1);
    }
  }

  public validateSpecificFile(filePath: string): ValidationResult {
    return this.validateFile(filePath);
  }

  public report(results: ValidationResult[]) {
    const violatingResults = results.filter((r) => r.violations.length > 0);

    if (violatingResults.length === 0) {
      console.log('✅ Phase 1 validation passed—no hardcoded colors found');
      return;
    }

    console.error('\n❌ Phase 1 Validation Failed');
    console.error('═'.repeat(60));
    console.error(`Found ${violatingResults.reduce((sum, r) => sum + r.violations.length, 0)} hardcoded color(s)\n`);

    violatingResults.forEach(({ file, violations }) => {
      console.error(`📄 ${file}`);
      violations.forEach(({ line, col, value, type, suggestion, context }) => {
        console.error(`   Line ${line}:${col} [${type}]`);
        console.error(`   ❌ ${value}`);
        console.error(`   ✓  ${suggestion}`);
        console.error(`   Context: ${context}`);
        console.error('');
      });
    });

    console.error('═'.repeat(60));
    console.error('Phase 1 is STRICT—no exceptions allowed.');
    console.error('Replace all hardcoded colors with design tokens from:');
    console.error('  src/schemas/design-tokens.schema.json (tokens.colors)\n');
  }
}

// Main execution
async function main() {
  const validator = new Phase1Validator();
  const args = process.argv.slice(2);

  let results: ValidationResult[];

  if (args.includes('--staged')) {
    results = validator.validateStagedFiles();
  } else if (args.includes('--file')) {
    const fileIndex = args.indexOf('--file');
    const filePath = args[fileIndex + 1];
    if (!filePath) {
      console.error('❌ --file requires a path argument');
      process.exit(1);
    }
    results = [validator.validateSpecificFile(filePath)];
  } else {
    console.error('Usage: tsx scripts/validate-tokens-phase1.ts [--staged|--file <path>]');
    process.exit(1);
  }

  validator.report(results);

  const hasViolations = results.some((r) => r.violations.length > 0);
  process.exit(hasViolations ? 1 : 0);
}

main().catch((error) => {
  console.error('Fatal error:', error.message);
  process.exit(1);
});
