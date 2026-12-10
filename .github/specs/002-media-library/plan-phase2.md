# Implementation Plan: TOA Media Library Phase 2 — Admin UI & Content Owner Workflows

**Status:** Phase 2 Planning — Ready for Task Decomposition
**Date:** 2026-12-02
**Branch:** `feat/media-library-phase2-admin`
**Specification:** [spec-phase2.md](spec-phase2.md)

---

## Summary

**Phase 1 Completion:** Core infrastructure delivered (upload/retrieval endpoints, authentication, validation, 100+ tests).

**Phase 2 Goal:** Build an admin dashboard for content owners to upload, manage, and retire media assets through a React-based UI.

**Scope:**
- Phase 2a: Setup (React infrastructure, form state, API client, auth)
- Phase 2b: US1 — Asset upload interface with duplicate detection
- Phase 2c: US2 — Asset management (edit, retire, usage tracking)
- Phase 2d: Polish (accessibility, error handling, docs)

**Timeline:** 10–14 days (Team of 1–2 developers)

---

## Technical Context

### Technology Stack

| Layer | Technology | Rationale |

|-------|-----------|-----------|
| **Framework** | React 18+ | Existing project framework |

| **Build** | Vite | Phase 1 uses Vite, fast builds |
| **Form State** | react-hook-form + Zod | Lightweight, type-safe validation |

| **UI Components** | shadcn/ui | Existing design system in Phase 1 |
| **API Client** | axios or fetch | Simple HTTP requests |

| **State Mgmt** | Context API or Zustand | Minimal overhead for single-user |
| **Testing** | Jest + Playwright | Phase 1 test infrastructure |

| **Styling** | Tailwind CSS | Existing design system |

### Dependencies from Phase 1

- ✅ POST `/api/media/upload` (multipart/form-data, duplicate detection, validation)
- ✅ GET `/api/media/{assetId}` (metadata and binary retrieval)
- ✅ Bearer token authentication (constant-time comparison)
- ✅ Asset validation schema (13 checks)
- ✅ Netlify Blobs adapter (5 GB per object, 2 KB metadata limit)

### Architecture Decisions

**Q1: Form State Management**
- **Decision:** react-hook-form + Zod
- **Why:** Lightweight, integrates with Zod for type-safe validation
- **Alternative considered:** Formik (more heavyweight, good for complex forms)

**Q2: API Client Pattern**
- **Decision:** Custom hooks (`useAssetUpload`, `useAssetUpdate`, `useAssetRetire`)
- **Why:** Encapsulates API logic, easier to test and mock
- **Alternative:** REST wrapper class (more boilerplate)

**Q3: Bearer Token Storage**
- **Decision:** localStorage (with security review for XSS risk)
- **Why:** Simple, persistent across sessions
- **Security consideration:** localStorage is XSS-vulnerable; ensure CSP is tight
- **Future:** Consider secure HTTP-only cookies in Phase 3

**Q4: State Management (admin context)**
- **Decision:** Context API (useAssets, useUpload hooks)
- **Why:** No external dependency, sufficient for single-user workflow
- **Alternative:** Zustand (overkill for Phase 2 scope)

**Q5: Error Handling Strategy**
- **Decision:** Toast notifications for transient errors, error boundaries for crashes
- **Why:** User-friendly, prevents blank pages
- **Testing:** E2E tests for error flows

---

## Phases & Milestones

### Phase 2a: Setup (Days 1–2)

**Goal:** Infrastructure for admin UI

**Tasks:**
- [ ] T008: React admin component structure in `src/admin/`
- [ ] T009: Form state management (react-hook-form + Zod)
- [ ] T010: Admin layout component (sidebar, header, logout)
- [ ] T011: Bearer token storage (localStorage + security review)
- [ ] T012: API client for Phase 1 endpoints

**Deliverables:**
- Admin folder structure (`components/`, `hooks/`, `pages/`, `services/`)
- Form + validation library integrated
- AdminLayout renders correctly
- API client configured and tested

**Acceptance:**
- Build succeeds
- Routing to `/admin/media` works
- API client can call Phase 1 endpoints with Bearer token

---

### Phase 2b: US1 — Asset Upload (Days 3–6)

**Goal:** Enable content owners to upload assets with duplicate detection

**Server Tasks (Phase 2 New Endpoints):**
- [ ] T026-Server: Implement GET `/api/media` (list endpoint with pagination, requires Bearer token)
- [ ] T027-Server: Implement PATCH `/api/media/{assetId}` (update mutable fields: usages, caption, credits, rights_notes; reject immutable fields)
- [ ] T028-Server: Implement DELETE `/api/media/{assetId}` (retire asset, requires Bearer token)

**Tasks (Tests):**
- [ ] T013: Unit test for AssetUploadForm component
- [ ] T014: Unit test for MetadataPreview component
- [ ] T015: Integration test for upload workflow
- [ ] T016: E2E test: upload asset, verify catalogue, retrieve by ID
- [ ] T026-Test: Contract test for GET `/api/media` (pagination, auth)
- [ ] T027-Test: Contract test for PATCH `/api/media/{assetId}` (mutable field enforcement)
- [ ] T028-Test: Contract test for DELETE `/api/media/{assetId}`

**Tasks (Implementation):**
- [ ] T017: Create AssetUploadForm component (`src/admin/components/`)
- [ ] T018: Create MetadataPreview component (`src/admin/components/`)
- [ ] T019: Implement useAssetUpload hook
- [ ] T020: Duplicate detection UI: HTTP 409 response triggers info dialog (asset already exists)
- [ ] T021: Error boundaries and toast notifications
- [ ] T022: WCAG 2.2 AA accessibility features (ARIA, keyboard nav, focus mgmt)

**Deliverables:**
- Full upload flow: form → preview → publish/draft
- Duplicate detection with variant dialog
- 100+ tests covering success paths, errors, edge cases
- Accessibility audit passing

**Acceptance:**
- Form renders with all mandatory fields
- File upload works (multipart/form-data)
- Metadata preview matches Phase 1 schema
- Duplicate detection works
- WCAG 2.2 AA compliance verified

---

### Phase 2c: US2 — Asset Management (Days 7–10)

**Goal:** Enable content owners to view, edit, and retire published assets

**Tasks (Tests):**
- [ ] T023: Unit test for AssetEditForm component
- [ ] T024: Unit test for RetirementConfirmation dialog
- [ ] T025: Integration test for metadata update (PATCH endpoint, server T027)
- [ ] T029: E2E test: edit asset, verify persistence, retire, verify status (server T027, T028)

**Tasks (Implementation):**
- [ ] T030: Create AssetEditForm component
- [ ] T031: Create RetirementConfirmation dialog
- [ ] T032: Implement useAssetUpdate hook (PATCH, calls server T027)
- [ ] T033: Implement useAssetRetire hook (DELETE, calls server T028)
- [ ] T034: Create AssetBrowser component (list, pagination, search, calls server T026)
- [ ] T035: Filter toggle: show/hide retired assets
- [ ] T036: Usage tracking: show which contexts reference each asset

**Deliverables:**
- Asset list with pagination and search
- Detail view with edit form (mutable fields only)
- Retirement confirmation + status update
- Usage graph showing content references
- 100+ tests for CRUD operations

**Acceptance:**
- List loads with pagination
- Detail view shows all metadata
- Edit form restricts changes to mutable fields
- Retirement prompts for confirmation
- Usage tracking accurate

---

### Phase 2d: Polish & Release (Days 11–14)

**Goal:** Accessibility, error handling, performance, documentation

**Tasks:**
- [ ] T037: Loading indicators and disabled states during upload
- [ ] T038: Search/filter performance optimization (debounce, pagination)
- [ ] T039: Documentation: Update quickstart with admin UI screenshots
- [ ] T040: Documentation: Create ADMIN_GUIDE.md (content owner runbook)
- [ ] T041: Comprehensive error messages and recovery steps
- [ ] T042: Audit logging: Log all asset operations (upload, edit, retire)
- [ ] T043: Security review: Bearer token refresh, CORS, rate limiting
- [ ] T044: Full Playwright test suite: admin UI + Phase 2 server endpoints
- [ ] T045: Accessibility audit: WCAG 2.2 AA compliance on all components
- [ ] T046: Performance baseline: upload form render, preview generation, asset list load
- [ ] T047: Update CHANGELOG.md with Phase 2 completion

**Deliverables:**
- Complete accessibility audit (WCAG 2.2 AA)
- Error boundaries and recovery flows
- Performance baseline documented
- ADMIN_GUIDE.md complete
- Deployment ready

---

## Dependencies & Execution Order

### Critical Path (MVP)

1. **Phase 2a (Setup):** T008–T012 (foundation required for everything)
2. **Phase 2b (US1):** T013–T022, T026-Server–T028-Server, T026-Test–T028-Test (upload interface + server endpoints, MVP ships here)
3. **Phase 2c (US2):** T023–T036 (asset management, can run parallel with Phase 2b)
4. **Phase 2d (Polish):** T037–T047 (quality, can overlap with Phase 2c)

### Parallel Opportunities

- **Phase 2a:** T008, T009, T010, T011 can run in parallel
- **Phase 2b Tests:** T013, T014 can run parallel with implementation
- **Phase 2b Implementation:** T017, T018 can run in parallel; T019 starts after
- **Phase 2c & 2d:** Can start Phase 2d polish while Phase 2c implementation is in progress

### Linear Dependencies

```text
T008 → T012 (API client depends on structure)
       ↓
     T026-Server–T028-Server (new server endpoints, can start in parallel)
       ↓
     T013–T017 + T026-Test–T028-Test (tests + implementation in parallel)
       ↓
     T019–T022 (client integration + polish)
       ↓
     T023–T036 (asset management, can start while T019–T022 finishes)
       ↓
     T037–T047 (final polish)
```text
---

## Quality Gates

**Before moving from Phase 2a → 2b:**
- [ ] Admin folder structure complete
- [ ] Form state management integrated
- [ ] API client can call Phase 1 endpoints
- [ ] Build succeeds with no errors

**Before moving from Phase 2b → 2c:**
- [ ] Upload form renders with all fields
- [ ] File upload works (multipart/form-data, up to 50 MiB)
- [ ] Duplicate detection (409 conflict) triggers info dialog, allows reuse of existing asset
- [ ] Server endpoints working (GET /api/media, PATCH, DELETE via T026-T028)
- [ ] 100+ tests passing (client + server contracts)
- [ ] WCAG 2.2 AA audit passed

**Before moving from Phase 2c → 2d:**
- [ ] Asset list loads with pagination (GET /api/media)
- [ ] Edit form works (mutable fields only, calls PATCH endpoint)
- [ ] Retirement flow complete (DELETE endpoint)
- [ ] Usage tracking accurate
- [ ] 100+ tests for CRUD operations (client + server)

**Before release (Phase 2d complete):**
- [ ] Accessibility audit: WCAG 2.2 AA pass
- [ ] Error boundaries + recovery flows
- [ ] Performance baseline met (list <1s, detail <500ms)
- [ ] Documentation complete (ADMIN_GUIDE.md)
- [ ] Netlify Deploy Preview: ✅ (full admin + API working)
- [ ] Server endpoints deployed and tested
- [ ] All 400+ tests passing
- [ ] CI checks: ✅ Green

---

## Deployment Strategy

### Environments

| Env | URL | Branch | Deploy | Media API |

|-----|-----|--------|--------|-----------|
| Local | `localhost:5173` | `feat/media-library-phase2-admin` | `npm run dev` | Local Netlify Functions (`npm run netlify:dev`) |

| Netlify Preview | Deploy preview | `feat/media-library-phase2-admin` | Netlify deploy preview | Netlify Functions (same deploy) |
| Vercel Preview (Client Only) | `_.vercel.app` | `feat/media-library-phase2-admin` | Vercel auto-deploy | Calls production backend at `thisonetimeonacidcom.com/api/media/_` |

| Production | `thisonetimeonacidcom.com` | `main` | Auto on merge to main | Netlify Functions on production |

*_Note:__ Vercel Preview builds the React client but cannot serve backend functions. It proxies `/api/media/_` requests to the production Netlify backend for testing. Full end-to-end testing must use Netlify Deploy Preview.

### Pre-Merge Checklist

- [ ] All tests passing locally (`npm test`)
- [ ] E2E tests passing on Netlify Preview (`npm run test:e2e`)
- [ ] Accessibility audit passed (`npm run audit:a11y`)
- [ ] Build succeeds (`npm run build`)
- [ ] No console errors/warnings
- [ ] Netlify Deploy Preview working (full admin + API)
- [ ] Server endpoints tested (GET /api/media, PATCH /api/media/{id}, DELETE /api/media/{id})
- [ ] Code review approved
- [ ] CHANGELOG.md updated

---

## Risk Assessment

| Risk | Impact | Probability | Mitigation |

|------|--------|-------------|-----------|
| **Bearer token XSS vulnerability** | Critical | Medium | Tight CSP, localStorage review, Phase 3 HTTP-only cookies |

| **Duplicate detection UX confusion** | High | Medium | Clear variant dialog, documentation, E2E tests |
| **Performance regression on large asset list** | High | Medium | Pagination, debounced search, performance baseline tests |

| **Accessibility non-compliance** | Medium | Low | WCAG 2.2 AA audit in Phase 2d, E2E tests with keyboard |
| **Concurrent upload conflicts** | Medium | Low | Phase 1 handles optimistic locking, Phase 2 shows error |

| **Storage metadata limit exceeded** | Low | Low | Explicit size check before Blobs write (Phase 1 T006) |

---

## Downstream Work

**Phase 3+:**
- Responsive image generation (srcset, derivatives)
- Batch upload from ZIP archives
- Multi-user permissions and roles
- Audit logging integration
- DAM/CMS system integration

---

## Next Steps

1. ✅ Create Phase 2 specification (this document)
2. ⏭️ Run `/speckit-plan` to generate detailed implementation plan
3. ⏭️ Run `/speckit-tasks` to decompose into actionable tasks (T008–T044)
4. ⏭️ Create PR with Phase 2 planning documents
5. ⏭️ Begin Phase 2a setup (T008–T012)

---

| **Version:** 2.0-phase2 | **Created:** 2026-12-02 | **Status:** Ready for Implementation Planning |
**Next Command:** `/speckit-plan` to generate Phase 2 implementation details
