# Specification 010 — Implementation Plan

**Timeline:** Dec 10, 2026 — Jan 31, 2027 (8 weeks, solo execution)  
**Developer:** Ash Shaw (solo, flexible scheduling)  
**Status:** 📋 Ready for execution  
**Last Updated:** 2026-12-09

---

## Phased Approach Overview

| Phase | Focus | Duration | Effort | Deadline | Status |
|-------|-------|----------|--------|----------|--------|
| **Phase 1** | Convention definition | Week 1 | 2h | Dec 15 | 📋 Planned |
| **Phase 2** | Mapping & alias layer | Week 2 | 4h | Dec 22 | 📋 Planned |
| **Phase 3** | CSS file migration | Weeks 3–6 | 20h | Jan 15 | 📋 Planned (TIER 1) |
| **Phase 4** | React/TS updates | Weeks 6–7 | 4h | Jan 22 | 📋 Planned (TIER 2) |
| **Phase 5** | Testing & validation | Weeks 7–8 | 8h | Jan 31 | 📋 Planned (TIER 2) |
| **Merge & Release** | v2.0.0 to main | Week 8 | 1h | Feb 1 | 📋 Planned |

**Total:** ~38 hours over 8 weeks

---

## Phase 1: Define New Token Naming Convention

**Duration:** Week 1 (Dec 10–15)  
**Effort:** 2 hours  
**Owner:** Ash Shaw  
**Deliverable:** `.github/specs/010-css-token-modernization/NAMING-CONVENTION.md`

### Objectives

- Document the semantic naming convention for all token categories
- Provide clear examples for each category
- Create a reference guide for developers

### Detailed Tasks

**Task 1.1: Document Color Naming**
- Pattern: `--color-{name}` with semantic hierarchy
- Examples: `--color-neon-pink`, `--color-gray-50`, `--color-brand-primary`
- Include: Primary, secondary, accent colors + grayscale

**Task 1.2: Document Spacing Naming**
- Pattern: `--spacing-{size}`
- Examples: `--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`
- Align with Tailwind/shadcn conventions

**Task 1.3: Document Typography Naming**
- Pattern: `--font-{type}`, `--font-size-{size}`, `--line-height-{height}`
- Examples: `--font-heading`, `--font-body`, `--font-size-lg`, `--line-height-tight`

**Task 1.4: Document Effects Naming**
- Shadows: `--shadow-{type}` (e.g., `--shadow-sm`, `--shadow-neon-pink`)
- Radius: `--radius-{size}` (e.g., `--radius-md`, `--radius-full`)
- Gradients: `--gradient-{name}` (e.g., `--gradient-cyberpunk`)
- Z-index: `--z-{layer}` (e.g., `--z-header`, `--z-modal`, `--z-dropdown`)

**Task 1.5: Create Mapping Table**
- Old `--wp--preset--*` → New semantic names
- Document all current tokens being renamed
- Identify any tokens that will be consolidated or removed

**Task 1.6: Draft Developer Migration Guide**
- Quick-start guide for using new variables
- FAQ: Why the change? How to update code?
- Code examples for common use cases

### Success Criteria

- ✅ NAMING-CONVENTION.md documented and reviewed
- ✅ All 7 token categories clearly defined
- ✅ Mapping table complete (old → new names)
- ✅ Migration guide drafted

### Blockers

- None identified

### Notes

- Review existing `_globals.scss` to validate token count
- Confirm no edge cases or special tokens that break the convention

---

## Phase 2: Create Mapping & Migration Path

**Duration:** Week 2 (Dec 16–22)  
**Effort:** 4 hours  
**Owner:** Ash Shaw  
**Deliverable:** Updated `_globals.scss` with alias layer + MIGRATION-PATH.md

### Objectives

- Create backward-compatible alias layer in CSS
- Document the migration path for phases 3–5
- Establish rollback strategy if needed

### Detailed Tasks

**Task 2.1: Update `_globals.scss` with New Variables**
- Add all new semantic variables (colors, spacing, typography, effects, z-index, gradients)
- Organize by category (colors, spacing, typography, shadows, radius, z-index, gradients)
- Ensure no duplicates or conflicts

**Task 2.2: Create Alias Layer**
- For each old `--wp--preset--*` variable, create alias to new semantic name
- Example:
  ```css
  /* New semantic variable */
  --color-neon-pink: #FF1493;
  
  /* Alias for backward compatibility */
  --wp--preset--color--neon-pink: var(--color-neon-pink);
  ```
- Document alias layer purpose and deprecation timeline (v2.0.0)

**Task 2.3: Validate Alias Coverage**
- Grep old `_globals.scss` for all `--wp--preset--*` variables
- Confirm 100% alias coverage
- No orphaned old variables

**Task 2.4: Document Migration Path**
- Phases 3–5 sequence and dependencies
- Batch migration strategy (directory by directory)
- Testing protocol for each batch

**Task 2.5: Create Rollback Strategy**
- If migration fails, revert to old variable names
- Keep old `_globals.scss` in git history for reference
- Document rollback steps in MIGRATION-PATH.md

**Task 2.6: Commit & Push Phase 1–2**
- Commit: "feat(spec-010): Define CSS token convention & create alias layer"
- Create draft PR for review

### Success Criteria

- ✅ All new semantic variables defined in `_globals.scss`
- ✅ 100% alias coverage (no orphaned old variables)
- ✅ Alias layer tested (both old and new names work)
- ✅ MIGRATION-PATH.md documented
- ✅ Rollback strategy documented
- ✅ Draft PR created for review

### Blockers

- None identified (alias layer is non-breaking)

### Notes

- Alias layer should not cause CSS build errors
- Test that CSS compiles successfully before moving to Phase 3
- Document current token count (baseline for regression testing)

---

## Phase 3: Update CSS Files

**Duration:** Weeks 3–6 (Dec 23 — Jan 15)  
**Effort:** 20 hours  
**Owner:** Ash Shaw  
**Deliverable:** All 126 CSS files migrated to new naming

### Objectives

- Systematically replace all old `--wp--preset--*` references with new semantic names
- Maintain functionality and appearance (no visual changes)
- Run tests after each batch to catch regressions early

### Batch Strategy (by directory)

**Batch 1: tokens/ (5 files, ~1–2h)**
- Foundation tokens (colors, spacing, typography)
- Smallest batch, establishes migration pattern
- Validation: `npm test:unit` + grep for old variables

**Batch 2: effects/ (2 files, ~1h)**
- Shadows, gradients, z-index effects
- Quick validation

**Batch 3: components/ (7 files, ~2–3h)**
- Component-level CSS overrides
- May reference base tokens

**Batch 4: themes/ (4 files, ~1–2h)**
- Theme-specific variables and overrides
- Confirm no theme-specific tokens missed

**Batch 5: blocks/ (103 files, ~12–15h)**
- Largest batch (83% of total files)
- Split into sub-batches by block type:
  - Structural blocks (layout, container, section) ~25 files
  - Content blocks (text, image, quote) ~30 files
  - Interactive blocks (button, form, navigation) ~25 files
  - Specialized blocks (table, carousel, etc.) ~23 files

### Detailed Tasks (Batch Example)

**Task 3.1: Batch 1 — Migrate tokens/ Directory**
- Review 5 files in `src/styles/tokens/`
- Find & replace: `--wp--preset--*` → new semantic names
- Validate CSS compiles without errors
- Run: `npm test:unit` → all tests pass
- Commit: "refactor(tokens): Migrate to semantic CSS variable naming"

**Task 3.2: Batch 2 — Migrate effects/ Directory**
- 2 files, similar process

**Task 3.3: Batch 3 — Migrate components/ Directory**
- 7 files, similar process
- Confirm component tests pass

**Task 3.4: Batch 4 — Migrate themes/ Directory**
- 4 files, similar process
- Validate theme switching works

**Task 3.5: Batch 5A — Migrate Structural Blocks (~25 files)**
- Sub-batch 1: Layout/container blocks
- Commit: "refactor(blocks): Migrate structural blocks to semantic CSS variables"

**Task 3.6: Batch 5B — Migrate Content Blocks (~30 files)**
- Sub-batch 2: Text, image, quote blocks
- Commit: "refactor(blocks): Migrate content blocks to semantic CSS variables"

**Task 3.7: Batch 5C — Migrate Interactive Blocks (~25 files)**
- Sub-batch 3: Button, form, navigation blocks
- Commit: "refactor(blocks): Migrate interactive blocks to semantic CSS variables"

**Task 3.8: Batch 5D — Migrate Specialized Blocks (~23 files)**
- Sub-batch 4: Table, carousel, custom blocks
- Commit: "refactor(blocks): Migrate specialized blocks to semantic CSS variables"

**Task 3.9: Full Grep Audit**
- After all batches: `grep -r "--wp--preset--" src/`
- Confirm zero old variable references remain
- Document any edge cases found and resolved

### Success Criteria

- ✅ All 126 CSS files migrated
- ✅ Zero `--wp--preset--*` references in CSS files
- ✅ All `npm test:unit` tests pass (1169+)
- ✅ Build succeeds with zero errors/warnings
- ✅ No visual regressions in core 8 pages (preliminary check)

### Blockers

- If `npm test:unit` fails on a batch: Debug and fix before moving to next batch
- If build fails: Check for CSS compilation errors (likely syntax issue in renamed variable)

### Notes

- Commit after each batch for easy rollback if needed
- Run `npm test:unit` after each batch (not at end)
- Keep eye on build performance (should not degrade)
- Document any tokens that couldn't be migrated (exceptions)

---

## Phase 4: Update TypeScript/React Files

**Duration:** Weeks 6–7 (Jan 16–22)  
**Effort:** 4 hours  
**Owner:** Ash Shaw  
**Deliverable:** No hardcoded CSS variable references in React/TS code

### Objectives

- Update any React/TS components that hardcode old variable names
- Ensure all TypeScript types remain consistent
- Validate component tests pass

### Detailed Tasks

**Task 4.1: Grep for Hardcoded Variable References**
- Search for hardcoded `--wp--preset--` in TypeScript/React files
- Also search for old names in inline styles or CSS-in-JS
- Create list of files needing updates

**Task 4.2: Update Component Files**
- Review each file with hardcoded references
- Replace with new semantic variable names
- Confirm component functionality unchanged

**Task 4.3: Update TypeScript Type Definitions**
- If any types reference CSS variable names, update them
- Ensure type tests pass

**Task 4.4: Validate Component Tests**
- Run component-level tests: `npm test:components`
- Confirm all pass with new variable names

**Task 4.5: Commit Phase 4**
- Commit: "refactor(react): Update components to use semantic CSS variables"
- Run: `npm test` (full suite) → all pass

### Success Criteria

- ✅ Zero hardcoded `--wp--preset--*` in React/TS files
- ✅ All component tests pass
- ✅ TypeScript types updated and validated
- ✅ No new linting errors introduced

### Blockers

- If component tests fail: Debug and fix before moving to Phase 5

### Notes

- Phase 4 is Tier 2 (nice-to-have if time permits)
- If Phase 3 takes longer than 20h, Phase 4 can be deferred to after v2.0.0 release
- Low risk phase (should be quick if CSS migration was thorough)

---

## Phase 5: Testing & Validation

**Duration:** Weeks 7–8 (Jan 23–31)  
**Effort:** 8 hours  
**Owner:** Ash Shaw  
**Deliverable:** Full test suite pass + visual regression complete + performance validated

### Objectives

- Comprehensive testing to confirm migration didn't break functionality
- Visual regression testing on 8 core pages
- Performance baseline comparison
- Build validation

### Detailed Tasks

**Task 5.1: Run Full Test Suite**
- Execute: `npm test`
- Confirm all 1169+ tests pass
- Fix any failures discovered
- Document any test coverage gaps

**Task 5.2: Visual Regression Testing (8 Core Pages)**
- Core pages: Homepage, About, Contact, Blog, Single Post, Events, Speaking, Media
- Take screenshots before & after migration (use Playwright or manual check)
- Compare for layout/style differences
- Document any visual regressions found and fix

**Task 5.3: Performance Baseline**
- Measure CSS file sizes before & after
- Build time before & after
- Lighthouse score (if applicable)
- Document baseline metrics in PERFORMANCE-BASELINE.md

**Task 5.4: Build Validation**
- Run: `npm run build`
- Confirm zero errors/warnings
- Check generated CSS for correctness

**Task 5.5: Accessibility Audit**
- Verify WCAG 2.2 AA compliance (colors, contrast, etc.)
- Run axe audit on 8 core pages
- Document any regressions

**Task 5.6: Documentation & Changelog**
- Update CHANGELOG.md with breaking change notice
- Document removal of `--wp--preset--*` aliases
- Create MIGRATION-GUIDE.md for future developers

**Task 5.7: Prepare Release**
- Merge to main (or create release PR)
- Tag v2.0.0
- Update package.json version
- Push to remote

### Success Criteria

- ✅ All 1169+ tests passing
- ✅ Zero build errors/warnings
- ✅ Visual regression testing complete (8 core pages)
- ✅ Performance metrics documented
- ✅ Accessibility audit passed
- ✅ CHANGELOG.md updated with breaking change
- ✅ v2.0.0 tagged and released

### Blockers

- If tests fail: Debug and fix before release
- If visual regression found: Document and fix
- If performance degrades: Optimize and re-test

### Notes

- Phase 5 is Tier 2; can be condensed if Phase 3–4 consume more time
- Minimum viable Phase 5: Run `npm test` + visual check on 3–4 core pages
- Full Phase 5: 8-page visual regression + performance baseline

---

## Tier 1 & Tier 2 Strategy (Solo Execution)

### Tier 1: Critical Path (by Jan 15, 2027)

**Phases 1–3 = ~26 hours**
- ✅ Convention defined
- ✅ Alias layer created
- ✅ All 126 CSS files migrated
- ✅ Full test suite passes
- ✅ Zero old variable references remain

**Benefits:**
- Ready for Spec #005 (Reader Access) launch on Feb 1
- Unblocks any downstream work depending on modern CSS tokens
- Establishes foundation for v2.0.0 release

**Decision:** Commit Tier 1 to main as intermediate milestone (e.g., tag v1.1.0 with deprecation warning)

### Tier 2: Polish & Release (Jan 16–31, as time permits)

**Phases 4–5 = ~12 hours**
- ✅ React/TS components updated
- ✅ Visual regression tested
- ✅ Performance baseline documented
- ✅ CHANGELOG.md updated
- ✅ v2.0.0 released with breaking change notice

**Benefits:**
- Complete migration with full test coverage
- Performance documentation for future reference
- v2.0.0 ready for production

**Decision:** If time allows, complete all 5 phases. Otherwise, defer Phase 4–5 to Feb (post Spec #005 launch).

---

## Dependency Map

```text
Phase 1 (Convention)
  ↓
Phase 2 (Alias Layer) ← depends on Phase 1
  ↓
Phase 3 (CSS Migration) ← depends on Phase 2
  ↓
Phase 4 (React/TS) ← depends on Phase 3
  ↓
Phase 5 (Testing) ← depends on Phase 4
  ↓
v2.0.0 Release
```text

**Critical Path:** Phase 1 → Phase 2 → Phase 3 (Tier 1)  
**Optional Path:** Phase 4 → Phase 5 (Tier 2, if time permits)

---

## Resource Allocation

| Resource | Allocation | Notes |
|----------|-----------|-------|
| **Developer** | Ash Shaw (solo) | Flexible scheduling |
| **Tools** | Grep, Node.js, npm, git | All existing |
| **CI/CD** | GitHub Actions (existing) | No new infrastructure needed |
| **Testing** | Jest (1169+ tests) | Existing test suite |
| **Documentation** | Markdown files in `.github/specs/010/` | No external tools needed |

---

## Risk Mitigation

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Phase 3 takes >20h | Medium | Pushes Phase 4–5 past Jan 31 | Pre-define batch sizes; commit after each batch |
| Test failures discovered late | Low | Delay release | Run `npm test` after each batch, not at end |
| Visual regressions on many pages | Low | Extends Phase 5 | Test 8 core pages only (minimum viable) |
| Build performance degrades | Low | Needs optimization | Measure before/after; profile if regression detected |
| External dependencies break | Very Low | Unexpected work | No external consumers; self-contained project |

---

## Timeline Summary

```text
Week 1 (Dec 10–15):   Phase 1 (2h)
Week 2 (Dec 16–22):   Phase 2 (4h)
Weeks 3–6 (Dec 23–Jan 15): Phase 3 (20h) ← TIER 1 DEADLINE
Weeks 6–7 (Jan 16–22):     Phase 4 (4h)  ← TIER 2
Weeks 7–8 (Jan 23–31):     Phase 5 (8h)  ← TIER 2
Week 8+ (Feb 1+):     Release v2.0.0 + Post-release validation
```text

**Milestones:**
- ✅ Dec 15: Phase 1 complete
- ✅ Dec 22: Phase 2 complete (alias layer ready)
- ✅ Jan 15: Phase 3 complete (all 126 CSS files migrated) — **TIER 1 LOCK**
- 🎯 Jan 31: Phases 4–5 complete (if time permits) — **TIER 2 TARGET**
- 🎯 Feb 1: v2.0.0 released to main

---

## Next Steps

✅ **Plan created and locked**  
→ Ready for `/speckit-tasks` to generate detailed task list  
→ Ready to create feature branch: `feat/spec-010-css-token-modernization`

---

**Plan Status:** ✅ Ready for Execution  
**Last Updated:** 2026-12-09  
Generated by Claude Haiku 4.5  
Session: https://claude.ai/code/session_01CADHZi8Fhx1YZMN9BVjeD6
