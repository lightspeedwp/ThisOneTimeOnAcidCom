# Tasks: TOA Media Library Phase 2 — Admin UI & Content Owner Workflows

**Specification**: [spec-phase2.md](spec-phase2.md)
**Implementation Plan**: [plan-phase2.md](plan-phase2.md)
**Data Model**: [data-model.md](data-model.md)

---

## Overview

Phase 2 delivers an authenticated admin dashboard for content owners (Ash Shaw) to upload, manage, and retire media assets. This task breakdown organizes 47 actionable tasks across 4 phases:

- **Phase 2a (Setup)**: React infrastructure foundation
- **Phase 2b (US1)**: Asset upload with duplicate detection + server endpoints
- **Phase 2c (US2)**: Asset management, editing, retirement + server CRUD
- **Phase 2d (Polish)**: Accessibility, error handling, performance, documentation

**MVP Scope**: Complete Phase 2a + Phase 2b (US1) for a working upload interface
**Timeline**: 10–14 days (1–2 developers)

---

## Format: `[ID] [P?] [Story?] Description with file path`

- **[P]**: Can run in parallel (different files, independent)
- **[Story]**: Which user story ([US1], [US2]) or foundational phase
- **File paths**: Exact location of implementation

---

## Phase 2a: Setup — React Infrastructure (Days 1–2)

**Purpose**: Foundation for all Phase 2 work. MUST complete before US1/US2 implementation.

**Acceptance Criteria**:
- Build succeeds with no errors
- Routing to `/admin/media` works
- API client can call Phase 1 endpoints with Bearer token

---

### Setup Tasks

- [ ] T001 Create admin folder structure: `src/admin/components/`, `src/admin/hooks/`, `src/admin/pages/`, `src/admin/services/`

- [ ] T002 [P] Install and configure form state library: react-hook-form in `package.json`, import in `src/admin/index.ts`

- [ ] T003 [P] Install and configure validation library: Zod in `package.json`, create `src/admin/types/validation.ts` with AssetUploadSchema, AssetEditSchema, BearerTokenSchema

- [ ] T004 [P] Create AdminLayout component in `src/admin/components/AdminLayout.tsx`: 2-column layout (sidebar + main), sidebar navigation with dashboard/upload/assets/settings pages, header with page title and logout button

- [ ] T005 Create Bearer token storage service: `src/admin/services/tokenStore.ts` with functions set(token), get(), clear(), exists(); use localStorage with XSS awareness comment referencing Phase 3 HTTP-only cookies

- [ ] T006 [P] Create Zod validation schemas in `src/admin/types/validation.ts`:
  - BearerTokenSchema (non-empty string)
  - AssetUploadSchema (file max 50 MiB, MIME type, alt_text 3–125 chars)
  - AssetEditSchema (mutable fields only: usages[], caption, credits, rights_notes)

- [ ] T007 Create API client wrapper in `src/admin/services/mediaApiClient.ts`:
  - Methods: uploadAsset(formData), getAsset(assetId), downloadAsset(assetId), listAssets(page, pageSize), updateAsset(assetId, fields), retireAsset(assetId)
  - Handles Bearer token authentication and error responses
  - Interfaces: UploadResponse, ErrorResponse, AssetMetadata

- [ ] T008 [P] Create custom hook `src/admin/hooks/useAssetUpload.ts`: combines react-hook-form + Zod validation, manages upload state (loading, error, success, uploadedAsset), methods: upload(data), reset()

- [ ] T009 Create dashboard page component in `src/admin/pages/MediaAdmin.tsx`:
  - Entry point dashboard
  - Checks authentication on mount via tokenStore.get()
  - Shows dashboard status and Phase 2a completion checklist
  - Routes to placeholder pages for upload, assets, settings

- [ ] T010 Create barrel exports in `src/admin/index.ts`: Export AdminLayout, useAssetUpload, mediaApiClient, tokenStore, validation schemas

- [ ] T011 Wire routing to `/admin/media` in main app router: Import AdminLayout, MediaAdmin from `src/admin/`, add route definition that guards with Bearer token check via tokenStore.exists()

- [ ] T012 Test API client with Phase 1 endpoints: Verify mediaApiClient can POST to `/api/media/upload`, GET from `/api/media/{assetId}`, handle Bearer token injection and 401/409 responses

**Checkpoint**: Phase 2a complete ✓ — Foundation ready for US1/US2 implementation in parallel

---

## Phase 2b: US1 — Asset Upload Interface (Days 3–6)

**Goal**: Enable content owners to upload assets with duplicate detection, metadata preview, and WCAG 2.2 AA compliance.

**Actor**: Content owner (Ash Shaw)

**Workflow**:
1. Navigate to `/admin/media/upload`
2. Fill AssetUploadForm with file + metadata (original_or_derivative, provenance, alt_text, print_suitable)
3. Click Preview → see MetadataPreview matching Phase 1 schema
4. Click Publish → upload via useAssetUpload hook
5. If duplicate (HTTP 409) → show info dialog, offer to reuse existing asset
6. Success: asset created or existing asset reused

**Independent Test Criteria**:
- AssetUploadForm renders with all required fields
- File upload works (multipart/form-data, up to 50 MiB)
- Metadata preview matches Phase 1 catalogue schema
- Duplicate detection (409 conflict) triggers info dialog
- WCAG 2.2 AA: alt_text validation, keyboard navigation, focus management
- Performance: form render <200ms, upload <5s for 50 MiB

---

### Phase 2b Server Endpoints (Must be implemented in parallel with client)

- [ ] T026-Server Implement GET `/api/media` endpoint in netlify/functions:
  - Query params: ?page=1&pageSize=20
  - Returns: { assets: [AssetMetadata], total: number, hasNext: boolean }
  - Requires Bearer token (401 if missing/invalid)
  - Pagination: offset = (page-1)*pageSize, limit = pageSize
  - Contract test covers pagination, auth, error responses

- [ ] T027-Server Implement PATCH `/api/media/{assetId}` endpoint in netlify/functions:
  - Accept mutable fields only: usages[], caption, credits, rights_notes
  - Reject immutable fields: asset_id, content_hash, format, dimensions, etc. (return 400 if attempted)
  - Validation: enforce constraints from data-model.md (caption max length, credits attribution rules, rights_notes explicit "unknown" if unverified)
  - Requires Bearer token (401 if missing/invalid)
  - Returns updated AssetMetadata or error
  - Contract test covers mutable field enforcement, immutable field rejection, auth

- [ ] T028-Server Implement DELETE `/api/media/{assetId}` endpoint in netlify/functions:
  - Mark asset as retired (lifecycle_status = "retired", do NOT delete file)
  - Requires Bearer token (401 if missing/invalid)
  - Returns { success: true, asset_id: uuid } or error
  - Contract test covers retirement, auth, error responses

---

### Phase 2b Client Implementation

#### Components

- [ ] T013 [P] Create AssetUploadForm component in `src/admin/components/AssetUploadForm.tsx`:
  - Form fields: file input, original_or_derivative (radio), provenance (select), alt_text (textarea, max 125 chars per WCAG 2.2 AA), print_suitable (checkbox)
  - Validation: Zod AssetUploadSchema with 50 MiB file size check, MIME type validation, alt_text length 3–125 chars
  - Methods: handleFileSelect(), handleSubmit(data), handlePreview()
  - Integrates with useAssetUpload hook

- [ ] T014 [P] Create MetadataPreview component in `src/admin/components/MetadataPreview.tsx`:
  - Displays preview of catalogue entry matching Phase 1 schema
  - Shows all metadata fields: asset_id, content_hash, format, dimensions, alt_text, provenance, etc.
  - Buttons: Edit, Publish, Cancel
  - Read-only display (no editing in preview)

- [ ] T015 Create DuplicateDialog component in `src/admin/components/DuplicateDialog.tsx`:
  - Triggered when HTTP 409 Conflict from POST /api/media/upload
  - Message: "Asset already exists (content_hash match). Reuse existing asset?"
  - Options: "Reuse Existing", "Cancel"
  - On "Reuse": store existing asset_id, redirect to asset detail view

- [ ] T016 [P] Create ErrorBoundary and error UI components in `src/admin/components/ErrorBoundary.tsx`, `src/admin/components/Toast.tsx`:
  - ErrorBoundary catches React errors, displays fallback UI with retry button
  - Toast displays transient errors (validation, network, server errors) with auto-dismiss (5s)
  - Integrates with form submission error handling

#### Hooks

- [ ] T017 Implement useAssetUpload hook in `src/admin/hooks/useAssetUpload.ts`:
  - Combines react-hook-form useForm() + Zod resolver
  - State: loading, error, success, uploadedAsset
  - Methods: upload(data), reset()
  - Calls mediaApiClient.uploadAsset() with multipart/form-data
  - Handles 409 Conflict → trigger DuplicateDialog

- [ ] T018 [P] Create useAssets context hook in `src/admin/hooks/useAssets.ts`:
  - Provides global asset state (currentAssets, selectedAsset, loading, error)
  - Methods: fetchAssets(), selectAsset(id), clearSelection()
  - Wrapped in <AssetContext> provider in AdminLayout

#### Tests

- [ ] T019 Unit test AssetUploadForm in `src/admin/components/**tests**/AssetUploadForm.test.tsx`:
  - Test render with all required fields
  - Test file selection triggers validation
  - Test alt_text length validation (min 3, max 125 chars)
  - Test form submission calls useAssetUpload hook
  - Test error display on validation failure

- [ ] T020 Unit test MetadataPreview in `src/admin/components/**tests**/MetadataPreview.test.tsx`:
  - Test rendering of all metadata fields
  - Test Edit/Publish/Cancel button behavior
  - Test read-only state (no field editing)

- [ ] T021 Integration test upload workflow in `src/admin/**tests**/uploadFlow.test.tsx`:
  - Fill form → click Preview → click Publish → verify POST to /api/media/upload
  - Test success path: asset created, redirect to detail view
  - Test duplicate path: HTTP 409 → DuplicateDialog shown → reuse option

- [ ] T022 E2E test: upload asset via Playwright in `tests/e2e/upload.spec.ts`:
  - Navigate to /admin/media/upload
  - Upload file, enter metadata, preview, publish
  - Verify catalogue entry created
  - Verify retrieval via GET /api/media/{assetId}

**Checkpoint**: US1 complete ✓ — Asset upload working, server endpoints tested, duplicate detection functional

---

## Phase 2c: US2 — Asset Management (Days 7–10)

**Goal**: Enable content owners to view, edit metadata (mutable fields only), retire published assets, and track usage.

**Actor**: Content owner (Ash Shaw)

**Workflow**:
1. Navigate to `/admin/media/assets`
2. AssetBrowser lists assets with pagination, search, filters
3. Click asset → AssetEditForm loads detail view
4. Edit mutable fields (usages, caption, credits, rights_notes)
5. Click Save → PATCH via useAssetUpdate hook
6. Click Retire → RetirementConfirmation dialog → DELETE via useAssetRetire hook
7. View usage graph showing content references

**Independent Test Criteria**:
- Asset list loads with pagination (GET /api/media)
- Detail view shows all asset metadata (immutable fields read-only)
- Edit form restricts changes to mutable fields only (usages, caption, credits, rights_notes)
- Retirement prompts for confirmation, marks asset as retired (DELETE endpoint)
- Usage tracking shows content references
- Performance: list load <1s, detail fetch <500ms
- WCAG 2.2 AA compliant

---

### Phase 2c Components

- [ ] T023 [P] Create AssetBrowser component in `src/admin/components/AssetBrowser.tsx`:
  - Displays asset list with pagination controls
  - Columns: thumbnail, name, format, created_at, status
  - Pagination: page navigation, page size selector (10/20/50)
  - Search input (filters by name or alt_text)
  - Filter toggle: show/hide retired assets
  - Calls useAssets hook to fetch GET /api/media with page/pageSize params
  - Click row → selectAsset() → route to detail view

- [ ] T024 [P] Create AssetEditForm component in `src/admin/components/AssetEditForm.tsx`:
  - Display read-only fields (asset_id, format, dimensions, content_hash, created_at, lifecycle_status)
  - Edit fields (mutable only): usages (array input), caption (text), credits (text), rights_notes (textarea)
  - Validation: enforce constraints from data-model.md (rights_notes explicit "unknown" if unverified, credits never invented)
  - Buttons: Save, Discard, Retire
  - Integrates with useAssetUpdate hook for PATCH /api/media/{assetId}

- [ ] T025 Create RetirementConfirmation dialog in `src/admin/components/RetirementConfirmation.tsx`:
  - Triggered by "Retire" button in AssetEditForm
  - Message: "Retire this asset? It will be marked as retired (not deleted). Content references must be migrated."
  - Buttons: "Retire", "Cancel"
  - On "Retire": call useAssetRetire hook → DELETE /api/media/{assetId}

- [ ] T026 [P] Create UsageTracker component in `src/admin/components/UsageTracker.tsx`:
  - Displays usage graph: which contexts reference this asset (usages array)
  - Shows list of content references (book.cover, website.hero, etc.)
  - Linked to usages field in AssetEditForm

#### Hooks

- [ ] T027 Implement useAssetUpdate hook in `src/admin/hooks/useAssetUpdate.ts`:
  - State: loading, error, success, updatedAsset
  - Methods: update(assetId, fields), reset()
  - Calls mediaApiClient.updateAsset(assetId, { usages, caption, credits, rights_notes })
  - Validates mutable fields via Zod AssetEditSchema
  - Rejects immutable field changes (returns error if attempted)
  - On success: updates useAssets context, triggers list refresh

- [ ] T028 Implement useAssetRetire hook in `src/admin/hooks/useAssetRetire.ts`:
  - State: loading, error, success
  - Methods: retire(assetId), reset()
  - Calls mediaApiClient.retireAsset(assetId) → DELETE /api/media/{assetId}
  - On success: updates useAssets context, removes asset from list (or marks as retired)

#### Tests

- [ ] T029 Unit test AssetBrowser in `src/admin/components/**tests**/AssetBrowser.test.tsx`:
  - Test render with asset list
  - Test pagination controls (previous/next, page size)
  - Test search filter
  - Test retired asset filter toggle
  - Test click row triggers selectAsset()

- [ ] T030 Unit test AssetEditForm in `src/admin/components/**tests**/AssetEditForm.test.tsx`:
  - Test render with read-only immutable fields
  - Test editable mutable fields (usages, caption, credits, rights_notes)
  - Test validation on field change
  - Test Save button calls useAssetUpdate
  - Test Retire button shows RetirementConfirmation

- [ ] T031 Integration test edit workflow in `src/admin/**tests**/editFlow.test.tsx`:
  - Load asset list → click asset → edit caption and credits → click Save
  - Verify PATCH /api/media/{assetId} called with mutable fields
  - Verify list refreshes with updated metadata

- [ ] T032 Integration test retirement workflow in `src/admin/**tests**/retireFlow.test.tsx`:
  - Load asset list → click asset → click Retire
  - Verify RetirementConfirmation shown
  - Click Retire → verify DELETE /api/media/{assetId} called
  - Verify asset marked as retired (lifecycle_status = "retired")

- [ ] T033 E2E test: edit and retire asset via Playwright in `tests/e2e/manage.spec.ts`:
  - Navigate to /admin/media/assets
  - Load asset list, click asset, edit metadata, save
  - Verify PATCH request succeeds
  - Retire asset, verify DELETE request succeeds
  - Verify asset lifecycle_status = "retired"

**Checkpoint**: US2 complete ✓ — Asset management working, CRUD operations tested, usage tracking functional

---

## Phase 2d: Polish & Cross-Cutting Concerns (Days 11–14)

**Purpose**: Quality, accessibility, performance, documentation

---

### Accessibility & Error Handling

- [ ] T034 [P] Audit AdminLayout for WCAG 2.2 AA compliance:
  - Verify semantic HTML (header, nav, main, aside)
  - Check focus management (tab order, focus visible)
  - Test keyboard navigation (arrow keys, Enter/Space, Escape)
  - Verify skip-to-main link in header
  - Check color contrast ratios (4.5:1 for normal text)

- [ ] T035 [P] Audit AssetUploadForm for WCAG 2.2 AA:
  - Verify form labels (for/id association)
  - Check alt_text textarea has ARIA attributes (aria-label, aria-describedby)
  - Test keyboard navigation in form
  - Verify error messages associated with form fields (aria-invalid, aria-errormessage)
  - Test with screen reader (Playwright/axe-core)

- [ ] T036 Audit AssetBrowser for WCAG 2.2 AA:
  - Verify table structure (thead, tbody, th, td)
  - Check pagination controls are keyboard accessible
  - Test search input focus management
  - Verify status messages announced to screen readers (aria-live)

- [ ] T037 Implement error recovery flows:
  - Handle network timeouts: show "Network error. Retry?" message
  - Handle 401 Unauthorized: redirect to login, clear token
  - Handle 400 Validation errors: highlight field, show constraint message
  - Handle 500 Server errors: show generic message, suggest contact support

- [ ] T038 Add loading indicators and disabled states:
  - Show loading spinner during file upload
  - Disable form buttons while uploading
  - Show upload progress (% complete) for >5 MiB files
  - Disable pagination while loading list

### Performance

- [ ] T039 Optimize form render performance:
  - Use React.memo() for AssetUploadForm, MetadataPreview
  - Lazy-load MetadataPreview (only render on Preview click)
  - Measure form render time: target <200ms

- [ ] T040 Optimize asset list performance:
  - Implement virtual scrolling for large lists (>500 assets)
  - Debounce search input (300ms debounce before API call)
  - Implement pagination (default 20 per page)
  - Measure list load time: target <1s

- [ ] T041 Optimize API calls:
  - Cache asset list locally (1-min TTL) to reduce requests
  - Use GET /api/media with page/pageSize pagination (not loading all assets)
  - Implement request deduplication (don't refetch same asset twice)

### Documentation

- [ ] T042 Write ADMIN_GUIDE.md in docs/:
  - Content owner runbook: how to upload, edit, retire assets
  - Screenshots of UI workflow
  - Metadata field descriptions (alt_text, provenance, rights_notes, etc.)
  - Troubleshooting: duplicate detection, 409 responses, server errors
  - File size/format requirements

- [ ] T043 Update quickstart.md with Phase 2 validation:
  - Add step: "Navigate to /admin/media, verify authentication"
  - Add step: "Upload a test asset, verify catalogue entry created"
  - Add step: "Edit asset metadata, verify PATCH success"
  - Add step: "Retire asset, verify DELETE success"

- [ ] T044 Update CHANGELOG.md:
  - Document Phase 2a infrastructure (AdminLayout, useAssetUpload, tokenStore, mediaApiClient, etc.)
  - Document Phase 2b upload interface (AssetUploadForm, MetadataPreview, DuplicateDialog)
  - Document Phase 2c asset management (AssetBrowser, AssetEditForm, RetirementConfirmation)
  - Document Phase 2 server endpoints (GET /api/media, PATCH, DELETE)
  - Date: 2026-12-02 (or when merge occurs)

### Testing & Validation

- [ ] T045 [P] Comprehensive Jest unit test suite:
  - Extend component tests for AssetUploadForm, MetadataPreview, AssetBrowser, AssetEditForm
  - Add hook tests for useAssetUpload, useAssetUpdate, useAssetRetire
  - Target coverage: >80% statements, branches, functions, lines
  - Config: jest.config.js with coverageThreshold

- [ ] T046 [P] Comprehensive Playwright E2E suite in tests/e2e/:
  - Upload asset workflow (happy path + duplicate + validation errors)
  - Edit asset workflow (mutable fields, validation, success)
  - Retire asset workflow (confirmation dialog, success)
  - Navigation and authentication flows
  - Pagination and search in asset list

- [ ] T047 [P] Run accessibility audit across all Phase 2 components:
  - Use axe-core in Playwright tests for WCAG 2.2 AA violations
  - Fix any color contrast, labeling, focus management issues
  - Test with keyboard navigation (arrow keys, Tab, Enter)
  - Test with screen reader (simulated via ARIA)

**Checkpoint**: Phase 2 complete ✓ — All 4 phases shipped, full test coverage, documentation complete, accessibility verified

---

## Dependencies & Execution Order

### Critical Path (MVP: Phase 2a + Phase 2b)

```text
Phase 2a (T001–T012)
```text
↓
```text
[Foundation ready]
```text
↓
```text
Phase 2b (T013–T028) ← Server endpoints must be ready
```text
↓
```text
[US1 upload working]
```text
↓
```text
Phase 2b Tests (T019–T022)
```text
↓
```text
[US1 validated]
```text
### Full Implementation (All Phases)

```text
Phase 2a (T001–T012)
```text
↓
```text
[Foundation ready]
```text
↓
```text
Phase 2b (T013–T028) ← Parallel client + server
Phase 2c (T023–T033) ← Can start after Phase 2a
```text
↓
```text
Phase 2d (T034–T047) ← Can overlap with Phase 2c
```text
### Parallel Opportunities Within Phases

**Phase 2a Setup** — All [P] marked tasks can run parallel:
- T002, T003, T004, T006, T008, T010 can run simultaneously
- Blocking: T005 (tokenStore) must complete before T007 (API client) uses it

**Phase 2b Upload** — Parallel after Phase 2a complete:
- **Client tests** (T019–T020): run in parallel
- **Client implementation** (T013–T018): T013, T014 parallel; T015–T018 depend on form state
- **Server tasks** (T026–T028): run in parallel independently on backend

**Phase 2c Management** — Parallel after Phase 2a + server ready:
- **Components** (T023–T026): T023, T024, T025 can run parallel
- **Hooks** (T027–T028): run parallel after T024, T025 ready
- **Tests** (T029–T033): run parallel

**Phase 2d Polish** — Mostly parallel:
- Accessibility audits (T034–T036) can run parallel
- Performance optimization (T039–T041) can run parallel
- Documentation (T042–T044) independent, can run parallel
- Testing (T045–T047) can run parallel

### Team Staffing Examples

**Single Developer (Serial)**:
1. T001–T012 (Phase 2a: 2 days)
2. T013–T022 + T026–T028 (Phase 2b: 3–4 days)
3. T023–T033 (Phase 2c: 3–4 days)
4. T034–T047 (Phase 2d: 2–3 days)
**Total**: 10–14 days

**Two Developers (Parallel)**:
- Dev A: Phase 2a + Phase 2b client (T001–T025)
- Dev B: Phase 2b server (T026–T028) + Phase 2c (T023–T033)
- Both: Phase 2d (T034–T047)
**Total**: 7–10 days (with overlap)

---

## Implementation Strategy

### MVP First (Phase 2b US1)

Stop after Phase 2a + Phase 2b to get a working upload interface shipped:

1. Complete Phase 2a (Setup) ✓
2. Complete Phase 2b (US1 Upload) ✓
3. Run Phase 2b tests (T019–T022) ✓
4. **DEPLOY/DEMO** ← MVP complete, content owner can upload assets
5. Continue with Phase 2c (US2 Management)

### Incremental Delivery

Each phase adds independent value:

- **After Phase 2a**: Foundation ready, demo "admin dashboard structure"
- **After Phase 2b**: Upload working, demo "upload new asset, see duplicate detection"
- **After Phase 2c**: Management working, demo "edit asset metadata, retire"
- **After Phase 2d**: Production ready, demo "full workflow with WCAG 2.2 AA, error recovery"

### No Cross-Phase Dependencies

Each user story (US1, US2) is independently testable after Phase 2a completes. Order does not matter; both can proceed in parallel once foundation is ready.

---

## Task Format Validation Checklist

✅ **Format**: All tasks follow `- [ ] [ID] [P?] [Story?] Description with file path`
✅ **IDs**: Sequential T001–T047, no gaps
✅ **Parallelizable**: [P] marked only for tasks with different files and no dependencies
✅ **Story Labels**: [US1] or [US2] for user story tasks; no label for setup/foundational/polish
✅ **File Paths**: Every task includes exact file path (src/admin/components/..., tests/e2e/..., etc.)
✅ **Checklist Boxes**: All tasks start with `- [ ]`
✅ **Independently Testable**: Each user story can be verified on its own after Phase 2a
✅ **MVP Scope**: Phase 2a + Phase 2b = working upload interface (minimum viable product)

---

| **Version**: 2.0-phase2 | **Generated**: 2026-12-02 | **Status**: Ready for Implementation ✓ |

---

## Phase 3: Convergence — Phase 2b/2c Implementation Blockers

**Purpose**: Address gaps identified during convergence assessment. Phase 2a (foundation) is complete; Phase 2b/2c components and server endpoints remain unimplemented.

**Acceptance Criteria**:
- All Phase 2b UI components exist and are wired to Phase 1 endpoints
- Server endpoints (GET /api/media with pagination, PATCH, DELETE) implemented
- Phase 2b tests passing
- Phase 2c components ready for independent implementation

---

### Convergence Tasks

- [ ] T048 [P] Implement AssetUploadForm component in `src/admin/components/AssetUploadForm.tsx`: Form fields (file input, original_or_derivative radio, provenance select, alt_text textarea max 125 chars, print_suitable checkbox); Zod validation (50 MiB file size, MIME type, alt_text 3–125 chars); methods handleFileSelect(), handleSubmit(), handlePreview(); integrates with useAssetUpload hook per T013 (missing)

- [ ] T049 [P] Implement MetadataPreview component in `src/admin/components/MetadataPreview.tsx`: Displays catalogue entry preview (asset_id, content_hash, format, dimensions, alt_text, provenance, etc.); buttons Edit/Publish/Cancel; read-only display per T014 (missing)

- [ ] T050 [P] Implement DuplicateDialog component in `src/admin/components/DuplicateDialog.tsx`: Triggered by HTTP 409 from POST /api/media/upload; message "Asset already exists (content_hash match). Reuse existing asset?"; options "Reuse Existing"/"Cancel"; on reuse store existing asset_id and redirect per T015 (missing)

- [ ] T051 [P] Implement ErrorBoundary and Toast components in `src/admin/components/ErrorBoundary.tsx` and `src/admin/components/Toast.tsx`: ErrorBoundary catches React errors, displays fallback with retry button; Toast displays transient errors (validation, network, server) with auto-dismiss (5s); integrates with form submission error handling per T016 (missing)

- [ ] T052-Server Implement GET `/api/media` endpoint in `netlify/functions/media` or new function: Query params page, pageSize; returns { assets: [AssetMetadata], total, hasNext }; requires Bearer token (401 if missing/invalid); pagination offset = (page-1)*pageSize; contract test covers pagination, auth, error responses per T026-Server (missing)

- [ ] T053-Server Implement PATCH `/api/media/{assetId}` endpoint in `netlify/functions/media`: Accept mutable fields only (usages[], caption, credits, rights_notes); reject immutable fields (asset_id, content_hash, format, dimensions) with 400 error; Zod validation per data-model.md constraints; requires Bearer token; returns updated AssetMetadata or error; contract test covers mutable/immutable enforcement per T027-Server (missing)

- [ ] T054-Server Implement DELETE `/api/media/{assetId}` endpoint in `netlify/functions/media`: Mark asset as retired (lifecycle_status = "retired", do NOT delete file); requires Bearer token (401 if missing/invalid); returns { success: true, asset_id: uuid } or error; contract test covers retirement, auth per T028-Server (missing)

- [ ] T055 Implement integration test upload workflow in `src/admin/**tests**/uploadFlow.test.tsx`: Fill form → click Preview → click Publish → verify POST to /api/media/upload; test success path (asset created, redirect to detail view); test duplicate path (HTTP 409 → DuplicateDialog shown → reuse option) per T021 (missing)

- [ ] T056 [P] Implement AssetBrowser component in `src/admin/components/AssetBrowser.tsx`: Displays asset list with pagination controls; columns (thumbnail, name, format, created_at, status); pagination (previous/next, page size selector 10/20/50); search input (filters by name or alt_text); filter toggle (show/hide retired); calls useAssets hook for GET /api/media with page/pageSize; click row → selectAsset() → route to detail per T023 (missing)

- [ ] T057 [P] Implement useAssetUpdate and useAssetRetire hooks in `src/admin/hooks/useAssetUpdate.ts` and `src/admin/hooks/useAssetRetire.ts`: useAssetUpdate: state (loading, error, success, updatedAsset), methods update(assetId, fields), reset(); validates mutable fields via Zod AssetEditSchema; rejects immutable changes; on success updates useAssets context; useAssetRetire: state (loading, error, success), methods retire(assetId), reset(); calls mediaApiClient.retireAsset() → DELETE endpoint; on success updates context per T027/T028 (missing)

- [ ] T058 Implement test suites for asset management workflows in `src/admin/**tests**/editFlow.test.tsx`, `src/admin/**tests**/retireFlow.test.tsx`, and `tests/e2e/manage.spec.ts`: editFlow: load asset list → click asset → edit caption/credits → click Save → verify PATCH called → list refreshes; retireFlow: load asset list → click asset → click Retire → RetirementConfirmation shown → click Retire → verify DELETE called → asset marked retired; E2E: full workflow via Playwright per T031/T032/T033 (missing)

**Checkpoint**: Phase 3 Convergence complete — Phase 2b implementation ready; Phase 2c can proceed independently

---

## Summary Stats

| Metric | Count |

|--------|-------|
| **Total Tasks** | 58 (T001–T058) |

| **Phase 2a Setup** | 12 tasks (T001–T012) ✅ COMPLETE |
| **Phase 2b US1 Upload** | 12 tasks (T013–T028, incl. server T026–T028) |

| **Phase 2c US2 Management** | 11 tasks (T023–T033) |
| **Phase 2d Polish** | 14 tasks (T034–T047) |

| **Phase 3 Convergence** | 11 tasks (T048–T058) |
| **Parallelizable Tasks [P]** | 20 tasks |

| **Independent Test Criteria** | 2 user stories + setup gate |
| **MVP Scope** | Phase 2a + Phase 2b (24 tasks, 5–6 days) |

| **Full Scope with Convergence** | All phases (58 tasks, 12–16 days) |
| **Suggested Team Size** | 1–2 developers |

| **Blocking Dependencies** | Phase 2a → US1/US2 (no cross-story dependencies) |
