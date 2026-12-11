# Phase 2c Troubleshooting Guide

**Media Library Asset Management — Common Issues & Solutions**
**Date:** 2026-12-02
**Version:** 1.0.0

---

## Quick Diagnosis

### Symptom Matrix

| Symptom | Likely Cause | First Check |

|---------|--------------|-------------|
| Slow requests (>500ms) | Netlify CDN latency | Check error logs |

| Requests rejected | Circuit breaker open | `resilientExecutor.getCircuitBreakerState()` |
| Wrong search results | Index out of sync | `searchIndex.checkConsistency()` |

| Update fails with 400 | Immutable field mutation | Check request body |
| Data corruption | Concurrent write race | Review audit log |

| High memory usage | Error log unchecked | `errorLogger.getStatistics()` |

---

## Issue: Slow Performance (>500ms latency)

### Diagnosis

```typescript
// Check metrics
const metrics = mediaGallery.getPerformanceMetrics('listAssets');
console.log(`Avg: ${metrics.avg}ms, Max: ${metrics.max}ms`);

// Check error rate
const stats = errorLogger.getStatistics();
console.log(`Errors: ${stats.totalErrors}`);
```text
### Common Causes & Solutions

#### Cause 1: Netlify CDN Degradation

**Symptoms:**
- All operations slow equally
- Elevated network latency
- Intermittent timeouts

**Solutions:**
1. Check [Netlify status page](https://status.netlify.com)
2. Test direct connectivity: `ping api.netlify.com`
3. Switch region if available
4. File support ticket if outage confirmed

#### Cause 2: Large Asset Retrieval

**Symptoms:**
- Only binary reads slow (>500ms)
- Metadata reads normal (<100ms)
- Large files affected more

**Solutions:**
1. For metadata only: `readAsset(id, includeBinary: false)`
2. Implement streaming for large assets (Phase 2d)
3. Add CDN caching headers
4. Consider asset compression

#### Cause 3: Search Index Out of Sync

**Symptoms:**
- Search queries slow despite index
- Index size growing
- Memory usage high

**Solutions:**
```typescript
// Check index consistency
const consistency = await searchIndex.checkConsistency(expectedIds);
if (!consistency.consistent) {
  console.log('Missing:', consistency.missing);
  console.log('Extra:', consistency.extra);

  // Rebuild if corrupted
  await searchIndex.rebuildIndex(allAssets);
}
```text
#### Cause 4: Too Many Concurrent Operations

**Symptoms:**
- Performance degrades under load
- P99 latency high
- Error rate increases

**Solutions:**
1. Implement request batching
2. Add connection pooling
3. Use rate limiting
4. Scale horizontally (Phase 2d)

---

## Issue: Circuit Breaker Open (Requests Rejected)

### Diagnosis

```typescript
const state = resilientExecutor.getCircuitBreakerState();
console.log(state); // Should be CLOSED, is OPEN?

const errors = errorLogger.getSeverityLogs(ErrorSeverity.ERROR);
errors.forEach(e => console.log(e.message));
```text
### Root Causes & Recovery

#### Cause 1: Cascading Service Failure

**Symptoms:**
- Circuit opens suddenly
- All requests blocked
- Dependent service down

**Solutions:**
1. Check error logs for pattern
2. Verify Netlify Blobs is accessible
3. Wait 60 seconds for automatic recovery
4. Check circuit breaker configuration

```typescript
// Manual recovery (only if necessary)
resilientExecutor.resetCircuitBreaker();
// WARNING: Verify root cause first
```text
#### Cause 2: Threshold Too Strict

**Symptoms:**
- Circuit opens frequently
- Brief outages trigger circuit break
- Many transient errors

**Solutions:**
```typescript
// Adjust configuration (Phase 2d)
const executor = new ResilientExecutor(
  { maxRetries: 4 }, // Increase retries
  { failureThreshold: 10 } // Increase threshold
);
```text
#### Cause 3: Misconfigured Timeout

**Symptoms:**
- Circuit opens due to timeouts
- Legit slow operations fail
- No actual errors

**Solutions:**
```typescript
// Increase retry timeout
const executor = new ResilientExecutor(
  {
```text
maxRetries: 3,
```text
```text
maxDelayMs: 20000 // Increase from 10000
```text
  }
);
```text
---

## Issue: Search Index Out of Sync

### Diagnosis

```typescript
// Check index health
const stats = await searchIndex.getIndexStats();
console.log(`Health: ${stats.indexHealth * 100}%`);

// Check consistency
const consistency = await searchIndex.checkConsistency(expectedIds);
console.log({
  missing: consistency.missing.length,
  extra: consistency.extra.length
});
```text
### Common Causes

#### Cause 1: Asset Not Indexed After Create

**Symptoms:**
- Recent assets don't appear in search
- Older assets work fine
- Index statistics show gap

**Solutions:**
```typescript
// Manually index missing asset
const asset = await assetMetadata.read(assetId);
await searchIndex.indexAsset(asset);

// Verify
const results = await searchIndex.search({ query: asset.filename });
```text
#### Cause 2: Index Corrupted or Incomplete

**Symptoms:**
- Search results missing
- Index statistics inconsistent
- Memory usage anomalous

**Solutions:**
```typescript
// Rebuild entire index
const result = await searchIndex.rebuildIndex(allAssets);
console.log(`Indexed: ${result.indexed}, Failed: ${result.failed}`);

// Verify rebuild
const stats = await searchIndex.getIndexStats();
console.log(`Health: ${stats.indexHealth}`);
```text
#### Cause 3: Stale Cache

**Symptoms:**
- UI shows old data
- Backend correct
- Cache TTL expired

**Solutions:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Add cache-busting headers
3. Implement server-side cache invalidation (Phase 2d)

---

## Issue: Update Fails with 400 Error

### Diagnosis

```typescript
// Example error response
{
  "error": {
```text
"type": "VALIDATION_ERROR",
```text
```text
"message": "Cannot mutate immutable field: contentHash",
```text
```text
"userMessage": "Invalid input. Please check your data and try again.",
```text
```text
"statusCode": 400
```text
  }
}
```text
### Immutable Field Mutation

**Immutable Fields (cannot be changed):**
- `assetId`
- `contentHash`
- `filename`
- `format`
- `createdAt`
- `sizeBytes`

**Mutable Fields (can be changed):**
- `usages[]`
- `caption`
- `credits`
- `rightsNotes`
- `status`
- `updatedAt` (auto)

**Solution:**
```typescript
// ❌ This will fail (immutable field)
await mediaGallery.updateAssetMetadata(assetId, {
  filename: 'newname.jpg' // Error!
});

// ✅ This will work (mutable fields)
await mediaGallery.updateAssetMetadata(assetId, {
  caption: 'New description',
  credits: 'New artist'
});
```text
### Other Validation Errors

#### Invalid Status Value
```typescript
// ❌ Invalid status
{ status: 'active' } // Error

// ✅ Valid statuses
{ status: 'draft' }
{ status: 'published' }
{ status: 'retired' } // Only in delete, not in update
```text
#### Invalid Array Elements
```typescript
// ❌ Invalid usages
{ usages: 123 } // Should be array

// ✅ Valid usages
{ usages: ['blog-post', 'social-media'] }
```text
---

## Issue: High Memory Usage

### Diagnosis

```typescript
// Check process memory
const mem = process.memoryUsage();
console.log(`Heap: ${(mem.heapUsed / 1024 / 1024).toFixed(2)}MB`);

// Check error logs
const stats = errorLogger.getStatistics();
console.log(`Total errors logged: ${stats.totalErrors}`);

// Check search index size
const indexStats = await searchIndex.getIndexStats();
console.log(`Assets indexed: ${indexStats.indexedAssets}`);
```text
### Common Causes

#### Cause 1: Error Log Unbounded Growth

**Symptoms:**
- Memory grows over time
- Lots of errors occurring
- No automatic cleanup

**Solutions:**
```typescript
// Clear old error logs
errorLogger.clear();

// Or clear specific operation
errorLogger.clearOperation('upload');

// Check eviction working
const stats = errorLogger.getStatistics();
// Should show <100 errors per operation
```text
#### Cause 2: Search Index Too Large

**Symptoms:**
- Memory usage proportional to asset count
- Slow search operations
- 1000+ assets cause issues

**Solutions:**
```typescript
// Monitor index size
const stats = await searchIndex.getIndexStats();
const sizePerAsset = process.memoryUsage().heapUsed / stats.indexedAssets;
console.log(`Memory per asset: ${sizePerAsset / 1024}KB`);

// If too large, implement index pruning (Phase 2d)
// - Archive old assets
// - Implement tiered indexing
// - Use backend search service (Meilisearch)
```text
#### Cause 3: Retained References

**Symptoms:**
- Memory doesn't shrink after deletes
- GC not freeing memory
- Circular references

**Solutions:**
1. Check for circular references in audit log
2. Verify event listeners are cleaned up
3. Run manual GC if available: `global.gc()`
4. Use memory profiler to find leaks

---

## Issue: Concurrent Write Conflicts

### Diagnosis

```typescript
// Check audit log for conflicting operations
const auditLog = await assetMetadata.getAuditLog(assetId);
auditLog.forEach(entry => {
  if (entry.operation === 'UPDATE') {
```text
console.log(`${entry.timestamp}: ${entry.operator}`);
```text
  }
});
```text
### Causes & Prevention

#### Cause 1: Race Condition on Update

**Symptoms:**
- Last write wins (earlier writes lost)
- Unexpected field values
- 409 Conflict errors

**Solutions (Phase 2d):**
1. Implement optimistic locking (ETag)
2. Add version fields
3. Use conditional updates

```typescript
// Phase 2d: Conditional update with version
await mediaGallery.updateAssetMetadata(assetId, {
  caption: 'New',
  ifVersion: currentVersion // Only update if version matches
});
```text
#### Cause 2: Concurrent Deletes

**Symptoms:**
- Asset deleted mid-update
- 404 errors
- Orphaned metadata

**Solutions:**
```typescript
// Always use soft deletes (retire)
await mediaGallery.retireAsset(assetId); // Safe, idempotent

// Verify before updating
const exists = await assetMetadata.exists(assetId);
if (!exists) {
  throw new Error('Asset was deleted');
}
```text
---

## Diagnostic Commands

### Quick Health Check

```typescript
async function healthCheck() {
  console.log('=== Phase 2c Health Check ===\n');

  // 1. Storage
  console.log('1. Storage:');
  try {
```text
const testAsset = await assetStorage.writeAsset('test', 'test.jpg', new Blob());
```text
```text
await assetStorage.readAsset('test');
```text
```text
console.log('✅ Storage working\n');
```text
  } catch (e) {
```text
console.log('❌ Storage error:', e.message, '\n');
```text
  }

  // 2. Metadata
  console.log('2. Metadata:');
  try {
```text
const stats = await assetMetadata.getStatistics();
```text
```text
console.log(`✅ ${stats.total} assets recorded\n`);
```text
  } catch (e) {
```text
console.log('❌ Metadata error:', e.message, '\n');
```text
  }

  // 3. Search
  console.log('3. Search:');
  try {
```text
const indexStats = await searchIndex.getIndexStats();
```text
```text
console.log(`✅ ${indexStats.indexedAssets} assets indexed`);
```text
```text
console.log(`   Health: ${(indexStats.indexHealth * 100).toFixed(0)}%\n`);
```text
  } catch (e) {
```text
console.log('❌ Search error:', e.message, '\n');
```text
  }

  // 4. Circuit Breaker
  console.log('4. Resilience:');
  const cbState = resilientExecutor.getCircuitBreakerState();
  console.log(`✅ Circuit breaker: ${cbState}\n`);

  // 5. Errors
  console.log('5. Error Logs:');
  const errorStats = errorLogger.getStatistics();
  console.log(`⚠️  Total errors: ${errorStats.totalErrors}`);
  console.log(`   By type:`, errorStats.errorsByType, '\n');
}
```text
### Reset All Diagnostic State

```typescript
async function resetDiagnosticState() {
  console.log('Resetting diagnostic state...');

  // Clear error logs
  errorLogger.clear();

  // Reset circuit breaker
  resilientExecutor.resetCircuitBreaker();

  // Clear transient cache (if any)
  // Note: Do NOT clear actual data

  console.log('✅ Reset complete');
}
```text
---

## Escalation Paths

### When to Escalate

| Situation | Action | Contact |

|-----------|--------|---------|
| Netlify Blobs down | Wait for status page update | Netlify Support |

| Memory leak persists | File bug with heap dump | Engineering team |
| Performance degrades | Implement Phase 2d optimizations | Product management |

| Data corruption suspected | Restore from backup | Database team |
| Cascading failures | Implement circuit breaker tuning | DevOps |

### Gathering Diagnostic Info

```typescript
// Before escalating, gather:
const diagnostic = {
  timestamp: new Date().toISOString(),
  environment: process.env.NODE_ENV,
  memory: process.memoryUsage(),
  errorStats: errorLogger.getStatistics(),
  indexStats: await searchIndex.getIndexStats(),
  circuitState: resilientExecutor.getCircuitBreakerState(),
  recentErrors: errorLogger.getRecentLogs(50),
};

// Save for investigation
console.log(JSON.stringify(diagnostic, null, 2));
```text
---

## Prevention Best Practices

### Monitor Regularly
- Check error logs daily
- Track performance metrics
- Monitor memory usage

### Test Under Load
- Run performance tests weekly
- Simulate failure scenarios
- Stress test circuit breaker

### Keep Documentation Updated
- Note recurring issues
- Track fixes applied
- Share learnings with team

### Plan for Phase 2d
- Implement backend search service
- Add connection pooling
- Optimize index storage
- Add caching layer

---

## References

- **Health Check Script:** `scripts/health-check.ts`
- **Diagnostic Commands:** `scripts/diagnose.ts`
- **Error Logger:** `src/admin/services/errorLogger.ts`
- *_Performance Metrics:__ `src/admin/services/_.ts` (recordMetric)

---

_Phase 2c Troubleshooting Guide — Version 1.0.0_
_Last updated: 2026-12-02 by Claude Haiku 4.5_
