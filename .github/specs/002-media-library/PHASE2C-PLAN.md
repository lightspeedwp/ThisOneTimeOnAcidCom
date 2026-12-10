# Phase 2c Implementation Plan: Asset Management Foundation

**Status:** Detailed implementation plan
**Date:** 2026-12-02
**Phase:** 2c (T023–T028)
**Branch:** `feat/media-library-phase2c-asset-mgmt`
**Base:** main (Phase 2a + 2b merged)

---

## Overview & Goals

**Primary Goal:** Build the core asset management layer enabling storage organization, metadata persistence, gallery CRUD operations, and search indexing.

**Success Metric:** 100% of T023–T028 acceptance criteria met, with 100+ unit tests, all CI checks passing, and production-ready code.

**Timeline:** 10–14 calendar days (estimated 5–8 development days)

---

## Task Breakdown: T023–T028

### T023: Storage Architecture (Priority 1 - Critical Path)

**Goal:** Establish asset storage organization in Netlify Blobs with versioning and atomic operations.

**Effort:** Medium (3–4 days)

**Dependencies:** None (Phase 2a infrastructure available)

**Blocking:** T024, T025, T026, T027

**Key Deliverables:**
1. Storage path design: `/assets/v1/{assetId}/{filename}` and `/assets/v1/{assetId}/metadata.json`
2. Versioning strategy: Path-based versioning for future migrations
3. Netlify Blobs adapter: Methods for atomic binary/metadata operations
4. Concurrent write handling: Conflict-free uploads, idempotent operations
5. Performance baseline: Measure storage latency (<100ms target)

**Detailed Steps:**

| Step | Description | Subtasks | Tests |

|------|-------------|----------|-------|
| 1 | Design storage interface | Define AssetStorage TypeScript interface; document versioning strategy | 2 (interface, versioning) |

| 2 | Implement storage adapter | Blobs read/write for binary; metadata serialization; atomic operations | 3 (write, read, atomic) |
| 3 | Test concurrent access | Multiple parallel uploads; write conflicts; idempotency | 3 (concurrent, conflict, idempotent) |

| 4 | Performance validation | Measure storage latency; set baselines; profile hot paths | 2 (latency, profile) |

**Acceptance Criteria:**
- ✅ Storage paths are deterministic and versioned
- ✅ Asset metadata stored separately from binary (Blobs key-value model)
- ✅ Concurrent upload/retrieval operations use atomic writes (Blobs conditional writes)
- ✅ 10+ tests for path generation, versioning, concurrent access, edge cases
- ✅ Performance baseline: storage write <100ms, read <100ms
- ✅ Documentation: storage adapter API documented with code examples

**Code Files to Create/Modify:**
- `src/admin/services/assetStorage.ts` — Storage adapter (new)
- `src/admin/types/storage.ts` — Storage interfaces (new)
- `tests/admin/services/assetStorage.test.ts` — Storage tests (new)

**Definition of Done:**
- Code merged to feat/media-library-phase2c-asset-mgmt
- 10+ tests passing with 100% coverage
- Storage adapter fully documented
- Performance baselines captured in PHASE2C-PROGRESS.md

---

### T024: Metadata Models & Persistence (Priority 1 - Critical Path)

**Goal:** Implement CRUD operations for asset metadata with audit trails.

**Effort:** Medium (3–4 days)

**Dependencies:** T023 (requires storage adapter)

**Blocking:** T025, T026, T027

**Key Deliverables:**
1. AssetMetadata schema: Extended Phase 1 catalogue with mutable fields
2. CRUD operations: Create, read, update, retire with validation
3. Audit trail: Capture operation type, timestamp, changes, result
4. Mutation guards: Prevent mutation of immutable fields
5. Performance: Measure metadata latency (<100ms target)

**Detailed Steps:**

| Step | Description | Subtasks | Tests |

|------|-------------|----------|-------|
| 1 | Define metadata schema | Zod schema (immutable + mutable); validation rules; audit fields | 2 (schema, validation) |

| 2 | Implement CRUD operations | Create, read (single + bulk), update (mutable only), retire | 4 (create, read, update, retire) |
| 3 | Add audit logging | Operation tracking; change capture; result logging | 3 (create audit, capture changes, log result) |

| 4 | Validate mutation guards | Test immutable field protection; error handling | 3 (immutable protect, error on mutation, edge cases) |
| 5 | Performance validation | Measure metadata latency; set baselines | 2 (latency, profile) |

**Acceptance Criteria:**
- ✅ Metadata schema includes all Phase 1 catalogue fields + mutable extensions
- ✅ Create/read/update/delete operations tested (12+ test cases)
- ✅ Audit trail captures changes with timestamps and operation context
- ✅ Mutable fields constrained (no mutation of immutable fields)
- ✅ Performance baseline: metadata operation <100ms
- ✅ 15+ tests with 100% coverage

**Code Files to Create/Modify:**
- `src/admin/types/metadata.ts` — Metadata schema (new)
- `src/admin/services/assetMetadata.ts` — CRUD operations (new)
- `src/admin/services/auditLog.ts` — Audit logging (new)
- `tests/admin/services/assetMetadata.test.ts` — Metadata tests (new)

**Definition of Done:**
- Code merged to feat/media-library-phase2c-asset-mgmt
- 15+ tests passing with 100% coverage
- CRUD operations fully documented
- Audit trail schema documented

---

### T025: Gallery CRUD Operations (Priority 2)

**Goal:** Implement asset list, detail view, and filtering for admin gallery.

**Effort:** Medium-Large (4–5 days)

**Dependencies:** T024 (requires metadata models)

**Can run parallel to:** T026 (independent implementations)

**Key Deliverables:**
1. GET `/api/media` with pagination (limit, offset, sort)
2. GET `/api/media/{assetId}` with metadata + binary retrieval
3. PATCH `/api/media/{assetId}` for metadata updates (caption, credits, rights_notes, usages)
4. DELETE `/api/media/{assetId}` for asset retirement
5. Filtering: type, status, usage context
6. Pagination: offset-based with configurable limit (default 20, max 100)
7. Performance: list load <1s, detail fetch <500ms

**Detailed Steps:**

| Step | Description | Subtasks | Tests |

|------|-------------|----------|-------|
| 1 | Implement list endpoint | Query builder; pagination logic; filter application | 3 (query, pagination, filtering) |

| 2 | Implement detail endpoint | Metadata + binary retrieval; error handling | 2 (detail fetch, binary retrieval) |
| 3 | Implement metadata update endpoint | PATCH route; mutable field validation; audit trail recording | 3 (mutable field validation, audit logging, error handling) |

| 4 | Implement asset retirement endpoint | DELETE route; status update to retired; audit trail recording | 2 (retirement logic, audit logging) |
| 5 | Add sorting & filtering | Support sort by created_at/updated_at/filename; type/status/usage filters | 4 (sort, type filter, status filter, usage filter) |

| 6 | Performance optimization | Query optimization; lazy loading; caching strategy | 3 (latency, throughput, caching) |
| 7 | Error handling | 404 for missing assets; 409 for immutable field mutation; validation errors; network failures | 4 (404, immutable field, validation, network) |

| 8 | Integration testing | E2E test of gallery browsing and CRUD workflow | 2 (browse, CRUD operations) |

**Acceptance Criteria:**
- ✅ GET `/api/media` list endpoint supports pagination (default limit 20, max 100)
- ✅ GET `/api/media/{assetId}` detail endpoint returns metadata + binary in single request
- ✅ PATCH `/api/media/{assetId}` updates mutable fields (caption, credits, rights_notes, usages)
- ✅ DELETE `/api/media/{assetId}` retires assets (sets status to retired)
- ✅ Filtering by type, status, usage works correctly
- ✅ Performance: list <1s, detail <500ms for 50 MiB asset
- ✅ Proper error handling (404, 409 for immutable fields, validation errors, network failures)
- ✅ 20+ tests with 100% coverage (GET, PATCH, DELETE operations tested)

**Code Files to Create/Modify:**
- `src/admin/services/assetGallery.ts` — Gallery CRUD (new)
- `src/admin/hooks/useAssetGallery.ts` — Hook for gallery operations (new)
- `src/admin/components/AssetBrowser.tsx` — Gallery UI component (new)
- `tests/admin/services/assetGallery.test.ts` — Gallery tests (new)
- `tests/admin/components/AssetBrowser.test.tsx` — Component tests (new)

**Definition of Done:**
- Code merged to feat/media-library-phase2c-asset-mgmt
- 20+ tests passing with 100% coverage
- Endpoints documented with request/response schemas
- E2E test validates complete gallery workflow

---

### T026: Search Indexing Infrastructure (Priority 2)

**Goal:** Prepare asset search with full-text indexing on metadata fields.

**Effort:** Medium (3–4 days)

**Dependencies:** T024 (requires metadata models)

**Can run parallel to:** T025 (independent implementations)

**Key Deliverables:**
1. Searchable fields: filename, alt_text, caption, credits, provenance
2. In-memory search index (Phase 2c scope)
3. Query parser: basic operators (AND/OR), field-specific search
4. Substring matching: search "book" matches "handbook.jpg"
5. Index rebuild: atomic refresh on asset changes

**Detailed Steps:**

| Step | Description | Subtasks | Tests |

|------|-------------|----------|-------|
| 1 | Design search schema | Define indexed fields; tokenization strategy; weighting | 2 (schema, tokenization) |

| 2 | Implement in-memory index | Build index from asset metadata; refresh on changes | 3 (build, refresh, consistency) |
| 3 | Implement query parser | Parse simple queries; handle operators; field selectors | 3 (parse query, operators, fields) |

| 4 | Implement substring search | Tokenization; fuzzy matching setup (basic) | 2 (substring, tokenization) |
| 5 | Performance validation | Search latency for 100-1000 assets; memory usage | 3 (latency, memory, scaling) |

| 6 | Integration testing | E2E search workflow; relevance validation | 2 (search results, relevance) |

**Acceptance Criteria:**
- ✅ Search index includes all required fields
- ✅ Query parser handles basic operators and field selectors
- ✅ Substring search works (e.g., "book" matches "handbook.jpg")
- ✅ Index refreshes atomically on asset create/update/retire
- ✅ Performance: search <200ms for 1000 assets
- ✅ 15+ tests with 100% coverage

**Code Files to Create/Modify:**
- `src/admin/services/assetSearch.ts` — Search service (new)
- `src/admin/types/search.ts` — Search types (new)
- `src/admin/hooks/useAssetSearch.ts` — Search hook (new)
- `tests/admin/services/assetSearch.test.ts` — Search tests (new)

**Definition of Done:**
- Code merged to feat/media-library-phase2c-asset-mgmt
- 15+ tests passing with 100% coverage
- Search API documented
- Performance baselines captured

---

### T027: Error Handling & Retry Logic (Priority 3)

**Goal:** Handle transient failures and provide graceful degradation.

**Effort:** Small-Medium (2–3 days)

**Dependencies:** T025 (uses CRUD error patterns)

**Can run parallel to:** T028

**Key Deliverables:**
1. Error classification: transient vs permanent
2. Retry logic: exponential backoff (100ms → 200ms → 400ms, max 3 retries)
3. Circuit breaker: prevent cascading Netlify Blobs failures
4. User-facing messages: clear error feedback per error type
5. Error logging: context capture for debugging

**Detailed Steps:**

| Step | Description | Subtasks | Tests |

|------|-------------|----------|-------|
| 1 | Classify errors | Define transient vs permanent; create classifier | 2 (classifier, transient/permanent) |

| 2 | Implement retry logic | Exponential backoff; max retries; backoff jitter | 3 (backoff, max retries, jitter) |
| 3 | Implement circuit breaker | State machine; threshold; reset logic | 3 (state transitions, threshold, reset) |

| 4 | Add user messages | Error messages per type; actionable feedback | 2 (message text, actionability) |
| 5 | Add error logging | Context capture; stack trace; metadata | 3 (logging, context, stack trace) |

| 6 | Error recovery testing | Retry scenarios; circuit breaker trips; recovery | 3 (retry success, circuit break, recovery) |

**Acceptance Criteria:**
- ✅ Transient errors retry up to 3 times with exponential backoff
- ✅ Permanent errors fail fast with clear messages
- ✅ Circuit breaker prevents cascading failures
- ✅ Error logs capture operation, context, stack trace
- ✅ User-facing messages are clear and actionable
- ✅ 18+ tests with 100% coverage

**Code Files to Create/Modify:**
- `src/admin/services/errorHandler.ts` — Error classification & handling (new)
- `src/admin/services/retryLogic.ts` — Retry and circuit breaker (new)
- `src/admin/constants/errorMessages.ts` — User-facing messages (new)
- `tests/admin/services/errorHandler.test.ts` — Error handling tests (new)

**Definition of Done:**
- Code merged to feat/media-library-phase2c-asset-mgmt
- 18+ tests passing with 100% coverage
- Error handling patterns documented
- User message guide created

---

### T028: Documentation & Testing Framework (Priority 3)

**Goal:** Establish testing patterns and document Phase 2c architecture.

**Effort:** Small-Medium (2–3 days)

**Dependencies:** T023–T027 (all core tasks complete)

**Quality gate for Phase 2d handoff**

**Key Deliverables:**
1. Architecture guide: storage, metadata, CRUD, search
2. Testing guide: unit, integration, E2E patterns
3. Performance baselines: storage, metadata, search, CRUD latency
4. Troubleshooting guide: common failure modes and solutions
5. Code patterns: reusable patterns for Phase 2d to follow

**Detailed Steps:**

| Step | Description | Subtasks | Docs |

|------|-------------|----------|------|
| 1 | Write architecture guide | Storage organization; data flow; component structure | 3 (storage, data flow, components) |

| 2 | Write testing guide | Unit test patterns; integration test patterns; E2E patterns | 3 (unit, integration, E2E) |
| 3 | Capture performance baselines | Storage latency; metadata latency; search latency; CRUD latency | 4 (storage, metadata, search, CRUD) |

| 4 | Write troubleshooting guide | Common issues; debug steps; resolution paths | 3 (logging, debugging, resolution) |
| 5 | Document code patterns | Reusable patterns; best practices; anti-patterns | 3 (CRUD patterns, error patterns, performance patterns) |

| 6 | Create API reference | Endpoint schemas; type definitions; examples | 3 (storage API, gallery API, search API) |

**Acceptance Criteria:**
- ✅ Architecture guide covers storage, metadata, CRUD, search
- ✅ Testing guide includes unit, integration, E2E patterns with examples
- ✅ Performance baselines documented (latency, throughput)
- ✅ Troubleshooting guide covers common failure modes
- ✅ All code comments follow project conventions
- ✅ Documentation is complete and clear for Phase 2d handoff

**Code Files to Create/Modify:**
- `.github/specs/002-media-library/PHASE2C-ARCHITECTURE.md` — Architecture guide (new)
- `.github/specs/002-media-library/PHASE2C-TESTING.md` — Testing guide (new)
- `.github/specs/002-media-library/PHASE2C-PERFORMANCE.md` — Performance baselines (new)
- `.github/specs/002-media-library/PHASE2C-TROUBLESHOOTING.md` — Troubleshooting (new)
- Inline code comments throughout src/admin/ — Implementation documentation

**Definition of Done:**
- Documentation merged to .github/specs/002-media-library/
- Code fully commented per project conventions
- Performance baselines captured and validated
- Phase 2d has clear patterns to follow

---

## Critical Path & Parallelization

```text
START
  │
  ├─→ T023: Storage Architecture (3-4 days) ──┐
                                              │
  ├─→ T024: Metadata Models (3-4 days) ◄─────┤ Depends on T023
       │                                       │
       ├─→ T025: Gallery CRUD (4-5 days) ┐    │
       │         ├─→ T026: Search (3-4 days) ├─→ Parallel (can start once T024 done)
       │         │                             │
       │         └─────────────────────────────┘
       │
       └─→ T027: Error Handling (2-3 days) ───┐
                                               ├─→ Sequential (uses patterns from T025)
       T028: Documentation (2-3 days) ◄────────┤
                                               └─→ Quality gate
       │
       v
      DONE
```text
**Optimal Execution Order:**
1. **Days 1-4:** T023 (Storage) in parallel with T024 preparation
2. **Days 2-5:** T024 (Metadata) starts after T023 progress
3. **Days 5-9:** T025 (Gallery) + T026 (Search) in parallel (both need T024)
4. **Days 8-10:** T027 (Error Handling) uses patterns from T025
5. **Days 10-12:** T028 (Documentation) validates all tasks complete
6. **Days 12-14:** Buffer for QA, testing, refinement

**Parallel Work:**
- T025 and T026 can be assigned to different developers (independent implementations)
- T027 and T028 can start before prior tasks completely finish

---

## Quality Gates & Validation

### Code Quality
- ✅ ESLint + Prettier: All files pass linting
- ✅ TypeScript: Strict mode, no `any` types
- ✅ Tests: 100% coverage on critical paths, >80% overall
- ✅ Security: No hardcoded secrets, constant-time operations

### Functionality
- ✅ All acceptance criteria met (documented in task sections)
- ✅ No regression: Phase 2a + 2b functionality still works
- ✅ Performance: Latency baselines met (<100ms storage, <200ms search)
- ✅ Accessibility: WCAG 2.2 AA patterns from Phase 2b applied

### CI/CD
- ✅ Build: 5054+ modules, <3s build time
- ✅ Tests: 100+ tests passing, >80% coverage
- ✅ Linting: ESLint + Prettier clean
- ✅ Branch: Proper naming convention (feat/media-library-phase2c-asset-mgmt)

---

## Testing Strategy

| Test Level | Scope | Coverage | Effort |

|-----------|-------|----------|--------|
| **Unit** | Service/hook logic (storage, metadata, gallery, search, errors) | 50-60 tests | 40% |

| **Integration** | Multi-service interactions (CRUD with audit, search with filtering) | 20-30 tests | 30% |
| **E2E** | Complete workflows (upload → browse → edit → retire) | 10-15 tests | 20% |

| **Performance** | Latency/throughput baselines, profiling | 10+ measures | 10% |

**Test Tools:**
- Jest + React Testing Library: Component & service tests
- Vitest with jsdom: Browser-based tests (from Phase 2a)
- Playwright: E2E workflows
- Custom profiling: Performance baselines

---

## Handoff to Phase 2d

**What Phase 2c Provides:**
- ✅ Proven storage and metadata architecture
- ✅ CRUD patterns reusable for asset analytics, versioning
- ✅ Search infrastructure extensible to Algolia integration
- ✅ Error handling framework ready for more sophisticated retry logic
- ✅ Testing patterns and documentation for Phase 2d to follow

**What Phase 2d Will Add:**
- Advanced filtering (date range, size range, usage analytics)
- Search service integration (Algolia, MeiliSearch)
- Performance optimization (caching, pagination optimization)
- Full accessibility audit
- Asset versioning & rollback functionality
- Production hardening & monitoring

---

## Success Metrics Summary

| Metric | Target | Verification |

|--------|--------|--------------|
| Test Coverage | >80% overall | Coverage report on merge |

| Test Count | 100+ | Test suite output |
| Performance | Storage <100ms, search <200ms | Benchmark results |

| Linting | 0 errors | ESLint output |
| Build | <3s, 5000+ modules | Build log |

| Accessibility | WCAG 2.2 AA patterns | Phase 2b patterns applied |
| Documentation | Complete | Merged .md files |

| CI Checks | All green | GitHub Actions |

---

## Resources & References

- **Phase 2c Spec:** `.github/specs/002-media-library/PHASE2C-PROGRESS.md`
- **Phase 2c Clarifications:** `.github/specs/002-media-library/PHASE2C-CLARIFICATIONS.md`
- **Phase 2a Foundation:** `.github/specs/002-media-library/PHASE2A-FOUNDATION.md`
- **Phase 2b Upload:** `.github/specs/002-media-library/PHASE2B-UPLOAD-STATUS.md`
- **Phase 2 Data Model:** `.github/specs/002-media-library/data-model.md`
- **API Contracts:** `.github/specs/002-media-library/contracts/`

---

## Next Steps

1. ✅ Clarifications documented (PHASE2C-CLARIFICATIONS.md)
2. ✅ Implementation plan created (this file)
3. 📋 Create detailed task list with story points
4. 🎯 Assign developers and begin T023 (Storage Architecture)
5. 📊 Set up progress tracking (GitHub issues or Linear)
6. 🧪 Establish testing CI pipeline
7. 📝 Daily standups to track progress against 10-14 day timeline

---

**Implementation plan ready for execution.**

_Created 2026-12-02 by Claude Haiku 4.5_
_Detailed task breakdown, dependencies, and testing strategy for Phase 2c (T023–T028)_
