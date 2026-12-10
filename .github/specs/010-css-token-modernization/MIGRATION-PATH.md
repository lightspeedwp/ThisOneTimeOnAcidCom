# Migration Path — Specification 010

**Status:** 📋 Phase 2 — Ready for Phases 3–5 Execution  
**Created:** 2026-12-09  
**Last Updated:** 2026-12-09

---

## Overview

This document outlines the step-by-step migration path from WordPress-prefixed CSS variables (`--wp--preset--*`) to semantic token names (`--spacing-sm`, `--color-neon-pink`, etc.).

**Key Principle:** Backward compatibility is maintained throughout. Old WordPress-prefixed names continue to work as aliases to new semantic names.

---

## Phased Migration Strategy

### Phase 1: Convention Definition ✅
**Status:** COMPLETE

- ✅ Defined 7 token naming categories
- ✅ Created semantic naming patterns
- ✅ Documented migration guide
- ✅ Provided mapping tables (old → new)
- ✅ Identified 1,255 total CSS variables

**Deliverables:**
- NAMING-CONVENTION.md
- 010-VARIABLE-AUDIT.txt

---

### Phase 2: Create Alias Layer & Migration Path 🔄
**Status:** IN PROGRESS

**Timeline:** Week 2 (Dec 16–22, 2026)  
**Effort:** 4 hours

#### Task 2.1: Create Backward-Compatible Alias Layer
**Location:** `src/styles/_globals.scss`

Build alias layer that maps:
- Old: `--wp--preset--color--neon-pink` → New: `--color-neon-pink`
- Old: `--wp--preset--spacing--20` → New: `--spacing-sm`
- Old: `--wp--preset--font-size--300` → New: `--font-size-base`

**Structure:**
```scss
/* ═══════════════════════════════════════════════
   SEMANTIC TOKEN ALIASES (Spec 010)
   Maps WordPress preset names to semantic tokens
   Enables safe migration for Phases 3–5
   ═══════════════════════════════════════════════ */

:root {
  /* COLOR ALIASES */
  --color-neon-pink: var(--wp--preset--color--neon-pink);
  --color-neon-yellow: var(--wp--preset--color--neon-yellow);
  --color-neon-magenta: var(--wp--preset--color--neon-magenta);
  --color-uv-violet: var(--wp--preset--color--uv-violet);
  --color-dark-purple: var(--wp--preset--color--dark-purple);
  --color-dark-charcoal: var(--wp--preset--color--dark-charcoal);
  /* ... rest of colors ... */

  /* SPACING ALIASES */
  --spacing-xs: var(--wp--preset--spacing--10);     /* 0.5rem (8px) */
  --spacing-sm: var(--wp--preset--spacing--20);     /* 1rem (16px) */
  --spacing-md: var(--wp--preset--spacing--30);     /* 1.5rem (24px) */
  --spacing-lg: var(--wp--preset--spacing--40);     /* 2rem (32px) */
  --spacing-xl: var(--wp--preset--spacing--50);     /* 2.5rem (40px) */
  /* ... rest of spacing ... */

  /* TYPOGRAPHY ALIASES */
  --font-size-xs: var(--wp--preset--font-size--100);   /* 12px */
  --font-size-sm: var(--wp--preset--font-size--200);   /* 14px */
  --font-size-base: var(--wp--preset--font-size--300); /* 16px */
  --font-size-lg: var(--wp--preset--font-size--400);   /* 18px */
  /* ... rest of typography ... */
  
  /* ... other categories: shadows, radius, z-index, gradients ... */
}
```text

**Success Criteria:**
- ✅ All 1,255+ CSS variables mapped to semantic names
- ✅ Alias layer tested (no broken references)
- ✅ Backward compatibility verified (old names still work)

---

#### Task 2.2: Document Migration Path

**Migration Sequence (Phases 3–5):**

**Phase 3: CSS File Migration (Weeks 3–6, 20h)**
1. **Batch 1:** `tokens/` directory (5 files, foundation)
   - Update all variable references to use new semantic names
   - Verify no visual regressions
   - Commit with `[010-T3.1]` tag

2. **Batch 2:** `effects/` directory (2 files, effects)
   - Update shadow, gradient, z-index variables
   - Test animation performance
   - Commit with `[010-T3.2]` tag

3. **Batch 3:** `components/` directory (7 files, components)
   - Update component-specific variables
   - Test responsive behavior
   - Commit with `[010-T3.3]` tag

4. **Batch 4:** `themes/` directory (4 files, theme-specific)
   - Update light/dark/extended theme variables
   - Verify theme switching works
   - Commit with `[010-T3.4]` tag

5. **Batch 5:** `blocks/` directory (103 files, page blocks)
   - Migrate by subdirectory/feature
   - Run visual regression testing on each batch
   - Commit with `[010-T3.5]` to `[010-T3.N]` tags

6. **Batch 6:** `patterns/` directory (1 file, utilities)
   - Update pattern utilities
   - Verify utility classes work
   - Commit with `[010-T3.Z]` tag

**Phase 4: React/TypeScript Updates (Weeks 6–7, 4h)**
1. Search for hardcoded variable references in React/TS components
2. Update CSS module imports and classname references
3. Verify component rendering with new variable names
4. Update any inline styles or CSS-in-JS

**Phase 5: Testing & Validation (Weeks 7–8, 8h)**
1. Run full test suite (1,169+ tests)
2. Visual regression testing (all pages)
3. Build verification (zero errors/warnings)
4. Performance baseline comparison

---

#### Task 2.3: Establish Rollback Strategy

**Scenario 1: Individual File Rollback**
If a single CSS file causes issues:
1. Revert the file to use WordPress-prefixed variables
2. Keep other files on semantic names
3. Alias layer ensures compatibility

**Scenario 2: Batch Rollback**
If an entire batch fails visual regression:
1. Revert all files in that batch
2. Debug the issue
3. Re-migrate once fixed

**Scenario 3: Full Rollback (Phase 3–5 Crisis)**
If Phase 3+ migration has systemic issues:
1. Revert all CSS files to use WordPress-prefixed variables
2. Alias layer still functions (old names work fine)
3. Keep alias layer in place for future retry
4. Diagnosis: Review naming convention, update accordingly
5. Re-attempt migration with corrections

**Rollback Steps:**
```bash
# Single file rollback
git checkout HEAD -- src/styles/blocks/component-name.css

# Batch rollback
git checkout HEAD -- src/styles/blocks/[batch]/*.css

# Full rollback (keep alias layer)
git checkout HEAD -- src/styles/blocks/
git checkout HEAD -- src/styles/components/
git checkout HEAD -- src/styles/themes/
# (Keep _globals.scss with alias layer intact)
```text

**Alias Layer Survival:**
- Alias layer in `_globals.scss` remains UNCHANGED during rollback
- Old WordPress-prefixed variables continue to work
- Provides safety net for future migrations

---

## Migration Dependencies

### Before Phase 3 Can Start:
1. ✅ Alias layer completed and tested
2. ✅ All 1,255+ variables mapped
3. ✅ Naming convention approved
4. ✅ Backward compatibility verified

### Critical Path:
1. Phase 1 (Complete) → Phase 2 (In Progress) → Phase 3 (Ready when Phase 2 done)
2. No Phase 3 work can start until Phase 2 alias layer is locked
3. Phase 4 & 5 depend on Phase 3 completion

---

## Risk Assessment

| Risk | Mitigation | Severity |
|------|-----------|----------|
| Broken CSS references | Alias layer ensures old names work | LOW |
| Visual regression | Batch testing + rollback strategy | MEDIUM |
| Build errors | Full test suite catches issues | MEDIUM |
| Performance impact | Baseline comparison in Phase 5 | LOW |
| Team confusion | Clear documentation + examples | LOW |

---

## Success Metrics

**Phase 2 Success:**
- ✅ Alias layer maps 100% of WordPress variables to semantic names
- ✅ All 1,255+ CSS variables have semantic equivalents
- ✅ Backward compatibility tested and verified
- ✅ Migration path documented and reviewed
- ✅ Rollback strategy in place and understood

**Phase 3–5 Success:**
- ✅ All 126 CSS files using semantic names
- ✅ Zero build errors/warnings
- ✅ All 1,169+ tests passing
- ✅ Visual regression testing complete (all pages validated)
- ✅ Performance baseline stable or improved
- ✅ PR merged to main
- ✅ v2.0.0 released

---

## Communication Plan

**During Phase 2:**
- Document alias layer in developer guide
- Share mapping table with team
- Explain rollback strategy

**During Phase 3–5:**
- Weekly progress updates
- Notify on batch completions
- Alert on any rollbacks or blockers

**After Migration:**
- Remove alias layer deprecation notice (if doing v2.0.0 cleanup)
- Update all internal documentation
- Archive WordPress-prefixed variable references

---

## Version Timeline

| Version | Phase | Timeline | Status |
|---------|-------|----------|--------|
| **v1.0.0** | 1–2 | Dec 10–22 | 📋 Planning |
| **v1.1.0** | 3–4 | Jan 1–22 | 📋 Planned |
| **v2.0.0** | 5 + Cleanup | Jan 23–31 | 📋 Planned |

---

## Questions & Answers

**Q: What if a component uses both old and new variable names?**  
A: Both work! The alias layer ensures old names still reference the new values. Update at your own pace during Phase 3–5.

**Q: Can I migrate individual files before Phase 3 officially starts?**  
A: Yes, once Phase 2 is complete and alias layer is live. The alias layer provides the safety net.

**Q: What happens to the alias layer in v2.0.0?**  
A: Optional. Can be removed in v2.0.0 (breaking change) or kept for backward compatibility. Decision to be made in Phase 5.

**Q: How long does visual regression testing take?**  
A: Approximately 2–3 hours for 8 core pages. Part of Phase 5.

---

## Next Steps

1. ✅ **Phase 2 — This Week (Dec 16–22)**
   - Complete alias layer
   - Document migration path
   - Establish rollback strategy
   - Review and lock migration plan

2. 📋 **Week 1 Prep (Dec 23–27)**
   - Prepare test assets
   - Set up visual regression framework
   - Brief team on migration strategy

3. 📋 **Phase 3 — Weeks 3–6 (Jan 1–22)**
   - Execute CSS file migrations in batches
   - Run visual regression testing per batch
   - Merge batches to main as they complete

---

**Prepared by:** Ash Shaw  
**Specification:** Spec 010 — Remove WordPress CSS Prefixes & Modernize Token System  
**Status:** Phase 2 — In Progress

---

**Next Milestone:** Phase 2 completion (alias layer + migration path locked)
