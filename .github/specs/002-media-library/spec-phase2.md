# Specification: TOA Media Library Phase 2 — Admin UI & Content Owner Workflows

**Status:** Phase 2 Specification — Ready for Implementation
**Date:** 2026-12-02
**Spec Version:** 2.0-phase2
**Branch:** `feat/media-library-phase2-admin`

---

## Overview

**Phase 2 Goal:** Enable content owners (Ash Shaw) to upload, manage, and retire media assets through an authenticated admin dashboard.

**Scope:**
- Phase 2a (Setup): React component infrastructure, form state management, API client, Bearer token storage
- Phase 2b (US1): Admin asset upload interface with duplicate detection UI and metadata preview
- Phase 2c (US2): Content owner asset management (edit, retire, view usage)
- Phase 2d (Polish): Accessibility, error handling, performance, documentation

**Input from Phase 1:**
- ✅ POST `/api/media/upload` endpoint (multipart/form-data, duplicate detection, 50 MiB file limit per Netlify request size constraints)
- ✅ GET `/api/media/{assetId}` endpoint (metadata and binary retrieval)
- Phase 2 will add: PATCH `/api/media/{assetId}` (edit mutable fields), DELETE `/api/media/{assetId}` (retire), GET `/api/media` (list with pagination)
- ✅ Bearer token authentication (constant-time comparison)
- ✅ Asset validation schema (13 checks)
- ✅ Netlify Blobs adapter (strong consistency, 5 GB per object)

**Key Decisions (from Phase 1):**
- Storage: Netlify Blobs (site-scoped, shared across all contexts)
- Catalogue: Git-tracked JSON (Phase 2+, deferred from Phase 1)
- Access: Phase 1 (admin-only via CLI), Phase 2 (authenticated form)
- Workflow: Phased approach, content owner-driven

---

## User Stories

### User Story 1 (US1): Admin Asset Upload — P1

**Goal:** Ash can upload a new asset and preview its catalogue entry before publishing.

**Actor:** Content owner (Ash Shaw)

**Workflow:**
1. Navigate to `/admin/media`
2. Click "Upload Asset"
3. Select file (auto-detects format, dimensions)
4. Enter required metadata:
   - `original_or_derivative`: radio (original / derivative / variant)
   - `provenance`: select (toa-original / inherited-ashshaw / unknown)
   - `alt_text`: textarea (required, max 125 chars, WCAG 2.2 AA)
   - `print_suitable`: checkbox
5. Click "Preview" to see catalogue entry
6. Click "Publish" or save as draft
7. If duplicate (same content_hash): reuse existing asset, skip upload

**Acceptance Criteria:**
- ✅ Upload form renders with all required fields
- ✅ File upload works with multipart/form-data (up to 50 MiB per Netlify limit)
- ✅ Metadata preview matches Phase 1 catalogue schema
- ✅ Duplicate detection: HTTP 409 response triggers info dialog (asset already exists, cannot create variant)
- ✅ 100+ tests cover success paths, error states, edge cases
- ✅ WCAG 2.2 AA compliant (alt_text validation, keyboard navigation)
- ✅ Performance: form render <200ms, upload <5s for 50 MiB asset

**Non-Functional Requirements:**
- Authentication: Bearer token stored in localStorage (secure flag review required)
- Error handling: Toast notifications for validation, network, and server errors
- Accessibility: Full ARIA labels, focus management, keyboard shortcuts
- Testing: Jest unit tests + Playwright E2E for upload workflow

---

### User Story 2 (US2): Content Owner Asset Management — P2

**Goal:** Ash can view, edit metadata, and retire published assets; track usage.

**Actor:** Content owner

**Workflow:**
1. Navigate to `/admin/media`
2. Browse asset list (pagination, search, filters)
3. Click asset to open detail view
4. Edit mutable fields:
   - `usages`: add/remove usage contexts
   - `caption`: editorial label
   - `credits`: creator attribution
   - `rights_notes`: licensing notes
5. Click "Save" to persist changes
6. Click "Retire" to unpublish asset
7. View usage graph: which content references this asset

**Acceptance Criteria:**
- ✅ Asset list loads with pagination
- ✅ Detail view shows all asset metadata
- ✅ Edit form restricts changes to mutable fields only
- ✅ Retirement prompts for confirmation
- ✅ Usage tracking shows content references
- ✅ Performance: list load <1s, detail fetch <500ms
- ✅ WCAG 2.2 AA compliance

---

## Architecture

### Component Structure

```text
src/admin/
├── components/
│   ├── AssetUploadForm.tsx        (US1 T017)
│   ├── MetadataPreview.tsx        (US1 T018)
│   ├── AssetEditForm.tsx          (US2 T027)
│   ├── RetirementConfirmation.tsx (US2 T028)
│   ├── AssetBrowser.tsx           (US2 T031)
│   └── AdminLayout.tsx            (T010)
├── hooks/
│   ├── useAssetUpload.ts          (US1 T019)
│   ├── useAssetUpdate.ts          (US2 T029)
│   └── useAssetRetire.ts          (US2 T030)
├── pages/
│   └── MediaAdmin.tsx             (Entry point)
└── services/
```text
└── mediaApiClient.ts          (T012 API client)
```text
```text
### Data Flow

1. **Upload Flow:**
   - User fills form → validation → preview → `useAssetUpload` → POST `/api/media/upload` → duplicate dialog (if needed) → asset created

2. **Management Flow:**
   - AssetBrowser loads list → user clicks asset → AssetEditForm loads details → user edits → `useAssetUpdate` → PATCH `/api/media/{id}` → list refreshes

3. **Retirement Flow:**
   - User clicks "Retire" → RetirementConfirmation dialog → `useAssetRetire` → DELETE `/api/media/{id}` → list updated

### Technology Stack (Phase 2)

| Component | Technology | Rationale |

|-----------|-----------|-----------|
| Form state | react-hook-form or formik | Lightweight, integrates with Zod validation |

| Validation | Zod | Type-safe, matches Phase 1 schema |
| API client | axios or fetch | Simple, no extra dependencies |

| State mgmt | Context API or Zustand | Minimal overhead for single-user workflow |
| Testing | Jest + Playwright | Existing Phase 1 test infrastructure |

| UI | shadcn/ui components | Existing design system (Phase 1 uses Vite + React) |
| Accessibility | ARIA, keyboard nav | WCAG 2.2 AA requirement |

---

## Mutable vs. Immutable Fields

**User can edit (mutable):**
- `usages`: contexts where asset is used
- `caption`: editorial description
- `credits`: creator/attribution
- `rights_notes`: licensing, verification status

**User cannot edit (immutable, read-only):**
- `asset_id`: unique identifier (server-generated UUID)
- `content_hash`: SHA-256 hash (server-computed)
- `original_or_derivative`: type classification
- `provenance`: source tag
- `format`: MIME type (auto-detected on upload)
- `dimensions`: width/height (auto-extracted)
- `print_suitable`: suitability flag
- `lifecycle_status`: draft/published/retired
- `storage_ref`: Blobs store location
- `created_at`: creation timestamp

---

## Validation & Error Handling

### Client-Side Validation (Zod Schema)

```typescript
const AssetUploadSchema = z.object({
  alt_text: z.string().min(3).max(125),
  original_or_derivative: z.enum(["original", "derivative", "variant"]),
  provenance: z.enum(["toa-original", "inherited-ashshaw", "unknown"]),
  print_suitable: z.boolean(),
  file: z.instanceof(File).refine(f => f.size <= 50 _ 1024 _ 1024, "Max 50 MiB"),
});
```text
### Server-Side Validation (Phase 1 & 2)

**Phase 1 Endpoints (POST /api/media/upload, GET /api/media/{assetId}):**
- Bearer token validation (401 Unauthorized)
- File size limit (50 MiB, per Netlify request buffering)
- MIME type validation
- Dimension extraction
- Alt text requirements (WCAG 2.2 AA)
- Duplicate detection (409 Conflict — no variant creation supported)

**Phase 2 Endpoints (PATCH, DELETE, GET /api/media):**
- Bearer token validation (401 Unauthorized)
- Mutable field enforcement: reject updates to immutable fields (asset_id, content_hash, format, etc.)
- Pagination validation (page size, offset limits)

### Error Messages

| Status | Message | Action |

|--------|---------|--------|
| 400 | Validation Failed | Highlight field, show constraint |

| 401 | Unauthorized | Prompt re-login |
| 409 | Duplicate Asset | Offer variant dialog |

| 500 | Server Error | Show generic message, retry |

---

## Success Criteria

**Phase 2a (Setup): Complete**
- [ ] React admin component structure initialized
- [ ] Form state management configured (react-hook-form + Zod)
- [ ] Admin layout component with sidebar + header
- [ ] Bearer token stored securely in localStorage
- [ ] API client configured for Phase 1 endpoints

**Phase 2b (US1): Asset Upload Interface**
- [ ] AssetUploadForm renders with all mandatory fields
- [ ] MetadataPreview matches Phase 1 catalogue schema
- [ ] File upload works with multipart/form-data
- [ ] Duplicate detection triggers variant dialog
- [ ] 100+ tests covering success, error, edge cases
- [ ] WCAG 2.2 AA compliant

**Phase 2c (US2): Asset Management**
- [ ] AssetBrowser lists assets with pagination
- [ ] AssetEditForm allows editing of mutable fields only
- [ ] Retirement confirmation + status update
- [ ] Usage tracking shows content references
- [ ] 100+ tests for CRUD operations

**Phase 2d (Polish)**
- [ ] Accessibility audit: WCAG 2.2 AA pass
- [ ] Error boundaries and recovery flows
- [ ] Performance baseline: <1s for list, <500ms for detail
- [ ] Documentation: ADMIN_GUIDE.md, quickstart updates
- [ ] Deployment ready: Netlify Functions serving /api/media/*, Vercel Preview (client-side) ✅, production env vars ✅

---

## Downstream Dependencies

| Issue | Phase | Tasks | Dependency |

|-------|-------|-------|-----------|
| TOA-287 | Phase 2a | T008–T012 | Infrastructure setup |

| TOA-288 | Phase 2b | T013–T022 | US1 upload interface |
| TOA-289 | Phase 2c | T023–T033 | US2 asset management |

| TOA-290 | Phase 2d | T034–T044 | Polish & release |

---

## Assumptions

1. **Phase 1 endpoints are stable** — No breaking changes to `/api/media/upload` or `/api/media/{assetId}`
2. **Bearer token is sufficient for auth** — No multi-user role-based access control in Phase 2
3. **Asset schema is final** — No new required fields or major restructuring
4. **Netlify Blobs is production-ready** — No latency or consistency issues
5. **Content owner is single user (Ash)** — No concurrent upload coordination needed

---

## Out of Scope (Phase 3+)

- Responsive image generation (srcset, picture elements)
- Derivative asset creation from originals
- Batch upload from ZIP/archive files
- Advanced search and filters (faceted search)
- Asset versioning and rollback
- Multi-user permissions and roles
- Audit logging beyond deployment records
- Integration with CMS or DAM systems

---

## Implementation Plan

**See:** [plan-phase2.md](plan-phase2.md) for:
- Detailed 4-phase breakdown (2a–2d)
- Architecture decisions with rationale
- 44 actionable tasks (T008–T044) with dependencies
- Quality gates and pre-merge checklist
- Risk assessment and mitigation strategies

---

**Next Step:** Run `/speckit-tasks` to decompose Phase 2 into actionable implementation tasks (T008–T044).

| **Version:** 2.0-phase2 | **Created:** 2026-12-02 | **Status:** Ready for Implementation Planning |
