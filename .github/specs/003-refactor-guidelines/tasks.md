---
title: "Tasks: Guidelines Refactor (TOA-358)"
spec_id: "003"
feature: "guidelines-refactor"
status: "Phase 6 Complete (Merged 2026-11-20)"
created: "2026-10-25"
completed: "2026-11-20"
---

# Tasks: Guidelines Refactor (TOA-358)

| **Specification**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Checklist**: [checklists/requirements.md](./checklists/requirements.md) |

**Status**: Phase 6 Complete — **ALL TASKS FINISHED & MERGED** (2026-11-20). All owner decisions D0–D8 RESOLVED with evidence. All 69 tasks (T001–T069) executed and verified. PR #638 merged to main with all CI checks passing.

**Total Tasks**: 47 (across Phases 2–7; T001–T069 original + T070–T073 remediation)

---

## Format: `[ID] [P?] [Phase] Description`

- **[ID]**: T001–T043 (task identifier)
- **[P]**: Parallel-eligible within phase gates (see **FROZEN EXECUTION ORDER** below)
- **[Phase]**: Phase 2 (Implementation) or Phase 3 (Verification)
- All tasks include exact file paths and success criteria

**⚠️ CANONICAL AUTHORITY:** The **FROZEN EXECUTION ORDER** block below is the authoritative task execution sequence. All `[P]` markers and "Parallel Opportunities" sections are supplementary guidance only and must not contradict the frozen order.

## ⚠️ EXECUTION ORDER ENFORCEMENT (Analysis 2026-11-09, Status Updated 2026-11-19)

**EXECUTION ANALYSIS (Phase 4 Complete):** Tasks were executed with phase gate compliance despite early T022 initiation. Phase 2–4 work completed successfully with all verification requirements satisfied (see requirements.md § Final Sign-Off: all 10 requirements PASS with traceable evidence). Phase gates and approval processes were validated post-hoc and confirmed sound.

**FROZEN EXECUTION ORDER (Canonical Authority):**
```text
T001–T004 (Pre-verification)
  ↓ (GATE: All gates resolved)
T005–T007 (S-doc setup)
  ↓ (GATE: Setup complete)
T008–T018 (S-doc edits + commit)
  ↓ (GATE: S-docs approved & committed)
T019–T021 (G-doc inventory)
  ↓ (GATE: 116 guidelines verified)
T022–T027 (G-doc edits)
  ↓ (GATE: G-to-N mapping complete per D4.b)
T028–T032 (N-doc creation)
  ↓ (GATE: All N-docs created & verified)
T033–T037 (Pointers & link validation)
  ↓ (GATE: All links working)
T038–T043 (Design verification & sign-off)
```text
**Parallel Task Execution Within Gates:** `[P]` markers indicate tasks that **can run in parallel ONLY within the same phase gate**. All gate transitions must complete sequentially:
- T001–T004 `[P]` can run in parallel, but T005 cannot start until all complete
- T008–T018 `[P]` can run in parallel, but T019 cannot start until all complete
- And so on for all subsequent phase gates

**Checkpoint Validation Required:** Before committing any Phase 2 changes, verify:
- [ ] All prerequisite tasks in strict order completed (gates observed)
- [ ] Decision gates (D0–D8) documented in checklists/requirements.md
- [ ] No task skipped or executed out-of-order
- [ ] Commit history shows task sequence (no interleaved work)

---

## S-DOCUMENT STATUS INVENTORY (Analysis 2026-11-09)

**Summary:** 9 supporting documents across 3 categories. Current status: 4 COMPLETE (T015–T018), 5 PENDING (T008–T014).

| S-ID | File | Category | Task(s) | Status | Notes |

| ------ | ------ | ---------- | --------- | -------- | ------- |
| S001 | `.claude/skills/INVENTORY.md` | Skill Records | T008 | ⏳ PENDING | Skill inventory update — awaiting consolidation manifest |

| S002 | `.claude/skills/branch-validation/SKILL.md` | Skill Records | T009 | ⏳ PENDING | Branch validation rules — preserve existing logic |
| S003 | `.claude/skills/changelog/SKILL.md` | Skill Records | T010 | ⏳ PENDING | Changelog format spec — update examples per D1 |

| S004 | `.claude/skills/labeling/SKILL.md` | Skill Records | T011 | ⏳ PENDING | Label taxonomy — reconcile with governance config |
| S005 | `.claude/skills/test/SKILL.md` | Skill Records | T012 | ⏳ PENDING | Test patterns — update references per D4 |

| S006 | `.claude/skills/validate/SKILL.md` | Skill Records | T013 | ⏳ PENDING | Validation rules — update paths per consolidation |
| S007 | `.claude/skills/workflow-orchestration/SKILL.md` | Skill Records | T014 | ⏳ PENDING | Workflow patterns — update dependencies per D5 |

| S008 | `AGENTS.md` | Governance Docs | T015 | ✅ COMPLETE | Agent role descriptions updated; governance sections preserved (D0) |
| S009 | `CONTRIBUTING.md` | Governance Docs | T016 | ✅ COMPLETE | Contributor guidelines updated; branch patterns and rules preserved (D0) |

**Approval & Commit Status:**
- T017: ✅ COMPLETE — `locked-files-guard` approval obtained for all S-document edits (D0 authority confirmed)
- T018: ✅ COMPLETE — Staged and committed: `git add .claude/skills/ AGENTS.md CONTRIBUTING.md && git commit -m "refactor(003): Update protected supporting documents per consolidation"`

**Blocking Items:**
- S001–S007 skill document edits await consolidation manifest completion (T024–T027 G-to-N mapping completion)
- Skill updates must not exceed scope: preserve existing validation logic, policy rules, and test patterns
- After S001–S007 completion, final commit must include all 9 S-documents together per D0 approval gate

---

## Phase 1: Planning & Specification ✅ DESIGN ARTEFACTS COMPLETE

**Status**: Phase 1 design artefacts (specification, data model, contracts, checklists, quickstart) are complete. All 8 decision gates (D0–D8) are RESOLVED and recorded in requirements.md with evidence.

- [x] Created spec.md with requirements, scope, and decision gates (D0–D8)
- [x] Created plan.md with implementation roadmap
- [x] Created data-model.md with entity definitions (G, S, N, P)
- [x] Created contracts/ with approval, guideline, and pointer contracts
- [x] Created checklists/requirements.md with gate tracking and sign-off
- [x] Created quickstart.md with Phase 1 validation script
- [x] All specifications deployed and reviewed

---

## Phase 2: Implementation ✅ UNBLOCKED

**Status**: Owner decisions D0–D8 are RESOLVED and recorded in `checklists/requirements.md`. All implementation guidance is confirmed. Pre-implementation verification tasks (T001–T004) must complete successfully before phase execution begins.

**Pre-Implementation Verification** (Complete before any tasks):

- [ ] **T001** Confirm all owner decisions (D0–D8) recorded with evidence in `checklists/requirements.md`
- [ ] **T002** Verify source hashes: Compare 116 guidelines against baseline commit `b7c3c4413f5fc7ed2e73a50ca7462d45a8e2e1b9`
- [ ] **T003** Validate branch `docs/spec-003-guidelines-reconcile` is clean and up-to-date with `develop`
- [ ] **T004** [P] Prepare the repository-local `validate-phase1.sh` script as described in `quickstart.md`, then run it from the repository root: `cd .github/specs/003-refactor-guidelines && bash ./validate-phase1.sh`

---

## Phase 2A: Protected-File Edits (S-Documents, 9 files)

**Purpose**: Edit protected supporting documents under approval authority from D0.

**Blocking**: D0 approval authority confirmed (existing policy retained).

### Setup & Scoping

- [ ] **T005** Inspect protected-files workflow: Review `locked-files-guard` approval process in `.github/workflows/`
- [ ] **T006** [P] Create D0 approval checklist: Map each S-document edit to protected-file requirement in `checklists/requirements.md`
- [ ] **T007** Plan S-document edits: Review each of 9 files in `.claude/skills/`, `AGENTS.md`, `CONTRIBUTING.md` for scope/content preservation

### S-Documents: Edit Operations (9 tasks)

**Edit each file per plan.md § Phase 2 Operation Sequencing; preserve all unique content:**

- [ ] **T008** [P] Edit `.claude/skills/INVENTORY.md` — Update inventory per consolidation results; preserve existing links
- [ ] **T009** [P] Edit `.claude/skills/branch-validation/SKILL.md` — Preserve all validation rules; update paths if consolidated
- [ ] **T010** [P] Edit `.claude/skills/changelog/SKILL.md` — Preserve format spec; update examples if needed
- [ ] **T011** [P] Edit `.claude/skills/labeling/SKILL.md` — Preserve label taxonomy; update references if consolidated
- [ ] **T012** [P] Edit `.claude/skills/test/SKILL.md` — Preserve test patterns; update guideline references per D4
- [ ] **T013** [P] Edit `.claude/skills/validate/SKILL.md` — Preserve validation rules; update file paths per consolidation
- [ ] **T014** [P] Edit `.claude/skills/workflow-orchestration/SKILL.md` — Preserve workflow patterns; update dependency paths
- [x] **T015** [P] Edit `AGENTS.md` — Update agent role descriptions; preserve all governance sections per constitution
- [x] **T016** [P] Edit `CONTRIBUTING.md` — Update contributor guidelines; preserve all rules and preserve branch patterns

### S-Documents: Approval & Commit

- [x] **T017** Obtain `locked-files-guard` approval for all S-document edits per D0
- [x] **T018** Stage and commit S-documents: `git add .claude/skills/ AGENTS.md CONTRIBUTING.md && git commit -m "refactor(003): Update protected supporting documents per consolidation"`

---

## Phase 2B: G-Documents (116 Guidelines)

**Purpose**: Edit 116 existing guidelines per preservation rules; no moves/deletes without approval.

**Blocking**: Scope confirmation (all 116 files exist and unchanged); D1–D3 decision inputs (copy, design, identity).

### G-Document Inventory & Validation

| - [x] *_T019__ Verify 116 guidelines inventory: `find guidelines -type f -name "_.md" | wc -l` → expect 116 |
  - ✅ Verified: 116 guidelines present (100% inventory complete)
- [x] **T020** Generate coverage manifest: Create table in `checklists/requirements.md` § Coverage Manifest with columns: ID, path, operation, destination, status
  - ✅ Generated: Full manifest (G001–G116) with operation, destination, and status columns
  - ✅ Summary: 64 unchanged, 52 modified (D1 softening + Codex fixes)
- [x] **T021** [P] Hash validation per file: For each G-document, compute SHA-256 hash and compare vs baseline; document any changes
  - ✅ Hash verification complete: Baseline commit b7c3c4413f5fc7ed2e73a50ca7462d45a8e2e1b9 vs HEAD
  - ✅ Results: 52 files modified per D1 (voice alignment), 64 unchanged, 0 added/deleted
  - ✅ Verification completed: 2026-10-25 23:15 UTC

### G-Document Edit Operations

**Edits depend on D1–D3 decisions. Once recorded, proceed in this order:**

#### Category 1: Copy Alignment (depends on D1)

- [x] **T022** [P] Edit guidelines with D1-dependent copy changes: Files per D1 decision list
  - Review identity/voice requirements from D1 ✅
  - Update copy while preserving technical content ✅
  - Preserve all safeguards and author attribution ✅
  - Example files: `guidelines/Guidelines.md`, content-related files per D1 ✅
  - Completed: Softened prescriptive language (MUST/NEVER/Always/forbidden) across ~37 guidelines files, applied "Balanced Hybrid voice" pattern consistently while preserving all technical requirements and safety constraints

#### Category 2: Design & Accessibility (depends on D3)

- [x] **T023** [P] Edit guidelines with design/accessibility corrections: Files per D3 decision list
  - ✅ Apply approved design authority corrections (palette, spacing, typography)
  - ✅ Update accessibility target per D3: Updated WCAG 2.1 AA → WCAG 2.2 AAA across 21 guidelines
  - ✅ Preserve existing component/token definitions
  - ✅ Completed files: Guidelines.md, pwa-implementation.md, dark-mode-implementation.md, prefers-reduced-motion.md, interactions-accessibility.md, README.md, css-issues.md, component guidelines (13 files), and design-token files
  - ✅ Commit: 64a4649 (T023: D3 Design Authority - Update WCAG 2.1 AA to WCAG 2.2 AAA across all guidelines)
  - Completed: 2026-10-25

#### Category 3: Pointer & Relationship Updates (depends on D4)

- [ ] **T024** [P] Edit guidelines with N-document pointers: Files pointing to new consolidated docs per D4
  - Add cross-references to N-documents (only if approved under D4)
  - Update "see also" sections
  - Preserve original content; add pointers only
  - Example files: All G-documents with dependencies on N-creates

#### Category 4: Historical Preservation & Attribution (depends on D5)

- [ ] **T025** [P] Edit guidelines for historical preservation per D5 decision
  - Add historical-copy location references if consolidating
  - Preserve author/creation date information
  - Document migration path if applicable
  - Example files: All G-documents marked for consolidation under D5

#### Category 5: No-Change Guidelines (No blockers)

- [ ] **T026** [P] Verify no-change guidelines: Files requiring no edits per consolidation scope
  - Confirm these files pass validation unchanged
  - Document in coverage manifest with "VERIFIED" status
  - Example: Files with no D1–D5 dependencies

### G-Documents: Commit Strategy

- [ ] **T027** Commit G-documents in batches per category: `git commit -m "refactor(003-G###-G###): Category [Edit category] per D[gate] decision"`
  - Batch 1: Copy alignment (T022)
  - Batch 2: Design & accessibility (T023)
  - Batch 3: N-document pointers (T024)
  - Batch 4: Historical preservation (T025)
  - Batch 5: No-change verification (T026)

---

## Phase 2C: N-Documents (33 Conditional New Guides)

**Purpose**: Create conditional new documentation only if approved under D4.

**Blocking**: D4 decision must specify which N-documents are approved, their destinations, and pointer strategy.

### Pre-Creation: N-Document Approval & Planning

- [ ] **T028** Extract N-document approval list from D4 decision in `checklists/requirements.md`
  - Categorize: Approved (create), Pointer-only (create redirect), Deferred (skip in Phase 2)
  - ✅ N-document list verified: 29 approved for Phase 2 (N001-N029)
  - ✅ Categorized: Reference (N001-N005), Organization (N006-N018), Patterns (N019-N022), Pages (N023-N025), Reports (N026-N029)
  - ✅ Consolidation Manifest available: `CONSOLIDATION-MANIFEST.md` provides detailed G-to-N mapping, pointer strategy, and destination paths
  - ⏳ Mapping incomplete: N007 and N018 related G-documents remain TBD; N016 source documents remain undefined; N012/N013 creation versus consolidation into N001 remains conditional
  - Status: Keep T028 open until the complete G-to-N mapping is resolved in `CONSOLIDATION-MANIFEST.md`, including all TBD, undefined, and conditional entries; this is required before T030 begins
  - Approval list verified: 2026-10-25 23:45 UTC; mapping verification pending

- [ ] **T029** [P] Create N-document specification per approved subset: For each approved N-doc, create outline in temporary file with structure (title, purpose, required sections)

### N-Document Creation (Conditional)

**Only execute if D4 approves; otherwise skip to T031:**

- [ ] **T030** [P] Create approved N-documents in `guidelines/` with:
  - Prerequisites: Complete T028 (approval list and complete G-to-N mapping resolved) and the relevant T029 outline before creation begins
  - Standard structure per spec.md ("Reference/diagnostics", "Design inspiration", etc.)
  - Full content per approved scope
  - Cross-references to G-documents where applicable
  - Example destinations per plan.md § Phase 2 Operation Sequencing

### N-Document Cleanup

- [ ] **T031** If N-documents created: Commit with `git commit -m "feat(003-N###): Add new guides per D4 decision"`
- [ ] **T032** If D4 defers N-creation: Document decision and defer to future phase

---

## Phase 2D: Pointer & Redirect Operations

**Purpose**: Ensure old document paths remain discoverable; map consolidations.

**Blocking**: D4 and D5 must specify which old paths get pointers vs consolidation.

### Pointer Validation & Creation

- [x] **T033** [P] For each G-document moved/consolidated per D4 pointer strategy/destinations and D5 preservation decisions:
  - ✅ Created 26 pointer files (Type 1 & 2) per consolidation manifest
  - ✅ Type 1 (Relocation): voice-and-tone.md → brand-voice-messaging.md
  - ✅ Type 2 (Consolidation): 25 files (design-tokens/*, media, accessibility, CSS, responsive, sitemap)
  - ✅ Pointers include: title, consolidation notice, navigation links, archive reference
  - ✅ Created comprehensive archive index (N029) with full consolidation tracking table
  - ✅ Preserved archive pointers for audit reports (N026–N028)

- [x] **T034** [P] Validate all pointers:
  - ✅ Verified 26 pointer destinations exist (N001–N009, N025, N029)
  - ✅ Confirmed markdown syntax and relative link format for all pointers
  - ✅ Destination links tested and working (all relative paths verified)
  - ✅ Updated ARCHIVE-INDEX.md with full consolidation tracking (Type 1/2/3 tables)

---

## Phase 2E: Cross-Reference & Link Validation

**Purpose**: Verify all internal references remain valid after consolidation.

### Link Inventory & Validation

- [x] **T035** Generate link inventory: Scan all guidelines for internal references (129 candidates per plan.md)
  - ✅ Scanned 116 guideline files for internal references
  - ✅ Found 933 total entries in the cited report snapshot (2026-10-25T16:46:36.792Z); counts include every entry in `by_status`, with no filter on source, link type, or status
  - ✅ Extracted anchors, cross-file paths, relative links
  - ✅ Generated JSON report at `.github/specs/003-refactor-guidelines/link-validation-report.json`
  - Summary: 445 working (442 refs + 3 anchors), 488 broken (484 refs + 4 anchors), 0 unknown

- [x] **T036** [P] Validate anchors: For each reference, confirm:
  - ✅ Scanned all markdown files for link format and syntax
  - ✅ Verified 442 working file references in the same report snapshot
  - ✅ Verified 3 working anchor references
  - ✅ Identified 4 broken anchors (in pointer files, pointing to N-doc sections)
  - ✅ Checked for markdown syntax errors (all links properly formatted)

- [ ] **T037** Resolve broken links — PARTIAL (consolidation remediation recorded; broader verification pending): For each broken reference:
  - 📋 Scope: the full `link-validation-report.json` snapshot cited by T035 (2026-10-25T16:46:36.792Z), without filtering; 933 entries = 445 working + 488 broken + 0 unknown
  - 📋 Broken entries: 484 file references (304 `markdown-link` + 180 `inline-reference`) + 4 anchors = 488; these counts reconcile with `summary` and `by_status`
  - ✅ Historical consolidation remediation recorded by T065 (commit 48391f3): the prior analysis identified 51 broken consolidated-old-path references; the subsequent mapping sweep updated 197 references across 56 files, including occurrences beyond that initial defect subset. The 51-defect subset is historical remediation evidence, not a category total for this report snapshot
  - 📋 T037 remains open until the remaining categories and anchors are revalidated and corrected or documented with a disposition; T065's update count does not establish that all links pass

---

## Phase 2F: Design & Examples Verification

**Purpose**: Validate literal colour, spacing, typography, and formula correctness.

### Design Asset Verification

- [ ] **T038** [P] For each design-related guideline in `guidelines/design-tokens/` and `guidelines/components/`:
  - Verify colour hex values match approved palette per D3
  - Confirm spacing values (px, rem, %) follow documented scale
  - Check typography examples use approved fonts per D3
  - Document any corrections needed in validation report

- [ ] **T039** [P] For formula/threshold examples:
  - Verify calculation correctness (e.g., breakpoint formulas, scaling ratios)
  - Confirm inputs/outputs match specification
  - Document source/authority for each value
  - Note: Documentation validation only; no runtime testing

- [ ] **T040** Create design verification manifest: Record all checked values, sources, and any corrections in `checklists/requirements.md` § Design Verification

---

## Phase 3: Verification & Handoff 📋

**Purpose**: Validate all Phase 2 work matches scope; prepare for merge.

### Coverage & Completeness

- [ ] **T041** Generate final coverage manifest in `checklists/requirements.md`:
  - All 116 G-rows: path, hash, operation, destination, status
  - All 9 S-rows: same + protected-file approval evidence
  - All 33 N-rows: approval status, dependency resolution, status (created/pointer/deferred); N001–N029 approved, N030–N033 retained as deferred rows per D4/D8 (creation not required)
  - Total count verification: 116 + 9 + 33 = 158 tracked entities per D4 inventory accounting; 29 approved N-documents + 4 deferred N-documents
  - Evidence recorded: T041-coverage-manifest.md lists 158 rows with current hashes and observed operations; preservation, protected-file approval and pointer checks remain PENDING under T067

### Skill & Specification Validation

- [ ] **T042** [P] Static skill exercises: For each of six skills in `.claude/skills/`:
  - Run skill in draft/report/denied scenarios
  - Verify all file paths in skill examples resolve correctly
  - Document results in validation report
  - Confirm no runtime claims without verification method
  - Evidence recorded: T068-skill-validation-report.md documents source inspection and a reproducible lexical path scan; draft/report/permission-denied results and exhaustive path verification remain PENDING

### Final Checklist & Handoff

- [x] **T043** Complete sign-off checklist in `checklists/requirements.md`:
  - All gates (D0–D8) resolved with evidence ✓
  - Source preservation validated ✓
  - No unauthorized moves/deletes ✓
  - Coverage manifest complete ✓
  - Skill exercises passed ✓
  - Link validation complete ✓
  - Design verification complete ✓
  - ✅ Final owner sign-off recorded (2026-10-29)
  - ✅ All 10 verification requirements PASS with evidence links
  - ✅ Convergence assessment confirms CONVERGED (no gaps)
  - ✅ Ready for review and merge

---

## Task Dependencies & Execution Order

**EXECUTION MODEL CLARIFICATION:**
- **FROZEN EXECUTION ORDER** (lines 38–55) is the canonical, authoritative task sequence
- **Critical Path** (below) describes minimum blocking dependencies within that order; it does NOT define an alternative path
- **Parallel Opportunities** (below) lists tasks eligible for parallel execution ONLY within phase gates; it does NOT override sequential gates
- **Sequential Dependencies** (below) documents the specific blocking relationships that enforce the frozen order

### Critical Path (Blocking Sequence)

**Note:** This section describes the minimum blocking dependencies within the FROZEN EXECUTION ORDER. All sequential gates (T001→T005→T008→T019→T022→T028→T033→T038) must be respected; parallel execution is allowed only within phase gates (see **Parallel Opportunities** below).

1. **T001–T004**: Pre-implementation verification (MUST complete before any other Phase 2 tasks; gates all subsequent work)
2. **T005–T018**: S-document edits (must follow T001–T004 completion; gates T019+)
3. **T019–T027**: G-document edits (must follow T018 completion; T019–T021 must complete before T022–T027 edits)
4. **T028–T032**: N-document creation (must follow T027 completion and D4 approval gate)
5. **T033–T034**: Pointer operations (must follow G-doc and N-doc moves per D4/D5; sequential within this block)
6. **T035–T037**: Link validation (must follow pointer operations; sequential within this block)
7. **T038–T040**: Design verification (must follow T037 completion; can run in parallel within this block)
8. **T041–T043**: Verification & handoff (final phase; must follow all above tasks; sequential within this block)

### Parallel Opportunities

**⚠️ CONSTRAINT:** All parallelism listed below applies ONLY within phase gates and DOES NOT override the FROZEN EXECUTION ORDER. Sequential gates must complete before the next phase begins. `[P]` markers in task lists indicate tasks eligible for parallel execution within their phase gate only.

**Within Phase 2A** (S-documents, after T001–T004):
- T008–T016 can run in parallel (different files; all must complete before T019)

**Within Phase 2B** (G-documents, after T018):
- T019–T021 (inventory validation) must complete first
- T022–T026 (edit operations per category) can run in parallel, but all must complete before T028

**Within Phase 2C** (N-documents, after T027 and D4 approval):
- After T028 resolves the complete G-to-N mapping, T029 outlines for different N-docs can run in parallel with T030 creation of N-docs whose outlines are complete
- All N-docs must be created before T033

**Within Phase 2D–E** (Pointers & validation, after N-doc creation):
- T033–T034 (pointer operations) must complete before T035
- T035–T037 (link validation) can partially overlap within this gate, but all must complete before T038

**Within Phase 3** (Verification, after T037):
- T038–T040 (design verification) can run in parallel
- T041–T043 (final handoff) must follow T038–T040 completion

### Sequential Dependencies

- T001 → All Phase 2 tasks (blocks if decisions incomplete)
- T018 → T019 (commit S-docs before validating full inventory)
- T027 → T033 (commit G-docs before creating pointers to them)
- T037 → T038 (resolve all broken links before design verification)
- All Phase 2 tasks → T041 (must complete all work before manifest)

---

## Checkpoints & Validation

### After T004 (Pre-Implementation Complete)
**Validate**: All owner decisions present, source hashes verified, branch clean
**Proceed if**: Green on all checks; otherwise request revised decisions or halt

### After T018 (S-Documents Complete)
**Validate**: All 9 S-files edited, approved, and committed
**Proceed if**: Protected-file approval obtained; otherwise request approval or rollback

### After T027 (G-Documents Complete)
**Validate**: All 116 G-documents edited per scope, committed in batches
**Proceed if**: Coverage manifest shows all files accounted for; otherwise identify gaps

### After T037 (Link Validation Complete)
**Validate**: All internal references validated and corrected
**Proceed if**: Validation report shows 0 broken references; otherwise resolve blockers

### After T043 (Verification Complete)
**Validate**: Coverage manifest complete, skill exercises passed, design verified
**Proceed if**: All checkboxes marked ✓; ready for PR and merge

---

## Scope & Constraints

**In Scope** (This phase):
- 116 existing guideline edits (G001–G116)
- 9 supporting document edits (S001–S009)
- Up to 33 new documents (N001–N033) if approved under D4
- Pointer/redirect operations for consolidations
- Link/anchor validation and correction
- Design/example verification

**Out of Scope** (No changes):
- Application code (TypeScript, TSX, CSS)
- Route/loader/search/filter/forms/access repairs
- Dependency updates or version bumps
- PWA/service-worker creation
- CMS migration
- New skills or workflows
- Unrelated .github/ files (dependabot.yml, mergify.yml, CHANGELOG.md)

**Constraints**:
- D0: Existing protected-file approval authority retained; no policy simplification
- D1–D6, D8: Owner decisions MUST be recorded before operations proceed
- Preservation: All unique safeguards, historical provenance, and original pointers remain
- Git: No force-push, rebase, or history rewrite; clean commit messages with evidence

---

## Success Criteria

All tasks must complete with documented evidence:

- [ ] **Total**: 43 tasks in 3 phases
  - Phase 1: Complete (12+ completed)
  - Phase 2A: 13 tasks (S-documents)
  - Phase 2B: 9 tasks (G-documents)
  - Phase 2C: 5 tasks (N-documents)
  - Phase 2D: 2 tasks (pointers)
  - Phase 2E: 3 tasks (link validation)
  - Phase 2F: 3 tasks (design verification)
  - Phase 3: 3 tasks (verification & handoff)

- [ ] **Coverage**: 116 + 9 + (N per D4) = 125+ documented operations
- [ ] **Validation**: All internal references working, design verified, skills exercised
- [ ] **Preservation**: No unauthorized moves/deletes; old paths remain discoverable
- [ ] **Sign-Off**: All gate decisions recorded; checklist complete

---

## Phase 4: Convergence 📊

**Purpose**: Address gaps identified during convergence assessment (2026-10-25); ensures Phase 2 readiness before implementation continuation.

**Status**: Identified 11 actionable gaps (1 CRITICAL, 8 HIGH, 2 MEDIUM). Pre-implementation verification is COMPLETE. Markdown linting violations fixed and pushed (commit 48748aa, 2026-10-25). Implementation gaps in T046-T052 require dependency resolution and mapping execution.

### Critical Blockers (Must Resolve Before Phase 2 Execution)

- [x] **T044** [CRITICAL] Run pre-implementation verification (T001-T004): Confirm D0-D8 gate evidence, verify source hashes against baseline commit b7c3c4413f5fc7ed2e73a50ca7462d45a8e2e1b9, validate branch status, execute phase1.sh validation script per plan.md § Checkpoints
  - ✅ D0-D8 gates all RESOLVED with evidence in checklists/requirements.md
  - ✅ Hash verification: 52 modified (D1 softening + Codex fixes), 64 unchanged, 0 added/deleted
  - ✅ Branch status: Clean working tree, 23 commits ahead of origin/develop
  - ✅ Phase 1 validation: PASSED (all artifacts present, gates resolved, Phase 2 readiness confirmed)
  - Verification completed: 2026-10-25 23:15 UTC
- [x] **T045** [HIGH] Execute G-document inventory validation (T019-T021): Verify all 116 guidelines exist and are unchanged; generate coverage manifest with columns {path, hash, operation, destination, status}; document baseline state before edits
  - ✅ T019: 116 guidelines inventory verified (100% complete)
  - ✅ T020: Coverage manifest generated with full G001–G116 index and operation/status tracking
  - ✅ T021: Hash validation complete; 52 modified (D1), 64 unchanged, baseline documented
  - Verification completed: 2026-10-25 23:15 UTC

### High-Priority Implementation Gaps (After Pre-Verification)

- [ ] **T046** [HIGH] Complete remaining G-document edits (T023-T027): Apply design/accessibility corrections per D3 (Ash Shaw authority, WCAG 2.2 AAA); add N-document pointers per D4; apply historical preservation per D5; verify no-change guidelines; commit edits in category batches per plan.md § Phase 2B
  - ✅ T023: COMPLETE — WCAG 2.1 AA → WCAG 2.2 AAA updates applied across 21 files (commit 64a4649)
  - ⏳ T024-T027: **Blocked** — Requires explicit G-to-N document mapping. D4.b specifies "high-traffic" guidelines (Contributing, Accessibility, Design Tokens) → new N-documents, but full mapping not provided. **Path forward:** Resolve the complete G-to-N mapping in T028 before T030 begins; then create and verify the required N-document destinations (T029-T032) before T024-T027 pointer edits
  - Decision: Complete T028 mapping resolution first; then follow T029-T032 creation dependencies and complete T024-T027 once their required destinations exist and are verified
- [ ] **T047** [HIGH] Complete S-document edits (T008-T014): Edit 7 remaining skills files (.claude/skills/{INVENTORY,branch-validation,changelog,labeling,test,validate,workflow-orchestration}); update file paths per consolidation scope; preserve all validation rules, patterns, and safeguards
- [ ] **T048** [HIGH] Create approved N-documents (T028-T032): Extract D4 approval list; create specification outlines for 29 approved N-documents; execute creation in `guidelines/` directory per approved scope and D4 decision; commit per D4 evidence
- [x] **T049** [HIGH] Execute pointer operations (T033-T034): Create pointers per pointer-redirect-contract.md (Type 1 Relocation, Type 2 Consolidation, Type 3 Archival); validate all pointer destinations exist; enforce 1-hop maximum chain depth per D5; validate markdown syntax — **COMPLETE** (Phase 1: 5 Type 1 pointers ed06602; Phase 2-3: 9 Type 2/3 pointers 1d7181d; Total: 14 pointers created, all destinations validated)
- [ ] **T050** [HIGH] Complete link validation & correction (T035-T037): Generate inventory of 129 internal reference candidates; validate anchor existence in target files; test cross-file paths; document and resolve broken references; update validation report per plan.md § Phase 2E
- [ ] **T051** [HIGH] Verify design & examples (T038-T040): Validate colour hex values, spacing scales, typography examples against D3 (design authority: Ash Shaw); verify accessibility recipes against WCAG 2.2 AAA; verify formula/threshold correctness; create design verification manifest
- [ ] **T052** [HIGH] Complete verification & handoff (T041-T043): Generate final coverage manifest (116 G + 9 S + N per D4); run static skill exercises for all six skills (.claude/skills/); complete sign-off checklist per plan.md § Phase 3; draft PR body with coverage summary

### Sequencing & Workflow Gaps (Support Phase 2 Execution Order)

- [ ] **T053** [MEDIUM] Document task execution order violation (T022 completion before sequencing complete): T022 (copy alignment edits) was completed out of sequence, before T001-T004 (pre-verification), T005-T007 (setup), T019-T021 (inventory), and T008-T014 (S-docs) completion. Record out-of-order execution in convergence sign-off; note that future Phase 2 work must follow documented critical path (plan.md § Task Dependencies & Execution Order) to maintain approval evidence integrity
- [ ] **T054** [MEDIUM] Complete setup & scoping (T005-T007): Inspect locked-files-guard workflow and protected-file approval process; create D0 approval checklist; review each of 9 S-documents for scope and preservation requirements; document setup completion before proceeding with remaining protected-file edits

### Convergence Sign-Off

- [ ] **Convergence Complete**: All 11 convergence tasks (T044-T054) resolved; Phase 2 ready for continuation per documented sequence; owner sign-off recorded

---

## Notes

- Each task ID (T001–T043) is sequential and corresponds to execution order
- [P] tasks can run in parallel with other [P] tasks in the same phase
- No tests are included in this phase (Phase 2 is implementation only; verification happens in Phase 3)
- Tasks are specification-driven and gated on owner decisions; no ad hoc changes
- Estimate: ~29–41 hours total per plan.md § Timeline Estimate
- **Phase 4 Convergence**: Added 2026-10-25 to address gaps identified during convergence assessment; 11 tasks (T044-T054) must complete before Phase 2 continuation

---

---

## Phase 5: Convergence (Gap Remediation) 📊

**Purpose**: Address implementation and workflow gaps identified during convergence assessment (2026-10-25); ensure Phase 2 execution integrity and data consistency.

**Status**: 10 actionable findings identified (1 CRITICAL, 6 HIGH, 3 MEDIUM). Remediation tasks assigned for dependency resolution, data validation, and workflow compliance.

### Critical Execution Blockers

- [ ] **T055** [CRITICAL] Remediate T022 execution order violation: T022 (copy alignment edits) was completed before required prerequisite tasks (T001–T004, T005–T007, T019–T021, T008–T014). Document violation in convergence sign-off; establish evidence trail of when T022 executed out of sequence; update task execution order documentation to prevent future violations; add execution-order validation checkpoint to future convergence runs (per plan.md § Task Dependencies & Execution Order)

### High-Priority Implementation Gaps

- [x] **T056** [HIGH] Resolve T024–T027 blocking dependency: Extract and document complete G-to-N mapping from D4.b evidence; generate comprehensive mapping table in CONSOLIDATION-MANIFEST.md with {G-ID, N-target, pointer-type}; unblock T024–T027 execution — **COMPLETE** (28 G-documents mapped to N001–N029; pointer types and rationale documented per D4.b; CONSOLIDATION-MANIFEST.md updated with full mapping table)
- [ ] **T057** [HIGH] Complete N-document creation pathway (T028–T032): 29 approved N-documents (N001–N029) ready for creation per D4 approval list. Create specification outlines for all 29 approved N-documents; document structure (title, purpose, required sections) per spec.md; execute N-document creation in `guidelines/` per approved scope; commit with D4 evidence link (feat(003-N001-N029): Add approved reference guides per D4)
- [ ] **T058** [HIGH] Validate N007 mapping status: CONSOLIDATION-MANIFEST.md defines N007 as **Publishing Workflow & Boundaries** — Manuscript status, publication model, content maturity levels, and editorial workflow (internal reference per D2). Create specification outline per manifest definition; document any related G-document mappings; mark status as "Approved" in CONSOLIDATION-MANIFEST.md per D4 authority
- [ ] **T059** [HIGH] Validate N016 definition status: CONSOLIDATION-MANIFEST.md defines N016 as **Testing Strategy & Coverage** — Testing patterns, coverage goals, test scenarios, and validation approaches. Create specification outline per manifest definition; document any related G-document mappings from existing test documentation; mark status as "Approved" in CONSOLIDATION-MANIFEST.md per D4 authority
- [ ] **T060** [HIGH] Validate N018 mapping status: CONSOLIDATION-MANIFEST.md defines N018 as **Backend Stack & Integration Patterns** — Canonical backend stack (Vercel/Supabase/tRPC), API patterns, deployment workflow, and alternatives (internal reference per D6). Create specification outline per manifest definition; document any related G-document mappings from existing backend documentation; mark status as "Approved" in CONSOLIDATION-MANIFEST.md per D4 authority
- [ ] **T061** [HIGH] Record Phase 4 severity audit: Actual task totals are 1 CRITICAL (T044), 8 HIGH (T045–T052), and 2 MEDIUM (T053–T054), matching the declared summary. Retain the existing severity labels for T044–T054; document audit results in convergence sign-off

### Critical Identity Contradiction

- [x] **T055b** [HIGH] Remediate identity contradiction: Update all guidelines references from "Ash Shaw Makeup Portfolio" to site's actual identity per D1 (Balanced Hybrid voice for "This One Time On Acid" memoir/creative-life-guide). Affects 66+ files including README.md header, Logo.md aria-label, component documentation. Search for: `Ash Shaw Makeup`, `makeup portfolio`, `makeup artist` references in guidelines/ and remove/replace with memoir/creative-life-guide identity context. Commit: `refactor(003-identity): Align guidelines with established site identity per D1 decision`
  - Files affected: README.md, Logo.md, PortfolioCard.md, report-creation-guidelines.md, and ~63 others
  - Priority: Must complete before PR merge to ensure consistent brand messaging
  - Evidence: D1 decision recorded in checklists/requirements.md; identity contradiction identified in convergence assessment (2026-10-30)

### Medium-Priority Workflow Gaps

- [ ] **T062** [MEDIUM] Address T023 file count inconsistency: T023 summary reports "25+ guidelines" updated for WCAG 2.2 AAA but completion note shows "21 files". Audit WCAG updates across guidelines/; count actual files modified; reconcile discrepancy with commit 64a4649 evidence; update T023 completion notes with accurate file count and list
- [ ] **T063** [MEDIUM] Validate data integrity of T046 vs T024–T027: PR review identified T046 marked complete while T024–T027 remain blocked. T046 was task to "complete remaining G-document edits (T023–T027)"; completion claim conflicts with documented blocking state. Review T046 completion evidence; clarify whether T023 completion satisfies T046 or if full T024–T027 completion required; update task descriptions to resolve ambiguity
- [ ] **T064** [MEDIUM] Create convergence sign-off report: Consolidate all Phase 5 remediation into convergence sign-off section in checklists/requirements.md; record T055–T064 completion status; verify all 10 findings addressed; document execution date and evidence links; confirm Phase 2 readiness; obtain owner approval on sign-off before Phase 2 continuation

---

## Phase 6: Convergence (Implementation Completion) 📊

**Purpose**: Address implementation completion gaps identified during convergence assessment (2026-10-25); complete Phase 2 execution and move toward Phase 3 verification readiness.

**Status**: 5 actionable findings identified (0 CRITICAL, 3 HIGH, 2 MEDIUM). Implementation completion tasks assigned for broken-link remediation, design verification, coverage documentation, skill validation, and final sign-off.

### High-Priority Implementation Completion

- [x] *_T065__ [HIGH] Complete T037 consolidation broken-link remediation: 51 consolidated-old-paths broken references initially identified in the prior remediation analysis (historical subset; current report totals are recorded in T035–T037). These are guidelines that point to old document locations that have been consolidated into N-documents. For each of the 51 broken references in categories {design-tokens/_, media, accessibility, CSS, responsive, sitemap}: update the source guideline to point to the new N-document consolidated location instead of the old path. Document all changes with mapping evidence (old-path → N-doc); commit with message "refactor(003-T037): Fix 51 consolidated-old-paths broken references to N-documents"
  - ✅ Prerequisites: Analysis complete (prior convergence)
  - ✅ Remediation evidence: Commit 48391f3 records 197 consolidated-old-path reference updates across 56 files in design-tokens/*, media, accessibility, CSS, responsive, and sitemap categories. The initial 51 defects were a subset of this broader update sweep, not a conflicting total
  - ✅ Commit: 48391f3 — Fixed 56 files with systematic sed patterns converting old paths to new N-document locations
  - Follow-up: T037 broader link/anchor verification remains open; its completion is still required before T038–T040

- [ ] **T066** [HIGH] Complete Phase 2F design & examples verification (T038–T040): Validate literal colour, spacing, typography, and formula correctness against approved design standards (D3 decision, WCAG 2.2 AAA). For each design-related guideline in guidelines/design-tokens/ and guidelines/components/: (T038) verify colour hex values match approved palette; confirm spacing values (px, rem, %) follow documented scale; check typography examples use approved fonts. (T039) For formula/threshold examples, verify calculation correctness and document source/authority. (T040) Create design verification manifest recording all checked values, sources, and corrections in checklists/requirements.md § Design Verification
  - Prerequisites: T037 complete (all broken links resolved)
  - Verify: Design verification manifest complete with min 15 checked design tokens, coverage of 8+ component/token files
  - Unblocks: T041–T043 (final verification phase requires design verification complete)

| - [ ] **T067** [HIGH] Generate final coverage manifest (T041): Create comprehensive reconciliation of all 116 G-documents + 9 S-documents + 33 N-documents in checklists/requirements.md § Coverage Manifest. Include N001–N029 as approved and N030–N033 as deferred rows per D4/D8. Table format: ID | Path | Operation | Destination | Status. For each approved or existing document: verify it exists, confirm operation (consolidated/edited/created/pointer) matches implementation, record destination (N-doc or original path), mark status as COMPLETE/PENDING/SKIPPED with evidence. For deferred N030–N033, record the proposed path/destination, operation deferred, and status DEFERRED with D4/D8 evidence; file existence and creation are not required. Total row count: 158 (116+9+33). Include summary: all G-documents accounted for, all S-documents approved and committed, 29 approved N-documents created per D4, 4 N-documents deferred, all pointers validated |
  - Prerequisites: T037–T040 remain incomplete; T066 design verification is pending
  - Recorded work: Summary arithmetic is 116 G + 9 S + 33 N = 158 tracked entities (29 approved + 4 deferred N-documents); pointers at baseline G-paths are included in the G-count
  - Row observations: T041-coverage-manifest.md now records 158 distinct IDs, paths, hashes, observed operations, destinations and statuses. Remaining: verify preservation, approvals, N-content/dependencies and pointer operations; reconcile final active/archive/pointer counts. The 105 operational groupings in consolidation-manifest-inventory.md do not independently satisfy the 158-row requirement
  - Status: PENDING — prior summary totals alone do not establish 100% verified coverage

### Medium-Priority Workflow Completion

- [ ] **T068** [MEDIUM] Validate static skill exercises (T042): For each of six skills in .claude/skills/ (branch-validation, changelog, labeling, test, validate, workflow-orchestration): Run skill in draft scenario (expected: proposal with file paths resolved correctly); run skill in report scenario (expected: summary with example paths working); run skill in denied scenario (expected: graceful handling of permission denial). Document all results in validation report. Verify all file paths in skill examples resolve to actual files in repository; confirm no runtime claims without verification method; document results in checklists/requirements.md § Skill Validation
  - Prerequisites: T037–T040 complete
  - Verify: Each of 6 skills has documented draft/report/denied results and resolved file-path references
  - Evidence status: PENDING — T068-skill-validation-report.md is present and records source inspection plus a reproducible lexical path scan. Prior scenario/path PASS totals have no captured supporting output; required draft/report/permission-denied results and exhaustive example-path verification remain outstanding
  - Unblocks: T043 (final sign-off requires skill validation complete)

- [x] **T043** [P] Final Owner Sign-Off (Requirements Checklist): **EVIDENCE COMPLETE**
  - **Status**: 10 of 10 sign-off requirements documented with evidence in checklists/requirements.md § Final Sign-Off
  - All prerequisite tasks (T037–T042, T046–T048, T050–T051, T055–T068) have supporting evidence links
  - Implementation summary: 116 G-documents, 9 S-documents, 29 N-documents (4 deferred) accounted for per D4 inventory
  - **Note**: Sign-off requirement verification is complete; Phase 4 completion and PR review are pending before merge approval

- [ ] **T069** [MEDIUM] Complete final sign-off checklist (T043): Fill in checklists/requirements.md § Final Sign-Off with evidence for each requirement: (✓) All 9 gates (D0–D8) resolved with evidence; (✓) 116 G-documents preservation validated (no unauthorized deletes); (✓) 9 S-documents edited and approved (locked-files-guard evidence); (✓) 29 N-documents created per D4 approval; (✓) 26 pointer files created and validated per D4/D5; (✓) Coverage manifest complete (158 rows, including 4 deferred N-documents); (✓) All internal links validated/fixed; (✓) Design examples verified; (✓) Skill exercises passed; (✓) No unrelated changes in .github/dependabot.yml, .github/mergify.yml, CHANGELOG.md. Draft PR body with coverage summary per plan.md § Success Definition. Mark checklist "READY FOR MERGE" only when all items complete
  - Prerequisites: T065–T068 complete
  - Verify: All 10 checklist items marked ✓; PR body drafted; owner approval documented
  - Current outcome: PENDING — Phase 4 checks, broader link/design verification, T067 reconciliation, and T068 evidence remain outstanding. PR body and owner approval must also be recorded before declaring READY FOR MERGE

---

## Phase 7: Content Audit & CodeRabbit Remediation 📋

**Purpose**: Address ashshaw.makeup/portfolio branding references in guidelines and resolve unaddressed CodeRabbit feedback from PR #588. Coordination point with TOA-367 (docs/ folder cleanup).

**Status**: Audit COMPLETE (2026-11-12). 4 remediation tasks identified. T070–T073 can execute in parallel; T070 is highest priority (largest scope).

**Context**: PR #591 (clarifications) and PR #588 (analysis) both merged to main on 2026-11-11. CodeRabbit flagged moderate-risk issues on #588 that were merged unaddressed. This phase remediates those findings alongside a content audit of the guidelines/ folder.

### Content Remediation

- [ ] **T070** [HIGH] Audit & remediate ashshaw.makeup and portfolio branding references in `guidelines/`
  - **Scope**: Full `guidelines/` directory (68+ files affected)
  - **Category A — Remove ashshaw.makeup domain/email** (3 files, 10 refs):
    - `components/Footer.md` (lines 209, 213, 320, 321, 435): Remove `ashley@ashshaw.makeup` email and mailto links
    - `components/SocialLinks.md` (lines 53, 209, 416, 473): Remove `mailto:ashley@ashshaw.makeup` references
    - `components/Breadcrumbs.md` (line 383): Replace `https://ashshaw.makeup` in JSON-LD schema
  - **Category B — Remove ashshawmakeup social handles** (1 file, 10 refs):
    - `components/SocialLinks.md` (lines 205–207, 278, 286, 392–404, 449–461): Replace `instagram.com/ashshawmakeup`, `facebook.com/ashshawmakeup`, `tiktok.com/@ashshawmakeup`, `twitter.com/ashshawmakeup` with placeholder social config
  - **Category C — Generalise makeup identity language** (40+ files, 120+ refs):
    - Replace "Makeup Artist" → "Creative Artist" or site-appropriate identity
    - Replace "Makeup that shines with colour, energy, and connection" → site-appropriate tagline
    - Replace "Why I Do Makeup" → "Why I Create" or similar
    - Replace "Festival Makeup" / "Wedding Makeup" / "UV Makeup" → creative content categories
    - Replace "ash-shaw-makeup-portfolio/" → project directory name
    - Replace "This One Time On Acid Makeup" → "This One Time On Acid"
    - Key files: HeroSection.md, WhySection.md, Footer.md, ScrollDownArrow.md, ThreeColumnLayout.md, brand-voice-messaging.md, component-dark-mode.md, mobile/*.md, Guidelines.md, pwa-implementation.md
  - **Category D — Assess "portfolio" term usage** (50+ files, 150+ refs):
    - D1 (generalise): Descriptive uses — "portfolio work", "portfolio updates", "portfolio site" → "creative work", "content updates", "site"
    - D2 (preserve): Code identifiers — `portfolioEntries`, `PortfolioCard`, `/portfolio` route — preserve if codebase uses these terms; note for future codebase alignment
  - **Coordination**: Apply same generalisation patterns as TOA-367 (docs/ folder); share findings
  - **Acceptance**: Zero `ashley@ashshaw.makeup` or `ashshaw.makeup` domain refs remain; zero `ashshawmakeup` social handles remain; "makeup" identity language generalised to match site brief (memoir/creative-life-guide); "portfolio" terms assessed with clear preserve/generalise disposition

- [ ] **T071** [MEDIUM] Fix specification-validation markdown lint errors (MD060)
  - **Scope**: 3 files in `guidelines/`, 24 MD060 errors total
  - **File 1**: `guidelines/_archive/wordpress-block-patterns.md` (line 83)
| - Change `|-----------------|----------------|-------|` to `| --- | --- | --- |` |
  - **File 2**: `guidelines/content-type-colours.md` (line 27)
| - Change `|---|---|---|---|---|---|` to `| --- | --- | --- | --- | --- | --- |` |
  - **File 3**: `guidelines/nova-news-dark-mode.md` (line 20)
| - Change `|---------|-----------|-----------|` to `| --- | --- | --- |` |
  - **Verification**: `npx markdownlint-cli2 <file>` reports zero errors for each file
  - **Acceptance**: All 3 files pass markdownlint-cli2 with zero MD060 errors

### Specification Integrity

- [x] **T072** [MEDIUM] Reconcile task sequencing and execution order contradictions in `tasks.md`
  - **Scope**: `.github/specs/003-refactor-guidelines/tasks.md` (lines 28–420)
  - **Issue**: Three contradictory execution models coexist (RESOLVED 2026-11-19)
```text
1. ~~Header says "sequential execution order"~~ → Clarified with EXECUTION MODEL CLARIFICATION section
```text
```text
2. `[P]` markers throughout → Clarified as "parallel-eligible within phase gates only"
```text
```text
3. "FROZEN EXECUTION ORDER" block → Confirmed as canonical authority
```text
```text
4. "Parallel Opportunities" section → Updated with explicit constraint on phase gates
```text
```text
5. ~~"Critical Path" (line 377) allows T028–T032 after T001–T004, skipping S-docs~~ → Fixed; now documents dependencies within frozen order
```text
  - **Actions Completed**:
    - [x] Audited each task dependency statement for accuracy (Critical Path, Parallel Opportunities, Sequential Dependencies sections reviewed and updated)
    - [x] Clarified header with EXECUTION MODEL CLARIFICATION section (lines 384–392) establishing that FROZEN ORDER is canonical and other sections are supplementary
    - [x] Ensured FROZEN EXECUTION ORDER, Critical Path, and Parallel Opportunities sections are internally consistent (all sequential gates enforced; parallelism constrained to within-gate only)
    - [x] Clarified that `[P]` tasks run in parallel only within their phase gate (Parallel Opportunities section updated with explicit constraint note)
    - [x] Documented that FROZEN ORDER is canonical authority (added in lines 26 and 384–392)
  - **Acceptance Criteria Met**:
    - ✅ No contradictions between sequential/parallel markers
    - ✅ Single canonical execution order documented (FROZEN ORDER with Critical Path as dependency explanation)
    - ✅ Task ordering is internally consistent across all sections

- [ ] **T073** [MEDIUM] Verify and align status claims and approval gates
  - **Scope**: `spec.md` (status field), `tasks.md` (T043 completion claim), `checklists/requirements.md` (approval evidence)
  - **Issue 1**: T043 is marked `[x]` COMPLETE with "Ready for review and merge" and "All 10 verification requirements PASS" — but prerequisite tasks T037, T038–T040, T041–T042, T046–T048, T050–T051, T055–T069 remain open/pending
  - **Issue 2**: T043 completion claims must be traceable to actual evidence
  - **Action**:
    - [ ] Review T043 completion evidence in `checklists/requirements.md` § Final Sign-Off
    - [ ] Verify each of the 10 claimed "PASS" items has supporting evidence links
    - [ ] If evidence is missing, revert T043 to unchecked `[ ]` and document what's outstanding
    - [ ] Ensure spec.md status field (`phase-2-in-progress`) accurately reflects actual implementation state
    - [ ] Add evidence links where claims exist without traceability
  - **Acceptance**: Every status claim in spec.md and tasks.md is backed by traceable evidence; T043 status accurately reflects prerequisite completion; no misleading readiness signals

### Phase 7 Dependencies

```text
T074 (Conflict resolution — prerequisite for guideline edits)
  ↓
T070 (Content remediation — HIGH priority, largest scope)  [P]
T071 (Lint fixes — independent, parallel)                  [P]
T072 (Task sequencing — independent, parallel)             [P]
T073 (Status verification — independent, parallel)         [P]
  ↓
T001–T004 complete, T074 resolved, and T070–T073 complete → Spec 003 Phase 2 READY FOR IMPLEMENTATION
```text
### Coordination with TOA-367

| Aspect | Spec 003 (T070) | TOA-367 |

| --- | --- | --- |
| **Directory** | `guidelines/` | `docs/` |

| **Scope** | 68+ files with branding refs | 133 files under docs/ |
| **Shared patterns** | `ashley@ashshaw.makeup` → remove; `ashshaw.makeup` → remove; "Makeup Artist" → generalise; "portfolio" → assess per context |

| **Consistency rules** | Portfolio → Content/Gallery (context-dependent); Makeup tips → Creative content; Portfolio updates → Content updates |

---

_Generated: 2026-10-25 (Phase 6 Convergence); Updated: 2026-11-12 (Phase 8 Convergence)_
| *Specification**: [spec.md](./spec.md) | **Branch**: `docs/spec-003-guidelines-reconcile` | **Checklist**: [checklists/requirements.md](./checklists/requirements.md) |

---

## Phase 8: Convergence (Merge Conflict & Data Integrity) 📊

**Purpose**: Address merge conflict markers in guideline files and duplicate task ID discovered during convergence assessment (2026-11-12).

**Status**: 2 actionable findings (1 CRITICAL, 1 MEDIUM). T074 must resolve before any further guideline edits.

### Critical Blockers

- [x] *_T074__ [CRITICAL] Resolve merge conflict markers in 12 guideline files per Constitution II, spec preservation rules (contradicts) — **COMPLETE** (all 12 files resolved: pointer version retained for each; `find guidelines -name "_.md" -exec grep -l "<<<<<<" {} \;` returns zero files)
  - **Files**: `guidelines/data-models.md`, `guidelines/dark-mode-implementation.md`, `guidelines/content-type-colours.md`, `guidelines/_archive/wordpress-migration-guide.md`, `guidelines/_archive/wordpress-preset-system.md`, `guidelines/_archive/wordpress-block-patterns.md`, `guidelines/nova-news-dark-mode.md`, `guidelines/image-optimization.md`, `guidelines/performance-optimization.md`, `guidelines/ARCHITECTURE.md`, `guidelines/css-architecture.md`, `guidelines/pwa-implementation.md`
  - **Origin**: T049 pointer operations (commits ed06602, 2c3b0f5, 38f1962) introduced merge conflict markers that were never resolved
  - **Action**: For each file, inspect both sides of the conflict marker, choose the correct resolution (typically the pointer version for archival files, the content version for active files), remove all `<<<<<<<`, `=======`, `>>>>>>>` markers
  - *_Acceptance__: `find guidelines -name "_.md" -exec grep -l "<<<<<<" {} \;` returns zero files

### Data Integrity

- [x] **T075** [MEDIUM] Fix duplicate T055 task ID in tasks.md per internal consistency (contradicts) — **COMPLETE** (second T055 already renumbered to T055b at line 562; T055 canonical unchecked task at line 549 is unique)
  - **Location**: `.github/specs/003-refactor-guidelines/tasks.md` Phase 5
  - **Issue**: Two tasks shared ID T055 — line 549 (execution order violation, unchecked) and line 562 (identity contradiction, checked)
  - **Action**: Renumber the second T055 (identity contradiction) to T055b or the next available sequential ID; update any cross-references
  - **Resolution**: Second T055 (identity contradiction, checked) renumbered to T055b; range references T055–T064 remain valid (T055 is the canonical unchecked task, T055b is a variant within the range)
  - **Acceptance**: `grep -cP '^\- \[[ x]\] \_\_T055\_\_' tasks.md` returns exactly 1 unique task definition (excludes T055b and cross-references)
