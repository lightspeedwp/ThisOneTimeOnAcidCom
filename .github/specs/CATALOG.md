# Specification Catalog & Status Matrix

**Last Updated:** 2026-12-12  
**Maintainer:** Ash Shaw (ashley@lightspeedwp.agency)  
**Update Frequency:** Monthly (1st of month) + on status changes  
**Total Canonical Specs:** 10 (consolidated from 24 folders, 15 archived)

---

## 🎯 Canonical Specifications (9 Active)

| ID | Title | Folder | Status | Phase | % Complete | Next Step |
|---|---|---|---|---|---|---|
| **001** | Repository Governance & Agentic Workflows | `001-repo-governance-layout-and-agentic-workflows` | ✅ Complete | Released (v1.0.0) | 100% | Archive & monitor |
| **002** | Media Library | `002-media-library` | 📋 Evaluation | Research & Provider Testing | 60% | Jan 13–27: 15-day evaluation |
| **003** | Refactor Guidelines | `003-refactor-guidelines` | ✅ Complete | Phase 2b: Token Alignment (Complete, Dec 12) | 100% | Merged to main; monitoring phase |
| **004** | Book Website Navigation | `004-book-website-make` | ✅ Complete | Released (v1.0.0) | 100% | Maintenance mode |
| **005** | Reader Access | `005-reader-access` | 📋 Locked Decisions | Planning & Clarification | 65% | Feb 1–28: Research phase |
| **007** | Book Distribution Pages | `007-book-distribution-pages` | 📋 Draft | Early Draft | 25% | Scope clarification |
| **008** | CSS Migration & Page Design Alignment (Phase 2) | `008-css-migration-phase2` | ✅ Complete | Phase 1 Remediation Active | 95% | Complete Phase 1 hex replacements by Dec 12 |
| **009** | Design Token Validation | `009-design-token-validation` | 📋 Specification | Specification Phase | 55% | Phase 1: Framework setup (Jan 15–20) |
| **010** | CSS Token Modernization | `010-css-token-modernization` | ✅ Complete | Specification Phase | 100% | Monitor for phase updates |
| **016** | Netlify Forms Capture | `016-netlify-forms-capture` | ✅ Implementation Active | Phase 1: Module 3 (Page Integration) | 50% | Align Spec 007 & 016 form flows; begin page integration |

---

## 📋 Active Work Summary

### ✅ Recently Completed
- **Spec 016:** Netlify Forms Capture (Phase 1 Modules 1–2 complete, PR #816 merged Dec 12, 2026)
- **Spec 003:** Guidelines Token Alignment Phase 2b (47 files, 328 tokens migrated, Dec 12, 2026)
- **Spec 004:** Book Website Navigation (v1.0.0, Dec 3, 2026)
- **Spec 010:** CSS Token Modernization (all 5 phases complete)
- **Spec 008:** CSS Migration Phase 2 (Tiers 1–3: 105/105 CSS files migrated; Phase 1 remediation in progress)

### 📊 Current Work
- **Spec 016:** Form page integration (Spec 007/016 alignment Dec 12; begin page builds Dec 13+)
- **Spec 002:** Media Library evaluation (Jan 13–27, 2027)
- **Spec 005:** Reader Access planning (Feb 1–28, 2027)
- **Spec 008:** CSS hardcoded color audit remediation (Dec 12–15, 2026)
- **Spec 009:** Design token validation framework (Jan 15–20, 2027)

### 🔄 Dependencies & Parallelization

**Blocked By:**
- Spec 005 → Waiting for research completion (Feb 28)
- Spec 007 → Waiting on scope clarification

**Can Run in Parallel:**
- Spec 002 (Media evaluation) ✅ Jan 13–27
- Spec 008 Phase 1 (CSS remediation) ✅ Dec 12–15
- Spec 009 (Token validation) ✅ Jan 15+
- Spec 005 (Reader research) ✅ Feb 1–28

---

## 🗂️ Archived Specifications (15 Total)

Orphaned, duplicate, or consolidated specs have been archived to `.github/specs/archive/` for historical reference.

### Orphaned (Pre-Specification or Stale)
- 002-media-library-recovery-pilot (Pilot withdrawn Dec 1)
- 005-reader-recovery (No progress >60 days)
- 007-collaboration-tools-pre-spec (Pre-spec, scope unclear)
- 007-device-limits-pre-spec (Pre-spec, scope unclear)
- 008-collaboration-tools-pre-spec (Pre-spec, cascade clarification needed)

### Consolidated (Merged into Canonical Specs)
- 006-reader-access-premium → Spec 005
- 006-reader-access-session-mgmt → Spec 005
- 006-reader-experience → Spec 005
- 006-session-management → Spec 005
- 008-sass-design-system-migration → Spec 010
- 009-sass-css-token-implementation → Spec 009

### Deprecated (Superseded or Renumbered)
- 001-repo-governance-old (Superseded by 001-repo-governance-layout-and-agentic-workflows)
- 008-css-migration (Empty; use 008-css-migration-phase2 instead)
- 008-performance-scale (Infrastructure cascade; renumbered to Spec 011 when queue opens)
- 011-design-token-validation (Duplicate of 009-design-token-validation)

**Reference:** See [`.github/specs/archive/CONSOLIDATION_LOG.md`](./archive/CONSOLIDATION_LOG.md) for detailed consolidation decisions.

---

## 📂 File Organization

### Root Level (`.github/specs/`)
**Canonical Specs Only:**
- 9 numbered spec folders (001–005, 007–010)
- `CATALOG.md` (this file, single source of truth)

✅ **Rule Enforced:** No other files at root level

### Archive (`.github/specs/archive/`)
- `CONSOLIDATION_LOG.md` — Detailed consolidation decisions
- `README.md` — Archive navigation and historical context
- Subfolders: `orphaned/`, `consolidated/`, `deprecated/`

### Design System Docs (`.github/docs/design-system/`)
- `DESIGN-SYSTEM-GUIDELINES.md` — Master reference (180+ tokens)
- `DESIGN-TOKEN-INVENTORY.md` — Token catalog with RGB values

### Governance Docs (`.github/specs/001-repo-governance/`)
- `decisions/DECISIONS-ROADMAP.md` — All approved governance decisions
- `handoff/HANDOFF-SPEC-001-TO-NEXT.md` — Handoff state at Phase 9 completion

### Spec-Specific Docs
- Docs stored within each spec folder (e.g., `008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md`)

---

## 🔄 Maintenance Workflow

### Monthly Update (1st of Each Month)

1. **Status Check** — Read first 50 lines of each canonical spec's spec.md
2. **Completion % Update** — Count tasks completed vs. total
3. **Dependencies Review** — Verify blocking specs are still correct
4. **Parallelization Analysis** — Identify any new parallel opportunities
5. **Update Matrix** — Refresh status rows above with new data
6. **Commit** — `git commit -m "chore: update CATALOG.md spec status (monthly sync)"`

**Who Runs This:** Any developer or agent working on the codebase

### Trigger-Based Updates

**When a Spec Status Changes:**
- Specification locked (decision approved) → Update status + "Next Step"
- Phase complete (deliverables merged) → Update % complete
- Spec withdrawn (intentionally superseded) → Mark with ❌ and reason
- Dependencies unblocked → Update parallelization notes

**Commit Format:**
```bash
git commit -m "chore: update CATALOG.md — Spec 005 decisions locked"
```

### Annual Audit (1st of Year)

**Once per year, perform deep audit:**
1. Remove any specs with zero progress >6 months (archive with historical note)
2. Consolidate any new duplicate spec sets
3. Validate all external links still work
4. Update file paths if directories moved
5. Update spec numbering if needed

---

## 📊 Key Metrics

| Metric | Value |
|--------|-------|
| Canonical Specs | 9 |
| Archived Specs | 15 |
| Completed Specs | 3 (001, 004, 010) |
| In Progress Specs | 3 (002, 005, 008) |
| In Planning Specs | 3 (003, 007, 009) |
| Blocking Dependencies | 2 (005 research, 007 scope) |
| Parallelizable Specs | 4 (002, 008 Phase 1, 009, 005) |
| Next Spec Number | 012 (Spec 011 reserved for infrastructure) |

---

## 🔐 Specification Ownership

| Role | Responsibility |
|------|-----------------|
| **Owner** | Ash Shaw (ashley@lightspeedwp.agency) — approved decisions, breaking changes, archive management |
| **Maintainers** | Any agent/developer — monthly updates, trigger-based refreshes |
| **Readers** | Everyone — reference-only, no permissions needed |

**When Owner Approval Required:**
- Major CATALOG.md restructuring
- Retiring 3+ specs simultaneously
- Renumbering specs
- Resurrecting archived specs
- Amending DECISIONS-ROADMAP.md

---

## 🎯 Recommended Next Actions

### This Week (Dec 11–15)
1. ✅ Spec registry cleanup & consolidation (THIS SESSION)
2. ⏳ Merge Spec 008 Phase 1 remediation (PR #792) by Dec 15
3. ✅ Verify CATALOG.md accuracy in production

### Q1 2027 (Jan 1 — Mar 31)
- **Jan 13–27:** Spec 002 media library evaluation (15 days)
- **Jan 15–20:** Spec 009 token validation framework setup
- **Feb 1–28:** Spec 005 reader access research phase
- **Mar 1+:** Implementation begins (after research locks decisions)

### Future (Spec 011 Renumbering)
When infrastructure/performance work is prioritized (Q2 2027+):
- Move `archive/deprecated/008-performance-scale-to-be-renumbered-011/` to `011-infrastructure-performance-cascade/`
- Begin infrastructure cascade implementation

---

## 📚 Related Documentation

- **[Archive: Consolidation Log](./archive/CONSOLIDATION_LOG.md)** — Detailed consolidation decisions (Dec 11, 2026)
- **[Archive: README](./archive/README.md)** — Archive folder navigation & historical context
- **[../../CLAUDE.md](../../CLAUDE.md)** — Repository guidance & locked decisions (D1–D8)
- **[../../AGENTS.md](../../AGENTS.md)** — Agent rules & workflow governance
- **[Design System Guidelines](../docs/design-system/DESIGN-SYSTEM-GUIDELINES.md)** — 180+ CSS tokens reference
- **[Design Token Inventory](../docs/design-system/DESIGN-TOKEN-INVENTORY.md)** — Token catalog with RGB values
- **[Governance Decisions](./001-repo-governance/decisions/DECISIONS-ROADMAP.md)** — All approved governance decisions

---

## 🔍 Glossary

| Term | Meaning |
|------|---------|
| **Canonical Spec** | Active, numbered spec (001–005, 007–010) in root-level `.github/specs/` folder |
| **Archived Spec** | Retired, consolidated, or deprecated spec in `.github/specs/archive/` |
| **Consolidated** | Merged work from duplicate spec into primary canonical spec |
| **Orphaned** | Pre-specification or stale (>60 days no activity) spec awaiting owner decision |
| **Deprecated** | Superseded, empty, or awaiting renumbering spec |
| **Blocking Dependency** | A spec that must complete before another can start |
| **Parallelizable** | Can run simultaneously with other specs (no blocking dependency) |
| **Locked Decision** | Approved by owner; immutable for this spec cycle |

---

**Last Updated:** 2026-12-11  
**Next Review:** 2027-01-01 (annual audit)  
**Consolidation Status:** ✅ Complete (registry now stable and maintainable)
