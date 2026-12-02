# Phase 2c Clarifications & Decisions

**Status:** Specification clarifications documented  
**Date:** 2026-12-02  
**Phase:** 2c (Asset Management Foundation)

---

## Key Clarifications for Phase 2c

### C1: Storage Organization & Versioning

**Clarification:** How should assets be organized in Netlify Blobs?

**Options:**
- **A (Recommended):** Versioned structure `/assets/v1/{assetId}/{filename}` with metadata stored separately at `/assets/v1/{assetId}/metadata.json`
  - **Pros:** Clear separation of binary and metadata, versioning allows future changes, easy to migrate to v2
  - **Cons:** Slight overhead for metadata reads
  
- **B:** Flat structure `/assets/{assetId}/{filename}` with metadata embedded in Blobs metadata tags
  - **Pros:** Simpler paths
  - **Cons:** Netlify Blobs metadata tags have size limits, less flexible for future changes

**Decision:** Option A (versioned)
- Rationale: Future-proofs the design, matches Phase 1 catalogue versioning approach, clear separation of concerns
- Implementation: T023 (Storage Architecture) will implement version-aware paths

---

### C2: Metadata Persistence: Immutable vs Mutable Fields

**Clarification:** Which asset fields should be immutable after creation?

**Immutable (from Phase 1 catalogue):**
- assetId, content_hash, filename, format, size_bytes, created_at
- Rationale: These identify the asset and cannot change without creating a new asset

**Mutable (editable after creation):**
- usages[], caption, credits, rights_notes, status (active/retired)
- Rationale: Editorial metadata that changes over time
- Validation: Only these fields accepted in PATCH requests; other fields ignored

**Decision:** As documented in Phase 2c spec
- Rationale: Prevents accidental mutation of asset identity, maintains audit trail of metadata changes
- Implementation: T024 (Metadata Models) will enforce field immutability in PATCH handler

---

### C3: Gallery CRUD: Pagination & Filtering Strategy

**Clarification:** How should asset list pagination and filtering work?

**Pagination:**
- GET `/api/media` with `limit` (default 20, max 100) and `offset` (default 0)
- Rationale: Offset-based pagination is simpler than cursor-based for small collections
- Phase 2c scope: Offset-based; Phase 2d can optimize with cursor if needed

**Filtering:**
- Support: `type` (image/video/document/other), `status` (active/retired), `usage` (match in usages[])
- Rationale: Common filter patterns for asset browsing
- Not in scope: Advanced filters (by date range, size range) — defer to Phase 2d

**Sorting:**
- Default: `created_at` descending (newest first)
- Supported: `created_at`, `updated_at`, `filename`
- Rationale: Most common browsing pattern

**Decision:** As documented
- Implementation: T025 (Gallery CRUD) will implement offset pagination with basic filters

---

### C4: Search Indexing: In-Memory vs Backend Service

**Clarification:** Should search indexing run in-memory or use a backend service?

**Options:**
- **A (Phase 2c):** In-memory index built from asset metadata during initialization
  - Pros: No external service, fast searches on small collections (<1000 assets)
  - Cons: Doesn't scale beyond 1000-5000 assets, index rebuild on server restart
  
- **B (Phase 2d+):** Netlify Blobs-based index or external search service (Algolia, MeiliSearch)
  - Pros: Scalable, persistent, can be used by frontend
  - Cons: Additional service, more complex implementation

**Decision:** Option A for Phase 2c, roadmap to Option B in Phase 2d
- Rationale: Adequate for content owner use case (Ash Shaw); indexing ~100-500 assets; can upgrade if needed
- Implementation: T026 (Search Indexing) builds in-memory index; Phase 2d evaluates Algolia integration

---

### C5: Error Classification & Retry Logic

**Clarification:** How granular should error classification be?

**Transient Errors (should retry):**
- Network timeout, 5xx server errors, 429 rate limiting
- Strategy: Exponential backoff (100ms → 200ms → 400ms, max 3 retries)

**Permanent Errors (fail fast):**
- 400 validation errors, 401 authentication, 403 forbidden, 409 conflict (duplicate asset)
- Strategy: Immediate failure with clear error message

**Unknown Errors:**
- Unexpected error codes
- Strategy: Log with context, fail with generic error message, don't retry

**Decision:** As documented
- Rationale: Prevents wasted retries on user errors; respects rate limits; provides clear feedback
- Implementation: T027 (Error Handling) will implement error classifier function

---

### C6: Audit Logging & Retention

**Clarification:** What metadata should be captured in audit logs?

**Captured:**
- Operation type (create, update, retire)
- Asset ID and filename
- User (admin Bearer token identifier)
- Timestamp (ISO8601)
- Changes (what fields changed, old value → new value)
- Result (success/failure + error message if failed)

**Not captured (privacy):**
- Full Bearer token value (only hash for identification)
- Sensitive metadata (rights_notes, credits if they contain personal info)

**Retention:**
- Audit logs kept for 12 months
- Rationale: Matches Phase 1 decision on data retention

**Decision:** As documented
- Rationale: Provides operational visibility while respecting privacy; matches existing project approach
- Implementation: T028 (Documentation) will define audit schema

---

## Success Criteria Validation

| Criterion | Clarification | Status |
|-----------|---------------|--------|
| **SC-C1:** All T023–T028 tasks have acceptance criteria met | Detailed in Phase 2c spec; refinement complete | ✅ Ready |
| **SC-C2:** 100+ unit tests for asset management layer | Minimum test targets set (T023: 10, T024: 15, T025: 20, T026: 15, T027: 18, T028: varies) | ✅ Ready |
| **SC-C3:** Performance baselines established | Storage <100ms, search <200ms for 1000 assets | ✅ Ready |
| **SC-C4:** WCAG 2.2 AA compliance for gallery UI | Testing patterns from Phase 2b proven; Phase 2c will follow | ✅ Ready |
| **SC-C5:** Documentation complete | Specification complete; architecture guide queued for T028 | ✅ Ready |
| **SC-C6:** All CI checks green | Established in Phase 2a/2b; maintained for Phase 2c | ✅ Ready |

---

## Implementation Priority & Dependencies

### Priority 1 (Critical Path - T023, T024):
1. **T023:** Storage Architecture — Foundation for all CRUD operations
   - Depends on: Phase 2a infrastructure
   - Blocks: T024, T025, T026
   
2. **T024:** Metadata Models — Defines data structure for all operations
   - Depends on: T023
   - Blocks: T025, T027

### Priority 2 (Core Features - T025, T026):
3. **T025:** Gallery CRUD — User-facing asset management
   - Depends on: T024
   - Can run parallel to: T026
   
4. **T026:** Search Indexing — Discovery and browsing enhancement
   - Depends on: T024
   - Can run parallel to: T025

### Priority 3 (Hardening - T027, T028):
5. **T027:** Error Handling — Reliability and user experience
   - Depends on: T025 (uses CRUD error patterns)
   - Can run parallel to: T028
   
6. **T028:** Documentation — Knowledge capture and testing patterns
   - Depends on: T023–T027
   - Quality gate for Phase 2d handoff

**Critical Path:** T023 → T024 → T025+T026 (parallel) → T027 → T028  
**Estimated Duration:** 10–14 days (matches Phase 2 planning)

---

## Phase 2d Considerations

**Decisions deferred to Phase 2d:**
- Advanced filtering (date range, size range, usage analytics)
- Search service integration (Algolia, MeiliSearch)
- Performance optimization (caching, pagination optimization)
- Full accessibility audit (Phase 2c follows Phase 2b patterns; Phase 2d does full audit)
- Asset versioning & rollback functionality

**Handoff assumptions:**
- Phase 2c establishes proven patterns that Phase 2d can extend
- Performance baselines captured in Phase 2c to inform Phase 2d optimization
- Error handling framework in T027 is extensible for Phase 2d use cases

---

## Questions Resolved ✅

| Question | Answer | Reference |
|----------|--------|-----------|
| Which fields are immutable? | assetId, content_hash, filename, format, size_bytes, created_at | C2 |
| How are assets organized in storage? | Versioned paths: `/assets/v1/{assetId}/{filename}` | C1 |
| What pagination strategy? | Offset-based (limit, offset); default limit 20, max 100 | C3 |
| When should we retry errors? | Transient (timeout, 5xx, 429); 3 retries max with exponential backoff | C5 |
| What's the search scope? | In-memory index for <1000 assets; upgrade to backend service in Phase 2d | C4 |
| How is audit logging handled? | ISO8601 timestamp, operation type, asset ID, user, changes, result | C6 |

---

## Next Steps

1. ✅ Clarifications documented (this file)
2. 📋 Generate detailed task breakdown with `/speckit-plan` or manual planning
3. 🎯 Create actionable task list with estimated effort (T-shirt sizes)
4. 🚀 Begin implementation starting with T023 (Storage Architecture)

---

**Clarifications approved and ready for implementation.**

*Created 2026-12-02 by Claude Haiku 4.5*
