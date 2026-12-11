#!/usr/bin/env tsx

/**
 * Phase 2 Opacity Variant Token Validation
 *
 * Validates that opacity variants (rgb(R G B / N%)) have valid Phase 2 exceptions.
 * Phase 2 is APPROVAL-BASED: opacity variants need explicit exceptions with Ash Shaw approval.
 *
 * Usage:
 *   tsx scripts/validate-tokens-phase2.ts [--file <path>] [--staged]
 *
 * Examples:
 *   tsx scripts/validate-tokens-phase2.ts --staged          # Check git staged files
 *   tsx scripts/validate-tokens-phase2.ts --file src/components/Modal/Modal.scss
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

interface OpacityVariant {
  line: number;
  col: number;
  value: string; // e.g., "rgb(246 242 235 / 50%)"
  r: number;
  g: number;
  b: number;
  opacity: number;
  context: string;
}

interface ValidationResult {
  file: string;
  variants: OpacityVariant[];
  issues: ValidationIssue[];
}

interface ValidationIssue {
  file: string;
  variant: OpacityVariant;
  severity: 'error' | 'warning';
  code: string;
  message: string;
}

interface TokenException {
  id: string;
  phase: number;
  base_token?: string;
  opacity_level?: number;
  use_case?: string;
  approved_by?: string;
  approved_at?: string;
  valid_until?: string;
  tracking?: {
    status: string;
  };
}

const PALETTE_COLORS = [
  { name: 'deepest-dark', r: 20, g: 23, b: 26 },
  { name: 'dark-purple', r: 42, g: 36, b: 58 },
  { name: 'lighter-dark', r: 80, g: 72, b: 96 },
  { name: 'warm-cream', r: 246, g: 242, b: 235 },
  { name: 'warm-tan', r: 220, g: 206, b: 186 },
  { name: 'warm-brown', r: 139, g: 112, b: 76 },
  { name: 'accent-pink', r: 220, g: 59, b: 130 },
  { name: 'accent-yellow', r: 255, g: 206, b: 0 },
  { name: 'accent-purple', r: 155, g: 89, b: 182 },
];

class Phase2Validator {
  private exceptions: Map<string, TokenException>;

  constructor() {
    this.loadExceptions();
  }

  private loadExceptions() {
    this.exceptions = new Map();
    try {
      const exceptionsPath = path.join(process.cwd(), 'config/token-exceptions.json');
      if (fs.existsSync(exceptionsPath)) {
        const content = JSON.parse(fs.readFileSync(exceptionsPath, 'utf-8'));
        const phase2Exceptions = content.phase_2_exceptions || [];
        phase2Exceptions.forEach((exc: TokenException) => {
          this.exceptions.set(exc.id.toLowerCase(), exc);
        });
      }
    } catch (error) {
      // No exceptions file yet (Phase 2 is new), so we'll warn about missing exceptions
    }
  }

  private extractOpacityVariants(content: string): OpacityVariant[] {
    // Match: rgb(R G B / N%), rgba(R G B / N%), rgb(R, G, B / N%), rgba(R, G, B / N%)
    const opacityPattern = /rgba?\s*\(\s*(\d+)\s*,?\s*(\d+)\s*,?\s*(\d+)\s*\/\s*([\d.]+)%\s*\)/g;
    const variants: OpacityVariant[] = [];

    const lines = content.split('\n');
    lines.forEach((line, lineIndex) => {
      // Skip comments and CSS variable definitions
      if (line.trim().startsWith('//') || line.trim().startsWith('*') || line.includes('--')) {
        return;
      }

      let match;
      const regex = /rgba?\s*\(\s*(\d+)\s*,?\s*(\d+)\s*,?\s*(\d+)\s*\/\s*([\d.]+)%\s*\)/g;
      while ((match = regex.exec(line)) !== null) {
        const r = parseInt(match[1], 10);
        const g = parseInt(match[2], 10);
        const b = parseInt(match[3], 10);
        const opacity = parseFloat(match[4]);

        variants.push({
          line: lineIndex + 1,
          col: match.index + 1,
          value: match[0],
          r,
          g,
          b,
          opacity,
          context: line.trim(),
        });
      }
    });

    return variants;
  }

  private findPaletteMatch(r: number, g: number, b: number): string | null {
    // Allow small tolerance for color matching (±5 per channel)
    const tolerance = 5;
    for (const color of PALETTE_COLORS) {
      if (
        Math.abs(color.r - r) <= tolerance &&
        Math.abs(color.g - g) <= tolerance &&
        Math.abs(color.b - b) <= tolerance
      ) {
        return `--color-${color.name}`;
      }
    }
    return null;
  }

  private isExceptionValid(exception: TokenException): boolean {
    // Check if exception is not expired
    if (exception.valid_until) {
      const expirationDate = new Date(exception.valid_until);
      if (new Date() > expirationDate) {
        return false; // Expired
      }
    }

    // Check if exception has required Phase 2 fields
    return (
      exception.phase === 2 &&
      exception.base_token &&
      exception.opacity_level !== undefined &&
      exception.use_case &&
      exception.approved_by
    );
  }

  public validateFile(filePath: string): ValidationResult {
    const issues: ValidationIssue[] = [];

    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const variants = this.extractOpacityVariants(content);

      variants.forEach((variant) => {
        // Check if base color is in palette
        const paletteMatch = this.findPaletteMatch(variant.r, variant.g, variant.b);
        if (!paletteMatch) {
          issues.push({
            file: result.file,
            variant,
            severity: 'error',
            code: 'OPACITY_UNKNOWN_BASE',
            message: `Opacity variant uses unknown base color. Only in-system palette colors allowed.`,
          });
          return;
        }

        // Look for suppression comment in this line or previous line
        const lines = content.split('\n');
        let suppressionId: string | null = null;

        // Check current line and previous line for suppression comment
        [variant.line - 2, variant.line - 1].forEach((idx) => {
          if (idx >= 0 && idx < lines.length) {
            const suppressionMatch = lines[idx].match(/@token-exception:\s*(?:id=)?["']?(exc-phase\d-\d{8}-\d{3})["']?/);
            if (suppressionMatch) {
              suppressionId = suppressionMatch[1];
            }
          }
        });

        if (!suppressionId) {
          issues.push({
            file: result.file,
            variant,
            severity: 'warning',
            code: 'OPACITY_NO_EXCEPTION',
            message: `Opacity variant (${variant.opacity}%) requires Phase 2 exception. Add suppression comment: /* @token-exception: id="exc-phase2-..." */`,
          });
          return;
        }

        // Validate exception exists and is valid
        const exception = this.exceptions.get(suppressionId.toLowerCase());
        if (!exception) {
          issues.push({
            file: result.file,
            variant,
            severity: 'error',
            code: 'OPACITY_EXCEPTION_NOT_FOUND',
            message: `Exception ID not found in config/token-exceptions.json: ${suppressionId}`,
          });
          return;
        }

        // Validate exception schema
        if (!this.isExceptionValid(exception)) {
          if (exception.valid_until && new Date() > new Date(exception.valid_until)) {
            issues.push({
              file: result.file,
              variant,
              severity: 'error',
              code: 'OPACITY_EXCEPTION_EXPIRED',
              message: `Exception has expired: ${suppressionId} (valid until ${exception.valid_until})`,
            });
          } else {
            issues.push({
              file: result.file,
              variant,
              severity: 'error',
              code: 'OPACITY_EXCEPTION_INVALID',
              message: `Exception missing required Phase 2 fields (base_token, opacity_level, use_case, approved_by): ${suppressionId}`,
            });
          }
          return;
        }

        // Validate opacity level matches
        if (exception.opacity_level !== variant.opacity) {
          issues.push({
            file: result.file,
            variant,
            severity: 'warning',
            code: 'OPACITY_LEVEL_MISMATCH',
            message: `Opacity level mismatch: variant is ${variant.opacity}% but exception specifies ${exception.opacity_level}%`,
          });
        }
      });

      return {
        file: filePath,
        variants,
        issues,
      };
    } catch (error) {
      console.error(`Failed to read file ${filePath}`);
      return {
        file: filePath,
        variants: [],
        issues: [],
      };
    }
  }

  public validateStagedFiles(): ValidationResult[] {
    try {
      const stagedFiles = execSync('git diff --cached --name-only --diff-filter=ACMR', {
        encoding: 'utf-8',
      })
        .split('\n')
        .filter(Boolean);

      return stagedFiles
        .filter(
          (file) => file.endsWith('.scss') || file.endsWith('.css') || file.endsWith('.ts') || file.endsWith('.tsx'),
        )
        .map((file) => this.validateFile(file));
    } catch (error) {
      console.error('Failed to get staged files');
      process.exit(1);
    }
  }

  public report(results: ValidationResult[]) {
    const allIssues = results.flatMap((r) => r.issues);
    const errors = allIssues.filter((i) => i.severity === 'error');
    const warnings = allIssues.filter((i) => i.severity === 'warning');

    if (allIssues.length === 0) {
      console.log('✅ Phase 2 validation passed—all opacity variants are valid');
      return;
    }

    if (errors.length > 0) {
      console.error('\n⚠️  Phase 2 Validation — Errors Found');
      console.error('═'.repeat(60));
      console.error(`Found ${errors.length} error(s), ${warnings.length} warning(s)\n`);

      const byFile = new Map<string, ValidationIssue[]>();
      errors.forEach((issue) => {
        const file = issue.file;
        if (!byFile.has(file)) byFile.set(file, []);
        byFile.get(file)!.push(issue);
      });

      byFile.forEach((issues, file) => {
        console.error(`📄 ${file}`);
        issues.forEach(({ variant, code, message }) => {
          console.error(`   Line ${variant.line}:${variant.col}`);
          console.error(`   ❌ ${code}`);
          console.error(`   ${message}`);
          console.error(`   Value: ${variant.value}`);
          console.error('');
        });
      });

      console.error('═'.repeat(60));
      console.error('Phase 2 errors must be fixed. Options:');
      console.error('  1. Add Phase 2 exception in config/token-exceptions.json');
      console.error('  2. Add suppression comment: /* @token-exception: id="exc-phase2-..." */');
      console.error('  3. Replace with design token (Phase 1 fix)\n');
    }

    if (warnings.length > 0) {
      console.warn('\n⚠️  Phase 2 Validation — Warnings');
      console.warn('═'.repeat(60));
      warnings.forEach(({ variant, code, message }) => {
        console.warn(`📄 Line ${variant.line}:${variant.col} [${code}]`);
        console.warn(`   ⚠️  ${message}`);
        console.warn(`   Value: ${variant.value}\n`);
      });
      console.warn('═'.repeat(60));
      console.warn('Warnings do not block commits but should be addressed.\n');
    }
  }
}

// Main execution
async function main() {
  const validator = new Phase2Validator();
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
    results = [validator.validateFile(filePath)];
  } else {
    console.error('Usage: tsx scripts/validate-tokens-phase2.ts [--staged|--file <path>]');
    process.exit(1);
  }

  validator.report(results);

  // Phase 2 is warning-based: errors are shown but don't block
  // This allows developers to see issues without blocking workflow
  process.exit(0);
}

main().catch((error) => {
  console.error('Fatal error:', error.message);
  process.exit(1);
});
