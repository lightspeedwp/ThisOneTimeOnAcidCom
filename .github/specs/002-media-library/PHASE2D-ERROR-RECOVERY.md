# Phase 2d Error Recovery & Circuit Breaker Tuning

**Media Library Asset Management — Resilience & Graceful Degradation**
**Date:** 2026-12-02
**Version:** 1.0.0

---

## Overview

Phase 2c implements a comprehensive error handling layer (T027) with:
- Error classification (transient vs permanent)
- Exponential backoff retry (100ms→200ms→400ms, 3 retries)
- Circuit breaker with CLOSED/OPEN/HALF_OPEN states
- Structured error logging with LRU eviction

Phase 2d optimizes this layer with tuning guidelines, health monitoring, and graceful degradation strategies.

---

## Error Classification Review

### Transient Errors (Retryable)

| Error Type | Cause | Retry Strategy | Max Attempts |

|-----------|-------|-----------------|-------------|
| `TIMEOUT` | Request exceeded deadline | Exponential backoff | 3 |

| `RATE_LIMIT` | Service throttling | Exponential backoff + jitter | 3 |
| `TEMPORARY_FAILURE` | Service temporarily unavailable | Exponential backoff | 3 |

| `CONNECTION_ERROR` | Network connectivity issue | Exponential backoff | 3 |
| `INCOMPLETE_RESPONSE` | Partial response received | Exponential backoff | 2 |

**Backoff Strategy (Phase 2c Baseline):**
```text
Attempt 1: Immediate
Attempt 2: Wait 100ms + jitter(10%)
Attempt 3: Wait 200ms + jitter(10%)
Attempt 4: Wait 400ms + jitter(10%)
Failure: Return error after 700ms total
```text
### Permanent Errors (Don't Retry)

| Error Type | Cause | User Action | Status Code |

|-----------|-------|-------------|-----------|
| `VALIDATION_ERROR` | Invalid input data | Fix and resubmit | 400 |

| `NOT_FOUND` | Asset doesn't exist | Verify asset ID | 404 |
| `AUTHORIZATION_ERROR` | User lacks permission | Contact admin | 401/403 |

| `CONFLICT` | Asset already exists (duplicate) | Confirm duplicate or choose variant | 409 |
| `UNSUPPORTED_FORMAT` | File format not allowed | Convert and retry | 415 |

| `PAYLOAD_TOO_LARGE` | Request exceeds size limit | Split and retry in batches | 413 |

---

## Circuit Breaker Configuration

### Phase 2c Baseline

```typescript
{
  failureThreshold: 5,        // Open after 5 consecutive failures
  successThreshold: 2,        // Close after 2 consecutive successes
  timeout: 60000,             // OPEN → HALF_OPEN after 60 seconds
  volumeThreshold: 10,        // Minimum requests before opening
  rollingWindow: 10000        // 10 second window for failure counting
}
```text
### State Machine

```text
CLOSED (normal operation)
  ↓ [5 failures within 10s]
OPEN (reject all requests)
  ↓ [60 seconds]
HALF_OPEN (allow limited requests)
  ↓ [2 successes] OR [1 failure]
  → CLOSED       OR → OPEN
```text
### Tuning Recommendations

| Scenario | Adjustment | Rationale |

|----------|-----------|-----------|
| High traffic (>1000 req/min) | Increase `failureThreshold` to 10 | Avoid false positives |

| Critical service | Decrease `timeout` to 30s | Faster recovery |
| Flaky network | Increase `successThreshold` to 3 | More stable close |

| Batch operations | Increase `volumeThreshold` to 20 | Batch slowness != system failure |

---

## Graceful Degradation Strategies

### Strategy 1: Search Fallback

**Problem:** Search index fails → all search requests fail
**Solution:** Fallback to metadata search (slower but functional)

```typescript
async function searchAssets(query: SearchQuery) {
  try {
```text
// Try fast path: BM25 search index
```text
```text
return await searchIndex.search(query);
```text
  } catch (error) {
```text
if (isTransientError(error)) throw error; // Retry via circuit breaker
```text

```text
// Graceful degradation: search metadata instead
```text
```text
console.warn('Search index unavailable, using metadata search');
```text
```text
return await assetMetadata.search(query);
```text
  }
}
```text
**Performance Impact:**
- Normal: 65ms (BM25 index)
- Degraded: 200-300ms (metadata search)
- User sees results, slightly slower

### Strategy 2: Cache Bypass

**Problem:** Cache service fails → no cached responses
**Solution:** Bypass cache, hit backend directly

```typescript
async function getAssetWithFallback(assetId: string) {
  try {
```text
// Try cache first
```text
```text
| return await cache.get(assetId) || await storage.read(assetId); |
```text
  } catch (cacheError) {
```text
// Bypass cache, fetch directly
```text
```text
console.warn('Cache unavailable, fetching from storage');
```text
```text
return await storage.read(assetId);
```text
  }
}
```text
**Performance Impact:**
- Normal: 32ms (cache hit)
- Degraded: 100ms (storage fetch)
- Automatic recovery when cache restarts

### Strategy 3: Read-Only Mode

**Problem:** Storage write fails → uploads blocked
**Solution:** Reject new uploads, allow reads

```typescript
async function uploadAsset(file: Blob, metadata: AssetMetadata) {
  const circuitState = circuitBreaker.getState();

  if (circuitState === 'OPEN') {
```text
// System is degraded, don't accept new writes
```text
```text
throw new Error(
```text
      'Media library is in read-only mode. Retry in a few minutes.'
```text
);
```text
  }

  try {
```text
return await assetStorage.write(file, metadata);
```text
  } catch (error) {
```text
// Log error but allow reads to continue
```text
```text
errorLogger.log(error, 'write');
```text
```text
throw error;
```text
  }
}
```text
**User Experience:**
- Uploads rejected: "Service temporarily unavailable"
- Existing assets still accessible
- Automatic recovery when storage restarts

---

## Health Check Endpoint

**Add GET /api/health/circuit-breaker (new in T034)**

```typescript
app.get('/api/health/circuit-breaker', (req, res) => {
  const state = circuitBreaker.getState();
  const errorStats = errorLogger.getStatistics();

  return res.json({
```text
status: state === 'CLOSED' ? 'healthy' : 'degraded',
```text
```text
circuitBreaker: {
```text
      state,
      lastFailure: errorStats.lastError?.timestamp,
      failureCount: errorStats.recentFailures,
```text
},
```text
```text
cache: {
```text
      searchHitRate: searchCache.getHitRate(),
      metadataSize: metadataCache.size(),
```text
},
```text
```text
performance: {
```text
      writeLatencyP95: metrics.writeLatencyP95,
      searchLatencyP95: metrics.searchLatencyP95,
```text
},
```text
  });
});
```text
**Admin UI Usage:**
- Display system health indicator
- Show when degraded (search fallback active, cache offline)
- Provide user-friendly error messages

---

## Error Message Enhancements

### Before (Unclear)
```json
{
  "error": {
```text
"type": "ERROR",
```text
```text
"message": "Request failed"
```text
  }
}
```text
### After (Actionable)
```json
{
  "error": {
```text
"type": "RATE_LIMIT_ERROR",
```text
```text
"message": "Rate limit exceeded (10 req/hour per IP)",
```text
```text
"userMessage": "Too many requests. Wait 5 minutes before retrying.",
```text
```text
"statusCode": 429,
```text
```text
"details": {
```text
      "retryAfter": 300,
      "retryable": true,
      "suggestedAction": "wait"
```text
}
```text
  }
}
```text
**Screen Reader Friendly:**
- `userMessage`: Read aloud to users
- `details.retryable`: Clients know to retry
- `details.suggestedAction`: "wait", "resubmit", "contact-admin"

---

## Circuit Breaker Testing

### Test Case 1: Gradual Failure (Realistic)

```typescript
// Simulate increasing failure rate
for (let i = 0; i < 15; i++) {
  try {
```text
if (i % 2 === 0) throw new Error('Transient failure');
```text
```text
await circuitBreaker.execute(() => service.write());
```text
  } catch (error) {
```text
expect(circuitBreaker.getState()).toBe(i > 5 ? 'OPEN' : 'CLOSED');
```text
  }
}
```text
**Expected Behavior:**
- Requests 1-5: CLOSED, retries working
- Requests 6-15: OPEN, requests rejected immediately
- After 60s: HALF_OPEN, test recovery

### Test Case 2: Recovery from HALF_OPEN

```typescript
// Open circuit
circuitBreaker.open();
expect(circuitBreaker.getState()).toBe('OPEN');

// Wait for timeout
await new Promise(r => setTimeout(r, 61000));
expect(circuitBreaker.getState()).toBe('HALF_OPEN');

// First success → back to CLOSED
await circuitBreaker.execute(() => service.read());
expect(circuitBreaker.getState()).toBe('CLOSED');
```text
**Expected Behavior:**
- OPEN → HALF_OPEN (after timeout)
- HALF_OPEN → CLOSED (after success)
- Automatic recovery without manual intervention

### Test Case 3: Cascading Failures (Stress)

```typescript
// Simulate multiple services failing
const failures = [
  storage.write(),
  cache.set(),
  search.index(),
  audit.log()
];

for (const failure of failures) {
  try {
```text
throw new Error('Service down');
```text
  } catch {
```text
expect(circuitBreaker.isOpen()).toBe(true);
```text
  }
}

// System should still handle reads
const asset = await search.query();
expect(asset).toBeDefined();
```text
**Expected Behavior:**
- Multiple failures don't cascade
- Fallback to read-only mode
- Writes rejected, reads still work

---

## Monitoring & Alerting

### Metrics to Track

| Metric | Threshold | Action |

|--------|-----------|--------|
| Circuit breaker state | OPEN | Page on-call engineer |

| Error rate | >5% | Investigate logs |
| Retry count | >20/min | Increase retry timeout |

| Cache hit rate | <50% | Monitor cache efficiency |
| Write latency P95 | >200ms | Check storage latency |

| Search latency P95 | >300ms | Monitor index health |

### Dashboard Display (Admin UI)

```text
System Health: 🟢 Healthy / 🟡 Degraded / 🔴 Down

Circuit Breaker: CLOSED
- Last failure: 2 hours ago
- Consecutive successes: 1,245

Cache Performance:
- Hit rate: 72%
- Size: 234/500 entries

Write Performance:
- Latency (P95): 85ms ✅
- Throughput: 150 req/s

Search Performance:
- Latency (P95): 120ms ✅
- Fallback active: No
```text
---

## Recovery Procedures

### Manual Recovery (If Automatic Recovery Fails)

**Step 1: Assess Damage**
```bash
curl https://api.thisonetimeonacid.com/api/health/circuit-breaker
```text
**Step 2: Check Logs**
```bash
errorLogger.getStatistics()
// Output: { totalErrors: 50, lastError: {...}, errorsByType: {...} }
```text
**Step 3: Decide Action**

| Scenario | Action |

|----------|--------|
| Search index corrupted | Rebuild index from assets |

| Cache full | Clear LRU cache |
| Storage throttled | Wait 60s for recovery |

| Multiple failures | Restart affected service |

**Step 4: Verify Recovery**
```bash
# Check metrics trending back to normal
circuitBreaker.getState() // Should be CLOSED
errorLogger.getStatistics().errorRate // Should be <1%
cache.getHitRate() // Should be >60%
```text
---

## Checklist for Phase 2d

- [ ] Review error classification against Phase 2c implementation
- [ ] Test circuit breaker in production-like conditions
- [ ] Implement GET /api/health/circuit-breaker endpoint
- [ ] Add graceful degradation for search (fallback to metadata)
- [ ] Add graceful degradation for cache (bypass on failure)
- [ ] Enhance error messages with actionable details
- [ ] Add error recovery procedures to ops guide
- [ ] Configure monitoring & alerting
- [ ] Document circuit breaker tuning options
- [ ] E2E test: cascading failures scenario
- [ ] E2E test: recovery from HALF_OPEN state

---

_Phase 2d Error Recovery & Circuit Breaker Tuning — Version 1.0.0_
_Last updated: 2026-12-02 by Claude Haiku 4.5_

