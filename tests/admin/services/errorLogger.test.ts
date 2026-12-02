/**
 * Tests for error logger.
 * Coverage: logging, retrieval, statistics, export.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ErrorLogger } from '../../../src/admin/services/errorLogger';
import { ErrorType, ErrorSeverity, CircuitBreakerState } from '../../../src/admin/types/errors';

describe('ErrorLogger', () => {
  let logger: ErrorLogger;

  beforeEach(() => {
    logger = new ErrorLogger();
    vi.clearAllMocks();
  });

  it('logs error with full context', () => {
    const entry = logger.logError({
      operation: 'upload',
      errorType: ErrorType.NETWORK_ERROR,
      severity: ErrorSeverity.WARNING,
      message: 'Connection timeout',
      userMessage: 'Please try again.',
      statusCode: undefined,
      context: { assetId: 'abc123' },
      retryCount: 1,
    });

    expect(entry.id).toBeTruthy();
    expect(entry.timestamp).toBeTruthy();
    expect(entry.operation).toBe('upload');
    expect(entry.errorType).toBe(ErrorType.NETWORK_ERROR);
    expect(entry.message).toBe('Connection timeout');
    expect(entry.context.assetId).toBe('abc123');
    expect(entry.retryCount).toBe(1);
  });

  it('retrieves logs by operation', () => {
    logger.logError({
      operation: 'upload',
      errorType: ErrorType.NETWORK_ERROR,
      severity: ErrorSeverity.WARNING,
      message: 'Error 1',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'download',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Error 2',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'upload',
      errorType: ErrorType.VALIDATION_ERROR,
      severity: ErrorSeverity.WARNING,
      message: 'Error 3',
      userMessage: 'Invalid data',
    });

    const uploadLogs = logger.getOperationLogs('upload');

    expect(uploadLogs).toHaveLength(2);
    expect(uploadLogs[0].operation).toBe('upload');
    expect(uploadLogs.every((log) => log.operation === 'upload')).toBe(true);
  });

  it('retrieves logs by error type', () => {
    logger.logError({
      operation: 'op1',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Error 1',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'op2',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Error 2',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'op3',
      errorType: ErrorType.NETWORK_ERROR,
      severity: ErrorSeverity.WARNING,
      message: 'Error 3',
      userMessage: 'Try again',
    });

    const timeoutLogs = logger.getErrorTypeLogs(ErrorType.TIMEOUT);

    expect(timeoutLogs).toHaveLength(2);
    expect(timeoutLogs.every((log) => log.errorType === ErrorType.TIMEOUT)).toBe(true);
  });

  it('retrieves logs by severity', () => {
    logger.logError({
      operation: 'op1',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.ERROR,
      message: 'Error 1',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'op2',
      errorType: ErrorType.NETWORK_ERROR,
      severity: ErrorSeverity.WARNING,
      message: 'Error 2',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'op3',
      errorType: ErrorType.VALIDATION_ERROR,
      severity: ErrorSeverity.ERROR,
      message: 'Error 3',
      userMessage: 'Invalid data',
    });

    const errorLogs = logger.getSeverityLogs(ErrorSeverity.ERROR);

    expect(errorLogs).toHaveLength(2);
    expect(errorLogs.every((log) => log.severity === ErrorSeverity.ERROR)).toBe(true);
  });

  it('retrieves recent logs', () => {
    // Log many errors
    for (let i = 0; i < 10; i++) {
      logger.logError({
        operation: `op${i}`,
        errorType: ErrorType.TIMEOUT,
        severity: ErrorSeverity.WARNING,
        message: `Error ${i}`,
        userMessage: 'Try again',
      });
    }

    const recent = logger.getRecentLogs(5);

    expect(recent).toHaveLength(5);
    // Should be in reverse chronological order
    for (let i = 0; i < 4; i++) {
      const time1 = new Date(recent[i].timestamp).getTime();
      const time2 = new Date(recent[i + 1].timestamp).getTime();
      expect(time1).toBeGreaterThanOrEqual(time2);
    }
  });

  it('calculates error statistics', () => {
    logger.logError({
      operation: 'upload',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Error 1',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'upload',
      errorType: ErrorType.NETWORK_ERROR,
      severity: ErrorSeverity.WARNING,
      message: 'Error 2',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'download',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.ERROR,
      message: 'Error 3',
      userMessage: 'Try again',
    });

    const stats = logger.getStatistics();

    expect(stats.totalErrors).toBe(3);
    expect(stats.errorsByType[ErrorType.TIMEOUT]).toBe(2);
    expect(stats.errorsByType[ErrorType.NETWORK_ERROR]).toBe(1);
    expect(stats.errorsBySeverity[ErrorSeverity.WARNING]).toBe(2);
    expect(stats.errorsBySeverity[ErrorSeverity.ERROR]).toBe(1);
    expect(stats.errorsByOperation['upload']).toBe(2);
    expect(stats.errorsByOperation['download']).toBe(1);
  });

  it('enforces max logs per operation', () => {
    // Log many errors for same operation
    for (let i = 0; i < 150; i++) {
      logger.logError({
        operation: 'upload',
        errorType: ErrorType.TIMEOUT,
        severity: ErrorSeverity.WARNING,
        message: `Error ${i}`,
        userMessage: 'Try again',
      });
    }

    const logs = logger.getOperationLogs('upload');

    // Should respect max limit (100 by default)
    expect(logs.length).toBeLessThanOrEqual(100);
  });

  it('clears all logs', () => {
    logger.logError({
      operation: 'op1',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Error 1',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'op2',
      errorType: ErrorType.NETWORK_ERROR,
      severity: ErrorSeverity.WARNING,
      message: 'Error 2',
      userMessage: 'Try again',
    });

    expect(logger.getStatistics().totalErrors).toBe(2);

    logger.clear();

    expect(logger.getStatistics().totalErrors).toBe(0);
    expect(logger.getRecentLogs()).toHaveLength(0);
  });

  it('clears logs for specific operation', () => {
    logger.logError({
      operation: 'upload',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Error 1',
      userMessage: 'Try again',
    });

    logger.logError({
      operation: 'download',
      errorType: ErrorType.NETWORK_ERROR,
      severity: ErrorSeverity.WARNING,
      message: 'Error 2',
      userMessage: 'Try again',
    });

    logger.clearOperation('upload');

    expect(logger.getOperationLogs('upload')).toHaveLength(0);
    expect(logger.getOperationLogs('download')).toHaveLength(1);
  });

  it('exports logs as JSON', () => {
    logger.logError({
      operation: 'op1',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Error 1',
      userMessage: 'Try again',
    });

    const exported = logger.exportLogs();

    expect(exported.exportedAt).toBeTruthy();
    expect(exported.totalLogs).toBe(1);
    expect(exported.logs).toHaveLength(1);
    expect(exported.logs[0].operation).toBe('op1');
  });

  it('logs circuit breaker state', () => {
    const entry = logger.logError({
      operation: 'api-call',
      errorType: ErrorType.SERVICE_UNAVAILABLE,
      severity: ErrorSeverity.WARNING,
      message: 'Service unavailable',
      userMessage: 'Please try again later',
      circuitBreakerState: CircuitBreakerState.OPEN,
    });

    expect(entry.circuitBreakerState).toBe(CircuitBreakerState.OPEN);
  });

  it('sorts logs by timestamp descending', () => {
    logger.logError({
      operation: 'op',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Error 1',
      userMessage: 'Try again',
    });

    // Add slight delay to ensure different timestamps
    const delay = new Promise((resolve) => setTimeout(resolve, 10));
    return delay.then(() => {
      logger.logError({
        operation: 'op',
        errorType: ErrorType.TIMEOUT,
        severity: ErrorSeverity.WARNING,
        message: 'Error 2',
        userMessage: 'Try again',
      });

      const logs = logger.getOperationLogs('op');

      expect(logs.length).toBeGreaterThanOrEqual(2);
      // Most recent should be first
      const time1 = new Date(logs[0].timestamp).getTime();
      const time2 = new Date(logs[1].timestamp).getTime();
      expect(time1).toBeGreaterThanOrEqual(time2);
    });
  });

  it('logs critical errors to console', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    logger.logError({
      operation: 'critical-op',
      errorType: ErrorType.INTERNAL_ERROR,
      severity: ErrorSeverity.CRITICAL,
      message: 'Critical failure',
      userMessage: 'System error',
    });

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('critical-op'),
      expect.any(Object),
    );

    consoleSpy.mockRestore();
  });

  it('logs errors to console', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    logger.logError({
      operation: 'error-op',
      errorType: ErrorType.INTERNAL_ERROR,
      severity: ErrorSeverity.ERROR,
      message: 'Error occurred',
      userMessage: 'Error message',
    });

    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  it('logs warnings to console', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    logger.logError({
      operation: 'warn-op',
      errorType: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: 'Warning occurred',
      userMessage: 'Warning message',
    });

    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});
