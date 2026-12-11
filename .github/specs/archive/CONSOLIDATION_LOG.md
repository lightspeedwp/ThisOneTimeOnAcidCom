# Specification Registry Consolidation Log

**Date:** 2026-12-11  
**Branch:** `chore/spec-registry-cleanup`  
**Consolidation Reason:** Fix Spec 008 numbering conflict, retire orphaned specs, establish clean canonical spec registry

---

## Summary of Changes

**Canonical Specs Retained (9 total):**
- ✅ 001-repo-governance-layout-and-agentic-workflows
- ✅ 002-media-library
- ✅ 003-refactor-guidelines
- ✅ 004-book-website-make
- ✅ 005-reader-access
- ✅ 007-book-distribution-pages
- ✅ 008-css-migration-phase2
- ✅ 009-design-token-validation
- ✅ 010-css-token-modernization

**Archived Specs (15 total):**
- ❌ 001-repo-governance (superseded by 001-repo-governance-layout-and-agentic-workflows)
- ❌ 002-media-library-recovery-pilot (superseded by 002-media-library)
- ❌ 005-reader-recovery (superseded by 005-reader-access)
- ❌ 006-reader-access-premium (consolidated into 005-reader-access)
- ❌ 006-reader-access-session-mgmt (consolidated into 005-reader-access)
- ❌ 006-reader-experience (consolidated into 005-reader-access)
- ❌ 006-session-management (consolidated into 005-reader-access)
- ❌ 007-collaboration-tools (pre-specification, needs scope clarification)
- ❌ 007-device-limits (pre-specification, needs scope clarification)
- ❌ 008-collaboration-tools (pre-specification, needs scope clarification)
- ❌ 008-css-migration (empty, superseded by 008-css-migration-phase2)
- ❌ 008-performance-scale (infrastructure cascade, renumbered to 011)
- ❌ 008-sass-design-system-migration (overlaps with 010-css-token-modernization)
- ❌ 009-sass-css-token-implementation (consolidated into 009-design-token-validation)
- ❌ 011-design-token-validation (duplicate of 009-design-token-validation)

---

## Critical Issue Resolved: Spec 008 Numbering Conflict

**Problem:** Five folders claimed Spec 008 ID:
1. 008-css-migration (empty, just DESIGN-SYSTEM-MIGRATION-ROADMAP.md)
2. 008-css-migration-phase2 (canonical CSS migration work, complete)
3. 008-collaboration-tools (pre-specification)
4. 008-performance-scale (infrastructure cascade work, ready for implementation)
5. 008-sass-design-system-migration (overlaps with Spec 010)

**Decision:** 
- **Keep 008-css-migration-phase2** as canonical Spec 008 (CSS Migration & Page Design Alignment Phase 2)
  - Status: Complete (Tiers 1–3: 105/105 CSS files migrated)
  - Deliverables merged to main
  - Phase 1 remediation (hardcoded color audit) in progress (PR #792)
  - Approval: Locked in CLAUDE.md

- **Archive 008-css-migration** (empty folder, just documentation)
  - Reason: No spec.md, no tasks
  - Documentation moved to 008-css-migration-phase2/

- **Archive 008-collaboration-tools** (pre-specification, Spec ID conflict)
  - Status: Pre-specification (cascade clarification phase)
  - Tasks: spec.md, tasks.md exist but incomplete
  - Reason: Pre-spec work, unclear scope, blocks 008 canonical status
  - Action: Needs owner scope clarification before resurrection

- **Archive 008-performance-scale** (infrastructure cascade, infrastructure ID conflict)
  - Status: Ready for implementation (all owner decisions confirmed Dec 4)
  - Reason: Infrastructure cascade from Specs 005–007; different from CSS work
  - Action: **Will be renumbered to Spec 011** when research queue allows
  - Contents: Netlify Blobs storage, Resend email, session scalability, reader performance

- **Archive 008-sass-design-system-migration** (overlaps with Spec 010)
  - Status: Draft
  - Reason: Overlaps with Spec 010 (CSS Token Modernization), which is complete
  - Action: Consolidate any unique work into Spec 010 or retire

---

## Duplicate Spec Sets Retired

### Spec 001 Suite

| Folder | Status | Action |
|--------|--------|--------|
| 001-repo-governance | Stale | Archive (old, superseded) |
| 001-repo-governance-layout-and-agentic-workflows | ✅ Complete | **Keep (canonical)** |

**Reason:** Repo governance work consolidated into new folder with agentic workflow enhancements. Old folder retired to avoid confusion.

---

### Spec 002 Suite

| Folder | Status | Action |
|--------|--------|--------|
| 002-media-library | ✅ Active | **Keep (canonical)** |
| 002-media-library-recovery-pilot | Stale | Archive (pilot superseded) |

**Reason:** Pilot (Figma Make assets) withdrawn Dec 1 (T011 closure). Media Library specification now primary.

---

### Spec 005 Suite

| Folder | Status | Action |
|--------|--------|--------|
| 005-reader-access | ✅ Locked | **Keep (canonical)** |
| 005-reader-recovery | Stale | Archive (recovery pilot abandoned) |

**Reason:** Reader Access specification supersedes recovery work. Recovery pilot had no progress >60 days.

---

### Spec 006 Suite (4 folders → Consolidate into Spec 005)

| Folder | Status | Action |
|--------|--------|--------|
| 006-reader-access-premium | Pre-spec | Archive (consolidate) |
| 006-reader-access-session-mgmt | Draft | Archive (consolidate) |
| 006-reader-experience | Draft | Archive (consolidate) |
| 006-session-management | Draft | Archive (consolidate) |

**Reason:** All four specs track variants of Spec 005 (Reader Access). Session management, premium features, and experience design are sub-features of reader access, not independent specs. Consolidating into canonical Spec 005 to avoid confusion.

**Decision Required:** Owner should merge task content from 006a/b/c/d into 005-reader-access.

---

### Spec 007 Suite

| Folder | Status | Action |
|--------|--------|--------|
| 007-book-distribution-pages | Draft | **Keep (canonical)** |
| 007-collaboration-tools | Stale | Archive (pre-spec, scope unclear) |
| 007-device-limits | Draft | Archive (pre-spec, scope unclear) |

**Reason:** 007-book-distribution-pages is the primary spec for book distribution. Collaboration tools and device limits are pre-specification work that need scope clarification before proceeding.

---

### Spec 008 Suite (5 folders → Keep 008-css-migration-phase2, archive 4)

*See "Critical Issue Resolved: Spec 008 Numbering Conflict" section above*

---

### Spec 009 Suite

| Folder | Status | Action |
|--------|--------|--------|
| 009-design-token-validation | ✅ Specification | **Keep (canonical)** |
| 009-sass-css-token-implementation | Draft | Archive (consolidate) |

**Reason:** Token implementation is a phase of token validation, not an independent spec. Consolidating into canonical Spec 009.

---

### Spec 011 Duplicate

| Folder | Status | Action |
|--------|--------|--------|
| 011-design-token-validation | Draft | Archive (duplicate of 009) |

**Reason:** Duplicate of 009-design-token-validation. Only one token validation spec needed.

---

## Next Spec Number

**Next Available Spec ID: 012**

Rationale:
- Specs 001–010 all defined (some archived, but numbers reserved)
- Spec 011 currently reserved for infrastructure/performance cascade work (currently 008-performance-scale)
- Spec 012 available for new feature work after Q1 2027 planning

**Future Work:**
- When 008-performance-scale is ready for implementation or needs formalization, rename/move to 011-infrastructure-performance-cascade
- Spec 012 reserved for next feature planning cycle

---

## File Organization Verification

✅ **Root Level (.github/specs/)**
- Only CATALOG.md present (no duplicate docs at root)
- All other docs organized in proper subfolders

✅ **Design System Docs (.github/docs/design-system/)**
- DESIGN-SYSTEM-GUIDELINES.md
- DESIGN-TOKEN-INVENTORY.md

✅ **Governance Decisions (.github/specs/001-repo-governance/decisions/)**
- DECISIONS-ROADMAP.md
- GOVERNANCE-DECISIONS-2026-10.md

✅ **Governance Handoff (.github/specs/001-repo-governance/handoff/)**
- HANDOFF-SPEC-001-TO-NEXT.md

✅ **CSS Migration Docs (.github/specs/008-css-migration-phase2/)**
- DESIGN-SYSTEM-MIGRATION-ROADMAP.md (moved from root)
- HARDCODED-COLOR-AUDIT.md
- REMEDIATION-STRATEGY.md
- IMPLEMENTATION-PLAN-PHASE-123.md
- TASK-BREAKDOWN-PHASES-1-3.md

---

## Post-Consolidation Status

**Specification Registry Health:**
- ✅ Spec numbering now clean (no conflicts)
- ✅ Canonical specs clearly identified
- ✅ Orphaned/duplicate specs archived for reference
- ✅ File organization follows documented structure
- ✅ CATALOG.md updated with accurate status matrix
- ✅ Next spec number (012) documented

**Maintenance Plan:**
- Monthly CATALOG.md sync (1st of month)
- Trigger-based updates (spec status changes, decisions locked)
- Annual deep audit (Jan 1) for further consolidation
- Archive folder acts as historical reference

---

## References

- **CLAUDE.md**: Repository-specific guidance (locked decisions D1–D8)
- **CATALOG.md**: Master specification status matrix (updated Dec 11)
- **Archive Folder**: `.github/specs/archive/` (orphaned/deprecated specs)
- **Decision Log**: `.github/specs/001-repo-governance/decisions/DECISIONS-ROADMAP.md`

---

*Consolidation completed: 2026-12-11*  
*Canonical spec registry now stable and maintainable*
