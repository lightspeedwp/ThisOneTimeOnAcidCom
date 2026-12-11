# Specification Archive

**Purpose:** Historical reference for retired, consolidated, or deprecated specifications.

This folder preserves context for decisions made during registry consolidation (Dec 11, 2026) and provides reference material for future work.

---

## Folder Structure

### `orphaned/` — Pre-Specification or Stale Work

Specs that never reached specification phase or have no recent progress (>60 days).

| Spec | Reason | Action |
|------|--------|--------|
| 002-media-library-recovery-pilot | Pilot (Figma Make assets) withdrawn Dec 1 | Superseded by Spec 002 (active) |
| 005-reader-recovery | No progress >60 days | Superseded by Spec 005 (active) |
| 007-collaboration-tools-pre-spec | Pre-specification, scope unclear | Needs owner clarification before resurrection |
| 007-device-limits-pre-spec | Pre-specification, scope unclear | Needs owner clarification before resurrection |
| 008-collaboration-tools-pre-spec | Pre-specification, cascade clarification phase | Conflicts with Spec 008 (CSS); needs scope work |

---

### `consolidated/` — Merged into Canonical Specs

Specs whose work has been consolidated into a primary canonical spec. Task content should be manually merged into the primary spec's tasks.md.

| Spec | Consolidated Into | Reason |
|------|------------------|--------|
| 006-reader-access-premium | 005-reader-access | Premium features are sub-feature of reader access |
| 006-reader-access-session-mgmt | 005-reader-access | Session management is sub-feature of reader access |
| 006-reader-experience | 005-reader-access | Reader experience design is sub-feature of reader access |
| 006-session-management | 005-reader-access | Session management is sub-feature of reader access |
| 008-sass-design-system-migration | 010-css-token-modernization | SASS/token work overlaps with Spec 010 (complete) |
| 009-sass-css-token-implementation | 009-design-token-validation | CSS token implementation is a phase of token validation |

**Action Required:** Owner should review task content in each consolidated spec and merge relevant work into the primary spec's tasks.md.

---

### `deprecated/` — Superseded or Renumbered Specs

Specs that are out of date, replaced, or awaiting renumbering.

| Spec | Status | Action |
|------|--------|--------|
| 001-repo-governance-old | Superseded | Use 001-repo-governance-layout-and-agentic-workflows instead (complete, v1.0.0) |
| 008-css-migration-empty | Empty (documentation only) | Use 008-css-migration-phase2 instead (complete, Tiers 1–3: 105/105 CSS files) |
| 008-performance-scale-to-be-renumbered-011 | Ready for implementation | Will be renumbered to Spec 011 when infrastructure queue opens (Q2 2027+) |
| 011-design-token-validation-duplicate-009 | Duplicate | Use 009-design-token-validation instead (specification phase) |

---

## Canonical Specs Reference

For active, current work, see the root-level spec folders:

| Spec | Folder | Status |
|------|--------|--------|
| **001** | 001-repo-governance-layout-and-agentic-workflows | ✅ Complete (v1.0.0) |
| **002** | 002-media-library | 📋 Evaluation (Jan 13–27, 2027) |
| **003** | 003-refactor-guidelines | 📋 Active |
| **004** | 004-book-website-make | ✅ Complete (v1.0.0) |
| **005** | 005-reader-access | 📋 Planning (Feb 1–28, 2027) |
| **007** | 007-book-distribution-pages | 📋 Draft |
| **008** | 008-css-migration-phase2 | ✅ Complete (Phase 1 remediation in progress) |
| **009** | 009-design-token-validation | 📋 Specification Phase |
| **010** | 010-css-token-modernization | ✅ Complete |

---

## Consolidation History

**Consolidation Date:** 2026-12-11  
**Branch:** `chore/spec-registry-cleanup`  
**Reason:** Resolve Spec 008 numbering conflict (5 specs claimed same ID), retire duplicates, establish clean registry

**Issues Resolved:**
- ✅ Spec 008 conflict: Canonical spec identified (008-css-migration-phase2)
- ✅ 15 orphaned/duplicate specs archived
- ✅ File organization enforced (only CATALOG.md at root)
- ✅ Next spec number documented (012)

**Reference:**
- **[CONSOLIDATION_LOG.md](./CONSOLIDATION_LOG.md)** — Detailed consolidation decisions
- **[../../CATALOG.md](../CATALOG.md)** — Current spec status matrix
- **[../../CLAUDE.md](../../CLAUDE.md)** — Repository guidance (locked decisions)

---

## Future Work

### Renumbering 008-performance-scale to Spec 011

When infrastructure/performance work is prioritized (Q2 2027+):
1. Move `archive/deprecated/008-performance-scale-to-be-renumbered-011/` to `011-infrastructure-performance-cascade/`
2. Update CATALOG.md with new spec 011 entry
3. Begin implementation

### Consolidating Duplicate Tasks

Owner should merge task content from archived consolidated specs into primary specs:
- 006a/b/c/d → 005-reader-access
- 008-sass → 010-css-token-modernization
- 009-sass → 009-design-token-validation

### Resurrecting Pre-Specs

When scope is clarified for orphaned pre-specs:
- 007-collaboration-tools → May become Spec 011 or 012
- 007-device-limits → May become Spec 011 or 012
- 008-collaboration-tools → May become Spec 011 or 012

Owner decision required before resurrection.

---

## Maintenance

This archive is append-only during normal operations. Updates occur:
- When new specs are retired (annual audits)
- When specs are renumbered or resurrected
- When task consolidation is completed

For questions about archive contents, see CONSOLIDATION_LOG.md or contact the spec owner (Ash Shaw).
