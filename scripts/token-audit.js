#!/usr/bin/env node

/**
 * Token Audit Script
 *
 * Scans all CSS/SCSS files, runs stylelint, and categorizes violations by type.
 * Generates comprehensive reports in JSON and Markdown formats.
 *
 * Usage: node scripts/token-audit.js
 * Output:
 *   - exports/violation-audit-report.json (machine-readable)
 *   - exports/violation-audit-report.md (human-readable)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { glob } from 'glob';
import stylelint from 'stylelint';

// Configuration
const CONFIG = {
  projectRoot: process.cwd(),
  srcDir: 'src',
  reportsDir: 'exports',
  ignorePatterns: [
    'node_modules/**',
    'dist/**',
    'build/**',
    '.next/**',
    'src/styles/_tokens.scss',
    'src/styles/_*.scss',
    'src/styles/TOKEN_ENFORCEMENT.md',
    'src/**/*.css',
    'src/**/*.module.css',
    'src/app/**'
  ],
  stylelintConfig: '.stylelintrc.json'
};

// Violation categories
const VIOLATION_CATEGORIES = {
  HARDCODED_COLOR: 'hardcoded-color',
  MAGIC_NUMBER: 'magic-number',
  FONT_REFERENCE: 'font-reference',
  SHADOW_VIOLATION: 'shadow-violation',
  BORDER_VIOLATION: 'border-violation',
  SPACING_VIOLATION: 'spacing-violation',
  FONT_SIZE_VIOLATION: 'font-size-violation',
  OTHER: 'other'
};

const SEVERITY_LEVELS = {
  ERROR: 'error',
  WARNING: 'warning'
};

/**
 * Find all CSS/SCSS files to audit
 */
async function discoverStylesheets(fullAudit = false) {
  console.log('🔍 Discovering stylesheet files...');

  const pattern = `${CONFIG.srcDir}/**/*.{css,scss}`;

  // For full audit, ignore fewer patterns (only critical ones)
  const ignorePatterns = fullAudit
    ? [
        'node_modules/**',
        'dist/**',
        'build/**',
        '.next/**',
        'src/styles/_tokens.scss',
        'src/styles/TOKEN_*.md'
      ]
    : CONFIG.ignorePatterns;

  const files = await glob(pattern, {
    cwd: CONFIG.projectRoot,
    ignore: ignorePatterns,
    absolute: false
  });

  console.log(`✅ Found ${files.length} files to audit`);
  if (fullAudit) {
    console.log('   (Full audit mode - scanning all CSS/SCSS files)\n');
  } else {
    console.log('   (Standard audit mode - respecting stylelint ignores)\n');
  }
  return files;
}

/**
 * Categorize a violation based on its message and context
 */
function categorizeViolation(violation, filePath) {
  const { message, text } = violation;
  const msgLower = (message || text || '').toLowerCase();

  // Token enforcement violations (Phase 1 rules)
  if (msgLower.includes('color value must reference a $color-* token')) {
    return VIOLATION_CATEGORIES.HARDCODED_COLOR;
  }
  if (msgLower.includes('spacing value must reference a $spacing-* token')) {
    return VIOLATION_CATEGORIES.SPACING_VIOLATION;
  }
  if (msgLower.includes('font size must reference a $font-size-* token')) {
    return VIOLATION_CATEGORIES.FONT_SIZE_VIOLATION;
  }

  // Token enforcement violations (M1.5 rules)
  if (msgLower.includes('shadow value must reference a $shadow-* token')) {
    return VIOLATION_CATEGORIES.SHADOW_VIOLATION;
  }
  if (msgLower.includes('border value must reference a $border-* token')) {
    return VIOLATION_CATEGORIES.BORDER_VIOLATION;
  }
  if (msgLower.includes('z-index must reference a $z-index-* token')) {
    return VIOLATION_CATEGORIES.OTHER; // Z-index category
  }
  if (msgLower.includes('transition value must reference a $transition-* token')) {
    return VIOLATION_CATEGORIES.OTHER; // Transition category
  }

  // Pattern matching for other violations
  if (msgLower.includes('hex') || msgLower.includes('color')) {
    return VIOLATION_CATEGORIES.HARDCODED_COLOR;
  }
  if (msgLower.includes('rgb') || msgLower.includes('hsl')) {
    return VIOLATION_CATEGORIES.HARDCODED_COLOR;
  }

  // Font references
  if (msgLower.includes('font-family') || msgLower.includes('font:')) {
    return VIOLATION_CATEGORIES.FONT_REFERENCE;
  }

  // Shadow violations
  if (msgLower.includes('shadow') || msgLower.includes('box-shadow')) {
    return VIOLATION_CATEGORIES.SHADOW_VIOLATION;
  }

  // Border violations
  if (msgLower.includes('border') || msgLower.includes('radius')) {
    return VIOLATION_CATEGORIES.BORDER_VIOLATION;
  }

  return VIOLATION_CATEGORIES.OTHER;
}

/**
 * Run stylelint on discovered files
 */
async function auditStyles(files, fullAudit = false) {
  console.log('🧹 Running stylelint audit...\n');

  const lintConfig = {
    files,
    configFile: CONFIG.stylelintConfig,
    maxWarnings: Infinity, // Don't fail on warnings
    allowEmptyInput: true
  };

  // In full audit mode, don't apply ignoreFiles from config
  // (Files already filtered during discovery)
  if (fullAudit) {
    lintConfig.ignorePath = false;
  }

  const results = await stylelint.lint(lintConfig);

  return results;
}

/**
 * Process stylelint results and categorize violations
 */
function processResults(stylelintResults) {
  const violations = [];
  const summary = {
    totalViolations: 0,
    byType: {},
    byFile: {},
    bySeverity: { error: 0, warning: 0 },
    detailedList: []
  };

  // Initialize category counts
  Object.values(VIOLATION_CATEGORIES).forEach(cat => {
    summary.byType[cat] = 0;
  });

  stylelintResults.results.forEach(fileResult => {
    const { source, warnings } = fileResult;

    if (warnings.length === 0) return;

    if (!summary.byFile[source]) {
      summary.byFile[source] = {
        count: 0,
        violations: [],
        byType: {},
        bySeverity: { error: 0, warning: 0 }
      };
      Object.values(VIOLATION_CATEGORIES).forEach(cat => {
        summary.byFile[source].byType[cat] = 0;
      });
    }

    warnings.forEach(warning => {
      const category = categorizeViolation(warning, source);
      const severity = warning.severity || SEVERITY_LEVELS.WARNING;

      const violation = {
        file: source,
        line: warning.line,
        column: warning.column,
        rule: warning.rule,
        message: warning.text,
        severity,
        category
      };

      violations.push(violation);
      summary.totalViolations++;
      summary.byType[category]++;
      summary.bySeverity[severity]++;
      summary.byFile[source].count++;
      summary.byFile[source].byType[category]++;
      summary.byFile[source].bySeverity[severity]++;
      summary.byFile[source].violations.push(violation);
    });
  });

  summary.detailedList = violations.sort((a, b) => {
    // Sort by: file, then line, then column
    if (a.file !== b.file) return a.file.localeCompare(b.file);
    if (a.line !== b.line) return a.line - b.line;
    return a.column - b.column;
  });

  return summary;
}

/**
 * Calculate effort estimates per file
 */
function estimateEffort(violations) {
  // Estimate based on violation count
  // ~2-3 minutes per violation for manual review and fix
  const minutesPerViolation = 2.5;
  const effort = (count) => {
    const minutes = count * minutesPerViolation;
    return Math.ceil(minutes / 60 * 10) / 10; // Round to nearest 0.1 hour
  };

  return effort;
}

/**
 * Generate priority/severity for each file based on impact/effort
 */
function assignPriorities(summary) {
  const files = Object.entries(summary.byFile)
    .map(([file, data]) => {
      const effortHours = estimateEffort(data.count);
      const impact = data.bySeverity.error > 0 ? 1 : 0.5;
      const priority = impact / effortHours;

      return {
        file,
        violations: data.count,
        errors: data.bySeverity.error,
        warnings: data.bySeverity.warning,
        byType: data.byType,
        effortHours,
        priority,
        priorityLevel: data.bySeverity.error > 10 ? 'P1' :
                      data.bySeverity.error > 0 ? 'P2' : 'P3'
      };
    })
    .sort((a, b) => {
      // Sort by: errors desc, then priority desc, then effort asc
      if (b.errors !== a.errors) return b.errors - a.errors;
      if (b.priority !== a.priority) return b.priority - a.priority;
      return a.effortHours - b.effortHours;
    });

  return files;
}

/**
 * Generate JSON report
 */
function generateJsonReport(summary, files) {
  return {
    metadata: {
      timestamp: new Date().toISOString(),
      projectRoot: CONFIG.projectRoot,
      version: '1.0.0'
    },
    summary: {
      totalViolations: summary.totalViolations,
      filesAffected: Object.keys(summary.byFile).length,
      byType: summary.byType,
      bySeverity: summary.bySeverity,
      averageViolationsPerFile:
        summary.totalViolations / Object.keys(summary.byFile).length
    },
    files,
    violations: summary.detailedList
  };
}

/**
 * Generate Markdown report
 */
function generateMarkdownReport(report) {
  const { metadata, summary, files, violations } = report;
  const date = new Date(metadata.timestamp).toLocaleDateString();

  let markdown = `# Token Violation Audit Report

**Generated:** ${date}
**Total Violations:** ${summary.totalViolations}
**Files Affected:** ${summary.filesAffected}
**Audit Tool:** scripts/token-audit.js

---

## Executive Summary

| Metric | Value |
|--------|-------|
| Total Violations | ${summary.totalViolations} |
| Files Affected | ${summary.filesAffected} |
| Avg Violations/File | ${summary.averageViolationsPerFile.toFixed(1)} |
| Critical (Errors) | ${summary.bySeverity.error} |
| Warnings | ${summary.bySeverity.warning} |

---

## Violations by Category

| Category | Count | % |
|----------|-------|---|
${Object.entries(summary.byType)
  .filter(([_, count]) => count > 0)
  .sort((a, b) => b[1] - a[1])
  .map(([cat, count]) => {
    const pct = ((count / summary.totalViolations) * 100).toFixed(1);
    return `| ${cat} | ${count} | ${pct}% |`;
  })
  .join('\n')}

---

## Violations by Severity

| Severity | Count | % |
|----------|-------|---|
| Error | ${summary.bySeverity.error} | ${((summary.bySeverity.error / summary.totalViolations) * 100).toFixed(1)}% |
| Warning | ${summary.bySeverity.warning} | ${((summary.bySeverity.warning / summary.totalViolations) * 100).toFixed(1)}% |

---

## Top Files by Violation Count

| File | Violations | Errors | Hours | Priority |
|------|-----------|--------|-------|----------|
${files.slice(0, 20)
  .map(f => `| \`${f.file}\` | ${f.violations} | ${f.errors} | ${f.effortHours} | ${f.priorityLevel} |`)
  .join('\n')}

---

## Priority Breakdown

### P1 (Critical - High Error Count)
${files.filter(f => f.priorityLevel === 'P1').length} files
${files.filter(f => f.priorityLevel === 'P1')
  .slice(0, 10)
  .map(f => `- \`${f.file}\`: ${f.violations} violations, ${f.effortHours}h`)
  .join('\n')}

### P2 (High - Some Errors)
${files.filter(f => f.priorityLevel === 'P2').length} files

### P3 (Nice-to-have - Warnings Only)
${files.filter(f => f.priorityLevel === 'P3').length} files

---

## Detailed Violation List

**Sample of violations (first 50):**

| File | Line | Rule | Category | Severity | Message |
|------|------|------|----------|----------|---------|
${violations.slice(0, 50)
  .map(v => `| \`${v.file}\` | ${v.line} | \`${v.rule}\` | ${v.category} | ${v.severity} | ${v.message.substring(0, 60)}... |`)
  .join('\n')}

---

## Refactoring Recommendations

1. **Phase 3.1 (Critical):** Fix P1 files (${files.filter(f => f.priorityLevel === 'P1').reduce((sum, f) => sum + f.effortHours, 0).toFixed(1)}h estimated)
2. **Phase 3.2 (High):** Fix P2 files
3. **Phase 3.3 (Fine-tuning):** Fix remaining P3 violations

**Next Step:** Run \`npm run audit:detailed\` for the full detailed list, or review \`exports/violation-audit-report.json\` for programmatic analysis.
`;

  return markdown;
}

/**
 * Ensure exports directory exists
 */
function ensureExportsDir() {
  const dir = path.join(CONFIG.projectRoot, CONFIG.reportsDir);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Save reports to disk
 */
function saveReports(jsonReport, markdownReport) {
  ensureExportsDir();

  const jsonPath = path.join(CONFIG.projectRoot, CONFIG.reportsDir, 'violation-audit-report.json');
  const mdPath = path.join(CONFIG.projectRoot, CONFIG.reportsDir, 'violation-audit-report.md');

  fs.writeFileSync(jsonPath, JSON.stringify(jsonReport, null, 2));
  console.log(`✅ JSON report saved: ${jsonPath}`);

  fs.writeFileSync(mdPath, markdownReport);
  console.log(`✅ Markdown report saved: ${mdPath}`);
}

/**
 * Print summary to console
 */
function printSummary(report) {
  const { summary, files } = report;

  console.log('\n📊 Audit Results\n');
  console.log(`Total Violations: ${summary.totalViolations}`);
  console.log(`Files Affected: ${summary.filesAffected}`);
  console.log(`Errors: ${summary.bySeverity.error}`);
  console.log(`Warnings: ${summary.bySeverity.warning}`);

  console.log('\n📈 Top Violation Categories:');
  Object.entries(summary.byType)
    .filter(([_, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .forEach(([cat, count]) => {
      const pct = ((count / summary.totalViolations) * 100).toFixed(1);
      console.log(`  ${cat}: ${count} (${pct}%)`);
    });

  console.log('\n📁 Top Files by Violations:');
  files.slice(0, 10).forEach(f => {
    console.log(`  ${f.file}: ${f.violations} violations (${f.priorityLevel})`);
  });

  console.log('\n✨ Reports generated in exports/');
}

/**
 * Main execution
 */
async function main() {
  try {
    // Parse command-line arguments
    const fullAudit = process.argv.includes('--full') || process.argv.includes('-f');

    console.log('🚀 Starting CSS Token Audit\n');
    if (fullAudit) {
      console.log('📢 Full Audit Mode: Scanning ALL CSS/SCSS files (ignoring stylelint config ignores)\n');
    }

    // 1. Discover files
    const files = await discoverStylesheets(fullAudit);

    // 2. Run stylelint
    const stylelintResults = await auditStyles(files, fullAudit);

    // 3. Process and categorize
    console.log('📋 Categorizing violations...\n');
    const summary = processResults(stylelintResults);

    // 4. Assign priorities
    const prioritizedFiles = assignPriorities(summary);

    // 5. Generate reports
    const jsonReport = generateJsonReport(summary, prioritizedFiles);
    const markdownReport = generateMarkdownReport(jsonReport);

    // 6. Save reports
    saveReports(jsonReport, markdownReport);

    // 7. Print summary
    printSummary(jsonReport);

    console.log('✅ Audit complete!\n');
    if (!fullAudit && summary.totalViolations === 0) {
      console.log('💡 Tip: Run with --full or -f for comprehensive audit of all CSS/SCSS files:\n');
      console.log('   npm run audit:tokens -- --full\n');
    }
    process.exit(0);
  } catch (error) {
    console.error('❌ Audit failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run if executed directly
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (process.argv[1] === __filename) {
  main();
}

export {
  discoverStylesheets,
  auditStyles,
  processResults,
  generateJsonReport,
  generateMarkdownReport
};
