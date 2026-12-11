#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

interface AuditEvent {
  timestamp: string;
  action: 'created' | 'approved' | 'renewed' | 'deprecated' | 'expired' | 'updated';
  exception_id: string;
  exception_phase: 1 | 2 | 3;
  approved_by: string;
  details: string;
  previous_status?: string;
  new_status?: string;
}

interface TokenException {
  id: string;
  phase: 1 | 2 | 3;
  category: string;
  token_name: string;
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

class ExceptionManager {
  private exceptions: TokenException[] = [];
  private auditLog: AuditEvent[] = [];
  private exceptionsPath = path.resolve('config/token-exceptions.json');
  private auditLogPath = path.resolve('config/token-exceptions-audit.json');

  constructor() {
    this.loadExceptions();
    this.loadAuditLog();
  }

  private loadExceptions(): void {
    try {
      if (!fs.existsSync(this.exceptionsPath)) {
        this.exceptions = [];
        return;
      }
      const data = JSON.parse(fs.readFileSync(this.exceptionsPath, 'utf-8'));
      this.exceptions = Array.isArray(data) ? data : data.exceptions || [];
    } catch (error) {
      console.error(`Error loading exceptions: ${error}`);
      this.exceptions = [];
    }
  }

  private loadAuditLog(): void {
    try {
      if (!fs.existsSync(this.auditLogPath)) {
        this.auditLog = [];
        return;
      }
      const data = JSON.parse(fs.readFileSync(this.auditLogPath, 'utf-8'));
      this.auditLog = Array.isArray(data) ? data : data.events || [];
    } catch (error) {
      console.error(`Error loading audit log: ${error}`);
      this.auditLog = [];
    }
  }

  private saveExceptions(): void {
    fs.writeFileSync(
      this.exceptionsPath,
      JSON.stringify(this.exceptions, null, 2)
    );
  }

  private saveAuditLog(): void {
    fs.writeFileSync(
      this.auditLogPath,
      JSON.stringify({
        generated: new Date().toISOString(),
        events: this.auditLog,
      }, null, 2)
    );
  }

  private recordAuditEvent(
    action: AuditEvent['action'],
    exceptionId: string,
    phase: 1 | 2 | 3,
    approvedBy: string,
    details: string,
    previousStatus?: string,
    newStatus?: string
  ): void {
    this.auditLog.push({
      timestamp: new Date().toISOString(),
      action,
      exception_id: exceptionId,
      exception_phase: phase,
      approved_by: approvedBy,
      details,
      previous_status: previousStatus,
      new_status: newStatus,
    });
  }

  /**
   * Approve a pending exception
   */
  approveException(exceptionId: string, approverName: string): boolean {
    const exc = this.exceptions.find(e => e.id === exceptionId);

    if (!exc) {
      console.error(`❌ Exception not found: ${exceptionId}`);
      return false;
    }

    if (exc.status !== 'pending') {
      console.error(`❌ Exception is not pending (current status: ${exc.status})`);
      return false;
    }

    const previousStatus = exc.status;
    exc.status = 'active';
    exc.approved_by = approverName;
    exc.approval_date = new Date().toISOString().split('T')[0];
    exc.updated_at = new Date().toISOString();

    this.recordAuditEvent('approved', exceptionId, exc.phase, approverName,
      `Approved by ${approverName}`, previousStatus, exc.status);

    this.saveExceptions();
    this.saveAuditLog();

    console.log(`✅ Exception ${exceptionId} approved`);
    return true;
  }

  /**
   * Deprecate an exception with a plan
   */
  deprecateException(exceptionId: string, deprecationPlan: string, initiatedBy: string): boolean {
    const exc = this.exceptions.find(e => e.id === exceptionId);

    if (!exc) {
      console.error(`❌ Exception not found: ${exceptionId}`);
      return false;
    }

    if (exc.status === 'expired' || exc.status === 'deprecated') {
      console.error(`❌ Exception is already ${exc.status}`);
      return false;
    }

    const previousStatus = exc.status;
    exc.status = 'deprecated';
    exc.deprecation_plan = deprecationPlan;
    exc.updated_at = new Date().toISOString();

    this.recordAuditEvent('deprecated', exceptionId, exc.phase, initiatedBy,
      `Scheduled for deprecation. Plan: ${deprecationPlan}`, previousStatus, exc.status);

    this.saveExceptions();
    this.saveAuditLog();

    console.log(`⚠️ Exception ${exceptionId} marked for deprecation`);
    console.log(`   Plan: ${deprecationPlan}`);
    return true;
  }

  /**
   * Expire an exception (usually called automatically at valid_until date)
   */
  expireException(exceptionId: string, initiatedBy: string): boolean {
    const exc = this.exceptions.find(e => e.id === exceptionId);

    if (!exc) {
      console.error(`❌ Exception not found: ${exceptionId}`);
      return false;
    }

    if (exc.status === 'expired') {
      console.error(`❌ Exception is already expired`);
      return false;
    }

    const previousStatus = exc.status;
    exc.status = 'expired';
    exc.updated_at = new Date().toISOString();

    this.recordAuditEvent('expired', exceptionId, exc.phase, initiatedBy,
      `Exception expired (valid_until: ${exc.valid_until})`, previousStatus, exc.status);

    this.saveExceptions();
    this.saveAuditLog();

    console.log(`❌ Exception ${exceptionId} expired`);
    return true;
  }

  /**
   * Renew an active exception
   */
  renewException(
    exceptionId: string,
    newValidUntil: string,
    renewedBy: string,
    notes?: string
  ): boolean {
    const exc = this.exceptions.find(e => e.id === exceptionId);

    if (!exc) {
      console.error(`❌ Exception not found: ${exceptionId}`);
      return false;
    }

    if (exc.status !== 'active') {
      console.error(`❌ Only active exceptions can be renewed (current: ${exc.status})`);
      return false;
    }

    const previousUntil = exc.valid_until;
    exc.valid_until = newValidUntil;
    exc.updated_at = new Date().toISOString();
    if (notes) {
      exc.notes = notes;
    }

    this.recordAuditEvent('renewed', exceptionId, exc.phase, renewedBy,
      `Renewed until ${newValidUntil} (was: ${previousUntil}). ${notes || ''}`);

    this.saveExceptions();
    this.saveAuditLog();

    console.log(`🔄 Exception ${exceptionId} renewed until ${newValidUntil}`);
    return true;
  }

  /**
   * Generate quarterly review report
   */
  generateQuarterlyReview(quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4', year: number): object {
    const activeExceptions = this.exceptions.filter(e => e.status === 'active');
    const deprecatedThisQuarter = this.auditLog.filter(event => {
      const eventDate = new Date(event.timestamp);
      const startDate = new Date(year, getQuarterMonth(quarter), 1);
      const endDate = new Date(year, getQuarterMonth(quarter) + 3, 0);
      return event.action === 'deprecated' && eventDate >= startDate && eventDate <= endDate;
    });

    const expiredThisQuarter = this.auditLog.filter(event => {
      const eventDate = new Date(event.timestamp);
      const startDate = new Date(year, getQuarterMonth(quarter), 1);
      const endDate = new Date(year, getQuarterMonth(quarter) + 3, 0);
      return event.action === 'expired' && eventDate >= startDate && eventDate <= endDate;
    });

    const expiringNextQuarter = activeExceptions.filter(e => {
      if (!e.valid_until) return false;
      const expireDate = new Date(e.valid_until);
      const nextQStart = new Date(year, getQuarterMonth(getNextQuarter(quarter)), 1);
      const nextQEnd = new Date(year, getQuarterMonth(getNextQuarter(quarter)) + 3, 0);
      return expireDate >= nextQStart && expireDate <= nextQEnd;
    });

    const report = {
      quarter: `${quarter} ${year}`,
      generated: new Date().toISOString(),
      summary: {
        active_exceptions: activeExceptions.length,
        deprecated_this_quarter: deprecatedThisQuarter.length,
        expired_this_quarter: expiredThisQuarter.length,
        expiring_next_quarter: expiringNextQuarter.length,
      },
      by_phase: {
        phase1: activeExceptions.filter(e => e.phase === 1).length,
        phase2: activeExceptions.filter(e => e.phase === 2).length,
        phase3: activeExceptions.filter(e => e.phase === 3).length,
      },
      by_category: this.getCategoryBreakdown(activeExceptions),
      expiring_next_quarter: expiringNextQuarter.map(e => ({
        id: e.id,
        token: e.token_name || e.base_token,
        expires: e.valid_until,
        use_case: e.use_case,
      })),
      recommendations: this.generateRecommendations(activeExceptions, expiringNextQuarter),
    };

    return report;
  }

  private getCategoryBreakdown(exceptions: TokenException[]): Record<string, number> {
    const breakdown: Record<string, number> = {};
    for (const exc of exceptions) {
      breakdown[exc.category] = (breakdown[exc.category] || 0) + 1;
    }
    return breakdown;
  }

  private generateRecommendations(
    activeExceptions: TokenException[],
    expiringNextQuarter: TokenException[]
  ): string[] {
    const recommendations: string[] = [];

    if (activeExceptions.filter(e => e.phase === 1).length > 0) {
      recommendations.push('⚠️ Phase 1 exceptions found - these should be empty. Review and migrate to Phase 2 or 3.');
    }

    if (expiringNextQuarter.length > 0) {
      recommendations.push(`🔄 ${expiringNextQuarter.length} exception(s) expire next quarter - plan renewal or deprecation.`);
    }

    const phase2Count = activeExceptions.filter(e => e.phase === 2).length;
    if (phase2Count > 20) {
      recommendations.push(`⚠️ High Phase 2 exception count (${phase2Count}) - consider refactoring to use design tokens directly.`);
    }

    return recommendations;
  }

  /**
   * Show full audit log
   */
  getAuditLog(exceptionId?: string, limit?: number): AuditEvent[] {
    let log = [...this.auditLog].reverse(); // most recent first

    if (exceptionId) {
      log = log.filter(e => e.exception_id === exceptionId);
    }

    if (limit) {
      log = log.slice(0, limit);
    }

    return log;
  }

  /**
   * Format audit log as table
   */
  formatAuditLog(events: AuditEvent[]): string {
    if (events.length === 0) {
      return 'No audit events found.';
    }

    const lines: string[] = [];
    lines.push('\n📋 Audit Trail\n');

    for (const event of events) {
      const date = new Date(event.timestamp).toLocaleString();
      const statusChange = event.previous_status && event.new_status
        ? ` (${event.previous_status} → ${event.new_status})`
        : '';

      lines.push(`📅 ${date}`);
      lines.push(`   ID: ${event.exception_id} (Phase ${event.exception_phase})`);
      lines.push(`   Action: ${event.action.toUpperCase()}${statusChange}`);
      lines.push(`   By: ${event.approved_by}`);
      lines.push(`   Details: ${event.details}`);
      lines.push('');
    }

    return lines.join('\n');
  }
}

function getQuarterMonth(quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4'): number {
  return { Q1: 0, Q2: 3, Q3: 6, Q4: 9 }[quarter];
}

function getNextQuarter(quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4'): 'Q1' | 'Q2' | 'Q3' | 'Q4' {
  return { Q1: 'Q2', Q2: 'Q3', Q3: 'Q4', Q4: 'Q1' }[quarter];
}

function parseArgs() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    printHelp();
    process.exit(0);
  }

  return { action: args[0], args: args.slice(1) };
}

function printHelp() {
  console.log(`
📝 Design Token Exception Lifecycle Manager

Usage: npm run manage:exceptions <action> [options]

Actions:
  approve <exception-id> [approver-name]
      Mark a pending exception as approved

  deprecate <exception-id> <deprecation-plan> [initiated-by]
      Schedule an exception for deprecation with a plan

  expire <exception-id> [initiated-by]
      Mark an exception as expired

  renew <exception-id> <new-valid-until> [renewed-by] [notes]
      Renew an active exception with a new expiration date

  review-quarterly <quarter> <year>
      Generate a quarterly review report
      Quarters: Q1, Q2, Q3, Q4

  audit-log [exception-id] [limit]
      Show audit trail for all exceptions or a specific one

  help, -h, --help
      Show this help message

Examples:
  # Approve a pending exception
  npm run manage:exceptions -- approve exc-phase2-20261210-001 "Ash Shaw"

  # Deprecate an exception
  npm run manage:exceptions -- deprecate exc-phase2-20261201-005 "Migrate to --color-opacity-red-50" "Ash Shaw"

  # Renew an exception until Q2 2027
  npm run manage:exceptions -- renew exc-phase2-20261210-002 2027-06-30 "Ash Shaw" "Extended for ongoing opacity variant usage"

  # Generate Q4 2026 review
  npm run manage:exceptions -- review-quarterly Q4 2026

  # Show audit trail for specific exception
  npm run manage:exceptions -- audit-log exc-phase2-20261210-001
  `);
}

async function main() {
  const { action, args } = parseArgs();
  const manager = new ExceptionManager();

  try {
    switch (action.toLowerCase()) {
      case 'approve': {
        const exceptionId = args[0];
        const approverName = args[1] || 'Claude Haiku 4.5';

        if (!exceptionId) {
          console.error('❌ Please provide an exception ID');
          process.exit(1);
        }

        manager.approveException(exceptionId, approverName);
        break;
      }

      case 'deprecate': {
        const exceptionId = args[0];
        const deprecationPlan = args[1];
        const initiatedBy = args[2] || 'Claude Haiku 4.5';

        if (!exceptionId || !deprecationPlan) {
          console.error('❌ Please provide exception ID and deprecation plan');
          process.exit(1);
        }

        manager.deprecateException(exceptionId, deprecationPlan, initiatedBy);
        break;
      }

      case 'expire': {
        const exceptionId = args[0];
        const initiatedBy = args[1] || 'System (Auto)';

        if (!exceptionId) {
          console.error('❌ Please provide an exception ID');
          process.exit(1);
        }

        manager.expireException(exceptionId, initiatedBy);
        break;
      }

      case 'renew': {
        const exceptionId = args[0];
        const newValidUntil = args[1];
        const renewedBy = args[2] || 'Claude Haiku 4.5';
        const notes = args[3];

        if (!exceptionId || !newValidUntil) {
          console.error('❌ Please provide exception ID and new valid-until date');
          process.exit(1);
        }

        manager.renewException(exceptionId, newValidUntil, renewedBy, notes);
        break;
      }

      case 'review-quarterly': {
        const quarter = args[0]?.toUpperCase();
        const year = parseInt(args[1], 10);

        if (!quarter || !year || !['Q1', 'Q2', 'Q3', 'Q4'].includes(quarter)) {
          console.error('❌ Please provide quarter (Q1-Q4) and year');
          process.exit(1);
        }

        const review = manager.generateQuarterlyReview(quarter as any, year);
        console.log('\n📊 Quarterly Review Report\n');
        console.log(JSON.stringify(review, null, 2));
        break;
      }

      case 'audit-log': {
        const exceptionId = args[0];
        const limit = args[1] ? parseInt(args[1], 10) : undefined;

        const auditLog = manager.getAuditLog(exceptionId, limit);
        console.log(manager.formatAuditLog(auditLog));
        break;
      }

      case 'help':
      case '-h':
      case '--help':
        printHelp();
        break;

      default:
        console.error(`❌ Unknown action: ${action}`);
        printHelp();
        process.exit(1);
    }
  } catch (error: any) {
    console.error(`\n❌ Operation failed: ${error.message}\n`);
    process.exit(1);
  }
}

main();
