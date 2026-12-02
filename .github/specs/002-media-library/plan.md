# Implementation Plan: TOA Media Library

**Branch**: `002-media-library` | **Date**: 2026-12-02 | **Spec**: [spec.md](spec.md) v2.0 (Regenerated)

**Input**: Feature specification from [.github/specs/002-media-library/spec.md](spec.md) with clarifications Q4-Q7 resolved (2026-12-01)

**Status**: Definition & Design Phase (Clarifications resolved; Contracts and Schemas in progress)

---

## Summary

**Primary Requirement**: Define a media library for original ThisOneTimeOnAcid (TOA) assets with stable identifiers, provenance metadata, and storage strategy for website and future book publishing.

**Key Decision**: This is a **greenfield library** for new TOA assets. There are **no media files to recover**—the site has no media, and inherited Figma Make images belong to ashshaw.makeup.

**Scope**: This plan covers the *definition and design phases*:

- Phase 0: ✅ **COMPLETE** — Research resolved Q4-Q7 clarifications (storage, catalogue location, print scope, asset upload workflow)
- Phase 1: **IN PROGRESS** — Design (catalogue schema, asset model, validation approach, storage contracts)

**Out of Scope** (deferred to separate implementation issues TOA-284/285/286):
Provider setup, build integration, delivery endpoints, operational runbooks.

**Decisions Made** (Q4-Q7, approved 2026-12-01):
- Storage: **Netlify Blobs** (asset binaries)
- Catalogue: **Git-tracked JSON** (governance metadata)
- Print requirement: **Web-only for now** (defer print spec to P2)
- Asset upload: **Content owner via phased CLI→admin UI**

---

## Technical Context

**Project Type**: Specification & design workflow (not a coding project; deliverables are documentation, schemas, decision frameworks)

**Language/Version**: Markdown, JSON (for catalogue schema and asset metadata), JSON5 for catalogue.json

**Primary Dependencies**:

- Netlify Blobs (approved storage for asset binaries; site-scoped via `getDeployStore()`)
- Git repository (catalogue.json tracked in Git; enables PR review, audit trail, versioning)
- No build-system, database or infrastructure dependencies for definition phase

**Storage** (Decided Q4-Q5):
- **Asset binaries**: Netlify Blobs (5 GB limit, deploy-preview isolation, no vendor lock-in)
- **Catalogue**: Git-tracked JSON (`src/lib/assets/catalogue.json`; portable, reviewable, auditable)

**Testing**: Definition phase testing is validation of schemas and workflows against sample assets; NOT unit tests or integration tests

**Target Outcome**:

- Catalogue schema (JSON schema definition)
- Asset data model (entities, fields, relationships, validation rules)
- Validation approach (broken-reference detection, metadata completeness checks)
- Quickstart guide (validation scenarios and workflows)

**Performance Goals**: Not applicable (this is definition phase, not runtime performance)

**Constraints**:

- Non-invention rule: do not fabricate missing metadata (credits, provenance, rights)
- Inherited `figma:asset/…` references treated as placeholders to remove (not TOA assets)
- Asset IDs independent of storage provider (enable future migration)
- Web-only scope: no print-quality requirement (defer to P2 if print publishing needed)
- Content owner (Ash) adds assets via approved workflow (Phase 1: Netlify CLI; Phase 2+: authenticated admin UI)

**Scale/Scope**:

- Define schema and validation approach for new TOA assets (greenfield, no recovery)
- Create catalogue template ready for first asset addition
- No responsive-image processing, build integration, or provider infrastructure in this phase

---

## Constitution Check

*GATE: Passed before Phase 0. Re-check after Phase 1 design.*

**Repository Constitution Status**: The `.specify/memory/constitution.md` file is a template (not yet filled with project principles).

**Standard Gates for Definition/Design Workflow**:

- ✅ **Specification Complete**: Spec v2.0 reviewed and approved; rescoped to greenfield library (no Figma recovery)
- ✅ **Requirements Testable**: All functional requirements (FR-002–009, FR-014–023) are observable and verifiable
- ✅ **Traceability Mapped**: All child Linear issues (TOA-277, TOA-278, TOA-279, TOA-282, TOA-283) mapped to requirements
- ✅ **Scope Boundaries Clear**: Definition phase distinguished from implementation (TOA-284/285/286 separate)
- ✅ **Critical Clarifications Resolved** (2026-12-01): All 4 owner decisions completed
  - Q4: Storage = Netlify Blobs ✓
  - Q5: Catalogue = Git-tracked JSON ✓
  - Q6: Print requirement = Web-only for now ✓
  - Q7: Asset upload = Content owner via phased CLI→admin UI ✓

**Gate Outcome**:

- ✅ Phase 0 research complete (all clarifications resolved)
- ✅ Phase 1 design can proceed (prerequisites satisfied)
- ✅ Ready to generate data-model.md, contracts/, quickstart.md

---

## Project Structure

### Documentation (this feature)

**Feature Definition Documents** (location: `.github/specs/002-media-library/`):

```text
.github/specs/002-media-library/
├── spec.md                          # Feature specification (✅ COMPLETE)
├── checklists/
│   └── requirements.md              # Quality validation checklist (✅ COMPLETE)
├── plan.md                          # This file (IN PROGRESS)
├── research.md                      # Phase 0 output (✅ COMPLETE — All clarifications resolved)
├── data-model.md                    # Phase 1 output (TO BE CREATED)
├── quickstart.md                    # Phase 1 output (TO BE CREATED)
├── contracts/                       # Phase 1 output (TO BE CREATED)
│   ├── catalogue-schema.json        # Asset catalogue schema contract
│   ├── provider-evaluation.md       # Provider comparison framework
│   └── validation-checklist.md      # Quality gates and procedures
└── tasks.md # Phase 2 output (NOT created by /speckit.plan; created by
/speckit.tasks)

```text

### Deliverables by Phase

**Definition/Validation Phase** (this plan):

| Phase | Deliverable | Location | Purpose | Consumed By |
| --- | --- | --- | --- | --- |
| **Phase 0** | `research.md` | `.github/specs/002-media-library/` | Resolve 3 clarifications (Q1, Q2, Q3); document decision rationale | Phase 1 design |
| **Phase 1** | `data-model.md` | `.github/specs/002-media-library/` | Asset and relationship entity definitions; metadata schema | TOA-283, TOA-277 |
| **Phase 1** | `contracts/catalogue-schema.json` | `.github/specs/002-media-library/contracts/` | JSON schema for asset metadata validation | TOA-284, TOA-285, storage provider |
| **Phase 1** | `contracts/provider-evaluation.md` | `.github/specs/002-media-library/contracts/` | Evaluation criteria matrix and decision framework | TOA-276 |
| **Phase 1** | `contracts/validation-checklist.md` | `.github/specs/002-media-library/contracts/` | Quality gates, visual comparison procedures, metadata checks | TOA-279, TOA-282 |
| **Phase 1** | `quickstart.md` | `.github/specs/002-media-library/` | Validation runbook and sample workflows | TOA-282, TOA-279 |

**Implementation Phase** (separate issues):

- TOA-284 (Configure Git LFS & Netlify) — Uses catalogue schema and provider
  choice from Phase 1
- TOA-285 (Image migration pipeline) — Uses catalogue schema, reference mappings
  and validation checklist from Phase 1
- TOA-286 (Operational handover) — Uses validation checklist and quickstart
  runbook from Phase 1

**No code repositories** or source directories are created in this phase. All
deliverables are specification documents, schemas and frameworks.

---

## Phase 0: Research — ✅ COMPLETE

**Status**: All 4 clarifications (Q4-Q7) resolved and documented in [spec.md § Clarifications](spec.md#clarifications).

**Decisions Made**:
- Q4: Storage → **Netlify Blobs** (asset binaries)
- Q5: Catalogue location → **Git-tracked JSON** (governance metadata)
- Q6: Print requirement → **Web-only for now** (defer to P2)
- Q7: Asset upload workflow → **Content owner via Netlify CLI (Phase 1) + authenticated admin UI (Phase 2+)**

**Output**: Decisions documented in spec.md § Clarifications, Session 2026-12-01 (Q4–Q7)

---

## Phase 1: Design — Create Catalogue and Validation Contracts

**Prerequisites**: Phase 0 complete (Q4-Q7 resolved).

**Purpose**: Define the schemas and validation framework that will guide asset addition, storage, and delivery.

**Output**:

- `data-model.md` — Asset entity definitions, metadata fields, relationships, validation rules
- `contracts/catalogue-schema.json` — JSON schema for asset catalogue validation
- `quickstart.md` — Asset addition workflow and validation scenarios (3–5 sample workflows)

### Design Task 1: Asset Catalogue Data Model

**Input**: Specification requirements (FR-002–009, FR-014–023); web-only scope (no print).

**Scope**:

- Define Asset entity: `asset_id` (unique, provider-independent), original/derivative flag, format, dimensions, provenance (source, date added), usage contexts (web, book), metadata (alt text, caption, credits, rights status), timestamps (created_at, updated_at)
- Define AssetRelationship entity: source/target asset IDs, relationship type (original→derivative, asset→usage), notes
- Document validation rules: non-invention (unknown metadata marked explicitly, not fabricated), asset ID uniqueness, format/dimension constraints for web
- Specify state model: added → catalogued → published (simple state; no print-suitability flag)

**Deliverable**: `data-model.md` — Entity definitions, field details, relationships, validation rules, examples

---

### Design Task 2: Catalogue Schema Contract

**Input**: Data model; JSON Schema best practices; Netlify Blobs + Git JSON constraints.

**Scope**:

- Translate data model to JSON Schema format
- Define required fields (asset_id, format, dimensions, added_by, added_at) vs. optional (credits, rights_notes if unknown)
- Define field types, formats, ranges, enums (format: [PNG, SVG, JPEG, WebP, GIF]; no PDF or print formats)
- Add validation constraints (asset_id pattern, dimension ranges, enum values)
- Include 1–2 example asset records
- Document non-invention enforcement: mark unknown fields as `null`, not empty strings or "unknown"

**Deliverable**: `contracts/catalogue-schema.json` — JSON Schema (1–2 KB) with examples and validation rules

---

### Design Task 3: Validation & Quickstart Guide

**Input**: Catalogue schema, asset data model, Netlify CLI workflow.

**Scope**:

- Define validation checks: broken-reference detection, metadata completeness (required fields populated or explicitly null), format compliance against schema
- Create quickstart scenarios (3–5): add first asset via CLI, validate JSON, publish to Git, verify through `/api/assets` endpoint
- Document asset upload workflow: add binary to Netlify Blobs → update catalogue.json → PR review → merge → production sync
- Reference inherited `figma:asset/…` placeholder handling (tracked as cleanup tasks, not TOA assets)

**Deliverable**: `quickstart.md` — Validation workflows (runnable examples), asset addition procedure, CLI commands, expected outcomes

**Input**: Specification requirements; research findings on providers;
evaluation criteria from spec.

**Scope**:

- Define evaluation criteria: cost model, asset limit, supported formats, max
  file size, API availability, visual editing UI, batch processing, print
  quality, concurrent users, integration complexity
- Create comparison matrix template (providers × criteria)
- Document scoring/weighting (e.g., critical criteria: print support, format
  flexibility; nice-to-have: visual editing UI)
- Include decision framework (e.g., "must support PNG/SVG"; "must handle 56+
  assets"; "integration complexity <40 hours")
- Reference research findings (pricing, provider capabilities, print support
  assessment)

**Deliverable**: `contracts/provider-evaluation.md` — Evaluation criteria,
comparison matrix, decision framework, scoring guidance

---

### Design Task 4: Validation Checklist and Procedures

**Input**: Specification validation requirements (FR-014–016); recovery
findings.

**Scope**:

- Define validation checks: visual comparison (recovered vs. original website
  and Figma), broken-reference detection, metadata completeness, format
  validation, print-quality assessment
- Create checklist template with checkboxes and guidance for each check type
- Document procedures: how to perform visual comparison (tools, criteria for
  acceptance), how to detect broken references (link scanning, asset ID
  verification), how to assess metadata completeness (required vs. optional
  fields), how to test print quality
- Define severity levels (critical: missing asset or broken reference; high:
  missing metadata; low: minor visual degradation)
- Include escalation procedures (who to notify if validation fails, approval
  process for known gaps)

**Deliverable**: `contracts/validation-checklist.md` — Checks, procedures,
severity levels, escalation

---

### Design Task 5: Quickstart Validation Runbook

**Input**: Validation checklist; data model; sample recovered assets (from
pilot).

**Scope**:

- Create step-by-step validation guide for a batch of recovered assets
- Include prerequisites (asset catalogue file, original website, original Figma
  files, comparison tools)
- Document how to run each check type (visual comparison command, reference
  verification script, metadata validation query)
- Include expected outcomes for passing/failing checks
- Document troubleshooting (e.g., "visual comparison fails: possible format
  degradation, escalate to team lead")
- Provide sample results (1–2 example asset validation runs)

**Deliverable**: `quickstart.md` — Runbook, prerequisites, procedures, expected
outcomes, sample runs, troubleshooting

---

### Gate Re-Evaluation (Post-Phase 1 Design)

After Phase 1 design completes, re-check gates:

- ✅ **Data Model Aligns with Spec**: All entities from spec are defined with
  complete attributes and relationships
- ✅ **Catalogue Schema is Testable**: Schema can validate sample assets;
  examples provided
- ✅ **Provider Evaluation is Objective**: Criteria are testable; weighting or
  decision logic is clear
- ✅ **Validation Procedures are Executable**: Each check can be performed by a
  human or tool; expected outcomes are defined
- ✅ **Downstream Issues Can Proceed**: TOA-276 has evaluation framework;
  TOA-277/283 have schema; TOA-279 has validation procedures; TOA-284/285 have
  inputs

**ERROR Condition**: If Phase 1 design reveals that research did not adequately
resolve a clarification, halt and return to Phase 0 to get additional owner
input.

---

## Complexity Tracking

| Decision Point | Complexity | Why Critical | Owner Sign-Off |
| --- | --- | --- | --- |
| Q1: Provider Choice | MEDIUM | Drives infrastructure (TOA-284) and build integration (TOA-285) architecture | YES — must decide or approve evaluation-first |
| Q2: Asset Recovery Baseline | MEDIUM | Informs success metrics, validation scope, effort estimation | YES — must confirm realistic targets |
| Q3: Implementation Sequencing | MEDIUM | Determines project schedule, blocker logic, risk tolerance for parallel work | YES — must clarify definition→validate→implement flow |

**Complexity Justification**: These are decision complexities, not
implementation complexities. No code is being written, no infrastructure is
being set up, and no unjustified architectural choices are being made. The
definition and validation workflow is appropriate in scope and effort for the
feature's requirements.

---

## Execution Summary

| Phase | Duration | Inputs | Outputs | Gate |
| --- | --- | --- | --- | --- |
| **Phase 0 (Research)** | 2–3 days | Spec with 3 clarifications | `research.md` with decisions resolved | Clarifications resolved; owner confirms answers |
| **Phase 1 (Design)** | 3–5 days | `research.md`; spec data entities | `data-model.md`, `contracts/*`, `quickstart.md` | All downstream issues have inputs; gates re-checked |
| **Phase 2 (Tasks)** | Separate | Phase 1 design outputs | `tasks.md` with actionable tasks | /speckit.tasks command (NOT part of this plan) |

**Next Command**: After Phase 0 and Phase 1 complete, run `/speckit-tasks` to
decompose design into actionable implementation tasks for each Linear issue.

**Critical Path**: Q1, Q2, Q3 → research.md → data-model.md →
catalogue-schema.json → TOA-277/283 → TOA-282/279 → TOA-284/285

---

**Plan Version**: 1.0-draft | **Created**: 2026-10-17 | **Status**: Ready for
Phase 0 research execution

## Complexity Tracking (1)

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
| ----------- | ------------ | ------------------------------------- |
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
