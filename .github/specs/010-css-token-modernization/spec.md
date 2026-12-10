# Specification 010: Remove WordPress CSS Prefixes & Modernize Token System

**Status:** 📋 Specification Phase  
**Issue:** #766  
**Branch:** `feat/spec-010-css-token-modernization` (to create)  
**Created:** 2026-12-09  
**Last Updated:** 2026-12-09

---

## Overview

Replace verbose WordPress-aligned CSS custom property naming (`--wp--preset--*`) with modern, semantic variable names that are cleaner, more maintainable, and framework-agnostic.

**Current:** `--wp--preset--color--neon-pink`  
**Desired:** `--color-neon-pink`

### Goals

✅ Cleaner codebase — Shorter, more readable CSS variable names  
✅ Better semantics — Names reflect actual use, not WordPress conventions  
✅ Easier maintenance — Simpler to find and update variables  
✅ Framework agnostic — No WordPress dependency in naming  
✅ Improved DX — Developers understand token purpose at a glance  
✅ Smaller CSS — Shorter variable names = slightly smaller file sizes  

---

## Scope & Deliverables

### Phase 1: Define New Token Naming Convention (2h)
Create modern, semantic CSS variable naming:
- **Colors:** `--color-{name}` (e.g., `--color-neon-pink`, `--color-gray-50`)
- **Spacing:** `--spacing-{size}` (e.g., `--spacing-sm`, `--spacing-md`)
- **Typography:** `--font-{type}` (e.g., `--font-heading`, `--font-size-lg`)
- **Shadows:** `--shadow-{type}` (e.g., `--shadow-sm`, `--shadow-neon-pink`)
- **Border Radius:** `--radius-{size}` (e.g., `--radius-md`, `--radius-full`)
- **Z-Index:** `--z-{layer}` (e.g., `--z-header`, `--z-modal`)
- **Gradients:** `--gradient-{name}` (e.g., `--gradient-cyberpunk`)

### Phase 2: Create Mapping & Migration Path (4h)
- Keep old `--wp--preset--*` variables as aliases to new names during transition
- Document breaking changes for future versions
- Create migration guide for developers

### Phase 3: Update CSS Files (20h)
Migrate all 126 CSS files to reference new variable names:
- **blocks/** — 103 files
- **components/** — 7 files
- **themes/** — 4 files
- **tokens/** — 5 files
- **effects/** — 2 files
- **patterns/** — 1 file

### Phase 4: Update TypeScript/React Files (4h)
Search and update any hardcoded CSS class references or variable names in React/TS components.

### Phase 5: Testing & Validation (8h)
- Run full test suite
- Visual regression testing on all pages
- Build verification (no errors/warnings)
- Performance baseline comparison

---

## Requirements

### Functional Requirements

**FR-1: Semantic Variable Naming**
- All CSS custom properties follow the new semantic naming convention
- No `--wp--preset--*` variables in production code

**FR-2: Backward Compatibility Layer**
- Old `--wp--preset--*` names remain as aliases during migration
- Developers can reference either old or new names
- Final cleanup in v2.0.0 removes aliases

**FR-3: Documentation**
- Naming convention documented in developer guide
- Migration path clearly explained
- Examples provided for each token category

**FR-4: Comprehensive Migration**
- All 126 CSS files updated
- No hardcoded WordPress variable references remain
- React/TS components updated for consistency

### Non-Functional Requirements

**NFR-1: Code Quality**
- Zero build errors/warnings after migration
- All existing tests pass
- No performance regressions

**NFR-2: Maintainability**
- Variable names are self-documenting
- Easier to search and find variables
- Reduced cognitive load for developers

**NFR-3: File Size**
- CSS file sizes equal or smaller than before
- Shorter variable names contribute to minor compression gains

---

## Acceptance Criteria

- [ ] New CSS variable naming convention fully documented
- [ ] All 126 CSS files updated to new naming
- [ ] No hardcoded WordPress variable references remain
- [ ] All tests passing (1169+ tests in suite)
- [ ] Visual regression testing complete (all pages validated)
- [ ] Build succeeds with zero errors/warnings
- [ ] Performance baseline same or improves
- [ ] Developer documentation updated with migration guide

---

## Assumptions & Dependencies

### Assumptions

- **A1:** All CSS variables are defined in `_globals.scss` or component-level files
- **A2:** No external consumers depend on the old `--wp--preset--*` naming
- **A3:** React/TS components primarily reference variables via CSS classes, not direct variable names
- **A4:** Figma design tokens are already aligned with the new semantic naming (if applicable)

### Dependencies

**Before Starting:**
- Phase 1 of Spec #008 (CSS Migration & Page Design Alignment) must be validated on production
- All existing tests must pass (baseline for regression testing)
- No active branches modifying CSS variables

**Related Issues:**
- #760 — SASS/CSS migration
- #764 — CSS import compilation fixes
- Spec #008 Phase 2 — Page design alignment & CSS modernization

---

## Implementation Strategy

**Option B: Gradual Migration (Recommended)**

1. **Phase 1:** Define and document new naming convention
2. **Phase 2:** Create aliases in `_globals.scss` (old names → new names)
3. **Phase 3:** Migrate CSS files in batches (by directory):
   - Batch 1: `tokens/` (5 files, foundation)
   - Batch 2: `effects/` (2 files)
   - Batch 3: `components/` (7 files)
   - Batch 4: `themes/` (4 files)
   - Batch 5: `blocks/` (103 files, largest)
4. **Phase 4:** Update React/TS component files
5. **Phase 5:** Run full test suite → visual regression → build validation
6. **Final:** Remove old aliases, tag v2.0.0 with breaking change note

**Rollback:** Keep aliases as long-term fallback; remove only after confirmed adoption.

---

## Effort Estimate

| Phase | Effort | Notes |
|-------|--------|-------|
| Phase 1: Convention definition | 2h | Documentation + team alignment |
| Phase 2: Mapping & migration path | 4h | Alias layer creation |
| Phase 3: Update CSS files | 20h | Batch migration (103+22 files) |
| Phase 4: Update React/TS files | 4h | Hardcoded reference cleanup |
| Phase 5: Testing & validation | 8h | Full test suite + visual regression |
| **Total** | **~38h** | Solo execution over 2–4 weeks |

### Solo Timeline (Flexible)

- **Tier 1 (Critical):** Phases 1–3 by Jan 15, 2027 (~24h over 4 weeks)
- **Tier 2 (Nice-to-Have):** Phases 4–5 by Jan 31 (~14h, work as time permits)

---

## Success Metrics

**Code Quality:**
- ✅ All tests passing (1169+)
- ✅ Build succeeds with zero errors/warnings
- ✅ No new linting issues introduced

**Developer Experience:**
- ✅ Variable names are 50%+ shorter (e.g., `--color-pink` vs `--wp--preset--color--neon-pink`)
- ✅ Naming convention easily understood and adopted
- ✅ Migration guide clear for future developers

**Performance:**
- ✅ CSS file sizes same or smaller
- ✅ No runtime performance regression
- ✅ Build time unchanged or improved

---

## Constraints & Risks

### Constraints

**C1: Backward Compatibility**
- Must maintain alias layer during migration to avoid breaking changes
- Old names deprecated but functional until v2.0.0

**C2: 126 Files**
- Large migration scope requires systematic batching
- Risk of incomplete migration if not tracked carefully

**C3: Test Coverage**
- Existing test suite must validate both old and new variable names
- Visual regression testing is mandatory before release

### Risks & Mitigations

**Risk:** Incomplete migration across all 126 files  
**Mitigation:** Batch by directory; run full grep audit after each batch to confirm zero `--wp--preset--*` references

**Risk:** Breaking changes if external consumers depend on old naming  
**Mitigation:** Keep aliases long-term; document breaking change explicitly in v2.0.0 release notes

**Risk:** Performance regression from longer build times  
**Mitigation:** Profile build performance before & after; optimize if needed

---

## Related Specifications

| Spec | Title | Status | Relationship |
|------|-------|--------|--------------|
| #001 | Repository Governance | ✅ Complete | Provides GitHub workflow/labeling |
| #004 | Book Website Navigation | ✅ Complete (v1.0.0) | Completed before this spec |
| #008 | CSS Migration & Page Design Alignment | 📋 Planning | Parallel Tier 1 work (Phases 1–5 by Jan 15) |

---

## Open Questions for /speckit-clarify

1. Should aliases remain permanently or be deprecated in v2.0.0?
2. Are there any external consumers (plugins, themes) depending on `--wp--preset--*` naming?
3. Should Figma design tokens be updated in parallel or after CSS migration?
4. What's the visual regression testing scope? (All pages? Key templates only?)
5. Priority: Minimize file size or prioritize code clarity? (Any trade-offs?)

---

## Notes

- This spec formalizes issue #766 into a structured implementation plan
- Solo development approach (Ash Shaw) with flexible scheduling
- Phased approach allows Tier 1 completion by Jan 15 for Spec #005 launch
- Backward compatibility layer critical for adoption and smooth transition
- Full test coverage and visual regression mandatory before release

---

**Generated by Claude Haiku 4.5**  
**Session:** https://claude.ai/code/session_01CADHZi8Fhx1YZMN9BVjeD6  
**Next Step:** Run `/speckit-clarify` to validate assumptions and resolve open questions
