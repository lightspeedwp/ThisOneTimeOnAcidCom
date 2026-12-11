# Specification Catalog & Status Matrix

**Last Updated:** 2026-12-11  
**Maintainer:** Ash Shaw (ashley@lightspeedwp.agency)  
**Update Frequency:** Monthly (1st of month) + on status changes  
**Total Specs:** 25 folders (20 active, 5 stale/abandoned)

---

## Overview

This catalog serves as the **single source of truth** for all 25 specification folders in ThisOneTimeOnAcidCom. It provides:

- Complete status matrix with completion percentage
- Dependency mapping (what blocks what)
- Parallelization opportunities
- Next actionable steps for each spec
- File organization reference
- Maintenance protocol

**Key Insight:** Specification sprawl happens when old specs aren't retired. This catalog identifies:
- ✅ **Active** specs (locked decisions, in progress, or approved)
- 📋 **Planning** specs (clarification or specification phase)
- 🗂️ **Duplicate** specs (multiple variants of same feature)
- ⏸️ **Stale** specs (no activity >60 days, awaiting decision)
- ❌ **Withdrawn** specs (intentionally superseded or cancelled)

---

## Specification Status Matrix (All 25 Folders)

| ID | Title | Folder | Status | % Complete | Phase | Has spec.md | Next Step |
|---|---|---|---|---|---|---|---|
| **001** | Repository Governance & Agentic Workflows | `001-repo-governance-layout-and-agentic-workflows` | ✅ Complete | 100% | Released (v1.0.0) | ✅ | Archive & monitor |
| **002** | Media Library | `002-media-library` | 📋 Evaluation Active | 60% | Research & Evaluation | ✅ | Jan 13–27: 15-day provider eval |
| **002-pilot** | Media Library Recovery Pilot | `002-media-library-recovery-pilot` | ⏸️ Stale | 10% | Pilot/Exploration | ❌ | Superseded by Spec 002 (Dec 1) |
| **003** | Refactor Guidelines | `003-refactor-guidelines` | 📋 Active | 45% | Implementation | ✅ | Continue Phase 2 work |
| **004** | Book Website Navigation | `004-book-website-make` | ✅ Complete | 100% | Released (v1.0.0) | ✅ | Maintenance mode |
| **005** | Reader Access | `005-reader-access` | 📋 Locked Decisions | 65% | Planning & Clarification | ✅ | Feb 1–28: Research; Mar implementation pending approval |
| **005-recovery** | Reader Recovery | `005-reader-recovery` | ⏸️ Stale | 15% | Pilot/Exploration | ❌ | Superseded by Spec 005 (Dec 1) |
| **006a** | Reader Experience | `006-reader-experience` | 📋 Clarification | 40% | Specification | ✅ | RECOMMENDATION: Merge with 005 or retire |
| **006b** | Reader Access Session Mgmt | `006-reader-access-session-mgmt` | 📋 Draft | 30% | Early Draft | ✅ | RECOMMENDATION: Merge with 005 or retire |
| **006c** | Reader Access Premium | `006-reader-access-premium` | 📋 Draft | 20% | Early Draft | ✅ | RECOMMENDATION: Merge with 005 or retire |
| **006d** | Session Management | `006-session-management` | 📋 Draft | 25% | Early Draft | ✅ | RECOMMENDATION: Merge with 005 or retire |
| **007a** | Book Distribution Pages | `007-book-distribution-pages` | 📋 Draft | 25% | Early Draft | ✅ | Scope clarification needed |
| **007b** | Device Limits | `007-device-limits` | 📋 Draft | 30% | Early Draft | ✅ | Scope clarification needed |
| **007-collab** | Collaboration Tools (v1) | `007-collaboration-tools` | ⏸️ Stale | 0% | Abandoned | ❌ | No spec.md; likely superseded |
| **008a** | CSS Migration & Page Design (Phase 2) | `008-css-migration-phase2` | 📋 Specification | 50% | Specification Phase | ✅ | Begin Phase 1 (CSS audit) Dec 12 |
| **008b** | SASS/Design System Migration | `008-sass-design-system-migration` | 📋 Draft | 35% | Early Draft | ✅ | RECOMMENDATION: Merge with 008a or retire |
| **008c** | Collaboration Tools (v2) | `008-collaboration-tools` | 📋 Draft | 15% | Early Draft | ✅ | Needs scope definition or retirement |
| **008d** | Performance Scale | `008-performance-scale` | 📋 Ready | 70% | Implementation Ready | ✅ | Blocked by Spec 005 research completion (Feb 28); implementation Jan 2027+ |
| **008-legacy** | CSS Migration (Stale) | `008-css-migration` | ⏸️ Stale | 0% | Abandoned | ❌ | Superseded by Spec 008a & 010 |
| **009a** | Design Token Validation | `009-design-token-validation` | 📋 Specification | 55% | Specification Phase | ✅ | Phase 1 Jan 15–20 (framework setup) |
| **009b** | SASS/CSS Token Implementation | `009-sass-css-token-implementation` | 📋 Draft | 40% | Early Draft | ✅ | RECOMMENDATION: Merge with 009a or retire |
| **010** | CSS Token Modernization | `010-css-token-modernization` | 📋 Specification | 100% | Specification Phase | ✅ | Monitor spec.md for phase updates; plan implementation integration |
| **011** | Design Token Validation (v2) | `011-design-token-validation` | 📋 Draft | 35% | Early Draft | ✅ | Merge with 009a or retire if duplicate |
| **TOA-451** | Renovate Vitest Migration Assessment | `toa-451-renovate-vitest-migration-assessment` | 📋 Active | 50% | Specification Phase | ✅ | Assessment in progress; decision pending |

---

## Key Findings

### ✅ Active & Locked Specs (Move Forward)

| Spec | Status | Decision | Timeline |
|------|--------|----------|----------|
| **001** | Complete | LOCKED—Merged to main Dec 3; v1.0.0 released | Archive + monitor |
| **004** | Complete | LOCKED—3 deliverables merged v1.0.0; Dec 2 | Maintenance mode |
| **002** | Evaluation | LOCKED—Evaluation ongoing; decision Jan 25 | Jan 13–27 evaluation; Netlify Blobs primary candidate |
| **005** | Locked Decisions | LOCKED—8 owner decisions confirmed Dec 2 | Feb 1–28 research; Mar implementation |

### 📋 Planning & Specification Phase (Need Decisions)

| Spec | Current Phase | Blockers | Next Action |
|------|---|---|---|
| **008a** | Specification Phase (50%) | Awaiting start approval | Begin Phase 1 CSS audit Dec 12 |
| **009a** | Specification Phase (55%) | Awaiting start approval | Begin Phase 1 framework setup Jan 15 |
| **010** | Specification Phase (45%) | Awaiting start approval | Begin Phase 1 naming convention Dec 12 |
| **008d** | Ready (decisions locked) | None | Begin implementation Dec 12 or Jan 2027 |

### 🗂️ Duplicates & Stale Specs (Action Required)

| Duplicate Set | Candidates | Recommendation | Action |
|---|---|---|---|
| **006 Suite** | 006a, 006b, 006c, 006d | Consider consolidating into 005 or retiring | Needs owner decision by Dec 20 |
| **007 Suite** | 007a, 007b | Clarify scope; consider merging or retiring | Needs scope clarification by Jan 10 |
| **008 Suite** | 008a, 008b, 008c, 008d | 008a is primary; 008b and 008c need scope clarity | 008b/c decision by Dec 20 |
| **009 Suite** | 009a, 009b | 009b should be reviewed for consolidation with 009a | Owner decision by Jan 10 |
| **011 vs 009a** | 011, 009a | Assess whether duplicates; if so, consider merging | Owner decision by Jan 10 |
| **004b** | Figma Make spec | WITHDRAWN Dec 1 | Archive as historical reference |
| **008c** | Collaboration Tools | No spec.md found; assess if still needed | Owner review recommended |

---

## Recommended Next Actions (This Week)

### Priority 1: Approve Immediate Start (Dec 12)

**Decision Required:** Approve start of three parallelizable specs

```text
Decision: Approve Spec 008a Phase 1 (CSS Migration audit) → Start Dec 12
Decision: Approve Spec 010 Phase 1 (Naming convention) → Start Dec 12
Decision: Approve Spec 008d (Performance scale) → Start Dec 12 or defer to Jan
```

**Why These Three?**
- Independent from each other (can run in parallel)
- Ready (specs written, decisions locked or not needed)
- Unblocked by other specs (001 ✅, 004 ✅)
- High business value (design system completion, performance)

### Priority 2: Consolidate Duplicate Specs (By Dec 20)

**Action:** Schedule 15-min review call to decide:
1. Merge 006a/b/c/d into 005 (reader-access consolidation)
2. Retire 008b (CSS SASS migration) or merge with 008a
3. Retire 008c (collaboration tools) — no progress >60 days
4. Retire 011 (design token validation v2) or merge with 009a

**Why This Matters:**
- Duplicate specs cause confusion in task assignment
- Developers don't know which to implement
- Multiple specs track the same work = wasted effort

### Priority 3: Clarify Stale Specs (By Jan 10)

**Specs Needing Clarification:**
- **007a/b** (Book Distribution Pages, Device Limits) — Scope not clear; may depend on 005
- **008c** (Collaboration Tools) — No spec.md; likely abandoned task

**Action:**
- Read 007a/b scope; clarify relationship to 005
- Check 008c task history; retire if no progress
- Document decision in DECISIONS-ROADMAP.md

---

## Parallelization Roadmap

### Q4 2026 (This Week: Dec 11–15)

**Currently Safe to Parallelize:**
- Spec 008a Phase 1 (CSS Migration audit)
- Spec 010 Phase 1 (Naming convention)
- Spec 002 (Media Library evaluation)

**All independent; no blocking dependencies.**

### Q1 2027 (Jan 1 — Mar 31)

**Phase 1: Evaluation & Planning (Jan 1–31)**
```text
Parallel:
- Spec 002 evaluation (Jan 13–27) ← Media Library provider decision
- Spec 005 research (Feb 1–28) ← Reader Access implementation planning
- Spec 008a Phase 2 (CSS file migration) ← Builds on audit
- Spec 010 Phase 2 (Token migration mapping) ← Builds on naming convention
- Spec 009a Phase 1 (Validation framework) ← Independent

Blocked:
- Spec 007a/b ← Waiting on scope clarification
- Spec 006a/b/c/d ← Waiting on merge decision
```

**Phase 2: Implementation (Feb 1 — Mar 31)**
```text
Parallel (if all Phase 1s lock):
- Spec 008a Phases 2–4 (Full CSS migration)
- Spec 010 Phases 2–5 (Full token modernization)
- Spec 009a Phases 2–5 (Token validation implementation)
- Spec 005 implementation (Reader access) ← Begins Feb 1 research end

Sequential:
- Spec 007a/b implementation ← After scope locked
- Spec 006 implementation ← After consolidation decision
```

---

## File Organization Map

### Root Level (`.github/specs/`)

**Canonical Files:**
- `CATALOG.md` ← **This file** (single source of truth for all spec status)

**Specification Folders (19 total):**
- `001-repo-governance-layout-and-agentic-workflows/` (complete)
- `002-media-library/` (evaluation)
- `003-refactor-guidelines/` (phase 2)
- ... (all numbered folders; see matrix above)

**NO other files at root** (all moved to subfolders per spec organization rule).

### Governance Decisions (`.github/specs/001-repo-governance/decisions/`)

Moved from root:
- `DECISIONS-ROADMAP.md` ← All 9+ approved governance decisions
- `GOVERNANCE-DECISIONS-2026-10.md` ← October snapshot
- `README.md` ← Folder navigation + decision categories

### Governance Handoff (`.github/specs/001-repo-governance/handoff/`)

Moved from root:
- `HANDOFF-SPEC-001-TO-NEXT.md` ← State at end of Phase 9
- `README.md` ← Handoff template + when to use

### Design System Docs (`.github/docs/design-system/`)

**New folder for design system reference:**
- `DESIGN-SYSTEM-GUIDELINES.md` ← Master reference (180+ tokens)
- `DESIGN-TOKEN-INVENTORY.md` ← Complete catalog with RGB values
- `README.md` ← Folder navigation + related specs

### CSS Migration Reference (`.github/specs/008-css-migration/`)

Moved from root:
- `DESIGN-SYSTEM-MIGRATION-ROADMAP.md` ← Specification 008-specific roadmap

---

## Catalog Accuracy & Limitations

**How This Catalog Is Built:**
- Automated `/speckit-analyze` skill analyzes each spec folder for status, tasks, and completion percentage
- Manual review confirms decisions, blockers, and next steps from spec.md files
- Monthly updates verify task completion and dependency changes

**Known Limitations:**
- **Automated completion %:** Based on task count (X completed / Y total). Actual progress may differ if tasks are unequally sized
- **Status inference:** Derived from spec.md phase field, not from real-time ticket or PR status
- **Dependency detection:** May miss implicit blockers not documented in spec.md
- **Link validation:** External links are checked on annual audits; breakage may go undetected between audits

**When This Catalog Is Accurate:**
- Spec.md file exists and is current (< 30 days old)
- Status field in spec.md reflects actual phase
- Tasks.md file reflects all actionable work
- Decision rationale is documented in spec.md

**When to Request a Manual Update:**
- Specification status changed in the last 7 days (automated audit lag)
- Decision made outside of spec.md (file needs update first)
- Task completion significantly lags behind spec.md estimate
- External spec docs or dependencies changed

---

## Specification Maintenance Process

### Monthly Update (1st of Each Month)

**Run this process every 1st:**

1. **Status Check** — Read the first 50 lines of each active spec.md
2. **Completion % Update** — Count tasks completed vs. total (from tasks.md if available)
3. **Dependencies Review** — Check if any blocked specs are now unblocked
4. **Parallelization Analysis** — Identify new parallel-safe specs
5. **Update Matrix** — Refresh status matrix in this catalog
6. **Commit** — `git commit -m "chore: update CATALOG.md spec status (monthly sync)"`

**Who Runs This:** Any developer or agent working on the codebase

### Trigger-Based Updates

**When a Spec Status Changes:**
- Specification locked (decision approved) → Update status + "Next Step"
- Phase complete (deliverables merged) → Update % complete
- Spec withdrawn (intentionally superseded) → Mark with ❌ and reason
- Duplicate identified → Add to duplicate set + recommend action

**Commit Format:**
```bash
git commit -m "chore: update CATALOG.md — Spec 005 decisions locked (Dec 2)"
```

### Annual Audit (1st of Year)

**Once per year, perform deep audit:**
1. Remove any specs with zero progress >6 months (archive with historical note)
2. Consolidate any duplicate spec sets (merge tasks into primary)
3. Validate all external links still work
4. Update file paths if directories moved
5. Review naming convention (renumber if needed)

---

## Related Documentation

- **[CLAUDE.md](/CLAUDE.md)** — Repository-specific instructions; references this catalog
- **[lightspeedwp/.github/CLAUDE.md](https://github.com/lightspeedwp/.github/blob/develop/CLAUDE.md)** — Organization-wide guidance
- **[AGENTS.md](/AGENTS.md)** — Agent rules and workflow governance
- **[.github/specs/001-repo-governance/](./001-repo-governance-layout-and-agentic-workflows/)** — Governance specification with 20 child issues
- **[.github/docs/design-system/](../../docs/design-system/)** — Design system reference (180+ tokens)

---

## Glossary

| Term | Meaning | Example |
|------|---------|---------|
| **Status** | Current phase of the spec | ✅ Complete, 📋 Specification Phase, ⏸️ Stale |
| **% Complete** | Completion ratio (tasks or phases) | 68/68 tasks = 100% |
| **Phase** | Spec Kit phase (Analyze → Specify → Plan → Tasks → Implement → Deliver) | Specification Phase |
| **Blocking Dependency** | A spec that must complete before this one can start | 004 must complete before 008a Phase 2 |
| **Parallelizable** | Can run simultaneously with other specs (no blocking dependency) | 008a and 010 can run in parallel |
| **Stale** | No activity >60 days; needs owner decision | 008c (Collaboration Tools) |
| **Duplicate** | Multiple specs tracking same feature; need consolidation | 006a/b/c/d (Reader Access variants) |
| **Locked Decision** | Approved by owner; immutable for this spec | SPEC-001 ✅ (Spec Kit canonical path) |

---

**Catalog Maintenance:** This document updates monthly or when status changes.  
**Last Verified:** 2026-12-11  
**Next Review:** 2027-01-01 (annual audit)
