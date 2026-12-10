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
```text
/───────────\   (Multiple components, mocked external)
```text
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
```text
// Setup: Create service with mocked dependencies
```text
```text
mockStorage = vi.mocked(assetStorage);
```text
```text
gallery = new MediaGallery(mockStorage);
```text
  });

  afterEach(() => {
```text
// Cleanup: Clear mocks
```text
```text
vi.clearAllMocks();
```text
  });

  describe('listAssets', () => {
```text
it('filters by status', async () => {
```text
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
```text
});
```text

```text
it('handles empty results', async () => {
```text
      // Arrange
      mockStorage.readAssets.mockResolvedValue([]);

      // Act
      const result = await gallery.listAssets({});

      // Assert
      expect(result).toHaveLength(0);
```text
});
```text
  });
});
```text
### Pattern 2: Error Classification Testing

**File:** `tests/admin/types/errors.test.ts`

**Structure:**
```typescript
describe('classifyError', () => {
  it('identifies transient network errors', () => {
```text
// Arrange
```text
```text
const error = new TypeError('fetch failed');
```text

```text
// Act
```text
```text
const classified = classifyError(error, 'upload');
```text

```text
// Assert
```text
```text
expect(classified.type).toBe(ErrorType.NETWORK_ERROR);
```text
```text
expect(classified.isTransient).toBe(true);
```text
```text
expect(classified.severity).toBe(ErrorSeverity.WARNING);
```text
  });

  it('provides user-friendly messages', () => {
```text
// Arrange
```text
```text
const error = new Error('connection timeout');
```text

```text
// Act
```text
```text
const classified = classifyError(error, 'download');
```text

```text
// Assert
```text
```text
expect(classified.userMessage).toBeTruthy();
```text
```text
expect(classified.userMessage).not.toContain('Error');
```text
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
```text
breaker = new CircuitBreaker({
```text
      failureThreshold: 3,
      successThreshold: 2,
      timeout: 1000
```text
});
```text
  });

  it('transitions from CLOSED to OPEN', () => {
```text
// Act: Record 3 failures
```text
```text
for (let i = 0; i < 3; i++) {
```text
      breaker.recordFailure();
```text
}
```text

```text
// Assert: State changed
```text
```text
expect(breaker.getState()).toBe(CircuitBreakerState.OPEN);
```text
```text
expect(breaker.isAllowed()).toBe(false);
```text
  });

  it('allows recovery after timeout', async () => {
```text
// Arrange: Open the breaker
```text
```text
for (let i = 0; i < 3; i++) {
```text
      breaker.recordFailure();
```text
}
```text
```text
expect(breaker.getState()).toBe(CircuitBreakerState.OPEN);
```text

```text
// Act: Wait for timeout
```text
```text
await new Promise(resolve => setTimeout(resolve, 1100));
```text

```text
// Assert: Transitioned to HALF_OPEN
```text
```text
expect(breaker.getState()).toBe(CircuitBreakerState.HALF_OPEN);
```text
  });
});
```text
### Pattern 4: Audit Log Testing

**File:** `tests/admin/services/auditLog.test.ts`

**Structure:**
```typescript
describe('AuditLog', () => {
  it('captures before/after state', async () => {
```text
// Arrange
```text
```text
const before = { caption: 'Old' };
```text
```text
const after = { caption: 'New' };
```text

```text
// Act
```text
```text
await auditLog.log({
```text
      assetId: 'test-id',
      operation: 'UPDATE',
      beforeState: before,
      afterState: after
```text
});
```text

```text
// Assert: Changes captured
```text
```text
const entries = await auditLog.getByAssetId('test-id');
```text
```text
expect(entries[0].changes).toContain({
```text
      field: 'caption',
      before: 'Old',
      after: 'New'
```text
});
```text
  });

  it('records operation result', async () => {
```text
// Arrange
```text
```text
const operation = 'CREATE';
```text

```text
// Act
```text
```text
await auditLog.log({
```text
      assetId: 'test-id',
      operation,
      result: 'success'
```text
});
```text

```text
// Assert
```text
```text
const entry = (await auditLog.getByAssetId('test-id'))[0];
```text
```text
expect(entry.result).toBe('success');
```text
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
```text
// Arrange
```text
```text
const metadata: AssetMetadata = {
```text
      assetId: 'test-123',
      filename: 'photo.jpg',
      caption: 'Test photo',
      // ... other fields
```text
};
```text

```text
// Act: Create asset
```text
```text
const created = await assetMetadata.create(metadata);
```text

```text
// Assert: Both metadata AND audit log updated
```text
```text
expect(created.assetId).toBe('test-123');
```text

```text
const auditEntries = await auditLog.getByAssetId('test-123');
```text
```text
expect(auditEntries).toHaveLength(1);
```text
```text
expect(auditEntries[0].operation).toBe('CREATE');
```text
  });

  it('updates metadata and invalidates search index', async () => {
```text
// Arrange: Create and index asset
```text
```text
const asset = await assetMetadata.create({ ... });
```text
```text
await searchIndex.indexAsset(asset);
```text

```text
// Act: Update metadata
```text
```text
const updated = await assetMetadata.update(asset.assetId, {
```text
      caption: 'New caption'
```text
});
```text

```text
// Assert: Search index reflects update
```text
```text
const searchResults = await searchIndex.search({ query: 'New caption' });
```text
```text
expect(searchResults.results).toContainEqual(
```text
      expect.objectContaining({ assetId: asset.assetId })
```text
);
```text
  });
});
```text
### Pattern 2: Retry Behavior Integration

**File:** `tests/admin/services/resilientExecutor.integration.test.ts`

**Structure:**
```typescript
describe('ResilientExecutor Integration', () => {
  it('recovers from transient errors', async () => {
```text
// Arrange
```text
```text
const operation = vi.fn()
```text
      .mockRejectedValueOnce(new Error('timeout'))
      .mockResolvedValueOnce('success');

```text
// Act: Execute with retry
```text
```text
const result = await executor.execute(operation, 'test-op');
```text

```text
// Assert: Succeeded after retry
```text
```text
expect(result.success).toBe(true);
```text
```text
expect(result.retryCount).toBe(1);
```text
```text
expect(operation).toHaveBeenCalledTimes(2);
```text
  });

  it('opens circuit after failure threshold', async () => {
```text
// Arrange: Setup repeated failures
```text
```text
const operation = vi.fn()
```text
      .mockRejectedValue(new Error('service down'));

```text
// Act: Execute multiple times
```text
```text
for (let i = 0; i < 2; i++) {
```text
      await executor.execute(operation, 'test-op');
```text
}
```text

```text
// Assert: Circuit is now OPEN
```text
```text
expect(executor.getCircuitBreakerState()).toBe(CircuitBreakerState.OPEN);
```text

```text
// Act: Try to execute when circuit is open
```text
```text
const blocked = await executor.execute(operation, 'test-op');
```text

```text
// Assert: Blocked without calling operation
```text
```text
expect(blocked.success).toBe(false);
```text
```text
expect(blocked.circuitOpen).toBe(true);
```text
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
```text
// Arrange
```text
```text
const query = { offset: 0, limit: 20 };
```text

```text
// Act
```text
```text
const result = await handleListAssets(query);
```text

```text
// Assert: Status and schema
```text
```text
expect(result.status).toBe(200);
```text
```text
expect(() => ListAssetsResponseSchema.parse(result.body)).not.toThrow();
```text

```text
// Assert: Response shape
```text
```text
expect(result.body).toHaveProperty('assets');
```text
```text
expect(result.body).toHaveProperty('total');
```text
```text
expect(result.body).toHaveProperty('hasMore');
```text
  });

  it('validates query parameters', async () => {
```text
// Arrange: Invalid limit
```text
```text
const query = { limit: 200 }; // Over max of 100
```text

```text
// Act
```text
```text
const result = await handleListAssets(query);
```text

```text
// Assert: Validation error
```text
```text
expect(result.status).toBe(400);
```text
```text
expect(result.body.error).toBeDefined();
```text
  });
});
```text
### Pattern 2: Error Response Validation

**File:** `tests/admin/api/errorResponses.test.ts`

**Structure:**
```typescript
describe('Error Response Format', () => {
  it('returns consistent error format', async () => {
```text
// Arrange: Setup handler to trigger error
```text
```text
const mockGallery = {
```text
      getAssetDetail: vi.fn()
        .mockRejectedValue(new Error('Not found'))
```text
};
```text

```text
// Act
```text
```text
const result = await handleGetAsset('invalid-id');
```text

```text
// Assert: Error format
```text
```text
expect(result.status).toBe(404);
```text
```text
expect(result.body).toMatchObject({
```text
      error: {
        type: expect.any(String),
        message: expect.any(String),
        userMessage: expect.any(String)
      }
```text
});
```text
  });

  it('classifies status codes correctly', async () => {
```text
// Arrange: Different error types
```text
```text
const testCases = [
```text
      { error: { statusCode: 400 }, expectedStatus: 400 },
      { error: { statusCode: 404 }, expectedStatus: 404 },
      { error: { statusCode: 409 }, expectedStatus: 409 },
      { error: new Error('timeout'), expectedStatus: 500 }
```text
];
```text

```text
// Act & Assert
```text
```text
for (const { error, expectedStatus } of testCases) {
```text
      const result = await handleGetAsset('test');
      expect(result.status).toBe(expectedStatus);
```text
}
```text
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
```text
it('retries and succeeds', async () => {
```text
      const operation = vi.fn()
        .mockRejectedValueOnce(new TypeError('fetch failed'))
        .mockResolvedValueOnce('success');

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(true);
      expect(result.retryCount).toBeGreaterThan(0);
```text
});
```text
  });

  describe('Timeouts', () => {
```text
it('retries timeout errors', async () => {
```text
      const operation = vi.fn()
        .mockRejectedValueOnce(new Error('operation timed out'))
        .mockResolvedValueOnce('success');

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(true);
```text
});
```text
  });

  describe('Rate Limiting', () => {
```text
it('retries 429 responses', async () => {
```text
      const operation = vi.fn()
        .mockRejectedValueOnce({ statusCode: 429, message: 'rate limited' })
        .mockResolvedValueOnce('success');

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(true);
      expect(result.error?.type).not.toBe(ErrorType.RATE_LIMITED);
```text
});
```text
  });
});
```text
### Pattern 2: Permanent Error Handling

**File:** `tests/admin/services/permanentErrors.test.ts`

**Structure:**
```typescript
describe('Permanent Error Handling', () => {
  describe('Validation Errors', () => {
```text
it('fails immediately without retry', async () => {
```text
      const operation = vi.fn()
        .mockRejectedValue({ statusCode: 400, message: 'invalid' });

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(false);
      expect(result.retryCount).toBe(0);
      expect(operation).toHaveBeenCalledTimes(1);
```text
});
```text
  });

  describe('Authorization Errors', () => {
```text
it('fails immediately on 401', async () => {
```text
      const operation = vi.fn()
        .mockRejectedValue({ statusCode: 401, message: 'unauthorized' });

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(false);
      expect(result.error?.type).toBe(ErrorType.AUTHORIZATION_ERROR);
```text
});
```text
  });

  describe('Not Found', () => {
```text
it('fails immediately on 404', async () => {
```text
      const operation = vi.fn()
        .mockRejectedValue({ statusCode: 404, message: 'not found' });

      const result = await retryHandler.execute(operation);

      expect(result.success).toBe(false);
      expect(result.error?.type).toBe(ErrorType.NOT_FOUND);
```text
});
```text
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
```text
// Arrange: Setup 100 test assets
```text
```text
const assets = Array.from({ length: 100 }, (_, i) => ({
```text
      assetId: `asset-${i}`,
      filename: `file-${i}.jpg`,
      // ... other fields
```text
}));
```text

```text
// Act: Measure list operation
```text
```text
const start = performance.now();
```text
```text
const result = await mediaGallery.listAssets({
```text
      limit: 100,
      offset: 0
```text
});
```text
```text
const duration = performance.now() - start;
```text

```text
// Assert: Performance target
```text
```text
expect(duration).toBeLessThan(1000);
```text
```text
expect(result).toHaveLength(100);
```text
  });

  it('search 100 assets in <500ms', async () => {
```text
// Arrange: Index 100 assets
```text
```text
const assets = Array.from({ length: 100 }, (_, i) => ({
```text
      assetId: `asset-${i}`,
      filename: `sunset-${i}.jpg`
```text
}));
```text
```text
for (const asset of assets) {
```text
      await searchIndex.indexAsset(asset);
```text
}
```text

```text
// Act: Measure search
```text
```text
const start = performance.now();
```text
```text
const result = await searchIndex.search({ query: 'sunset' });
```text
```text
const duration = performance.now() - start;
```text

```text
// Assert
```text
```text
expect(duration).toBeLessThan(500);
```text
```text
expect(result.results.length).toBeGreaterThan(0);
```text
  });
});
```text
### Pattern 2: Throughput Testing

**File:** `tests/admin/services/throughput.bench.ts`

**Structure:**
```typescript
describe('Throughput', () => {
  it('handles 10+ concurrent writes', async () => {
```text
// Arrange: Setup concurrent operations
```text
```text
const operations = Array.from({ length: 10 }, (_, i) => ({
```text
      assetId: `asset-${i}`,
      filename: `file-${i}.jpg`
```text
}));
```text

```text
// Act: Execute concurrently
```text
```text
const start = performance.now();
```text
```text
const results = await Promise.all(
```text
      operations.map(op => assetStorage.writeAsset(op.assetId, op))
```text
);
```text
```text
const duration = performance.now() - start;
```text

```text
// Assert: All succeeded and within time
```text
```text
expect(results).toHaveLength(10);
```text
```text
expect(results.every(r => r.success)).toBe(true);
```text
```text
expect(duration).toBeLessThan(1000);
```text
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
```text
return {
```text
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
```text
};
```text
  }

  static createMockAssets(count: number): AssetMetadata[] {
```text
return Array.from({ length: count }, (_, i) =>
```text
      this.createMockAsset({
        assetId: `asset-${i}`,
        filename: `file-${i}.jpg`
      })
```text
);
```text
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
```text
await assetMetadata.create(asset);
```text
```text
await searchIndex.indexAsset(asset);
```text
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
```text
writeAsset: vi.fn(),
```text
```text
readAsset: vi.fn(),
```text
```text
updateMetadata: vi.fn()
```text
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
```text
.mockRejectedValueOnce(new Error('timeout'))
```text
```text
.mockResolvedValueOnce({ ... })
```text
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

_Phase 2c Testing Patterns — Version 1.0.0_
_Last updated: 2026-12-02_
