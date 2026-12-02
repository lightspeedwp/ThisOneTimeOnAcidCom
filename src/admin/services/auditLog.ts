/**
 * Audit logging service for asset metadata operations.
 * Tracks all CRUD operations with timestamps, changes, and results.
 */

import { z } from 'zod';
import type { AssetMetadata, AuditLogEntry } from '../types/metadata';
import { AuditLogEntrySchema } from '../types/metadata';

export type OperationType = 'create' | 'read' | 'update' | 'retire';
export type ResultStatus = 'success' | 'validation_error' | 'not_found' | 'conflict';

/**
 * Captures the differences between two metadata versions.
 */
function captureChanges(before: AssetMetadata | null, after: AssetMetadata | null): Record<string, unknown> {
  const changes: Record<string, unknown> = {};

  if (!before) {
    // Create operation: all fields are new
    if (after) {
      Object.entries(after).forEach(([key, value]) => {
        changes[key] = { from: null, to: value };
      });
    }
    return changes;
  }

  if (!after) {
    // Retire/delete operation: document the before state
    Object.entries(before).forEach(([key, value]) => {
      changes[key] = { from: value, to: null };
    });
    return changes;
  }

  // Update operation: capture field-by-field changes
  const allKeys = new Set([...Object.keys(before), ...Object.keys(after)]);
  for (const key of allKeys) {
    const beforeValue = (before as Record<string, unknown>)[key];
    const afterValue = (after as Record<string, unknown>)[key];
    if (JSON.stringify(beforeValue) !== JSON.stringify(afterValue)) {
      changes[key] = { from: beforeValue, to: afterValue };
    }
  }

  return changes;
}

/**
 * Generates a human-readable summary of changes.
 */
function summarizeChanges(changes: Record<string, unknown>): string {
  const fields = Object.keys(changes);
  if (fields.length === 0) return 'No changes';
  if (fields.length === 1) return `Modified: ${fields[0]}`;
  return `Modified ${fields.length} field(s): ${fields.slice(0, 3).join(', ')}${fields.length > 3 ? '...' : ''}`;
}

/**
 * Audit log entry with metadata and operation details.
 */
interface AuditLogContext {
  assetId: string;
  operation: OperationType;
  before?: AssetMetadata;
  after?: AssetMetadata;
  error?: Error;
}

class AuditLogger {
  private logs: Map<string, AuditLogEntry[]> = new Map();

  /**
   * Log a metadata operation with result.
   */
  logOperation(context: AuditLogContext): AuditLogEntry {
    const changes = captureChanges(context.before || null, context.after || null);

    let resultStatus: ResultStatus = 'success';
    let resultMessage: string | undefined;

    if (context.error) {
      const errorMessage = context.error.message || String(context.error);
      // Classify error types
      if (errorMessage.includes('not found') || errorMessage.includes('Asset not found')) {
        resultStatus = 'not_found';
      } else if (errorMessage.includes('validation') || errorMessage.includes('Cannot mutate')) {
        resultStatus = 'validation_error';
      } else if (errorMessage.includes('conflict') || errorMessage.includes('ETag')) {
        resultStatus = 'conflict';
      } else {
        // Default to validation_error for unknown errors (generic errors during operations)
        resultStatus = 'validation_error';
      }
      resultMessage = errorMessage;
    }

    const entry: AuditLogEntry = {
      id: this.generateId(),
      assetId: context.assetId,
      operation: context.operation,
      timestamp: new Date().toISOString(),
      changes,
      resultStatus,
      resultMessage,
    };

    // Validate entry against schema
    const validatedEntry = AuditLogEntrySchema.parse(entry);

    // Store in memory (Phase 2c) - will be persisted to backend in Phase 2d
    if (!this.logs.has(context.assetId)) {
      this.logs.set(context.assetId, []);
    }
    this.logs.get(context.assetId)?.push(validatedEntry);

    return validatedEntry;
  }

  /**
   * Retrieve audit trail for an asset.
   */
  getAuditTrail(assetId: string, limit: number = 50): AuditLogEntry[] {
    const entries = this.logs.get(assetId) || [];
    return entries.slice(-limit);
  }

  /**
   * Get all audit entries (for reporting, Phase 2d will add filtering).
   */
  getAllEntries(): AuditLogEntry[] {
    const all: AuditLogEntry[] = [];
    for (const entries of this.logs.values()) {
      all.push(...entries);
    }
    return all.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  /**
   * Clear logs (testing only).
   */
  clear(): void {
    this.logs.clear();
  }

  /**
   * Generate RFC4122 v4 UUID.
   */
  private generateId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}

export const auditLogger = new AuditLogger();

/**
 * Summary statistics for audit trail analysis.
 */
export function getAuditStats(entries: AuditLogEntry[]): {
  totalOperations: number;
  byOperation: Record<OperationType, number>;
  byResult: Record<ResultStatus, number>;
  successRate: number;
} {
  const stats = {
    totalOperations: entries.length,
    byOperation: { create: 0, read: 0, update: 0, retire: 0 },
    byResult: { success: 0, validation_error: 0, not_found: 0, conflict: 0 },
    successRate: 0,
  };

  for (const entry of entries) {
    stats.byOperation[entry.operation]++;
    stats.byResult[entry.resultStatus]++;
  }

  stats.successRate = entries.length > 0 ? stats.byResult.success / entries.length : 0;

  return stats;
}
