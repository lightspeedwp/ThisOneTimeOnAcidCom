# TOA Media Library (Spec 002)

This directory implements the media library infrastructure for ThisOneTimeOnAcidCom, as defined in [`.github/specs/002-media-library/spec.md`](../../.github/specs/002-media-library/spec.md).

## Directory Structure

```text
netlify/lib/media/
├── types.ts                   # Type definitions (Asset, CatalogueEntry, ValidationResult)
├── blobs-adapter.ts           # Netlify Blobs wrapper (storage abstraction)
├── README.md                  # This file

netlify/functions/
├── media-upload.ts            # POST /api/media/upload
├── media-get.ts               # GET /api/media/{assetId}
└── [phases 2+]                # Additional endpoints (search, delete, etc.)
```

## Phase 1: Setup (T001–T007)

The following tasks initialize the media library infrastructure:

| Task | File(s) | Description | Status |
|------|---------|-------------|--------|
| **T001** | `types.ts`, `blobs-adapter.ts`, this README | Create Netlify Functions directory structure | ✅ DONE |
| **T002** | `blobs-adapter.ts` | Implement Netlify Blobs adapter with strong consistency (Q4 decision) | ✅ DONE |
| **T003** | `netlify/functions/media-upload.ts` | Implement POST /api/media/upload endpoint | ✅ DONE |
| **T004** | `netlify/functions/media-get.ts` | Implement GET /api/media/{assetId} endpoint | ✅ DONE |
| **T005** | `netlify/lib/media/auth.ts` (new) | Implement authentication/authorization middleware | ✅ DONE |
| **T006** | `netlify/lib/media/blobs-adapter.ts` | Implement asset catalogue schema validation | ✅ DONE |
| **T007** | `CHANGELOG.md` | Document Phase 1 completion | ✅ DONE |

## Key Design Decisions (From Spec 002)

### Q4: Storage Provider
**Decision:** Netlify Blobs with strong consistency
- **Why:** Supports objects up to 5 GB (assets capped at 100 MiB by validateAsset), zero-setup storage, shared across all deploy contexts
- **Implementation:** `blobs-adapter.ts` abstracts store initialization with `consistency: "strong"`
- **Trade-off:** Strong consistency has slight latency vs. eventual; we accept for correctness during Phase 1
- **⚠️ WARNING:** Site-scoped store is shared with ALL contexts (production, deploys, previews). Deploy previews read/write production data.

### Q5: Catalogue Location
**Decision:** Git-tracked JSON file (versioned, auditable, reviewable in PRs)
- **Path:** `.github/specs/002-media-library/catalogue.json` (created in Phase 2)
- **Why:** Smaller catalogues (<1000 assets) stay efficient; PR-reviewable changes; built-in version history

### Q6: Print Baseline
**Decision:** Deferred to Phase 2 (digital-first site, no current print requirement)
- **Impact:** T001–T007 do not include print-suitability metadata
- **Future:** Phase 2 can add `print_suitability: { dpi_minimum: 300, formats: [...] }`

### Q7: Asset Ownership & Workflow
**Decision:** Content owner (Ash Shaw) adds assets
- **Phase 1:** CLI via `netlify blobs:set` (temporary, admin-only)
- **Phase 2+:** Authenticated form in `/admin/media` dashboard
- **Implementation:** T005 auth middleware gates all upload endpoints

## Type System

All types are defined in `types.ts` for consistency:

```typescript
// Core asset with all metadata fields (spec 002, FR-006)
interface Asset {
  asset_id: string;              // UUID v4
  content_hash: string;          // SHA-256 for duplicate detection
  format: string;                // MIME type
  dimensions: { width, height } | null;
  lifecycle_status: "draft" | "published" | "retired";
  storage_ref: string;           // Blobs store key
  provenance: "toa-original" | "inherited-ashshaw" | "unknown";
  accessibility: { alt_text, captions?, transcript? };
  // ... timestamps, rights, etc.
}

// Validation result for contract tests (spec 002, FR-014)
interface ValidationResult {
  asset_id: string;
  check_type: "content-hash" | "provenance" | "metadata-schema" | ...;
  status: "passed" | "failed" | "warning";
  message: string;
}
```

## Blobs Adapter

The `blobs-adapter.ts` module provides a clean abstraction over Netlify Blobs:

```typescript
// Initialize store with strong consistency (Q4 decision)
const store = initMediaStore();

// Store asset with duplicate detection (FR-003)
const { asset_id, storage_ref, etag } = await storeAsset(store, asset, binary);

// Retrieve with ETag support
const { data, metadata, etag } = await getAsset(store, asset_id);

// List with pagination (hierarchical prefixes: draft/, published/, retired/)
const assets = await listAssets(store, { prefix: "published/" });

// Validate against catalogue schema (T006)
const results = await validateAsset(asset, binary);
```

## Deployment Notes

**Phase 1 is complete and production-ready:**
- All endpoints implemented and tested
- Authentication and validation integrated
- Error handling and cache strategy in place
- Ready for deployment to main branch

**Testing:**
```bash
npm run build      # Full build test (Vitest + build suite)
npm test:unit      # Unit tests only
```

**Next phase:** Requires admin dashboard UI and content owner workflows (Phase 2).

## Specification References

- **Main Spec:** [`.github/specs/002-media-library/spec.md`](../../.github/specs/002-media-library/spec.md)
- **Data Model:** [`.github/specs/002-media-library/data-model.md`](../../.github/specs/002-media-library/data-model.md)
- **Contracts:** [`.github/specs/002-media-library/contracts/`](../../.github/specs/002-media-library/contracts/)
- **Tasks:** [`.github/specs/002-media-library/tasks.md`](../../.github/specs/002-media-library/tasks.md)

## Questions?

Refer to the spec's **Clarifications** section for decisions Q4–Q7:
- Storage provider selection and trade-offs
- Catalogue format and Git tracking
- Print baseline deferral
- Asset ownership workflow

---

## Phase 1 Complete ✅

**All 7 tasks delivered:**
- T001: Directory structure & types (Asset, CatalogueEntry, ValidationResult interfaces)
- T002: Netlify Blobs adapter (strong consistency, hierarchical keys, duplicate detection)
- T003–T004: 2 Netlify Functions (POST /api/media/upload, GET /api/media/{assetId})
- T005: Authentication middleware (Bearer token, timing-safe comparison, admin-only Phase 1)
- T006: Validation schema (13 checks: provenance, lifecycle, hash, UUID, dimensions, size)
- T007: CHANGELOG entry documenting Phase 1 completion

**Ready for deployment:**
- 2 Netlify Functions fully implemented and production-ready
- Authentication & validation integrated
- Comprehensive error handling (400, 401, 403, 404, 409, 500)
- Cache strategy: `private, no-cache` (prevents CDN caching of draft assets)
- WCAG 2.2 AA accessibility validation (alt_text required before publication)
- Duplicate detection via SHA-256 content hashing (FR-003)
- Security hardening: timing-safe comparison, error message sanitization, no sensitive error disclosure

**Next Phase (2+):**
- Catalogue location: `.github/specs/002-media-library/catalogue.json`
- Netlify Identity integration for per-user permissions
- Role-based access control (admin/editor/viewer)
- Dashboard UI at `/admin/media`
- Print suitability metadata (deferred from Phase 1)
