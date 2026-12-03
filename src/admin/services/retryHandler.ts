/**
 * Retry handler with exponential backoff and circuit breaker.
 * Provides resilient execution of operations with configurable retry strategies.
 */

import {
  ErrorType,
  CircuitBreakerState,
  CircuitBreakerConfig,
  RetryConfig,
  RetryState,
  classifyError,
  ClassifiedError,
} from '../types/errors';

/**
 * Default retry configuration.
 */
const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxRetries: 3,
  initialDelayMs: 100,
  maxDelayMs: 10000,
  backoffMultiplier: 2,
  jitterFraction: 0.1,
};

/**
 * Default circuit breaker configuration.
 */
const DEFAULT_CIRCUIT_BREAKER_CONFIG: CircuitBreakerConfig = {
  failureThreshold: 5,
  successThreshold: 2,
  timeout: 60000, // 60 seconds
};

/**
 * Retry handler with exponential backoff.
 */
export class RetryHandler {
  private config: RetryConfig;

  constructor(config: Partial<RetryConfig> = {}) {
    this.config = { ...DEFAULT_RETRY_CONFIG, ...config };
  }

  /**
   * Calculate delay for exponential backoff with jitter.
   */
  private calculateDelay(attempt: number): number {
    const exponentialDelay = Math.min(
      this.config.initialDelayMs * Math.pow(this.config.backoffMultiplier, attempt - 1),
      this.config.maxDelayMs,
    );

    // Add jitter (±10% by default)
    const jitter = exponentialDelay * this.config.jitterFraction * (Math.random() * 2 - 1);
    return Math.max(0, exponentialDelay + jitter);
  }

  /**
   * Wait for specified milliseconds.
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Execute a function with retry logic.
   */
  async execute<T>(
    operation: (attempt: number) => Promise<T>,
    operationName: string = 'unknown',
  ): Promise<{ success: boolean; data?: T; error?: ClassifiedError; retryCount: number }> {
    let lastError: ClassifiedError | undefined;
    let attempt = 0;

    for (attempt = 1; attempt <= this.config.maxRetries + 1; attempt++) {
      try {
        const result = await operation(attempt);
        return { success: true, data: result, retryCount: attempt - 1 };
      } catch (err) {
        lastError = classifyError(err, operationName);

        // If not transient, fail immediately
        if (!lastError.isTransient) {
          return { success: false, error: lastError, retryCount: attempt - 1 };
        }

        // If this was the last attempt, fail
        if (attempt >= this.config.maxRetries + 1) {
          return { success: false, error: lastError, retryCount: attempt - 1 };
        }

        // Wait before retrying
        const delay = this.calculateDelay(attempt);
        await this.sleep(delay);
      }
    }

    return { success: false, error: lastError, retryCount: attempt - 1 };
  }
}

/**
 * Circuit breaker pattern for preventing cascading failures.
 */
export class CircuitBreaker {
  private state: CircuitBreakerState = CircuitBreakerState.CLOSED;
  private failureCount: number = 0;
  private successCount: number = 0;
  private lastFailureTime?: number;
  private config: CircuitBreakerConfig;

  constructor(config: Partial<CircuitBreakerConfig> = {}) {
    this.config = { ...DEFAULT_CIRCUIT_BREAKER_CONFIG, ...config };
  }

  /**
   * Get current circuit breaker state.
   */
  getState(): CircuitBreakerState {
    // If in OPEN state and timeout has passed, transition to HALF_OPEN
    if (this.state === CircuitBreakerState.OPEN && this.lastFailureTime) {
      const timeSinceFailure = Date.now() - this.lastFailureTime;
      if (timeSinceFailure > this.config.timeout) {
        this.state = CircuitBreakerState.HALF_OPEN;
        this.successCount = 0; // Reset success count
      }
    }

    return this.state;
  }

  /**
   * Record a successful operation.
   */
  recordSuccess(): void {
    this.failureCount = 0;

    if (this.state === CircuitBreakerState.HALF_OPEN) {
      this.successCount++;
      if (this.successCount >= this.config.successThreshold) {
        this.state = CircuitBreakerState.CLOSED;
        this.successCount = 0;
      }
    }
  }

  /**
   * Record a failed operation.
   */
  recordFailure(): void {
    this.failureCount++;
    this.lastFailureTime = Date.now();

    if (this.failureCount >= this.config.failureThreshold) {
      this.state = CircuitBreakerState.OPEN;
    } else if (this.state === CircuitBreakerState.HALF_OPEN) {
      // If HALF_OPEN and fails, go back to OPEN
      this.state = CircuitBreakerState.OPEN;
    }
  }

  /**
   * Check if operation should be allowed.
   */
  isAllowed(): boolean {
    const currentState = this.getState();
    return currentState !== CircuitBreakerState.OPEN;
  }

  /**
   * Reset circuit breaker to CLOSED state.
   */
  reset(): void {
    this.state = CircuitBreakerState.CLOSED;
    this.failureCount = 0;
    this.successCount = 0;
    this.lastFailureTime = undefined;
  }

  /**
   * Execute operation with circuit breaker protection.
   */
  async execute<T>(
    operation: () => Promise<T>,
  ): Promise<{ success: boolean; data?: T; error?: ClassifiedError; circuitOpen?: boolean }> {
    // Check if circuit is open
    if (!this.isAllowed()) {
      const error = classifyError(
        new Error('Circuit breaker is open. Service is temporarily unavailable.'),
        'circuit-breaker',
      );
      return {
        success: false,
        error,
        circuitOpen: true,
      };
    }

    try {
      const result = await operation();
      this.recordSuccess();
      return { success: true, data: result };
    } catch (err) {
      this.recordFailure();
      const error = classifyError(err, 'circuit-breaker');
      return { success: false, error };
    }
  }
}

/**
 * Combined retry + circuit breaker executor.
 */
export class ResilientExecutor {
  private retryHandler: RetryHandler;
  private circuitBreaker: CircuitBreaker;

  constructor(
    retryConfig: Partial<RetryConfig> = {},
    cbConfig: Partial<CircuitBreakerConfig> = {},
  ) {
    this.retryHandler = new RetryHandler(retryConfig);
    this.circuitBreaker = new CircuitBreaker(cbConfig);
  }

  /**
   * Execute operation with retry + circuit breaker.
   */
  async execute<T>(
    operation: (attempt: number) => Promise<T>,
    operationName: string = 'unknown',
  ): Promise<{
    success: boolean;
    data?: T;
    error?: ClassifiedError;
    retryCount: number;
    circuitOpen?: boolean;
  }> {
    // Check circuit breaker first
    if (!this.circuitBreaker.isAllowed()) {
      return {
        success: false,
        error: classifyError(new Error('Circuit breaker open'), operationName),
        retryCount: 0,
        circuitOpen: true,
      };
    }

    // Execute with retry
    const result = await this.retryHandler.execute(operation, operationName);

    // Update circuit breaker based on result
    if (result.success) {
      this.circuitBreaker.recordSuccess();
    } else {
      this.circuitBreaker.recordFailure();
    }

    return {
      ...result,
      circuitOpen: false,
    };
  }

  /**
   * Reset circuit breaker (for testing or manual recovery).
   */
  resetCircuitBreaker(): void {
    this.circuitBreaker.reset();
  }

  /**
   * Get circuit breaker state (for monitoring).
   */
  getCircuitBreakerState(): CircuitBreakerState {
    return this.circuitBreaker.getState();
  }
}

/**
 * Singleton instance for global use.
 */
export const globalResilientExecutor = new ResilientExecutor();
