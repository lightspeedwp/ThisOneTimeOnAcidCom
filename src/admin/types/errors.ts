/**
 * Error classification and handling types.
 * Defines transient vs permanent errors, retry strategies, and user-facing messages.
 */

import { z } from 'zod';

/**
 * Error classification: transient vs permanent.
 * Transient errors are retryable (network, timeout).
 * Permanent errors fail fast (validation, auth, not found).
 */
export enum ErrorType {
  // Transient errors (retryable)
  NETWORK_ERROR = 'NETWORK_ERROR',
  TIMEOUT = 'TIMEOUT',
  RATE_LIMITED = 'RATE_LIMITED',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',

  // Permanent errors (fail fast)
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  AUTHORIZATION_ERROR = 'AUTHORIZATION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
}

/**
 * Error severity levels for logging and monitoring.
 */
export enum ErrorSeverity {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
  CRITICAL = 'CRITICAL',
}

/**
 * Classified error with retry information.
 */
export interface ClassifiedError {
  type: ErrorType;
  severity: ErrorSeverity;
  message: string;
  userMessage: string;
  isTransient: boolean;
  statusCode?: number;
  originalError?: Error;
  context?: Record<string, any>;
}

/**
 * Retry configuration.
 */
export interface RetryConfig {
  maxRetries: number;
  initialDelayMs: number;
  maxDelayMs: number;
  backoffMultiplier: number;
  jitterFraction: number;
}

/**
 * Retry state for tracking attempts.
 */
export interface RetryState {
  attempt: number;
  totalRetries: number;
  lastError?: Error;
  nextDelayMs: number;
}

/**
 * Circuit breaker state.
 */
export enum CircuitBreakerState {
  CLOSED = 'CLOSED',
  OPEN = 'OPEN',
  HALF_OPEN = 'HALF_OPEN',
}

/**
 * Circuit breaker configuration.
 */
export interface CircuitBreakerConfig {
  failureThreshold: number;
  successThreshold: number;
  timeout: number;
}

/**
 * Operation result with error tracking.
 */
export const OperationResultSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z
    .object({
      type: z.nativeEnum(ErrorType),
      message: z.string(),
      userMessage: z.string(),
      statusCode: z.number().optional(),
      context: z.record(z.any()).optional(),
    })
    .optional(),
  metadata: z
    .object({
      retryCount: z.number().default(0),
      duration: z.number(),
      timestamp: z.string().datetime(),
    })
    .optional(),
});

export type OperationResult = z.infer<typeof OperationResultSchema>;

/**
 * Error log entry for tracking and debugging.
 */
export const ErrorLogEntrySchema = z.object({
  id: z.string().uuid(),
  timestamp: z.string().datetime(),
  operation: z.string(),
  errorType: z.nativeEnum(ErrorType),
  severity: z.nativeEnum(ErrorSeverity),
  message: z.string(),
  userMessage: z.string(),
  statusCode: z.number().optional(),
  context: z.record(z.any()),
  stackTrace: z.string(),
  retryCount: z.number(),
  circuitBreakerState: z.nativeEnum(CircuitBreakerState).optional(),
});

export type ErrorLogEntry = z.infer<typeof ErrorLogEntrySchema>;

/**
 * Classify an error as transient or permanent.
 */
export function classifyError(error: Error | any, operation?: string): ClassifiedError {
  // Network errors (transient)
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return {
      type: ErrorType.NETWORK_ERROR,
      severity: ErrorSeverity.WARNING,
      message: `Network error during ${operation || 'operation'}: ${error.message}`,
      userMessage: 'Network connection failed. Please try again.',
      isTransient: true,
      originalError: error,
      context: { operation },
    };
  }

  // Timeout errors (transient)
  if (error instanceof Error && (error.message.includes('timeout') || error.message.includes('timed out'))) {
    return {
      type: ErrorType.TIMEOUT,
      severity: ErrorSeverity.WARNING,
      message: `Operation timeout: ${error.message}`,
      userMessage: 'Operation took too long. Please try again.',
      isTransient: true,
      originalError: error,
      context: { operation },
    };
  }

  // Rate limit errors (transient)
  if (error.statusCode === 429 || error.message.includes('rate limit')) {
    return {
      type: ErrorType.RATE_LIMITED,
      severity: ErrorSeverity.INFO,
      message: 'Rate limit exceeded',
      userMessage: 'Too many requests. Please wait a moment and try again.',
      isTransient: true,
      statusCode: 429,
      originalError: error,
      context: { operation },
    };
  }

  // Service unavailable (transient)
  if (error.statusCode === 503 || error.statusCode === 502 || error.statusCode === 500) {
    if (error.statusCode === 500) {
      return {
        type: ErrorType.INTERNAL_ERROR,
        severity: ErrorSeverity.ERROR,
        message: `Internal server error: ${error.message}`,
        userMessage: 'An internal error occurred. Please try again later.',
        isTransient: false,
        statusCode: 500,
        originalError: error,
        context: { operation },
      };
    }
    return {
      type: ErrorType.SERVICE_UNAVAILABLE,
      severity: ErrorSeverity.WARNING,
      message: `Service unavailable (${error.statusCode})`,
      userMessage: 'Service is temporarily unavailable. Please try again later.',
      isTransient: true,
      statusCode: error.statusCode,
      originalError: error,
      context: { operation },
    };
  }

  // Validation errors (permanent)
  if (error.statusCode === 400 || error.message.includes('validation')) {
    return {
      type: ErrorType.VALIDATION_ERROR,
      severity: ErrorSeverity.WARNING,
      message: `Validation error: ${error.message}`,
      userMessage: 'Invalid input. Please check your data and try again.',
      isTransient: false,
      statusCode: 400,
      originalError: error,
      context: { operation },
    };
  }

  // Authorization errors (permanent)
  if (error.statusCode === 401 || error.statusCode === 403) {
    return {
      type: ErrorType.AUTHORIZATION_ERROR,
      severity: ErrorSeverity.WARNING,
      message: `Authorization failed: ${error.message}`,
      userMessage: error.statusCode === 401 ? 'Authentication required.' : 'Permission denied.',
      isTransient: false,
      statusCode: error.statusCode,
      originalError: error,
      context: { operation },
    };
  }

  // Not found (permanent)
  if (error.statusCode === 404) {
    return {
      type: ErrorType.NOT_FOUND,
      severity: ErrorSeverity.INFO,
      message: `Resource not found`,
      userMessage: 'The requested resource was not found.',
      isTransient: false,
      statusCode: 404,
      originalError: error,
      context: { operation },
    };
  }

  // Conflict (permanent)
  if (error.statusCode === 409) {
    return {
      type: ErrorType.CONFLICT,
      severity: ErrorSeverity.WARNING,
      message: `Conflict: ${error.message}`,
      userMessage: 'The operation conflicts with existing data. Please refresh and try again.',
      isTransient: false,
      statusCode: 409,
      originalError: error,
      context: { operation },
    };
  }

  // Default: unknown internal error
  return {
    type: ErrorType.INTERNAL_ERROR,
    severity: ErrorSeverity.ERROR,
    message: `Unknown error: ${error.message || String(error)}`,
    userMessage: 'An unexpected error occurred. Please try again.',
    isTransient: false,
    originalError: error instanceof Error ? error : new Error(String(error)),
    context: { operation },
  };
}
