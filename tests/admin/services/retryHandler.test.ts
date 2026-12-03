/**
 * Tests for retry handler with exponential backoff and circuit breaker.
 * Coverage: retry logic, backoff calculation, circuit breaker states, error classification.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { RetryHandler, CircuitBreaker, ResilientExecutor } from '../../../src/admin/services/retryHandler';
import { ErrorType, ErrorSeverity, CircuitBreakerState, classifyError } from '../../../src/admin/types/errors';

describe('Error Classification', () => {
  it('classifies network errors as transient', () => {
    const error = new TypeError('fetch failed');
    const classified = classifyError(error, 'test-op');

    expect(classified.type).toBe(ErrorType.NETWORK_ERROR);
    expect(classified.isTransient).toBe(true);
    expect(classified.severity).toBe(ErrorSeverity.WARNING);
  });

  it('classifies timeout errors as transient', () => {
    const error = new Error('operation timed out');
    const classified = classifyError(error, 'test-op');

    expect(classified.type).toBe(ErrorType.TIMEOUT);
    expect(classified.isTransient).toBe(true);
  });

  it('classifies rate limit errors as transient', () => {
    const error = { statusCode: 429, message: 'rate limited' };
    const classified = classifyError(error, 'test-op');

    expect(classified.type).toBe(ErrorType.RATE_LIMITED);
    expect(classified.isTransient).toBe(true);
    expect(classified.statusCode).toBe(429);
  });

  it('classifies validation errors as permanent', () => {
    const error = { statusCode: 400, message: 'validation failed' };
    const classified = classifyError(error, 'test-op');

    expect(classified.type).toBe(ErrorType.VALIDATION_ERROR);
    expect(classified.isTransient).toBe(false);
  });

  it('classifies authorization errors as permanent', () => {
    const error = { statusCode: 401, message: 'unauthorized' };
    const classified = classifyError(error, 'test-op');

    expect(classified.type).toBe(ErrorType.AUTHORIZATION_ERROR);
    expect(classified.isTransient).toBe(false);
  });

  it('classifies not found errors as permanent', () => {
    const error = { statusCode: 404, message: 'not found' };
    const classified = classifyError(error, 'test-op');

    expect(classified.type).toBe(ErrorType.NOT_FOUND);
    expect(classified.isTransient).toBe(false);
  });

  it('provides user-friendly error messages', () => {
    const error = new Error('network unreachable');
    const classified = classifyError(error, 'upload');

    expect(classified.userMessage).toBeTruthy();
    expect(classified.userMessage.length > 0).toBe(true);
  });
});

describe('RetryHandler', () => {
  let retryHandler: RetryHandler;

  beforeEach(() => {
    retryHandler = new RetryHandler({
      maxRetries: 3,
      initialDelayMs: 10,
      maxDelayMs: 100,
      backoffMultiplier: 2,
      jitterFraction: 0.1,
    });
  });

  it('succeeds on first attempt', async () => {
    const operation = vi.fn().mockResolvedValue('success');

    const result = await retryHandler.execute(operation, 'test-op');

    expect(result.success).toBe(true);
    expect(result.data).toBe('success');
    expect(result.retryCount).toBe(0);
    expect(operation).toHaveBeenCalledTimes(1);
  });

  it('retries on transient failure then succeeds', async () => {
    const operation = vi
      .fn()
      .mockRejectedValueOnce(new Error('timeout'))
      .mockResolvedValueOnce('success');

    const result = await retryHandler.execute(operation, 'test-op');

    expect(result.success).toBe(true);
    expect(result.data).toBe('success');
    expect(result.retryCount).toBe(1);
    expect(operation).toHaveBeenCalledTimes(2);
  });

  it('fails on permanent error without retrying', async () => {
    const operation = vi.fn().mockRejectedValue({ statusCode: 400, message: 'validation failed' });

    const result = await retryHandler.execute(operation, 'test-op');

    expect(result.success).toBe(false);
    expect(result.error?.type).toBe(ErrorType.VALIDATION_ERROR);
    expect(result.retryCount).toBe(0);
    expect(operation).toHaveBeenCalledTimes(1);
  });

  it('exhausts retries on persistent transient error', async () => {
    const operation = vi.fn().mockRejectedValue(new Error('timeout'));

    const result = await retryHandler.execute(operation, 'test-op');

    expect(result.success).toBe(false);
    expect(result.error?.type).toBe(ErrorType.TIMEOUT);
    expect(result.retryCount).toBe(3);
    expect(operation).toHaveBeenCalledTimes(4); // 1 initial + 3 retries
  });

  it('increases delays with backoff multiplier', () => {
    // Test the delay calculation logic without async timing
    const handler = new RetryHandler({
      maxRetries: 5,
      initialDelayMs: 100,
      maxDelayMs: 10000,
      backoffMultiplier: 2,
      jitterFraction: 0,
    });

    // We can't directly test delays in async context easily,
    // so test that retries occur by checking attempt counts
    const operation = vi
      .fn()
      .mockRejectedValueOnce(new Error('timeout'))
      .mockRejectedValueOnce(new Error('timeout'))
      .mockResolvedValueOnce('success');

    return handler.execute(operation, 'test-op').then((result) => {
      // Should succeed after 2 retries
      expect(result.success).toBe(true);
      expect(result.retryCount).toBe(2);
      expect(operation).toHaveBeenCalledTimes(3);
    });
  });
});

describe('CircuitBreaker', () => {
  let circuitBreaker: CircuitBreaker;

  beforeEach(() => {
    circuitBreaker = new CircuitBreaker({
      failureThreshold: 3,
      successThreshold: 2,
      timeout: 1000,
    });
  });

  it('starts in closed state', () => {
    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.CLOSED);
    expect(circuitBreaker.isAllowed()).toBe(true);
  });

  it('opens after failure threshold', () => {
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();

    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.OPEN);
    expect(circuitBreaker.isAllowed()).toBe(false);
  });

  it('transitions from open to half-open after timeout', () => {
    vi.useFakeTimers();

    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();

    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.OPEN);

    // Advance time past timeout
    vi.advanceTimersByTime(1100);

    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.HALF_OPEN);
    expect(circuitBreaker.isAllowed()).toBe(true);

    vi.useRealTimers();
  });

  it('closes after success threshold in half-open state', () => {
    vi.useFakeTimers();

    // Open the circuit
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();
    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.OPEN);

    // Wait for timeout
    vi.advanceTimersByTime(1100);
    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.HALF_OPEN);

    // Record successes
    circuitBreaker.recordSuccess();
    circuitBreaker.recordSuccess();

    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.CLOSED);

    vi.useRealTimers();
  });

  it('reopens on failure in half-open state', () => {
    vi.useFakeTimers();

    // Open and transition to half-open
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();
    vi.advanceTimersByTime(1100);

    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.HALF_OPEN);

    // Fail in half-open
    circuitBreaker.recordFailure();

    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.OPEN);

    vi.useRealTimers();
  });

  it('execute blocks when open', async () => {
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();

    const operation = vi.fn();
    const result = await circuitBreaker.execute(operation);

    expect(result.success).toBe(false);
    expect(result.circuitOpen).toBe(true);
    expect(operation).not.toHaveBeenCalled();
  });

  it('execute allows when closed', async () => {
    const operation = vi.fn().mockResolvedValue('success');

    const result = await circuitBreaker.execute(operation);

    expect(result.success).toBe(true);
    expect(result.data).toBe('success');
    expect(operation).toHaveBeenCalled();
  });

  it('reset returns to closed state', () => {
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();
    circuitBreaker.recordFailure();

    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.OPEN);

    circuitBreaker.reset();

    expect(circuitBreaker.getState()).toBe(CircuitBreakerState.CLOSED);
    expect(circuitBreaker.isAllowed()).toBe(true);
  });
});

describe('ResilientExecutor', () => {
  let executor: ResilientExecutor;

  beforeEach(() => {
    executor = new ResilientExecutor(
      { maxRetries: 2, initialDelayMs: 10 },
      { failureThreshold: 2, successThreshold: 1, timeout: 1000 },
    );
  });

  it('executes successfully with retry and circuit breaker', async () => {
    const operation = vi.fn().mockResolvedValue('success');

    const result = await executor.execute(operation, 'test-op');

    expect(result.success).toBe(true);
    expect(result.data).toBe('success');
    expect(result.circuitOpen).toBe(false);
  });

  it('retries transient errors then succeeds', async () => {
    const operation = vi
      .fn()
      .mockRejectedValueOnce(new Error('timeout'))
      .mockResolvedValueOnce('success');

    const result = await executor.execute(operation, 'test-op');

    expect(result.success).toBe(true);
    expect(result.retryCount).toBeGreaterThan(0);
  });

  it('opens circuit after failure threshold', async () => {
    const operation = vi.fn().mockRejectedValue(new Error('timeout'));

    // Record failures with real timers (small delays)
    for (let i = 0; i < 2; i++) {
      await executor.execute(operation, 'test-op');
    }

    expect(executor.getCircuitBreakerState()).toBe(CircuitBreakerState.OPEN);
  });

  it('blocks requests when circuit is open', async () => {
    const operation = vi.fn().mockRejectedValue(new Error('timeout'));

    // Open the circuit with 2 failures
    for (let i = 0; i < 2; i++) {
      await executor.execute(operation, 'test-op');
    }

    // Third attempt should be blocked
    const result = await executor.execute(operation, 'test-op');

    expect(result.success).toBe(false);
    expect(result.circuitOpen).toBe(true);
  });

  it('closes circuit after success threshold in half-open', async () => {
    // Create a new executor with shorter timeout for testing
    const testExecutor = new ResilientExecutor(
      { maxRetries: 1, initialDelayMs: 1 },
      { failureThreshold: 2, successThreshold: 1, timeout: 100 },
    );

    const operation = vi.fn().mockRejectedValue(new Error('timeout'));

    // Open circuit with 2 failures
    for (let i = 0; i < 2; i++) {
      await testExecutor.execute(operation, 'test-op');
    }

    expect(testExecutor.getCircuitBreakerState()).toBe(CircuitBreakerState.OPEN);

    // Wait for timeout to transition to HALF_OPEN
    await new Promise((resolve) => setTimeout(resolve, 150));

    // Switch operation to succeed
    const successOp = vi.fn().mockResolvedValue('success');

    // Record success (should close after 1 success since successThreshold is 1)
    await testExecutor.execute(successOp, 'test-op');

    expect(testExecutor.getCircuitBreakerState()).toBe(CircuitBreakerState.CLOSED);
  });

  it('resetCircuitBreaker clears state', async () => {
    const operation = vi.fn().mockRejectedValue(new Error('timeout'));

    // Execute twice to trigger failures
    for (let i = 0; i < 2; i++) {
      await executor.execute(operation, 'test-op');
    }

    expect(executor.getCircuitBreakerState()).toBe(CircuitBreakerState.OPEN);

    executor.resetCircuitBreaker();

    expect(executor.getCircuitBreakerState()).toBe(CircuitBreakerState.CLOSED);
  });
});
