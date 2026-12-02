/**
 * Error logging service for tracking and debugging failures.
 * Captures error context, stack traces, and retry information.
 */

import { v4 as uuidv4 } from 'uuid';
import { ErrorLogEntry, ErrorLogEntrySchema, ErrorType, ErrorSeverity, CircuitBreakerState } from '../types/errors';

/**
 * Error logger for structured error tracking.
 */
export class ErrorLogger {
  private logs: Map<string, ErrorLogEntry> = new Map();
  private maxLogsPerOperation: number = 100;

  /**
   * Log an error with full context.
   */
  logError(params: {
    operation: string;
    errorType: ErrorType;
    severity: ErrorSeverity;
    message: string;
    userMessage: string;
    statusCode?: number;
    context?: Record<string, any>;
    stackTrace?: string;
    retryCount?: number;
    circuitBreakerState?: CircuitBreakerState;
  }): ErrorLogEntry {
    const entry: ErrorLogEntry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      operation: params.operation,
      errorType: params.errorType,
      severity: params.severity,
      message: params.message,
      userMessage: params.userMessage,
      statusCode: params.statusCode,
      context: params.context || {},
      stackTrace: params.stackTrace || '',
      retryCount: params.retryCount || 0,
      circuitBreakerState: params.circuitBreakerState,
    };

    // Validate entry
    const validated = ErrorLogEntrySchema.parse(entry);

    // Store log (with LRU-like eviction by operation)
    const operationLogs = Array.from(this.logs.entries())
      .filter(([_, log]) => log.operation === params.operation)
      .sort((a, b) => {
        const timeA = new Date(a[1].timestamp).getTime();
        const timeB = new Date(b[1].timestamp).getTime();
        return timeA - timeB; // Oldest first
      });

    // Evict oldest if at limit (before adding new one)
    if (operationLogs.length >= this.maxLogsPerOperation) {
      const toEvict = operationLogs[0];
      this.logs.delete(toEvict[0]);
    }

    this.logs.set(`${validated.id}:${params.operation}`, validated);

    // Console log critical/error severity
    if (params.severity === ErrorSeverity.CRITICAL || params.severity === ErrorSeverity.ERROR) {
      console.error(`[${params.operation}] ${params.message}`, {
        errorType: params.errorType,
        statusCode: params.statusCode,
        context: params.context,
      });
    } else if (params.severity === ErrorSeverity.WARNING) {
      console.warn(`[${params.operation}] ${params.message}`, {
        errorType: params.errorType,
        context: params.context,
      });
    }

    return validated;
  }

  /**
   * Get all logs for an operation.
   */
  getOperationLogs(operation: string): ErrorLogEntry[] {
    return Array.from(this.logs.values())
      .filter((log) => log.operation === operation)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  /**
   * Get logs by error type.
   */
  getErrorTypeLogs(errorType: ErrorType): ErrorLogEntry[] {
    return Array.from(this.logs.values())
      .filter((log) => log.errorType === errorType)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  /**
   * Get logs by severity.
   */
  getSeverityLogs(severity: ErrorSeverity): ErrorLogEntry[] {
    return Array.from(this.logs.values())
      .filter((log) => log.severity === severity)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  /**
   * Get recent logs (last N).
   */
  getRecentLogs(limit: number = 50): ErrorLogEntry[] {
    return Array.from(this.logs.values())
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  /**
   * Get error statistics.
   */
  getStatistics(): {
    totalErrors: number;
    errorsByType: Record<string, number>;
    errorsBySeverity: Record<string, number>;
    errorsByOperation: Record<string, number>;
  } {
    const logs = Array.from(this.logs.values());

    return {
      totalErrors: logs.length,
      errorsByType: logs.reduce(
        (acc, log) => {
          acc[log.errorType] = (acc[log.errorType] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      ),
      errorsBySeverity: logs.reduce(
        (acc, log) => {
          acc[log.severity] = (acc[log.severity] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      ),
      errorsByOperation: logs.reduce(
        (acc, log) => {
          acc[log.operation] = (acc[log.operation] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      ),
    };
  }

  /**
   * Clear all logs.
   */
  clear(): void {
    this.logs.clear();
  }

  /**
   * Clear logs for specific operation.
   */
  clearOperation(operation: string): void {
    for (const [key] of this.logs) {
      if (key.includes(operation)) {
        this.logs.delete(key);
      }
    }
  }

  /**
   * Export logs as JSON (for debugging/reporting).
   */
  exportLogs(): {
    exportedAt: string;
    totalLogs: number;
    logs: ErrorLogEntry[];
  } {
    return {
      exportedAt: new Date().toISOString(),
      totalLogs: this.logs.size,
      logs: Array.from(this.logs.values()).sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      ),
    };
  }
}

/**
 * Singleton instance for global error logging.
 */
export const globalErrorLogger = new ErrorLogger();
