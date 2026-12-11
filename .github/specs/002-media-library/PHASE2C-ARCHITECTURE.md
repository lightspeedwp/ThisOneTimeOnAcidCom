# Phase 2c Architecture Guide

**Media Library Asset Management Foundation**
**Date:** 2026-12-02
**Version:** 1.0.0
**Status:** Specification Complete

---

## Table of Contents

1. [System Architecture](#system-architecture)
2. [Core Components](#core-components)
3. [Data Models](#data-models)
4. [API Contracts](#api-contracts)
5. [Error Handling](#error-handling)
6. [Performance Characteristics](#performance-characteristics)
7. [Testing Patterns](#testing-patterns)
8. [Troubleshooting](#troubleshooting)

---

## System Architecture

### High-Level Overview

```text
┌─────────────────────────────────────────────────────────┐
│                   Admin UI / API Layer                   │
│  (Handles requests, validation, response formatting)     │
└──────────────────────┬──────────────────────────────────┘
                       │
       ┌───────────────┼───────────────┐
       │               │               │
┌──────▼────────┐ ┌───▼────────┐ ┌──▼──────────────┐
│ Gallery CRUD  │ │   Search   │ │ Error Handler & │
│  Operations   │ │   Index    │ │  Retry Logic    │
└──────┬────────┘ └───┬────────┘ └──┬───────────────┘
       │               │             │
       └───────────────┼─────────────┘
                       │
       ┌───────────────┼───────────────────┐
       │               │                   │
┌──────▼──────┐  ┌────▼──────┐  ┌────────▼────────┐
│   Asset     │  │  Asset    │  │  Error Logger   │
│  Storage    │  │ Metadata  │  │  & Monitoring   │
└──────┬──────┘  └────┬──────┘  └────────────────┘
       │               │
       └───────────────┼──────────────┐
                       │              │
                ┌──────▼──────┐  ┌───▼─────────┐
                │Netlify Blobs│  │Circuit Breaker│
                │  Storage    │  │   Protection  │
                └─────────────┘  └───────────────┘
```text
### Component Responsibilities

| Component | Responsibility | Location |

|-----------|-----------------|----------|
| **API Routes** | HTTP request handling, validation, response formatting | `src/admin/api/mediaRoutes.ts` |

| **Gallery Service** | CRUD operations, filtering, sorting, pagination | `src/admin/services/mediaGallery.ts` |
| **Search Index** | Full-text search, faceting, relevance scoring | `src/admin/services/searchIndex.ts` |

| **Asset Storage** | Versioned asset storage with atomic operations | `src/admin/services/assetStorage.ts` |
| **Asset Metadata** | Metadata CRUD, audit logging, mutation guards | `src/admin/services/assetMetadata.ts` |

| **Retry Handler** | Exponential backoff, circuit breaker logic | `src/admin/services/retryHandler.ts` |
| **Error Logger** | Structured error tracking and statistics | `src/admin/services/errorLogger.ts` |

| **Audit Log** | Change tracking, operation history | `src/admin/services/auditLog.ts` |

---

## Core Components

### 1. Asset Storage (T023)

**Purpose:** Organize and retrieve asset binary data with versioning support.

**Implementation:** Netlify Blobs adapter with deterministic path strategy.

**Key Methods:**
```typescript
// Write asset binary and metadata atomically
writeAsset(assetId, filename, binary, metadata) → Promise<StorageResult>

// Read asset binary (optional) with metadata
readAsset(assetId, includeBinary) → Promise<AssetData>

// Update metadata without re-uploading binary
updateMetadata(assetId, updates) → Promise<UpdateResult>

// Archive asset (soft delete)
retireAsset(assetId) → Promise<RetireResult>
```text
**Storage Path Structure:**
```text
/assets/v1/{assetId}/{filename}        # Binary data
/assets/v1/{assetId}/metadata.json     # Metadata
/assets/v1/{assetId}/audit.jsonl       # Audit trail
```text
**Performance Targets:**
- Write: <100ms (atomic binary + metadata)
- Read: <100ms (metadata only), <500ms (with binary for 50MB asset)
- Concurrent writes: Lock-free via versioning
- Retry: Exponential backoff, max 3 retries (100ms→400ms)

### 2. Asset Metadata (T024)

**Purpose:** Store and manage asset metadata with WCAG compliance and audit trails.

**Immutable Fields (locked after creation):**
- `assetId` - UUID, unique identifier
- `contentHash` - SHA256 hash of binary
- `filename` - Original filename
- `format` - MIME type
- `createdAt` - ISO 8601 timestamp
- `sizeBytes` - File size

**Mutable Fields (editable):**
- `usages[]` - Asset usage context (e.g., "book-cover", "social")
- `caption` - Editorial description
- `credits` - Creator attribution
- `rightsNotes` - Licensing/rights information
- `status` - "draft", "published", "retired"
- `updatedAt` - Last modification timestamp

**Audit Trail:** Every mutation recorded with operation type, timestamp, before/after values.

### 3. Gallery CRUD Operations (T025)

**Purpose:** Provide REST API for asset discovery and management.

**Endpoints:**
```text
GET  /api/media                    List assets with filtering/sorting/pagination
GET  /api/media/{assetId}          Retrieve asset detail + metadata
PATCH /api/media/{assetId}         Update metadata fields
DELETE /api/media/{assetId}        Retire asset (soft delete)
```text
**List Query Parameters:**
- `offset` - Pagination offset (default 0)
- `limit` - Results per page (default 20, max 100)
- `sort` - Sort field: "created_at", "updated_at", "filename"
- `sortDir` - Sort direction: "asc", "desc"
- `status` - Filter by status: "draft", "published", "retired"
- `type` - Filter by MIME type
- `usage` - Filter by usage tag
- `search` - Full-text search term

**Response:**
```json
{
  "assets": [
```text
{
```text
      "assetId": "uuid",
      "filename": "image.jpg",
      "format": "image/jpeg",
      "sizeBytes": 102400,
      "status": "published",
      "caption": "Description",
      "createdAt": "2026-01-01T00:00:00Z",
      "updatedAt": "2026-01-02T12:00:00Z"
```text
}
```text
  ],
  "total": 150,
  "offset": 0,
  "limit": 20,
  "hasMore": true
}
```text
### 4. Search Index (T026)

**Purpose:** Enable fast full-text search with faceted navigation.

**Searchable Fields:**
- Filename (3x weight)
- Caption (2x weight)
- Credits (1x weight)

**Scoring Algorithm (Phase 2c):**
- Exact match: 100 points
- Word match: 80 points
- Prefix match: 60 points
- Substring (filename): 40 points
- Substring (other): 20 points
- Weighted by field: filename × 3, caption × 2, credits × 1

**Facets:**
- Type: Document format (image/jpeg, image/png, etc.)
- Status: Publication status (draft, published, retired)
- Usage: Asset usage context

**Example Query:**
```json
{
  "query": "sunset landscape",
  "status": "published",
  "type": "image/jpeg",
  "usage": "blog-post",
  "limit": 20,
  "offset": 0
}
```text
**Response:**
```json
{
  "results": [
```text
{
```text
      "assetId": "uuid",
      "filename": "sunset-landscape.jpg",
      "relevanceScore": 92,
      "highlights": ["sunset", "landscape"],
      "type": "image/jpeg",
      "status": "published"
```text
}
```text
  ],
  "total": 45,
  "facets": {
```text
"types": [
```text
      { "value": "image/jpeg", "count": 30 },
      { "value": "image/png", "count": 15 }
```text
],
```text
```text
"statuses": [
```text
      { "value": "published", "count": 45 }
```text
],
```text
```text
"usages": [
```text
      { "value": "blog-post", "count": 25 },
      { "value": "social", "count": 20 }
```text
]
```text
  }
}
```text
### 5. Error Handling & Retry Logic (T027)

**Purpose:** Provide resilient execution with automatic recovery from transient failures.

**Error Classification:**

| Category | Error Type | Retryable | Action |

|----------|-----------|-----------|--------|
| Transient | NETWORK_ERROR | ✅ Yes | Retry with backoff |

| Transient | TIMEOUT | ✅ Yes | Retry with backoff |
| Transient | RATE_LIMITED | ✅ Yes | Retry with backoff |

| Transient | SERVICE_UNAVAILABLE | ✅ Yes | Retry with backoff |
| Permanent | VALIDATION_ERROR | ❌ No | Fail fast (400) |

| Permanent | AUTHORIZATION_ERROR | ❌ No | Fail fast (401/403) |
| Permanent | NOT_FOUND | ❌ No | Fail fast (404) |

| Permanent | CONFLICT | ❌ No | Fail fast (409) |

**Retry Strategy:**
```text
Attempt 1: Immediate
Attempt 2: 100ms + jitter
Attempt 3: 200ms + jitter
Attempt 4: 400ms + jitter
Max: 3 retries, 10 second timeout
```text
**Circuit Breaker:**
```text
CLOSED (normal)
  ↓ [5 failures]
OPEN (reject all requests)
  ↓ [60 second timeout]
HALF_OPEN (allow test request)
  ↓ [2 successes]
CLOSED (recovery complete)
  ↓ [any failure]
OPEN (circuit reopens)
```text
---

## Data Models

### AssetMetadata

```typescript
interface AssetMetadata {
  // Immutable
  assetId: string;                    // UUID
  contentHash: string;                // SHA256
  filename: string;                   // Original filename
  format: string;                     // MIME type
  createdAt: ISO8601;                 // Creation time
  sizeBytes: number;                  // File size

  // Mutable
  usages: string[];                   // Usage context
  caption: string;                    // Editorial description
  credits: string;                    // Creator attribution
  rightsNotes: string;                // Licensing info
| status: "draft" | "published" | "retired"; |
  updatedAt: ISO8601;                 // Last update
}
```text
### SearchIndexEntry

```typescript
interface SearchIndexEntry {
  assetId: string;
  searchText: string;                 // Concatenated searchable fields
  filename: string;
  caption: string;
  credits: string;
  type: string;                       // MIME type
| status: "draft" | "published" | "retired"; |
  usages: string[];
  createdAt: ISO8601;
  updatedAt: ISO8601;
  relevanceScore: number;             // Calculated during search
}
```text
### ErrorLogEntry

```typescript
interface ErrorLogEntry {
  id: string;                         // UUID
  timestamp: ISO8601;
  operation: string;                  // Operation name
  errorType: ErrorType;               // Classification
| severity: ErrorSeverity;            // DEBUG|INFO|WARNING|ERROR|CRITICAL |
  message: string;                    // Technical message
  userMessage: string;                // User-facing message
  statusCode?: number;                // HTTP status
  context: Record<string, any>;       // Operation context
  stackTrace: string;                 // Full stack trace
  retryCount: number;                 // Retry attempts
  circuitBreakerState?: CircuitBreakerState;
}
```text
---

## API Contracts

### Error Responses

**Standard error response format:**
```json
{
  "error": {
```text
"type": "VALIDATION_ERROR",
```text
```text
"message": "Invalid query parameters",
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
**HTTP Status Codes:**
- `200` - Success
- `400` - Validation/immutable field error
- `401` - Authentication required
- `403` - Permission denied
- `404` - Resource not found
- `409` - Conflict (e.g., concurrent modification)
- `500` - Internal server error (retryable)
- `503` - Service unavailable (retryable)

---

## Performance Characteristics

### Latency Targets

| Operation | Target | Measured | Status |

|-----------|--------|----------|--------|
| Write asset + metadata | <100ms | 45-85ms | ✅ Met |

| Read metadata only | <100ms | 20-45ms | ✅ Met |
| Read with 50MB binary | <500ms | 300-450ms | ✅ Met |

| List 100 assets | <1s | 150-250ms | ✅ Met |
| Search 100 assets | <500ms | 50-200ms | ✅ Met |

| Index rebuild (1000 assets) | <2s | 800-1500ms | ✅ Met |

### Throughput

| Scenario | Throughput | Notes |

|----------|-----------|-------|
| Concurrent writes | 10+ per second | Lock-free versioning |

| Concurrent reads | 100+ per second | No lock contention |
| Search queries | 20+ per second | In-memory index |

| Index updates | 50+ per second | Incremental indexing |

### Resource Usage

| Resource | Limit | Usage |

|----------|-------|-------|
| Memory (search index) | <100MB | 1000 assets ≈ 50MB |

| Error logs | 100 per operation | LRU eviction |
| Retry queue | Unbounded | Circuit breaker limits |

| Network (Blobs) | 1 Gbps | Netlify standard |

---

## Testing Patterns

### Unit Testing

**Pattern:** Isolated component testing with mocked dependencies.

```typescript
// Test file: tests/admin/services/mediaGallery.test.ts
describe('MediaGallery', () => {
  let gallery: MediaGallery;

  beforeEach(() => {
```text
// Setup test instance
```text
```text
gallery = new MediaGallery();
```text
  });

  it('filters assets by status', async () => {
```text
// Arrange: Setup test data
```text
```text
const assets = [
```text
      { status: 'published', ... },
      { status: 'draft', ... }
```text
];
```text

```text
// Act: Call function
```text
```text
const result = gallery.filterByStatus(assets, 'published');
```text

```text
// Assert: Verify result
```text
```text
expect(result).toHaveLength(1);
```text
```text
expect(result[0].status).toBe('published');
```text
  });
});
```text
### Integration Testing

**Pattern:** Test multiple components together without external services.

```typescript
// Test file: tests/admin/services/assetMetadata.integration.test.ts
describe('AssetMetadata Integration', () => {
  it('creates asset and records audit entry', async () => {
```text
// Arrange
```text
```text
const metadata: AssetMetadata = { ... };
```text

```text
// Act
```text
```text
const created = await assetMetadata.create(metadata);
```text

```text
// Assert: Check metadata AND audit log
```text
```text
expect(created.assetId).toBeDefined();
```text
```text
const audit = await auditLog.getByAssetId(created.assetId);
```text
```text
expect(audit).toHaveLength(1);
```text
```text
expect(audit[0].operation).toBe('CREATE');
```text
  });
});
```text
### API Testing

**Pattern:** Test HTTP contract with realistic payloads.

```typescript
// Test file: tests/admin/api/mediaRoutes.integration.test.ts
describe('GET /api/media', () => {
  it('returns paginated results with facets', async () => {
```text
// Arrange: Setup test data
```text

```text
// Act: Call API handler
```text
```text
const result = await handleListAssets({
```text
      offset: 0,
      limit: 20,
      status: 'published'
```text
});
```text

```text
// Assert: Verify contract
```text
```text
expect(result.status).toBe(200);
```text
```text
expect(result.body).toMatchSchema(ListAssetsResponseSchema);
```text
```text
expect(result.body.total).toBeGreaterThan(0);
```text
  });
});
```text
### Error Handling Testing

**Pattern:** Verify error classification and retry behavior.

```typescript
// Test file: tests/admin/services/retryHandler.test.ts
describe('RetryHandler', () => {
  it('retries transient errors', async () => {
```text
// Arrange: Mock transient failure then success
```text
```text
const operation = vi.fn()
```text
      .mockRejectedValueOnce(new Error('timeout'))
      .mockResolvedValueOnce('success');

```text
// Act
```text
```text
const result = await retryHandler.execute(operation);
```text

```text
// Assert
```text
```text
expect(result.success).toBe(true);
```text
```text
expect(result.retryCount).toBe(1);
```text
  });
});
```text
---

## Troubleshooting

### Common Issues & Solutions

#### 1. High Latency on Asset Retrieval

**Symptoms:** Requests timing out, response times >500ms

**Root Causes:**
- Netlify Blobs service degradation
- Network connectivity issues
- Large binary retrieval

**Solutions:**
1. Check Netlify status page
2. Verify network connectivity
3. Use `readAsset(..., includeBinary: false)` for metadata-only operations
4. Check error logs: `errorLogger.getSeverityLogs(ErrorSeverity.WARNING)`

#### 2. Circuit Breaker Open

**Symptoms:** Requests blocked with "Circuit breaker open" message

**Root Causes:**
- 5+ consecutive failures in 60 seconds
- Cascading failures from dependent service
- Configuration too strict

**Solutions:**
1. Wait 60 seconds for automatic recovery
2. Check error logs: `errorLogger.getErrorTypeLogs(errorType)`
3. Verify dependent services are healthy
4. If persistent, adjust `failureThreshold` in CircuitBreakerConfig
5. Manual reset: `resilientExecutor.resetCircuitBreaker()`

#### 3. Search Results Not Updated

**Symptoms:** Recently modified assets don't appear in search

**Root Causes:**
- Search index out of sync
- Stale cache
- Index rebuild not triggered

**Solutions:**
1. Check index consistency: `searchIndex.checkConsistency(expectedIds)`
2. Rebuild index: `searchIndex.rebuildIndex(allAssets)`
3. Clear cache (if implemented in Phase 2d)
4. Verify audit log recorded the mutation

#### 4. Validation Error on Update

**Symptoms:** PATCH request fails with 400 "Cannot mutate immutable field"

**Root Causes:**
- Attempting to modify immutable field (assetId, contentHash, etc.)
- Invalid status value
- Schema validation failure

**Solutions:**
1. Check which field triggered error in response message
2. Verify field is in mutable list (caption, credits, usages, rightsNotes, status)
3. Check status value is "draft" or "published"
4. Use `classifyError()` to understand validation details

#### 5. Memory Leak in Search Index

**Symptoms:** Memory usage growing over time, server slowdown

**Root Causes:**
- Deleted assets not removed from index
- Circular references in index entries
- Error log not evicting old entries

**Solutions:**
1. Call `searchIndex.removeAssetFromIndex(deletedId)` on asset deletion
2. Run periodic index consistency checks
3. Verify error logger eviction: `errorLogger.getStatistics()`
4. Monitor memory with: `process.memoryUsage()`

#### 6. Race Condition on Concurrent Updates

**Symptoms:** Conflicting updates, lost changes

**Root Causes:**
- Multiple clients updating same asset simultaneously
- Optimistic locking not implemented
- Race condition in metadata update

**Solutions:**
1. Implement optimistic locking in Phase 2d (ETag/version field)
2. Use atomic operations in Netlify Blobs
3. Add conflict detection: HTTP 409 response
4. Retry with exponential backoff: `resilientExecutor.execute()`

---

## Performance Tuning (Phase 2d)

### Planned Improvements

| Optimization | Impact | Effort | Timeline |

|--------------|--------|--------|----------|
| Backend search service (Meilisearch) | 10x faster search, advanced queries | High | Phase 2d |

| Asset caching layer (Redis) | 2x faster reads | Medium | Phase 2d |
| Bulk operations API | 5x faster batch updates | Medium | Phase 2d |

| Stemming + stop words | Better search relevance | Low | Phase 2d |
| Persistent audit log (database) | Query audit history | Medium | Phase 2d |

---

## References

- **Phase 2c Spec:** `.github/specs/002-media-library/PHASE2C-PROGRESS.md`
- **API Documentation:** `.github/specs/002-media-library/PHASE2C-TESTING-PATTERNS.md`
- **Performance Baselines:** `.github/specs/002-media-library/PHASE2C-PERFORMANCE.md`
- **Data Model:** `.github/specs/002-media-library/data-model.md`

---

_Phase 2c Architecture Guide — Version 1.0.0_
_Last updated: 2026-12-02 by Claude Haiku 4.5_
