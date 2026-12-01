# Tasks: TOA Media Library Implementation

**Version**: 2.0 | **Specification**: [spec.md](spec.md) v2.0 (Revised 2026-12-01)  
**Data Model**: [data-model.md](data-model.md) | **Plan**: [plan.md](plan.md)  
**Contracts**: [contracts/](contracts/) | **Quickstart**: [quickstart.md](quickstart.md)  
**Status**: Phase 1 Design Complete — Ready for Implementation  
**Last Updated**: 2026-12-01

---

## Overview

This document breaks the TOA Media Library specification into actionable tasks across 7 implementation phases. Tasks are sequenced to deliver user stories in priority order (P1 first, then P2).

**Key Decisions Applied**:
- Storage: **Netlify Blobs** for binaries (Q4 ✅)
- Catalogue: **Git-tracked JSON** (Q5 ✅)
- Print: **Web-only scope** (Q6 ✅)
- Upload workflow: **Phased** — CLI phase 1, admin form phase 2 (Q7 ✅)

---

## Phase Structure

| Phase | Duration | Scope | Deliverable | Gate |
|-------|----------|-------|-------------|------|
| **Phase 1: Setup** | 1–2 days | Project initialization | Directory structure, dependencies, config | npm ci passes; TS configured |
| **Phase 2: Foundational** | 2–3 days | Core infrastructure | Netlify Blobs integration, JSON schema, types | SDK integrated; schema validates |
| **Phase 3: User Story 1 (P1)** | 3–4 days | Add & Catalogue Asset | Asset model, duplicate detection, upload | Add 1 asset end-to-end |
| **Phase 4: User Story 2 (P1)** | 2–3 days | Catalogue Schema & Provenance | JSON schema finalized, validation rules | Schema validates 5+ sample assets |
| **Phase 5: User Story 3 (P1)** | 2 days | Storage Evaluation (Blobs) | Document Netlify Blobs design decisions | Evaluation matrix complete |
| **Phase 6: User Story 4 (P2)** | 3–4 days | Validation & Handoff | Reference detection, validation checks, runbook | Validation runs on sample set |
| **Phase 7: Polish** | 2–3 days | Hardening & Docs | Security, error handling, operational docs | Ready for production handoff |

---

## Phase 1: Setup (Project Initialization)

**Objective**: Initialize repository structure, dependencies, and TypeScript configuration for the media library.

**Independent Test**: npm ci succeeds; TypeScript compiles; directory structure matches plan.md.

### Tasks

- [ ] T001 Create directory structure per plan.md in netlify/lib/models/, netlify/lib/validation/, netlify/lib/storage/, netlify/functions/, tests/, scripts/
- [ ] T002 Initialize TypeScript configuration: add tsconfig.json with strict mode, resolve paths, and target ES2020
- [ ] T003 Add dependencies: @netlify/blobs, ajv (JSON Schema validator), zod (optional type safety), jest for testing
- [ ] T004 Set up test runner configuration in jest.config.js with coverage thresholds
- [ ] T005 Create .gitignore entries for node_modules, dist, .env.local, test coverage
- [ ] T006 Initialize scripts/package.json if separate; add npm scripts: build, test, test:watch, validate-schema
- [ ] T007 Create README.md at .github/specs/002-media-library/README.md documenting setup, folder layout, and usage

---

## Phase 2: Foundational (Core Infrastructure)

**Objective**: Build shared infrastructure: Netlify Blobs integration, JSON schema definition, TypeScript types, and API routing structure.

**Prerequisites**: Phase 1 complete.

**Independent Test**: SDK integrated; schema validates sample record; types compile without errors; API route handles requests.

### Tasks

- [ ] T008 Set up Netlify Blobs SDK in netlify/lib/storage/blobs-store.ts with getStore(), getDeployStore() for preview isolation
- [ ] T009 [P] Create TypeScript type definitions in netlify/lib/models/types.ts for Asset, AssetRelationship, StorageProvider, ValidationResult per data-model.md
- [ ] T010 [P] Define JSON Schema in contracts/catalogue-schema.json with all Asset fields (asset_id, original_or_derivative, provenance, format, dimensions, etc.) and validation rules
- [ ] T011 [P] Create JSON Schema for AssetRelationship in contracts/catalogue-schema.json with relationship_type enum and referential integrity rules
- [ ] T012 Implement schema validator in netlify/lib/validation/schema-validator.ts using ajv, supporting both Asset and AssetRelationship validation
- [ ] T013 [P] Create Netlify Function endpoint in netlify/functions/api/assets/upload.ts as placeholder for phase 1 CLI workflow
- [ ] T014 [P] Create Netlify Function endpoint in netlify/functions/api/assets/[assetId].ts for asset retrieval by ID
- [ ] T015 Create catalogue.json template in .github/specs/002-media-library/data/catalogue-template.json with structure {assets: [], relationships: []}
- [ ] T016 Add Netlify Blobs error handling utility in netlify/lib/storage/error-handler.ts for consistency errors, missing objects, quota issues
- [ ] T017 Write unit tests for schema validator in tests/validation/schema-validator.test.ts with 5+ test cases per entity type

---

## Phase 3: User Story 1 — Add and Catalogue a New Asset (P1)

**Objective**: Implement the MVP workflow: upload an asset to Netlify Blobs, detect duplicates, create catalogue entry, and retrieve it.

**User Story**: Add and Catalogue a New Asset  
**Acceptance Criteria**:
- One real TOA asset completes upload → catalogue → storage → retrieval
- Duplicate detection works (by content_hash)
- Catalogue entry validates against schema
- Asset can be retrieved by ID

**Independent Test**: Upload 1 sample asset; confirm it appears in catalogue.json and can be retrieved via `/api/assets/{assetId}`.

### Tasks

- [ ] T018 [US1] Create Asset model class in netlify/lib/models/asset.ts with properties: asset_id, original_or_derivative, provenance, format, dimensions, print_suitable, content_hash, lifecycle_status, storage_ref, timestamps
- [ ] T019 [US1] Implement asset ID generation utility in netlify/lib/models/asset-id.ts using UUID v5 (namespace + provenance) for stability
- [ ] T020 [P] [US1] Create CatalogueEntry model in netlify/lib/models/catalogue-entry.ts wrapping Asset with validation, lifecycle methods
- [ ] T021 [P] [US1] Implement content_hash calculation in netlify/lib/validation/content-hash.ts using SHA-256 for duplicate detection
- [ ] T022 [P] [US1] Create duplicate detection service in netlify/lib/validation/duplicate-detection.ts querying existing catalogue by content_hash
- [ ] T023 [US1] Implement asset upload handler in netlify/lib/storage/asset-uploader.ts: validate file, calculate hash, check for duplicates, upload to Blobs with strong consistency
- [ ] T024 [US1] Create catalogue entry creation service in netlify/lib/models/catalogue-service.ts: add entry to catalogue.json, validate against schema, write to Git
- [ ] T025 [P] [US1] Build CLI tool in scripts/cli-asset-upload.mjs: read asset from filesystem, extract metadata (dimensions via node image-size), call uploader
- [ ] T026 [US1] Implement asset retrieval service in netlify/lib/storage/asset-retriever.ts: fetch by ID from Blobs with caching headers
- [ ] T027 [US1] Write Netlify Function wrapper in netlify/functions/api/assets/upload.ts calling asset-uploader (placeholder for future authenticated form)
- [ ] T028 [US1] Write integration test in tests/integration/end-to-end-asset-add.test.ts: upload asset → check catalogue → retrieve and verify
- [ ] T029 [US1] Document CLI asset upload workflow in scripts/README.md with example: `node cli-asset-upload.mjs --file logo.svg --provenance "Created in Figma 2026-11-01"`

---

## Phase 4: User Story 2 — Catalogue Schema and Provenance Model (P1)

**Objective**: Finalize catalogue JSON schema with all mandatory/optional fields, implement provenance validation, and test with 5+ sample TOA assets.

**User Story**: Catalogue Schema and Provenance Model  
**Acceptance Criteria**:
- JSON schema includes all Asset fields with constraints and examples
- Provenance validation rejects non-TOA sources (ashshaw.makeup flagged as inherited)
- 5+ sample assets validate successfully
- Non-invention rule enforced (no fabricated metadata)

**Independent Test**: Validate 5 diverse sample assets (web logo, photo, vector, print-quality image, low-res derivative); all pass with no invented fields.

### Tasks

- [ ] T030 [US2] Finalize catalogue schema in contracts/catalogue-schema.json with complete field documentation, min/max constraints, pattern for asset_id
- [ ] T031 [US2] Add provenance validation rules to contracts/catalogue-schema.json: require source description, block "ashshaw.makeup" and non-TOA origins
- [ ] T032 [P] [US2] Create AssetRelationship schema section in contracts/catalogue-schema.json with relationship_type enum and referential integrity constraints
- [ ] T033 [P] [US2] Implement provenance checker in netlify/lib/validation/provenance-checker.ts: reject non-TOA sources, detect inherited figma:asset/ references
- [ ] T034 [US2] Create metadata completeness validator in netlify/lib/validation/metadata-validator.ts enforcing non-invention rule (mark unknown rather than fabricate)
- [ ] T035 [US2] Build sample asset catalogue in .github/specs/002-media-library/data/sample-assets/ with 5+ JSON records: logo (SVG), photo (JPEG), vector (SVG), print image (PDF), low-res variant
- [ ] T036 [US2] Validate all 5 sample assets against schema using test: npm run validate:schema tests/fixtures/sample-assets/*.json
- [ ] T037 [US2] Document schema examples in contracts/catalogue-schema.json with 2–3 sample records showing required, optional, and unknown fields
- [ ] T038 [P] [US2] Write schema validation tests in tests/validation/schema-completeness.test.ts with cases: complete record, partial (unknown fields), and invalid (missing required)
- [ ] T039 [US2] Add provenance validation tests in tests/validation/provenance-checker.test.ts: accept TOA sources, reject ashshaw.makeup and non-TOA origins
- [ ] T040 [US2] Create catalogue.json at .github/specs/002-media-library/data/catalogue.json from sample assets, committed to Git per Q5

---

## Phase 5: User Story 3 — Storage and Delivery Evaluation (P1)

**Objective**: Document Netlify Blobs evaluation (already decided in Q4), including access control, preview isolation, backup/restore, and delivery design.

**User Story**: Storage and Delivery Evaluation  
**Acceptance Criteria**:
- Netlify Blobs evaluation complete: cost, limits, delivery, backup documented
- Deploy preview isolation via getDeployStore() verified
- API endpoint design for asset delivery defined
- Backup/restore procedure documented

**Independent Test**: Create separate Blobs store for preview; upload asset; verify production store unchanged; delete preview store.

### Tasks

- [ ] T041 [US3] Document Netlify Blobs evaluation in contracts/provider-evaluation.md: object size (5 GB OK), metadata limit (2 KB), scope (all contexts share store), access control (via function), consistency (eventual, 60s), concurrency (last-write-wins + onlyIfNew)
- [ ] T042 [US3] Design deploy preview isolation in netlify/lib/storage/preview-store.ts using getDeployStore() for non-production contexts, production store for main/prod branches
- [ ] T043 [US3] Document access control design in contracts/provider-evaluation.md: Blobs private, delivery through /api/assets/{assetId}, no direct CDN access, Netlify Functions as gate
- [ ] T044 [P] [US3] Implement asset delivery function in netlify/functions/api/assets/[assetId].ts with long-lived cache headers (Netlify CDN compatible)
- [ ] T045 [US3] Design backup/restore procedure in .github/specs/002-media-library/BACKUP.md: export Blobs via CLI, store in Git branch, restore procedure with verification
- [ ] T046 [US3] Document cost estimation in contracts/provider-evaluation.md using Netlify's current pricing (included in Netlify plans, no additional cost for blobs)
- [ ] T047 [US3] Document delivery latency and performance expectations in contracts/provider-evaluation.md based on Netlify's infrastructure
- [ ] T048 [P] [US3] Write asset caching strategy in netlify/lib/storage/cache-headers.ts: set Cache-Control max-age based on lifecycle_status (published → long cache, draft → no-cache)
- [ ] T049 [US3] Create Blobs object versioning documentation in .github/specs/002-media-library/VERSIONING.md: use onlyIfMatch to avoid overwrites, track updates in catalogue.json

---

## Phase 6: User Story 4 — Validation and Handoff (P2)

**Objective**: Implement validation approach (broken-reference detection, metadata checks, format validation) and create operational runbook.

**User Story**: Validation and Handoff  
**Acceptance Criteria**:
- Broken-reference detection scans src/ for asset references and reports missing
- Inherited figma:asset/ references identified as placeholders (not TOA content)
- Metadata completeness validation enforces schema compliance
- Operational runbook defined for add/retire/restore workflows

**Independent Test**: Run validation against sample assets; detect all 56 inherited figma:asset/ references; flag metadata gaps.

### Tasks

- [ ] T050 [P] [US4] Create reference scanner in scripts/scan-references.mjs: find all asset references in src/, output mapping of old-path → asset_id
- [ ] T051 [P] [US4] Build inherited reference detector in scripts/detect-figma-assets.mjs: scan src/ for figma:asset/ pattern, report as placeholders (not TOA content), output for removal (FR-019)
- [ ] T052 [US4] Implement broken-reference validation in netlify/lib/validation/broken-reference-detector.ts: scan references, verify asset exists in catalogue, report missing
- [ ] T053 [P] [US4] Create format validator in netlify/lib/validation/format-validator.ts: check file format matches declared format, verify dimensions and DPI for print assets
- [ ] T054 [P] [US4] Build metadata completeness checker in netlify/lib/validation/metadata-completeness.ts: verify all required fields present or marked unknown, enforce non-invention rule
- [ ] T055 [US4] Implement ValidationResult recorder in netlify/lib/validation/validation-recorder.ts: log check findings with status, severity, details
- [ ] T056 [US4] Create validation runner in scripts/validate-catalogue.mjs: execute all validation checks, generate report with pass/fail per asset, output to .github/specs/002-media-library/validation-report.json
- [ ] T057 [US4] Write validation tests in tests/validation/broken-reference-detector.test.ts with cases: found reference, missing reference, partially recovered
- [ ] T058 [P] [US4] Document operational runbook in .github/specs/002-media-library/OPERATIONS.md with tasks: add asset, tag asset, publish, retire, restore from backup
- [ ] T059 [US4] Create escalation procedures in .github/specs/002-media-library/OPERATIONS.md for rights disputes, metadata corrections, unrecoverable assets
- [ ] T060 [US4] Write quick-reference checklist for asset handoff in .github/specs/002-media-library/HANDOFF-CHECKLIST.md: pre-launch validation, post-launch procedures

---

## Phase 7: Polish & Cross-Cutting

**Objective**: Harden implementation, improve error handling, write operational documentation, and prepare for production handoff.

**Gate**: Security review passed; error handling complete; operational docs signed off.

### Tasks

- [ ] T061 Add error boundary handler in netlify/functions/api/assets/[assetId].ts: handle missing assets, invalid IDs, storage errors with appropriate HTTP status codes
- [ ] T062 [P] Create TypeScript strict null checking and exhaustiveness tests in tests/types/ verifying all error paths handled
- [ ] T063 Implement logging in netlify/lib/storage/asset-uploader.ts, asset-retriever.ts, validation routines: log uploads, retrievals, validation checks with timestamps
- [ ] T064 [P] Write security analysis in .github/specs/002-media-library/SECURITY.md: access control (authenticated endpoint), data isolation (deploy preview stores), rate limiting recommendations
- [ ] T065 Document environment variables in .github/specs/002-media-library/.env.example with NETLIFY_AUTH_TOKEN, Blobs store names for preview vs. production
- [ ] T066 Add CI/CD validation step: schema validation on PR (validate catalogue.json against schema), reference scanning for inherited placeholders
- [ ] T067 [P] Create performance baseline tests in tests/performance/: upload throughput, retrieval latency, schema validation speed vs. 5+ sample assets
- [ ] T068 Write comprehensive README.md at netlify/lib/models/README.md documenting Asset model, CatalogueEntry, usage examples
- [ ] T069 [P] Add JSDoc comments to all public functions in netlify/lib/models/*.ts, netlify/lib/validation/*.ts, netlify/lib/storage/*.ts
- [ ] T070 Document known limitations in .github/specs/002-media-library/LIMITATIONS.md: Blobs eventual consistency (60s), last-write-wins concurrency, preview isolation caveats
- [ ] T071 Create troubleshooting guide in .github/specs/002-media-library/TROUBLESHOOTING.md: common issues (Blobs quota exceeded, duplicate detection false positive, schema validation failure)
- [ ] T072 [P] Add version pinning guidance: document minimum versions for @netlify/blobs, ajv, Node.js, TypeScript in package.json
- [ ] T073 Build deployment checklist in .github/specs/002-media-library/DEPLOYMENT.md: pre-launch signoff, production Blobs store setup, catalogue.json commit to main, rollback procedure
- [ ] T074 Write post-launch monitoring guide in .github/specs/002-media-library/MONITORING.md: watch Blobs quota, validate broken-reference detection, monitor API latency

---

## Dependencies Within Phases

### Phase 2 → Phase 3
- T010 (JSON Schema) required for T029 (sample validation)
- T008 (Blobs SDK) required for T023 (upload handler)

### Phase 3 → Phase 4
- T024 (catalogue service) used by T036 (5-sample validation)
- T020 (CatalogueEntry) extended in T031 (provenance rules)

### Phase 4 → Phase 5
- T040 (catalogue.json) consumed by T042 (preview store testing)

### Phase 5 → Phase 6
- T048 (cache headers) inform T052 (reference validation for served assets)

### Phase 6 → Phase 7
- T056 (validation runner) tested in T061 (error handling)

---

## Parallel Opportunities

**High parallelization potential**:
- **Phase 2**: T009–T011 (types, schemas) can run in parallel; T013–T014 (endpoints) independent
- **Phase 3**: T018–T019 (models) independent of T025 (CLI); T028 (integration test) depends on both but runs last
- **Phase 4**: T035 (sample assets) can be created while T032–T034 (validators) are built
- **Phase 6**: T050–T051 (reference scanning) independent of T053–T054 (format/metadata checkers)
- **Phase 7**: T061–T067 (security, logging, CI/CD) mostly independent; T065 (.env.example) depends on Phase 2–6

**Recommended concurrency**: 2–3 developers can work in parallel across phases, with weekly integration checkpoints to validate cross-dependencies.

---

## Implementation Strategy

### Sequential for Single Contributor
1. Phase 1 (Setup) → 1–2 days
2. Phase 2 (Foundational) → 2–3 days
3. Phase 3 (User Story 1) → 3–4 days
4. Phase 4 (User Story 2) → 2–3 days
5. Phase 5 (User Story 3) → 2 days
6. Phase 6 (User Story 4) → 3–4 days
7. Phase 7 (Polish) → 2–3 days

**Total**: ~18–24 days (3–4 weeks)

### Parallel for Team (Recommended)
1. Phase 1 (Setup) → 1–2 days (1 contributor)
2. Phase 2 (Foundational) → 2–3 days (2 contributors: types/schemas + endpoints/storage)
3. Phases 3–4 (User Stories 1–2) → 4–5 days parallel (2 contributors: models + validators)
4. Phases 5–6 (User Stories 3–4) → 4–5 days parallel (2 contributors: evaluation + validation)
5. Phase 7 (Polish) → 2–3 days (2 contributors: security + ops/monitoring)

**Total**: ~15–18 days (2–3 weeks)

---

## Success Criteria Checklist

- [ ] **SC-001**: One real TOA asset completes add → catalogue → store → retrieve workflow (Phase 3)
- [ ] **SC-002**: Catalogue schema validates ≥5 sample TOA assets with all mandatory fields populated or marked unknown (Phase 4)
- [ ] **SC-003**: Netlify Blobs evaluation complete with cost, limits, delivery, backup documented (Phase 5)
- [ ] **SC-004**: Validation approach tested against sample assets; runbook delivered (Phase 6)
- [ ] **SC-008**: End-to-end workflow operational (Phase 3–6)
- [ ] **SC-009**: Inherited figma:asset/ references identified and listed for removal (Phase 6, T051)
- [ ] **All tests passing**: npm test passes with ≥80% coverage (all phases)
- [ ] **TypeScript strict**: npm run build succeeds with no errors (all phases)
- [ ] **Documentation complete**: README.md, OPERATIONS.md, SECURITY.md, troubleshooting (Phase 7)

---

## Notes

- **No separate test tasks**: Testing is embedded in each phase task (T017, T028, etc.); quickstart.md defines additional validation scenarios
- **Spec Kit regeneration**: This tasks.md is generated from spec.md v2.0 (2026-12-01). If spec clarifications change, regenerate with `/speckit-tasks`
- **Git tracking**: catalogue.json is Git-tracked per Q5; use standard Git workflow for PRs and reviews
- **Preview isolation**: Deploy previews use separate Netlify Blobs store to prevent accidental overwrites (T042)
- **Future work**: Print MVPs (100+ DPI assets), authenticated admin form (Q7 Phase 2), reference migration (TOA-285 scope) are separate implementation issues

---

**Generated From**: spec.md v2.0 (2026-12-01)  
**Task Format**: [ID] [P?] [Story?] Description with file path  
**Next Step**: Follow Phase 1 → Phase 7 sequentially or in parallel per team capacity.
