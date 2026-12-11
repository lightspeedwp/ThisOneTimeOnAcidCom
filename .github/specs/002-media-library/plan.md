# Implementation Plan: TOA Media Library Phase 1

> **Status**: Specification Complete → Implementation Active (2026-12-01)
>
> This plan reflects spec 002 v2.0 with all owner decisions resolved (Q4–Q7).
> Figma recovery has been withdrawn (no assets to recover); scope is greenfield library for original TOA assets.

| **Branch**: `feat/media-library-phase1-setup` | **Date**: 2026-12-01 | **Spec**: [spec.md](spec.md) |

**Input**: Media Library specification v2.0 (all clarifications resolved by owner, 2026-12-01)

**Status**: Phase 1 Implementation → Design artifacts ready for downstream

---

## Summary

**Primary Requirement**: Build a media library for original ThisOneTimeOnAcid assets, supporting add, catalogue, store, serve, and retire workflows.

**Scope**: This plan covers Phase 1 (greenfield library):

- Phase 1 (THIS PHASE): Asset intake, catalogue schema, storage setup, delivery endpoints
- Phase 2: Admin upload UI and content owner workflows
- Phase 3+: Advanced features (responsive images, derivatives, print)

**Key Decisions (Owner-Approved, 2026-12-01)**:

- **Storage**: Netlify Blobs for binaries; Git-tracked JSON for catalogue
- **Scope**: Web-only (print deferred to P2 future work)
- **Workflow**: Content owner (Ash) adds assets; Phase 1 uses CLI (`netlify blobs:set`); Phase 2+ adds upload form
- **Access**: Private by default; delivery through `/api/media/{assetId}` endpoint

**Out of Scope (Phase 2+)**:
- Admin UI for uploads
- Responsive image processing
- Print-quality asset support
- Derivative generation

---

## Technical Context

**Project Type**: Web media library service (hosted on Netlify; asset storage + API)

**Tech Stack**:
- **Storage**: Netlify Blobs (site-scoped store with strong consistency)
- **Catalogue**: Git-tracked JSON (reviewable, versioned, validated in CI)
- **Delivery**: Netlify Functions (Node.js) with Bearer token auth
- **Access Control**: Function-level auth; no Blobs built-in access control
- **Hashing**: SHA-256 for content-based duplicate detection

**Primary Dependencies**:
- `@netlify/blobs` (already installed; used by reader-access functions)
- Node.js crypto module (SHA-256 hashing)
- Netlify Functions runtime

**Testing**:
- Jest for unit and integration tests (100+ tests)
- Validation of asset schema against catalogue
- End-to-end workflow tests (upload → catalogue → retrieve)

**Target Outcomes**:
1. Asset intake endpoint (`POST /api/media/upload`)
2. Asset retrieval endpoint (`GET /api/media/{assetId}`)
3. Catalogue schema (JSON with validation rules)
4. Blobs adapter with duplicate detection
5. Authentication & permission system
6. 100+ passing tests
7. CHANGELOG entry documenting Phase 1 completion

**Constraints**:
- No invented metadata (unknown fields marked explicitly)
- Duplicate detection via content hash (SHA-256)
- Catalogue is immutable; asset metadata changes via schema version bump
- Deploy preview isolation (use `getDeployStore()` for non-production contexts)
- Accessibility: alt_text required (WCAG 2.2 AA)

**Scale**:
- Phase 1: Support asset upload, catalogue entry, retrieval
- Ready for 10–100 initial assets during Phase 2 content migration
- No performance optimization in Phase 1 (cached by Netlify CDN)

---

## Constitution Check

✅ **Gates Passed**:
- Specification complete (spec 002 v2.0 with 15+ clarifications documented)
- Requirements testable (all FR-002–FR-023 observable and verifiable)
- Owner decisions approved (Q4–Q7 all resolved)
- Scope boundaries clear (Phase 1 greenfield, Phase 2+ future work)
- Technical approach defined (Blobs + Git JSON, function-based delivery)

✅ **Critical Dependencies Resolved**:
- Storage provider: Netlify Blobs (Q4)
- Catalogue location: Git JSON (Q5)
- Print scope: Deferred to P2 (Q6)
- Workflow: Phased approach, content owner-driven (Q7)

**Gate Outcome**: Phase 1 implementation can proceed; design artifacts ready for tasks decomposition.

---

## Project Structure

**Location**: `.github/specs/002-media-library/`

```text
.github/specs/002-media-library/
├── spec.md                              # Feature specification (v2.0 ✅ COMPLETE)
├── plan.md                              # This file (v2.0 ✅ REGENERATED 2026-12-01)
├── research.md                          # Clarifications Q4-Q7 (✅ COMPLETE)
├── data-model.md                        # Asset + Relationship schemas (TO CREATE)
├── quickstart.md                        # Validation & deployment guide (TO CREATE)
├── contracts/
│   ├── catalogue-schema.json            # JSON schema for validation
│   ├── provider-evaluation.md           # (Approval already given)
│   └── validation-checklist.md          # Quality gates
├── checklists/
│   └── requirements.md                  # Pre-merge quality checklist
└── tasks.md                             # Phase 1 breakdown (TO CREATE via /speckit-tasks)
```text
---

## Phase 0: Research → Clarifications (✅ COMPLETE)

All owner decisions resolved:

| Q | Topic | Answer | Decided |

|---|-------|--------|---------|
| Q4 | Storage for binaries | Netlify Blobs | 2026-12-01 ✅ |

| Q5 | Catalogue location | Git JSON (validated in CI) | 2026-12-01 ✅ |
| Q6 | Print requirements | Web-only (defer print to P2) | 2026-12-01 ✅ |

| Q7 | Asset upload workflow | Content owner via CLI (Phase 1) → form (Phase 2) | 2026-12-01 ✅ |

**Output**: Decisions documented in spec 002 v2.0 clarifications section.

---

## Phase 1: Design — Assets, Endpoints, Catalogue

**Prerequisites**: ✅ Research complete; owner approvals in place.

**Deliverables**:

1. **Asset Model** (`data-model.md`)
   - Asset: `asset_id`, `format`, `content_hash`, `lifecycle_status`, `provenance`, `accessibility` (alt_text), timestamps
   - AssetRelationship: `source_asset_id`, `target_asset_id`, `relationship_type`
   - Validation: UUID v4, SHA-256, MIME type, dimensions, alt_text required

2. **Catalogue Schema** (`contracts/catalogue-schema.json`)
   - JSON Schema with validation rules
   - Required: asset_id (UUID), format, content_hash, alt_text, lifecycle_status
   - Optional: dimensions, credits, caption, rights_notes
   - Examples: 2–3 sample assets

3. **Delivery API** (documentation in `quickstart.md`)
| - `GET /api/media/{assetId}?format=[binary|metadata]` |
   - `POST /api/media/upload` (multipart/form-data)
   - Response: 200 OK with asset + ETag, 201 Created, 304 Not Modified (ETag match), 409 Conflict (duplicate)

4. **Quickstart** (`quickstart.md`)
   - Validation workflow: upload → catalogue → retrieve → retire
   - Prerequisites & setup
   - Example commands & expected outputs
   - Troubleshooting

---

## Phase 1 Execution: Tasks (Decomposed via `/speckit-tasks`)

**7 Core Tasks** (T001–T007):

| Task | Purpose | File |

|------|---------|------|
| T001 | Create asset catalogue schema | `netlify/lib/media/types.ts` |

| T002 | Implement Blobs adapter (read/write/validate) | `netlify/lib/media/blobs-adapter.ts` |
| T003 | Build authentication system | `netlify/lib/media/auth.ts` |

| T004 | Create media upload endpoint | `netlify/functions/media-upload.ts` |
| T005 | Create media retrieval endpoint | `netlify/functions/media-get.ts` |

| T006 | Implement 100+ validation tests | `netlify/lib/media/**tests**/**` |
| T007 | Update CHANGELOG & spec completion | `CHANGELOG.md` |

**Timeline**: Phase 1 → Ready for Phase 2 (admin UI + content owner workflows)

---

## Gates & Validations

| Phase | Gate | Validation | Owner Sign-Off |

|-------|------|-----------|----------------|
| Phase 1 Setup | Branch & spec approved | Branch: `feat/media-library-phase1-setup`; Spec 002 v2.0 ✅ | YES ✅ 2026-12-01 |

| Phase 1 Design | Schema testable | JSON schema validates sample assets | Dev team ✅ |
| Phase 1 Code | Tests passing | 100+ Jest tests pass locally | CI ✅ |

| Phase 1 Deploy | Vercel ready | Preview deploys successfully | Vercel ✅ |
| Phase 2 Prep | Downstream ready | TOA-284/285/286 have inputs; catalogue schema stable | Owner review |

---

## Downstream Dependencies

**Linear Issues Using Phase 1 Outputs**:

| Issue | Dependency | Use |

|-------|-----------|-----|
| TOA-277 | Asset catalogue schema | Required for catalogue validation |

| TOA-283 | Asset catalogue schema | Finalise after Phase 1 validation |
| TOA-282 | Validation approach | Test framework for quality gates |

| TOA-284 | Storage decision + schema | Configure Netlify Blobs in production |
| TOA-285 | Delivery API + reference mappings | Build image delivery layer |

| TOA-286 | Validation checklist + quickstart | Operational handover runbook |

---

## Complexity & Effort

| Component | Complexity | Effort | Why |

|-----------|-----------|--------|-----|
| **Blobs adapter** | LOW | Straightforward key-value with metadata | Well-documented API |

| **Auth system** | LOW | Bearer token + constant-time comparison | Standard patterns |
| **Upload endpoint** | MEDIUM | Multipart/form-data parsing + hash computation | File I/O, crypto |

| **Retrieval endpoint** | LOW | Key lookup + cache headers | Standard REST pattern |
| **Validation** | MEDIUM | 13 schema checks + custom validators | Comprehensive but clear |

| **Tests** | MEDIUM | 100+ tests covering workflows | Jest + Netlify mocks |

**Total Phase 1 Effort**: 3–5 days (single developer)

---

## Success Criteria

✅ **Phase 1 Complete When**:

1. ✅ All 7 tasks implemented and passing tests
2. ✅ Catalogue schema validated against 5+ sample assets
3. ✅ Upload/retrieval endpoints working end-to-end
4. ✅ Authentication enforced (Bearer token + timing-safe comparison)
5. ✅ CHANGELOG entry documenting Phase 1
6. ✅ PR reviewed and approved
7. ✅ Vercel deployment ready

✅ **Current Status (2026-12-01)**:

- T001–T007 all implemented in PR #672
- 100+ tests passing locally
- Vercel deployment: READY
- CodeRabbit review: In progress
- Drift detection: ✅ Passed
- Branch validation: ✅ Passed

**Next Step**: Code review approval → merge to main → Phase 2 planning

---

## Next Commands

After Phase 1 implementation is merged:

1. Run `/speckit-tasks` to decompose Phase 1 into actionable tasks for each Linear issue
2. Schedule Phase 2 (admin UI + content owner workflows) planning

**Critical Path**: Phase 1 (now) → Merge to main → Phase 2 planning → Content owner workflows

---

| **Version**: 2.0-implementation-active | **Created**: 2026-10-17 | **Updated**: 2026-12-01 | **Status**: Ready for tasks decomposition |
