# Phase 2c Testing Patterns Guide

**Media Library Asset Management — Test Strategies & Patterns**  
**Date:** 2026-12-02  
**Version:** 1.0.0

---

## Table of Contents

1. [Test Pyramid](#test-pyramid)
2. [Unit Testing Patterns](#unit-testing-patterns)
3. [Integration Testing Patterns](#integration-testing-patterns)
4. [API Contract Testing](#api-contract-testing)
5. [Error Scenario Testing](#error-scenario-testing)
6. [Performance Testing](#performance-testing)
7. [Test Data Management](#test-data-management)
8. [Mocking Strategies](#mocking-strategies)

---

## Test Pyramid

### Distribution

```text
         /\
        /E2E\         5-10% of tests
       /─────\        (Full workflow, real infrastructure)
      /       \
     /Integration\   15-25% of tests
    /───────────\   (Multiple components, mocked external)
   /             \
  /    Unit      \ 65-80% of tests
 /─────────────────\ (Single component, all deps mocked)
```text

### Phase 2c Test Coverage

| Layer | Count | Target | Status |
|-------|-------|--------|--------|
| Unit Tests | 95 | 80+ | ✅ 118% |
| Integration Tests | 20+ | 15+ | ✅ Met |
| E2E Tests | Deferred | Phase 2d | — |
| **Total** | **115+** | **100+** | ✅ **115%** |

---

## Unit Testing Patterns

### Pattern 1: Service Testing with Mocked Dependencies

**File:** `tests/admin/services/mediaGallery.test.ts`

**Structure:**
```typescript
describe('MediaGallery', () => {
  let gallery: MediaGallery;
  let mockStorage: Mock<typeof assetStorage>;

  beforeEach(() => {
    // Setup: Create service with mocked dependencies
    mockStorage = vi.mocked(assetStorage);
    gallery = new MediaGallery(mockStorage);
  });

  afterEach(() => {
    // Cleanup: Clear mocks
    vi.clearAllMocks();
  });

  describe('listAssets', () => {
    it('filters by status', async () => {
      // Arrange
      const mockAssets = [
        { status: 'published' },
        { status: 'draft' }
      ];
      mockStorage.readAssets.mockResolvedValue(mockAssets);

      // Act
      const result = await gallery.listAssets({
        filter: { status: 'published' }
      });

      // Assert
      expect(result).toHaveLength(1);
      expect(result[0].status).toBe('published');
    });

    it('handles empty results', async () => {
      // Arrange
      mockStorage.readAssets.mockResolvedValue([]);

      // Act
      const result = await gallery.listAssets({});

      // Assert
      expect(result).toHaveLength(0);
    });
  });
});
```text

### Pattern 2: Error Classification Testing

**File:** `tests/admin/types/errors.test.ts`

**Structure:**
```typescript
describe('classifyError', () => {
  it('identifies transient network errors', () => {
    // Arrange
    const error = new TypeError('fetch failed');

    // Act
    const classified = classifyError(error, 'upload');

    // Assert
    expect(classified.type).toBe(ErrorType.NETWORK_ERROR);
    expect(classified.isTransient).toBe(true);
    expect(classified.severity).toBe(ErrorSeverity.WARNING);
  });

  it('provides user-friendly messages', () => {
    // Arrange
    const error = new Error('connection timeout');

    // Act
    const classified = classifyError(error, 'download');

    // Assert
    expect(classified.userMessage).toBeTruthy();
    expect(classified.userMessage).not.toContain('Error');
  });
});
```text

### Pattern 3: State Machine Testing (Circuit Breaker)

**File:** `tests/admin/services/retryHandler.test.ts`

**Structure:**
```typescript
describe('CircuitBreaker', () => {
  let breaker: CircuitBreaker;

  beforeEach(() => {
    breaker = new CircuitBreaker({
      failureThreshold: 3,
      successThreshold: 2,
      timeout: 1000
    });
  });

  it('transitions from CLOSED to OPEN', () => {
    // Act: Record 3 failures
    for (let i = 0; i < 3; i++) {
      breaker.recordFailure();
    }

    // Assert: State changed
    expect(breaker.getState()).toBe(CircuitBreakerState.OPEN);
    expect(breaker.isAllowed()).toBe(false);
  });

  it('allows recovery after timeout', async () => {
    // Arrange: Open the breaker
    for (let i = 0; i < 3; i++) {
      breaker.recordFailure();
    }
    expect(breaker.getState()).toBe(CircuitBreakerState.OPEN);

    // Act: Wait for timeout
    await new Promise(resolve => setTimeout(resolve, 1100));

    // Assert: Transitioned to HALF_OPEN
    expect(breaker.getState()).toBe(CircuitBreakerState.HALF_OPEN);
  });
});
```text

### Pattern 4: Audit Log Testing

**File:** `tests/admin/services/auditLog.test.ts`

**Structure:**
```typescript
describe('AuditLog', () => {
  it('captures before/after state', async () => {
    // Arrange
    const before = { caption: 'Old' };
    const after = { caption: 'New' };

    // Act
    await auditLog.log({
      assetId: 'test-id',
      operation: 'UPDATE',
      beforeState: before,
      afterState: after
    });

    // Assert: Changes captured
    const entries = await auditLog.getByAssetId('test-id');
    expect(entries[0].changes).toContain({
      field: 'caption',
      before: 'Old',
      after: 'New'
    });
  });

  it('records operation result', async () => {
    // Arrange
    const operation = 'CREATE';

    // Act
    await auditLog.log({
      assetId: 'test-id',
      operation,
      result: 'success'
    });

    // Assert
    const entry = (await auditLog.getByAssetId('test-id'))[0];
    expect(entry.result).toBe('success');
  });
});
```text

---

## Integration Testing Patterns

### Pattern 1: Multi-Service Workflow

**File:** `tests/admin/services/assetMetadata.integration.test.ts`

**Structure:**
```typescript
describe('AssetMetadata Integration', () => {
  it('creates asset and records audit entry', async () => {
    // Arrange
    const metadata: AssetMetadata = {
      assetId: 'test-123',
      filename: 'photo.jpg',
      caption: 'Test photo',
      // ... other fields
    };

    // Act: Create asset
    const created = await assetMetadata.create(metadata);

    // Assert: Both metadata AND audit log updated
    expect(created.assetId).toBe('test-123');
    
    const auditEntries = await auditLog.getByAssetId('test-123');
    expect(auditEntries).toHaveLength(1);
    expect(auditEntries[0].operation).toBe('CREATE');
  });

  it('updates metadata and invalidates search index', async () => {
    // Arrange: Create and index asset
    const asset = await assetMetadata.create({ ... });
    await searchIndex.indexAsset(asset);

    // Act: Update metadata
    const updated = await assetMetadata.update(asset.assetId, {
      caption: 'New caption'
    });

    // Assert: Search index reflects update
    const searchResults = await searchIndex.search({ query: 'New caption' });
    expect(searchResults.results).toContainEqual(
      expect.objectContaining({ assetId: asset.assetId })
    );
  });
});
```text

### Pattern 2: Retry Behavior Integration

**File:** `tests/admin/services/resilientExecutor.integration.test.ts`

**Structure:**
```typescript
describe('ResilientExecutor Integration', () => {
  it('recovers from transient errors', async () => {
    // Arrange
    const operation = vi.fn()
      .mockRejectedValueOnce(new Error('timeout'))
      .mockResolvedValueOnce('success');

    // Act: Execute with retry
    const result = await executor.execute(operation, 'test-op');

    // Assert: Succeeded after retry
    expect(result.success).toBe(true);
    expect(result.retryCount).toBe(1);
    expect(operation).toHaveBeenCalledTimes(2);
  });

  it('opens circuit after failure threshold', async () => {
    // Arrange: Setup repeated failures
    const operation = vi.fn()
      .mockRejectedValue(new Error('service down'));

    // Act: Execute multiple times
    for (let i = 0; i < 2; i++) {
      await executor.execute(operation, 'test-op');
    }

    // Assert: Circuit is now OPEN
    expect(executor.getCircuitBreakerState()).toBe(CircuitBreakerState.OPEN);

    // Act: Try to execute when circuit is open
    const blocked = await executor.execute(operation, 'test-op');

    // Assert: Blocked without calling operation
    expect(blocked.success).toBe(false);
    expect(blocked.circuitOpen).toBe(true);
  });
});
```text

---

## API Contract Testing

### Pattern 1: Response Schema Validation

**File:** `tests/admin/api/mediaRoutes.test.ts`

**Structure:**
```typescript
describe('GET /api/media', () => {
  it('returns valid list response', async () => {
    // Arrange
    const query = { offset: 0, limit: 20 };

    // Act
    const result = await handleListAssets(query);

    // Assert: Status and schema
    expect(result.status).toBe(200);
    expect(() => ListAssetsResponseSchema.parse(result.body)).not.toThrow();
    
    // Assert: Response shape
    expect(result.body).toHaveProperty('assets');
    expect(result.body).toHaveProperty('total');
    expect(result.body).toHaveProperty('hasMore');
  });

  it('validates query parameters', async () => {
    // Arrange: Invalid limit
    const query = { limit: 200 }; // Over max of 100

    // Act
    const result = await handleListAssets(query);

    // Assert: Validation error
    expect(result.status).toBe(400);
    expect(result.body.error).toBeDefined();
  });
});
```text

### Pattern 2: Error Response Validation

**File:** `tests/admin/api/errorResponses.test.ts`

**Structure:**
```typescript
describe('Error Response Format', () => {
  it('returns consistent error format', async () => {
    // Arrange: Setup handler to trigger error
    const mockGallery = {
      getAssetDetail: vi.fn()
        .mockRejectedValue(new Error('Not found'))
    };

    // Act
    const result = await handleGetAsset('invalid-id');

    // Assert: Error format
    expect(result.status).toBe(404);
    expect(result.body).toMatchObject({
      error: {
        type: expect.any(String),
        message: expect.any(String),
        userMessage: expect.any(String)
      }
    });
  });

  it('classifies status codes correctly', async () => {
    // Arrange: Different error types
    const testCases = [
      { error: { statusCode: 400 }, expectedStatus: 400 },
      { error: { statusCode: 404 }, expectedStatus: 404 },
      { error: { statusCode: 409 }, expectedStatus: 409 },
      { error: new Error('timeout'), expectedStatus: 500 }
    ];

    // Act & Assert
    for (const { error, expectedStatus } of testCases) {
      const result = await handleGetAsset('test');
      expect(result.status).toBe(expectedStatus);
    }
  });
});
```text

---

## Error Scenario Testing

### Pattern 1: Transient Error Handling

**File:** `tests/admin/services/transientErrors.test.ts`

**Structure:**
```typescript
describe('Transient Error Handling', () => {
  describe('Network Errors', () => {
    it('retries and succeeds', async () => {
      const operation = vi.fn()
        .mockRejectedValueOnce(new TypeError('fetch failed'))
        .mockResolvedValueOnce('success');

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(true);
      expect(result.retryCount).toBeGreaterThan(0);
    });
  });

  describe('Timeouts', () => {
    it('retries timeout errors', async () => {
      const operation = vi.fn()
        .mockRejectedValueOnce(new Error('operation timed out'))
        .mockResolvedValueOnce('success');

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(true);
    });
  });

  describe('Rate Limiting', () => {
    it('retries 429 responses', async () => {
      const operation = vi.fn()
        .mockRejectedValueOnce({ statusCode: 429, message: 'rate limited' })
        .mockResolvedValueOnce('success');

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(true);
      expect(result.error?.type).not.toBe(ErrorType.RATE_LIMITED);
    });
  });
});
```text

### Pattern 2: Permanent Error Handling

**File:** `tests/admin/services/permanentErrors.test.ts`

**Structure:**
```typescript
describe('Permanent Error Handling', () => {
  describe('Validation Errors', () => {
    it('fails immediately without retry', async () => {
      const operation = vi.fn()
        .mockRejectedValue({ statusCode: 400, message: 'invalid' });

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(false);
      expect(result.retryCount).toBe(0);
      expect(operation).toHaveBeenCalledTimes(1);
    });
  });

  describe('Authorization Errors', () => {
    it('fails immediately on 401', async () => {
      const operation = vi.fn()
        .mockRejectedValue({ statusCode: 401, message: 'unauthorized' });

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(false);
      expect(result.error?.type).toBe(ErrorType.AUTHORIZATION_ERROR);
    });
  });

  describe('Not Found', () => {
    it('fails immediately on 404', async () => {
      const operation = vi.fn()
        .mockRejectedValue({ statusCode: 404, message: 'not found' });

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(false);
      expect(result.error?.type).toBe(ErrorType.NOT_FOUND);
    });
  });
});
```text

---

## Performance Testing

### Pattern 1: Latency Benchmarking

**File:** `tests/admin/services/performance.bench.ts`

**Structure:**
```typescript
describe('Performance Benchmarks', () => {
  it('list 100 assets in <1s', async () => {
    // Arrange: Setup 100 test assets
    const assets = Array.from({ length: 100 }, (_, i) => ({
      assetId: `asset-${i}`,
      filename: `file-${i}.jpg`,
      // ... other fields
    }));

    // Act: Measure list operation
    const start = performance.now();
    const result = await mediaGallery.listAssets({
      limit: 100,
      offset: 0
    });
    const duration = performance.now() - start;

    // Assert: Performance target
    expect(duration).toBeLessThan(1000);
    expect(result).toHaveLength(100);
  });

  it('search 100 assets in <500ms', async () => {
    // Arrange: Index 100 assets
    const assets = Array.from({ length: 100 }, (_, i) => ({
      assetId: `asset-${i}`,
      filename: `sunset-${i}.jpg`
    }));
    for (const asset of assets) {
      await searchIndex.indexAsset(asset);
    }

    // Act: Measure search
    const start = performance.now();
    const result = await searchIndex.search({ query: 'sunset' });
    const duration = performance.now() - start;

    // Assert
    expect(duration).toBeLessThan(500);
    expect(result.results.length).toBeGreaterThan(0);
  });
});
```text

### Pattern 2: Throughput Testing

**File:** `tests/admin/services/throughput.bench.ts`

**Structure:**
```typescript
describe('Throughput', () => {
  it('handles 10+ concurrent writes', async () => {
    // Arrange: Setup concurrent operations
    const operations = Array.from({ length: 10 }, (_, i) => ({
      assetId: `asset-${i}`,
      filename: `file-${i}.jpg`
    }));

    // Act: Execute concurrently
    const start = performance.now();
    const results = await Promise.all(
      operations.map(op => assetStorage.writeAsset(op.assetId, op))
    );
    const duration = performance.now() - start;

    // Assert: All succeeded and within time
    expect(results).toHaveLength(10);
    expect(results.every(r => r.success)).toBe(true);
    expect(duration).toBeLessThan(1000);
  });
});
```text

---

## Test Data Management

### Pattern 1: Fixture Factory

**File:** `tests/fixtures/assetFixtures.ts`

**Structure:**
```typescript
export class AssetFixtures {
  static createMockAsset(overrides?: Partial<AssetMetadata>): AssetMetadata {
    return {
      assetId: v4(),
      contentHash: 'sha256-abc123',
      filename: 'default.jpg',
      format: 'image/jpeg',
      createdAt: new Date().toISOString(),
      sizeBytes: 102400,
      usages: ['test'],
      caption: 'Test asset',
      credits: 'Test Author',
      rightsNotes: 'Test Rights',
      status: 'published',
      updatedAt: new Date().toISOString(),
      ...overrides
    };
  }

  static createMockAssets(count: number): AssetMetadata[] {
    return Array.from({ length: count }, (_, i) =>
      this.createMockAsset({
        assetId: `asset-${i}`,
        filename: `file-${i}.jpg`
      })
    );
  }
}
```text

### Pattern 2: Test Database Seeding

**File:** `tests/setup/seedTestData.ts`

**Structure:**
```typescript
export async function seedTestData() {
  // Clear existing data
  await mediaGallery.clear();
  await searchIndex.clear();
  await errorLogger.clear();

  // Seed test assets
  const assets = AssetFixtures.createMockAssets(50);
  for (const asset of assets) {
    await assetMetadata.create(asset);
    await searchIndex.indexAsset(asset);
  }

  return { assets };
}

// Use in test setup
beforeAll(async () => {
  const { assets } = await seedTestData();
  testData = { assets };
});

afterAll(async () => {
  await mediaGallery.clear();
});
```text

---

## Mocking Strategies

### Pattern 1: Service Mocking

```typescript
// Mock entire service
vi.mock('../../../src/admin/services/assetStorage', () => ({
  assetStorage: {
    writeAsset: vi.fn(),
    readAsset: vi.fn(),
    updateMetadata: vi.fn()
  }
}));

// Use in tests
const { assetStorage } = await import('../../../src/admin/services/assetStorage');
(assetStorage.writeAsset as Mock).mockResolvedValue({ success: true });
```text

### Pattern 2: Partial Mocking

```typescript
// Mock only specific method
const realGallery = new MediaGallery();
const spy = vi.spyOn(realGallery, 'listAssets').mockResolvedValue([]);

// Test uses mocked method
await realGallery.listAssets();
expect(spy).toHaveBeenCalled();
```text

### Pattern 3: Error Injection

```typescript
// Inject errors into mock
const mockStorage = {
  readAsset: vi.fn()
    .mockRejectedValueOnce(new Error('timeout'))
    .mockResolvedValueOnce({ ... })
};
```text

---

## Test Maintenance

### Guidelines

1. **Keep tests focused** - One concept per test
2. **Use descriptive names** - `it('retries and succeeds after transient error')`
3. **Follow AAA pattern** - Arrange, Act, Assert
4. **Clear mocks** - Use `beforeEach`/`afterEach`
5. **Don't test framework** - Focus on application logic
6. **Document complex setups** - Add comments for non-obvious test data

### Common Pitfalls

❌ **Don't do this:**
```typescript
it('works', async () => {
  const x = await someFunction();
  expect(x).toBeDefined();
});
```text

✅ **Do this:**
```typescript
it('returns asset metadata when given valid ID', async () => {
  // Arrange
  const assetId = 'test-123';
  
  // Act
  const result = await mediaGallery.getAssetDetail(assetId);
  
  // Assert
  expect(result).toBeDefined();
  expect(result.assetId).toBe(assetId);
});
```text

---

## References

- **Test Files:** `tests/admin/`
- **Jest Documentation:** https://jestjs.io
- **Testing Library:** https://testing-library.com
- **Vitest:** https://vitest.dev

---

*Phase 2c Testing Patterns — Version 1.0.0*  
*Last updated: 2026-12-02*
