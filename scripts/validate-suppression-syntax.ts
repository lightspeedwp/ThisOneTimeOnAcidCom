#!/usr/bin/env tsx

/**
 * Suppression Syntax Validation
 *
 * Validates that @token-exception comments:
 * 1. Reference valid exception IDs from config/token-exceptions.json
 * 2. Use correct format: exc-phase{N}-YYYYMMDD-{count}
 * 3. Are properly scoped (line, block, or file-wide)
 * 4. Have matching start/end pairs for block suppressions
 *
 * Usage:
 *   tsx scripts/validate-suppression-syntax.ts [--file <path>] [--staged]
 *
 * Examples:
 *   tsx scripts/validate-suppression-syntax.ts --staged          # Check git staged files
 *   tsx scripts/validate-suppression-syntax.ts --file src/styles/pages/homepage.scss
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

interface SuppressionComment {
  line: number;
  type: 'line-level' | 'block-start' | 'block-end' | 'file-wide';
  exceptionId?: string;
  reason?: string;
  phase?: number;
  context: string;
}

interface SuppressionIssue {
  file: string;
  line: number;
  severity: 'error' | 'warning';
  code: string;
  message: string;
  context: string;
}

interface TokenException {
  id: string;
  phase: number;
  category: string;
  token_name: string;
  value: string;
  reason: string;
  approved_by: string;
  approved_at: string;
  valid_until?: string;
  files_affected?: string[];
}

class SuppressionValidator {
  private exceptions: Map<string, TokenException> = new Map();
  private issues: SuppressionIssue[] = [];

  constructor() {
    this.loadExceptions();
  }

  private loadExceptions() {
    try {
      const exceptionPath = path.join(
        process.cwd(),
        'config',
        'token-exceptions.json'
      );

      if (!fs.existsSync(exceptionPath)) {
        console.warn(
          '⚠️  config/token-exceptions.json not found. Skipping exception validation.'
        );
        return;
      }

      const content = fs.readFileSync(exceptionPath, 'utf-8');
      const data = JSON.parse(content);

      // Flatten all phases into a single map
      for (const phase of [1, 2, 3]) {
        const phaseKey = `phase_${phase}`;
        if (data[phaseKey] && Array.isArray(data[phaseKey])) {
          for (const exc of data[phaseKey]) {
            this.exceptions.set(exc.id, exc);
          }
        }
      }
    } catch (error) {
      console.error(
        `❌ Failed to load exceptions from config/token-exceptions.json`
      );
      console.error(`  ${(error as Error).message}\n`);
      process.exit(1);
    }
  }

  /**
   * Parse suppression comments from code
   */
  private parseSuppressions(content: string): SuppressionComment[] {
    const suppressions: SuppressionComment[] = [];
    const lines = content.split('\n');

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lineNum = i + 1;

      // Line-level: /* @token-exception: ... */
      const lineLevelMatch = line.match(
        /\/\*\s*@token-exception:\s*(?:id=)?["']?(exc-phase[1-3]-\d{8}-\d{3})["']?(?:,\s*reason=["']([^"']*)["'])?/i
      );
      if (lineLevelMatch) {
        suppressions.push({
          line: lineNum,
          type: 'line-level',
          exceptionId: lineLevelMatch[1],
          reason: lineLevelMatch[2],
          context: line.trim().substring(0, 60),
        });
      }

      // Block-start: /* @token-exception-start: ... */
      const blockStartMatch = line.match(
        /\/\*\s*@token-exception-start:\s*(?:id=)?["']?(exc-phase[1-3]-\d{8}-\d{3})["']?(?:,\s*reason=["']([^"']*)["'])?/i
      );
      if (blockStartMatch) {
        suppressions.push({
          line: lineNum,
          type: 'block-start',
          exceptionId: blockStartMatch[1],
          reason: blockStartMatch[2],
          context: line.trim().substring(0, 60),
        });
      }

      // Block-end: /* @token-exception-end */
      if (line.match(/\/\*\s*@token-exception-end\s*\*\//i)) {
        suppressions.push({
          line: lineNum,
          type: 'block-end',
          context: line.trim(),
        });
      }

      // File-wide: /* @token-exception-file: ... */
      const fileWideMatch = line.match(
        /\/\*\s*@token-exception-file:\s*(?:id=)?["']?(exc-phase[1-3]-\d{8}-\d{3})["']?(?:,\s*phase=["']?(\d+)["']?)?(?:,\s*reason=["']([^"']*)["'])?/i
      );
      if (fileWideMatch) {
        suppressions.push({
          line: lineNum,
          type: 'file-wide',
          exceptionId: fileWideMatch[1],
          phase: fileWideMatch[2] ? parseInt(fileWideMatch[2]) : undefined,
          reason: fileWideMatch[3],
          context: line.trim().substring(0, 60),
        });
      }
    }

    return suppressions;
  }

  /**
   * Validate exception IDs exist and are properly formatted
   */
  private validateExceptionId(
    file: string,
    suppression: SuppressionComment
  ): boolean {
    if (!suppression.exceptionId) {
      this.issues.push({
        file,
        line: suppression.line,
        severity: 'error',
        code: 'MISSING_EXCEPTION_ID',
        message: 'Suppression comment missing exception ID',
        context: suppression.context,
      });
      return false;
    }

    // Validate format: exc-phase{N}-YYYYMMDD-{count}
    if (!/^exc-phase[1-3]-\d{8}-\d{3}$/.test(suppression.exceptionId)) {
      this.issues.push({
        file,
        line: suppression.line,
        severity: 'error',
        code: 'INVALID_EXCEPTION_FORMAT',
        message: `Invalid exception ID format: ${suppression.exceptionId}\n       Expected: exc-phase{1-3}-YYYYMMDD-NNN`,
        context: suppression.context,
      });
      return false;
    }

    // Verify exception exists
    if (!this.exceptions.has(suppression.exceptionId)) {
      this.issues.push({
        file,
        line: suppression.line,
        severity: 'error',
        code: 'EXCEPTION_NOT_FOUND',
        message: `Exception not found: ${suppression.exceptionId}\n       Add this exception to config/token-exceptions.json`,
        context: suppression.context,
      });
      return false;
    }

    return true;
  }

  /**
   * Validate block-level suppression pairing
   */
  private validateBlockPairing(
    file: string,
    suppressions: SuppressionComment[]
  ): boolean {
    let isValid = true;
    let blockDepth = 0;

    for (let i = 0; i < suppressions.length; i++) {
      const supp = suppressions[i];

      if (supp.type === 'block-start') {
        blockDepth++;
        if (blockDepth > 1) {
          this.issues.push({
            file,
            line: supp.line,
            severity: 'error',
            code: 'NESTED_BLOCK_SUPPRESSIONS',
            message:
              'Nested block suppressions are not allowed\n       Close the previous @token-exception-end before starting a new block',
            context: supp.context,
          });
          isValid = false;
        }
      } else if (supp.type === 'block-end') {
        if (blockDepth === 0) {
          this.issues.push({
            file,
            line: supp.line,
            severity: 'error',
            code: 'ORPHANED_BLOCK_END',
            message:
              'Block-end without matching block-start\n       Remove this @token-exception-end or add @token-exception-start above',
            context: supp.context,
          });
          isValid = false;
        } else {
          blockDepth--;
        }
      }
    }

    if (blockDepth > 0) {
      const lastStart = suppressions.find((s) => s.type === 'block-start');
      if (lastStart) {
        this.issues.push({
          file,
          line: lastStart.line,
          severity: 'error',
          code: 'UNCLOSED_BLOCK',
          message: `Unclosed block suppression (line ${lastStart.line})\n       Add @token-exception-end after the excepted code block`,
          context: lastStart.context,
        });
        isValid = false;
      }
    }

    return isValid;
  }

  /**
   * Validate file-wide suppression placement
   */
  private validateFileWideePlacement(
    file: string,
    content: string,
    suppressions: SuppressionComment[]
  ): boolean {
    const fileWide = suppressions.find((s) => s.type === 'file-wide');
    if (!fileWide) return true;

    const lines = content.split('\n');
    let firstCodeLine = -1;

    // Find first non-comment, non-whitespace line
    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (
        trimmed &&
        !trimmed.startsWith('/*') &&
        !trimmed.startsWith('//') &&
        !trimmed.startsWith('*')
      ) {
        firstCodeLine = i + 1;
        break;
      }
    }

    if (fileWide.line > firstCodeLine && firstCodeLine > 0) {
      this.issues.push({
        file,
        line: fileWide.line,
        severity: 'error',
        code: 'FILE_WIDE_NOT_AT_TOP',
        message: `File-wide suppression must be first (before line ${firstCodeLine})\n       Move @token-exception-file to the top of the file`,
        context: fileWide.context,
      });
      return false;
    }

    return true;
  }

  /**
   * Validate a file's suppressions
   */
  private validateFile(file: string): boolean {
    try {
      const content = fs.readFileSync(file, 'utf-8');
      const suppressions = this.parseSuppressions(content);

      if (suppressions.length === 0) {
        return true; // No suppressions = valid
      }

      let isValid = true;

      // Validate each suppression
      for (const supp of suppressions) {
        if (supp.exceptionId) {
          if (!this.validateExceptionId(file, supp)) {
            isValid = false;
          }
        }
      }

      // Validate block pairing
      if (!this.validateBlockPairing(file, suppressions)) {
        isValid = false;
      }

      // Validate file-wide placement
      if (!this.validateFileWideePlacement(file, content, suppressions)) {
        isValid = false;
      }

      return isValid;
    } catch (error) {
      this.issues.push({
        file,
        line: 0,
        severity: 'error',
        code: 'FILE_READ_ERROR',
        message: `Failed to read file: ${(error as Error).message}`,
        context: '',
      });
      return false;
    }
  }

  /**
   * Get staged files from git
   */
  private getStagedFiles(): string[] {
    try {
      const output = execSync('git diff --cached --name-only --diff-filter=ACMRD', {
        encoding: 'utf-8',
      });
      return output
        .trim()
        .split('\n')
        .filter((f) => f && /\.(scss|css|ts|tsx|js|jsx|json)$/.test(f));
    } catch (error) {
      console.error('Failed to get staged files from git');
      return [];
    }
  }

  /**
   * Validate suppressions
   */
  public validate(filePaths?: string[]): boolean {
    const files =
      filePaths && filePaths.length > 0
        ? filePaths
        : this.getStagedFiles();

    if (files.length === 0) {
      console.log('✅ No files to validate (no suppression syntax found)');
      return true;
    }

    let allValid = true;

    for (const file of files) {
      if (!this.validateFile(file)) {
        allValid = false;
      }
    }

    // Report issues
    if (this.issues.length > 0) {
      console.error('\n❌ Suppression Syntax Validation Failed\n');
      for (const issue of this.issues) {
        const icon = issue.severity === 'error' ? '❌' : '⚠️ ';
        console.error(`${icon} ${issue.file}:${issue.line}`);
        console.error(`   ${issue.code}: ${issue.message}\n`);
      }
      return false;
    }

    console.log(
      `✅ Suppression validation passed—all exceptions properly documented`
    );
    return true;
  }
}

// Main execution
const args = process.argv.slice(2);
const validator = new SuppressionValidator();

let filesToCheck: string[] = [];
let staged = false;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--file' && args[i + 1]) {
    filesToCheck.push(args[i + 1]);
    i++;
  } else if (args[i] === '--staged') {
    staged = true;
  }
}

// If no files specified and not staged mode, check staged files by default
if (filesToCheck.length === 0) {
  staged = true;
}

try {
  const isValid = validator.validate(staged ? undefined : filesToCheck);
  process.exit(isValid ? 0 : 1);
} catch (error) {
  console.error(`❌ Validation error: ${(error as Error).message}\n`);
  process.exit(1);
}
