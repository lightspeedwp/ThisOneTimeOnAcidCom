#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

interface TokenException {
  id: string;
  phase: 1 | 2 | 3;
  category: string;
  token_name: string;
  token_value?: string;
  base_token?: string;
  opacity_level?: number;
  use_case: string;
  approved_by: string;
  approval_date: string;
  valid_until?: string;
  status: 'active' | 'pending' | 'expired' | 'deprecated';
  deprecation_plan?: string;
  files: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
}

interface QueryOptions {
  phase?: number;
  expiringDays?: number;
  category?: string;
  file?: string;
  status?: string;
  sortBy?: 'date' | 'approval' | 'expiration' | 'phase';
  output?: 'json' | 'table' | 'csv';
}

class ExceptionQueryAPI {
  private exceptions: TokenException[] = [];

  constructor() {
    this.loadExceptions();
  }

  private loadExceptions(): void {
    try {
      const exceptionsPath = path.resolve('config/token-exceptions.json');
      if (!fs.existsSync(exceptionsPath)) {
        console.warn('⚠️ No token-exceptions.json found. Starting with empty exception list.');
        return;
      }

      const data = JSON.parse(fs.readFileSync(exceptionsPath, 'utf-8'));
      this.exceptions = Array.isArray(data) ? data : data.exceptions || [];

      console.log(`✅ Loaded ${this.exceptions.length} exceptions from config/token-exceptions.json\n`);
    } catch (error: any) {
      console.error(`❌ Error loading exceptions: ${error.message}`);
      this.exceptions = [];
    }
  }

  /**
   * Query exceptions by phase
   * Phase 1: should be empty (no exceptions allowed)
   * Phase 2: opacity variants with approval
   * Phase 3: decorative colors with audit trail
   */
  queryByPhase(phase: 1 | 2 | 3): TokenException[] {
    return this.exceptions.filter(exc => exc.phase === phase);
  }

  /**
   * Find exceptions expiring within N days
   */
  queryExpiringBefore(days: number): TokenException[] {
    const now = new Date();
    const cutoffDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

    return this.exceptions.filter(exc => {
      if (!exc.valid_until) return false;
      const expireDate = new Date(exc.valid_until);
      return expireDate <= cutoffDate && exc.status !== 'expired';
    });
  }

  /**
   * Group exceptions by category
   */
  queryByCategory(category: string): TokenException[] {
    return this.exceptions.filter(exc => exc.category.toLowerCase() === category.toLowerCase());
  }

  /**
   * Find all exceptions affecting a specific file
   */
  queryByFile(filepath: string): TokenException[] {
    return this.exceptions.filter(exc =>
      exc.files.some(f => f.includes(filepath) || filepath.includes(f))
    );
  }

  /**
   * Filter by status
   */
  queryByStatus(status: 'active' | 'pending' | 'expired' | 'deprecated'): TokenException[] {
    return this.exceptions.filter(exc => exc.status === status);
  }

  /**
   * Get all active exceptions
   */
  getActiveExceptions(): TokenException[] {
    return this.queryByStatus('active');
  }

  /**
   * Get all pending approvals
   */
  getPendingApprovals(): TokenException[] {
    return this.queryByStatus('pending');
  }

  /**
   * Sort exceptions
   */
  sort(exceptions: TokenException[], sortBy: 'date' | 'approval' | 'expiration' | 'phase'): TokenException[] {
    const sorted = [...exceptions];

    switch (sortBy) {
      case 'date':
        sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'approval':
        sorted.sort((a, b) => new Date(b.approval_date).getTime() - new Date(a.approval_date).getTime());
        break;
      case 'expiration':
        sorted.sort((a, b) => {
          const dateA = a.valid_until ? new Date(a.valid_until).getTime() : Infinity;
          const dateB = b.valid_until ? new Date(b.valid_until).getTime() : Infinity;
          return dateA - dateB;
        });
        break;
      case 'phase':
        sorted.sort((a, b) => a.phase - b.phase);
        break;
    }

    return sorted;
  }

  /**
   * Format output as JSON
   */
  formatJSON(exceptions: TokenException[]): string {
    return JSON.stringify(exceptions, null, 2);
  }

  /**
   * Format output as table
   */
  formatTable(exceptions: TokenException[]): string {
    if (exceptions.length === 0) {
      return 'No exceptions found.';
    }

    const headers = ['ID', 'Phase', 'Token', 'Status', 'Valid Until', 'Files'];
    const rows = exceptions.map(exc => [
      exc.id,
      `P${exc.phase}`,
      exc.token_name || exc.base_token || '-',
      exc.status,
      exc.valid_until ? new Date(exc.valid_until).toLocaleDateString() : '∞',
      `${exc.files.length} file(s)`,
    ]);

    return formatTableOutput(headers, rows);
  }

  /**
   * Format output as CSV
   */
  formatCSV(exceptions: TokenException[]): string {
    if (exceptions.length === 0) {
      return 'No exceptions found.';
    }

    const headers = [
      'ID', 'Phase', 'Category', 'Token Name', 'Base Token', 'Opacity Level',
      'Use Case', 'Approved By', 'Approval Date', 'Valid Until', 'Status',
      'Files', 'Created At', 'Updated At',
    ];

    const rows = exceptions.map(exc => [
      exc.id,
      exc.phase,
      exc.category,
      exc.token_name || '',
      exc.base_token || '',
      exc.opacity_level || '',
      `"${exc.use_case}"`,
      exc.approved_by,
      exc.approval_date,
      exc.valid_until || '',
      exc.status,
      `"${exc.files.join('; ')}"`,
      exc.created_at,
      exc.updated_at,
    ]);

    return [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
  }

  /**
   * Summary statistics
   */
  getSummary(): object {
    return {
      total: this.exceptions.length,
      byPhase: {
        phase1: this.queryByPhase(1).length,
        phase2: this.queryByPhase(2).length,
        phase3: this.queryByPhase(3).length,
      },
      byStatus: {
        active: this.queryByStatus('active').length,
        pending: this.queryByStatus('pending').length,
        expired: this.queryByStatus('expired').length,
        deprecated: this.queryByStatus('deprecated').length,
      },
      expiringWithin30Days: this.queryExpiringBefore(30).length,
      categories: [...new Set(this.exceptions.map(e => e.category))],
      filesAffected: [...new Set(this.exceptions.flatMap(e => e.files))],
    };
  }
}

function formatTableOutput(headers: string[], rows: string[][]): string {
  const colWidths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map(row => String(row[i] || '').length))
  );

  const separator = '┌' + colWidths.map(w => '─'.repeat(w + 2)).join('┬') + '┐';
  const headerRow = '│ ' + headers.map((h, i) => h.padEnd(colWidths[i])).join(' │ ') + ' │';
  const divider = '├' + colWidths.map(w => '─'.repeat(w + 2)).join('┼') + '┤';
  const dataRows = rows.map(row =>
    '│ ' + row.map((cell, i) => String(cell).padEnd(colWidths[i])).join(' │ ') + ' │'
  );
  const footer = '└' + colWidths.map(w => '─'.repeat(w + 2)).join('┴') + '┘';

  return [separator, headerRow, divider, ...dataRows, footer].join('\n');
}

function parseArgs() {
  const args = process.argv.slice(2);
  const options: QueryOptions = { output: 'json' };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--phase' && args[i + 1]) {
      options.phase = parseInt(args[++i], 10);
    } else if (arg === '--expiring-soon' && args[i + 1]) {
      options.expiringDays = parseInt(args[++i], 10);
    } else if (arg === '--expiring-soon') {
      options.expiringDays = 30; // default to 30 days
    } else if (arg === '--category' && args[i + 1]) {
      options.category = args[++i];
    } else if (arg === '--file' && args[i + 1]) {
      options.file = args[++i];
    } else if (arg === '--status' && args[i + 1]) {
      options.status = args[++i];
    } else if (arg === '--sort' && args[i + 1]) {
      options.sortBy = args[++i] as any;
    } else if (arg === '--output' && args[i + 1]) {
      options.output = args[++i] as any;
    } else if (arg === '--summary') {
      options.output = 'summary';
    } else if (arg === '--help' || arg === '-h') {
      printHelp();
      process.exit(0);
    }
  }

  return options;
}

function printHelp() {
  console.log(`
🔍 Design Token Exception Query API

Usage: npm run query:exceptions [options]

Options:
  --phase <1|2|3>              Query exceptions by phase
  --expiring-soon [days]       Find exceptions expiring within N days (default: 30)
  --category <name>            Group exceptions by category
  --file <path>                Find all exceptions affecting a file
  --status <active|pending|expired|deprecated>  Filter by status
  --sort <date|approval|expiration|phase>  Sort results
  --output <json|table|csv>    Output format (default: json)
  --summary                    Show summary statistics
  --help, -h                   Show this help message

Examples:
  # List all Phase 2 exceptions
  npm run query:exceptions -- --phase 2

  # Find exceptions expiring within 30 days
  npm run query:exceptions -- --expiring-soon

  # List Phase 2 exceptions as a table
  npm run query:exceptions -- --phase 2 --output table

  # Find all exceptions affecting a specific file
  npm run query:exceptions -- --file src/styles/colors.css

  # Show summary statistics
  npm run query:exceptions -- --summary

  # List active Phase 2 exceptions, sorted by expiration date
  npm run query:exceptions -- --phase 2 --status active --sort expiration --output table
  `);
}

async function main() {
  const options = parseArgs();
  const api = new ExceptionQueryAPI();

  try {
    let results: TokenException[] = [];

    // Apply filters
    if (options.phase !== undefined) {
      results = api.queryByPhase(options.phase as any);
      console.log(`\n📋 Phase ${options.phase} Exceptions (${results.length} found)\n`);
    } else if (options.expiringDays !== undefined) {
      results = api.queryExpiringBefore(options.expiringDays);
      console.log(`\n⏰ Exceptions expiring within ${options.expiringDays} days (${results.length} found)\n`);
    } else if (options.category) {
      results = api.queryByCategory(options.category);
      console.log(`\n📂 Exceptions in category "${options.category}" (${results.length} found)\n`);
    } else if (options.file) {
      results = api.queryByFile(options.file);
      console.log(`\n📄 Exceptions affecting "${options.file}" (${results.length} found)\n`);
    } else if (options.status) {
      results = api.queryByStatus(options.status as any);
      console.log(`\n✓ Exceptions with status "${options.status}" (${results.length} found)\n`);
    } else if (options.output === 'summary') {
      const summary = api.getSummary();
      console.log('\n📊 Exception Summary Statistics\n');
      console.log(JSON.stringify(summary, null, 2));
      return;
    } else {
      results = api.exceptions;
      console.log(`\n📋 All Exceptions (${results.length} total)\n`);
    }

    // Apply sorting
    if (options.sortBy) {
      results = api.sort(results, options.sortBy);
    }

    // Format output
    if (results.length === 0) {
      console.log('✅ No exceptions found matching criteria.');
      return;
    }

    switch (options.output) {
      case 'json':
        console.log(api.formatJSON(results));
        break;
      case 'table':
        console.log(api.formatTable(results));
        break;
      case 'csv':
        console.log(api.formatCSV(results));
        break;
      default:
        console.log(api.formatJSON(results));
    }

    console.log('');
  } catch (error: any) {
    console.error(`\n❌ Query failed: ${error.message}\n`);
    process.exit(1);
  }
}

main();
