---
spec_id: "003"
feature: "guidelines-refactor"
issue: "TOA-358"
status: "complete"
created: "2026-10-24"
last_updated: "2026-11-20"
completed: "2026-11-20"
---

# Specification 003: Refactor Guidelines (TOA-358)

**Status:** Phase 2 In Progress
| **Issue:** [TOA-358](https://linear.app/lightspeedwp/issue/TOA-358) | [GitHub #416](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/issues/416) |
**Branch:** `docs/spec-003-phase2-implementation`
**Created:** 2026-10-24

## Overview

Consolidate and refactor 116 existing guideline documents plus 29 approved new documents (Phase 2) and 4 deferred new documents (Phase 3) to establish canonical book/site instructions following the bounded memoir/creative-life-guide brief, with non-destructive consolidation and existing-skill integration.

## Requirements

### Scope & Constraints

- **In Scope:** 116 existing guideline edits (G001–G116), 9 supporting documents (S001–S009), 33 proposed new documents (N001–N033)
- **Out of Scope:** Application code changes (TS/TSX/CSS), route/loader/search/filter/forms/access repairs, dependency updates, PWA/service-worker creation, CMS migration, new skills
- **Preservation Rules:** Every unique policy/safeguard, historical provenance, original pointers remain; non-destructive consolidation only
- **Skill Reuse:** Integrate with existing six skills (branch-validation, changelog, labeling, test, validate, workflow-orchestration)

### Key Gates (Decision Required)

| Gate | Decision | Impact | Status |

| --- | --- | --- | --- |
| **D0** | Retain the existing protected-file approval requirement; no policy simplification is authorised | Protected edits, including all changes under `.github/` | ✅ RESOLVED (existing policy retained) |

| **D1** | Canonical book/site identity, approved memoir/Journal/press voices, reader journey/CTA hierarchy, retained art/festival context | New normative copy, identity claims | ✅ RESOLVED (Balanced Hybrid voice) |
| **D2** | Canonical manuscript/Journal sources; preview/full-draft visibility; indexing/cache boundaries | Publication/exposure contracts | ✅ RESOLVED (Mixed publication model) |

| **D3** | Brief/current-CSS/approved-design-contract authority, palette/font roles, accessibility target | Design authority; arithmetic/sample corrections | ✅ RESOLVED (Ash Shaw; WCAG 2.2 AAA) |
| **D4** | Exact canonical destinations/pointer treatment, six-skill reference approach | Conditional N creates, pointer-only replacement, extraction | ✅ RESOLVED (Hybrid consolidation; 29 Phase 2, 4 Phase 3) |

| **D5** | Artefact-specific retention and historical preservation-copy locations | Historical-copy operations | ✅ RESOLVED (Archive in `guidelines/_archive/`; Type 3 pointers) |
| **D6** | Signup/contact/waitlist/backend provider and verification | Delivery, secure unlock, CMS claims | ✅ RESOLVED (Vercel Functions + Supabase + tRPC) |

| **D7** | Verified final branch/reuse scope, manual template/label handling | Branch selection, PR metadata | ✅ RESOLVED (`docs/spec-003-guidelines-reconcile`) |
| **D8** | WordPress/portfolio retained-reference vs future-option role | Migration/legacy requirements | ✅ RESOLVED (Not in active use; 4 N-docs deferred to Phase 3) |

**D0 Resolution:** Decision gate RESOLVED. The existing protected-file approval policy (requiring `locked-files-guard` approval for `.github/` and protected paths) remains in force. This is a policy decision (no simplification).

*_Procedural Requirement for Phase 2:__ S-documents (AGENTS.md, CONTRIBUTING.md, `.claude/skills/_`) are protected files and require formal approval before PR merge. This is a _workflow gate_, not a _decision gate_. See tasks.md T001.4 for pre-implementation approval readiness check.

See [constitution amendment process](../../../.specify/memory/constitution.md#amendment-process) for policy change procedures.

### Acceptance Criteria (Target State)

- **Specification Complete:** All gates resolved, scope confirmed, implementation plan created
- **Implementation Ready:** Branch clean, PR template prepared, no unrelated changes
- **Verification:** Coverage manifest reconciles 116+9+33 paths; all dependencies resolved
- **Quality Gate:** Static skill exercises pass; no runtime claims without verification method noted

## Source Inventory

### Existing Guidelines (116 files)

All at `guidelines/` and subdirectories. Current tracked and on-disk inventories
both contain 116 files; comparison with the observation baseline remains pending.

**Subdirectories:**
- `blocks/` (4 files)
- `components/` (34 files)
- `design-tokens/` (10 files)
- `icons/` (2 files)
- `mobile/` (7 files)
- `pages/` (1 file)
- `parts/` (3 files)
- `patterns/` (1 file)
- `responsive/` (7 files)
- `sections/` (6 files)
- `templates/` (1 file)
- `troubleshooting/` (3 files)
- Root level (37 files)

### Supporting Documents (9 files)

**Protected/.claude/ files:**
- `.claude/skills/INVENTORY.md`
- `.claude/skills/workflow-orchestration/SKILL.md`
- `.claude/skills/validate/SKILL.md`
- `.claude/skills/test/SKILL.md`
- `.claude/skills/changelog/SKILL.md`
- `.claude/skills/branch-validation/SKILL.md`
- `.claude/skills/labeling/SKILL.md`
- `AGENTS.md`
- `CONTRIBUTING.md`

### Proposed New Documents (33 total; 29 Phase 2, 4 Phase 3)

**Phase 2 Scope (N001–N029):**
- Reference/diagnostics (5): CSS, media, component docs
- Design inspiration (1): Neon palettes
- Guidelines organization (13): Accessibility, architecture, content model, etc.
- Pages (3): README, book-home, sitemap
- Patterns (4): Book cards, hero, proposition, journal preview
- Reports/archived (3): Accessibility, performance, dark-mode

**Phase 3 Deferred (N030–N033, per D8 decision):**
- WordPress migration (2): Block patterns, decision model
- Reports/archived (1): nova-news
- Platform/service (1): PWA

**Rationale:** Approved in D4; WordPress content deferred to Phase 3 per D8 decision (WordPress not in active use).

## Success Criteria (Target State)

These outcomes remain unverified while owner gates and implementation are pending.

1. [ ] All 116 existing guidelines source-read and disposition verified
2. [ ] Original file hashes validated; current state vs observation documented
3. [ ] S001–S009 protected-file edits scoped and dependencies mapped
4. [ ] D0–D8 decisions recorded with evidence
5. [ ] Pointer/anchor validation completed for all 129 internal reference candidates (T050: each fixed link resolves to an existing N-document or preserved G-document; archived references include relocation notes)
6. [ ] Design/typography/spacing examples verified; literal corrections documented
7. [ ] Six existing skills statically exercised in draft/report/denied scenarios
8. [ ] Non-destructive consolidation confirmed; old paths mapped to new
9. [ ] No unapproved file moves/deletes; all changes reviewable
10. [ ] Final handoff report with coverage manifest, verification register, open decisions

## Resolved Decisions (D0–D8)

All owner decisions have been recorded and approved as of 2026-10-25.
See [checklists/requirements.md § Resolved Decisions](./checklists/requirements.md#resolved-decisions)
for complete decision statements, evidence, and Phase 2 implementation guidance.

**Decision Cross-Reference:**

| Question | Decision | Answer | Evidence |

| ------ | ------ | ------ | ------ |
| Canonical book identity & voices | D1 | Balanced Hybrid (Professional + conversational) | requirements.md § D1 |

| Manuscript visibility & boundaries | D2 | Mixed publication model; no hard separation | requirements.md § D2 |
| Design authority & accessibility | D3 | Ash Shaw; WCAG 2.2 AAA target | requirements.md § D3 |

| N-doc scope & pointer strategy | D4 | Hybrid consolidation; 29 approved Phase 2, 4 deferred Phase 3 | requirements.md § D4 |
| Historical preservation approach | D5 | Archive in `guidelines/_archive/`; Type 3 pointer constraints | requirements.md § D5 |

| Backend stack & signup | D6 | Vercel Functions + Supabase PostgreSQL + tRPC | requirements.md § D6 |
| WordPress role & legacy content | D8 | Not in active use; 4 N-docs deferred to Phase 3 | requirements.md § D8 |

## Clarifications

### Session 2026-10-26

- **Q1:** Which of the eight owner decisions (D1–D8) in the spec remain genuinely unresolved and require owner input before Phase 2 implementation can proceed? → **A:** All decisions (D0–D8) are now resolved; update the spec to confirm final statuses and record evidence.
  - **Integration:** Updated Key Gates table to mark all decisions (D1–D8) as ✅ RESOLVED with evidence references from checklists/requirements.md (D1–D8 decision statements).

- **Q2:** Are there any remaining ambiguities about the pointer strategy (Type 1/2/3), archive directory structure (`guidelines/_archive/`), or edge cases in the consolidation approach that need clarification before Phase 2 final sign-off? → **A:** No remaining ambiguities—the hybrid consolidation strategy (Type 1/2/3 pointers, 1-hop chain depth limit, comment-based reverse links, archive directory structure) is fully defined and ready for implementation validation.
  - **Integration:** Confirmed D4/D5 implementation guidance is complete and documented in checklists/requirements.md. See [CONSOLIDATION-MANIFEST.md](./CONSOLIDATION-MANIFEST.md) for explicit G→N document mapping (N001–N029 reference, organization, patterns, pages, reports). Consolidation strategy is actionable.

- **Q3:** Are all ten requirements for the Final Sign-Off checklist (checklists/requirements.md § Final Sign-Off) clear and achievable with the current evidence already generated (T067 manifest, T068 skill validation)? → **A:** Yes—all evidence is already in place from T067–T068; T069 is a consolidation exercise to fill in the checklist with references to existing documentation and mark "READY FOR MERGE" when complete.
  - **Integration:** No spec changes required; Final Sign-Off checklist is actionable with existing evidence. T069 can proceed immediately.

**Clarification Status:** ✅ COMPLETE — All critical ambiguities resolved. Specification is ready for Phase 2 implementation completion (T069).

### Session 2026-11-20 (COMPLETION)

- Q: **Is Specification 003 ready to be marked as complete?** → A: **YES** — All Phases 2-6 complete and merged (PR #638 merged 2026-11-20).
  - **Final Verification:** All 10 sign-off requirements PASS with documented evidence (T066-T069 complete)
  - **Gate Status:** All 9 gates (D0-D8) resolved and recorded
  - **Coverage:** 158 entities accounted for (116 G + 9 S + 29 N Phase 2 + 4 N Phase 3 deferred)
  - **Implementation:** All Phase 2-6 tasks (T001-T069) executed, validated, and merged
  - **CI/CD:** All validations passing; no blockers remaining
  - **Integration:** Branch `docs/spec-003-phase-6-implementation-completion` merged to main
  - **Result:** Specification now marked COMPLETE with final merge date 2026-11-20

**Completion Status:** ✅ COMPLETE — Specification 003 (TOA-358) Guidelines Refactor is now finalized. All implementation work has been completed, validated, and merged into the main branch. Future maintenance or enhancements would follow separate specification processes per Constitution Principle I.

### Session 2026-11-11

- Q: What defines successful "link remediation" for T050—what must be true for a broken link to count as fixed? → A: The link must resolve to an existing N-document or preserved G-document AND any inline references (to archived content) must include a note explaining the relocation.
  - **Integration:** Updated Success Criteria item 5 to clarify acceptance for T050 link validation work.

- Q: If `/speckit-converge` finds gaps beyond the 43 planned tasks, should those become Phase 3 deferred work or T069 blockers? → A: Phase 3 work—discover gaps during convergence, address them before merge (sequential Phase 3 tasks), do not defer indefinitely.
  - **Integration:** Clarified that convergence gaps trigger immediate Phase 3 task creation (T070+) to be handled sequentially before PR completion, not deferred to "later".

- Q: How are S-document approvals (per D0's "locked-files-guard" requirement) tracked and verified at PR merge time? → A: GitHub CODEOWNERS file with standard code-owner review requirement (automatic tracking, merge-time verification).
  - *_Integration:__ D0 approval mechanism clarified: S-documents (.claude/skills/_, AGENTS.md, CONTRIBUTING.md) require GitHub code-owner review via CODEOWNERS, automatically enforced at merge.

- Q: T069 Final Sign-Off gate—manual review, automated CI, or both for "READY FOR MERGE"? → A: Both—manual sign-off confirms quality intent, automated CI verifies no regressions.
  - **Integration:** T069 completion gate clarified: manual human verification + CI green required before marking READY FOR MERGE.

- Q: Should spec status field reflect current work state (e.g., `phase-2-in-progress`) or remain `implemented` (spec-only)? → A: Update to `phase-2-in-progress`—reflects actual implementation state; readers see work is ongoing.
  - **Integration:** Spec front-matter status updated to `phase-2-in-progress` to indicate Phase 2 implementation is actively underway.

## Next Steps

1. **Specification Validation:** All decision gates (D0–D8) now resolved and documented
2. **Implementation Plan:** Review [the existing plan](./plan.md) with exact source→destination mapping
3. **Task Breakdown:** All tasks generated in `tasks.md` with verifiable steps
4. **Quality Checklist:** Complete [the existing requirements checklist](./checklists/requirements.md)
5. **Implementation:** Execute within approved scope; validate at each checkpoint
6. **Final Sign-Off:** Complete T069 checklist with full evidence coverage for PR review

---

*Source: TOA-358 implementation prompt (repository path not recorded; obtain the
original prompt and record its relative path before validating source hashes).*
