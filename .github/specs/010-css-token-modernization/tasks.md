# Specification 010 — Actionable Tasks

**Total Tasks:** 41  
**Effort:** ~38 hours  
**Timeline:** Dec 10, 2026 — Jan 31, 2027  
**Owner:** Ash Shaw (solo, flexible scheduling)  
**Status:** 📋 Ready to Execute

---

## Task Tracking

**How to Use:**
- Copy a task number and use it in commit messages: `[010-T1.1]`
- Mark complete when finished: change `[ ]` to `[x]`
- Track progress weekly

---

## Phase 1: Define New Token Naming Convention

**Duration:** Week 1 (Dec 10–15) | **Effort:** 2h | **Status:** 📋 Planned

### Task 1.1: Audit Current CSS Variables
**Effort:** 30min | **Priority:** HIGH  
**Description:** Identify all current CSS variables and their counts by category

```bash
# Commands
grep -r "^--" src/styles/ | grep -v node_modules | wc -l
grep -r "--wp--preset--color" src/ | wc -l
grep -r "--wp--preset--spacing" src/ | wc -l
# ... etc for other categories
```text

**Acceptance:**
- [ ] Total variable count documented
- [ ] Count by category (colors, spacing, typography, etc.)
- [ ] Any edge cases or special tokens noted
- [ ] Results saved to `010-VARIABLE-AUDIT.txt`

**Related Issue:** #766

---

### Task 1.2: Document Color Naming Convention
**Effort:** 20min | **Priority:** HIGH  
**Description:** Define and document semantic color naming

**Deliverable:** Section in `NAMING-CONVENTION.md`

**Acceptance:**
- [ ] Color naming pattern documented (`--color-{name}`)
- [ ] Examples for primary, secondary, accent colors
- [ ] Grayscale naming convention (e.g., `--color-gray-50`, `--color-gray-900`)
- [ ] Special colors (neon, brand, error, warning, success) documented
- [ ] Reviewed for consistency with Tailwind/shadcn conventions

---

### Task 1.3: Document Spacing Naming Convention
**Effort:** 20min | **Priority:** HIGH  
**Description:** Define and document semantic spacing naming

**Deliverable:** Section in `NAMING-CONVENTION.md`

**Acceptance:**
- [ ] Spacing naming pattern documented (`--spacing-{size}`)
- [ ] All sizes listed: xs, sm, md, lg, xl, 2xl (if used)
- [ ] Pixel/rem values specified for each size
- [ ] Examples in SCSS/CSS provided

---

### Task 1.4: Document Typography Naming Convention
**Effort:** 20min | **Priority:** HIGH  
**Description:** Define and document semantic typography naming

**Deliverable:** Section in `NAMING-CONVENTION.md`

**Acceptance:**
- [ ] Font family naming pattern documented (`--font-{type}`)
- [ ] Font size naming pattern documented (`--font-size-{size}`)
- [ ] Line height naming pattern documented (`--line-height-{height}`)
- [ ] Weight naming pattern documented (if used)
- [ ] Examples for headings, body, captions documented

---

### Task 1.5: Document Effects Naming Convention
**Effort:** 20min | **Priority:** HIGH  
**Description:** Define and document shadows, radius, gradients, z-index naming

**Deliverable:** Section in `NAMING-CONVENTION.md`

**Acceptance:**
- [ ] Shadow naming pattern documented (`--shadow-{type}`)
- [ ] Radius naming pattern documented (`--radius-{size}`)
- [ ] Gradient naming pattern documented (`--gradient-{name}`)
- [ ] Z-index naming pattern documented (`--z-{layer}`)
- [ ] Examples for each category provided

---

### Task 1.6: Create Old → New Mapping Table
**Effort:** 30min | **Priority:** HIGH  
**Description:** Document all variable renames in a reference table

**Deliverable:** `MAPPING-TABLE.md`

**Format:**
```markdown
| Old Name | New Name | Category | Notes |
|----------|----------|----------|-------|
| --wp--preset--color--neon-pink | --color-neon-pink | Colors | Primary accent |
| ... | ... | ... | ... |
```text

**Acceptance:**
- [ ] All colors mapped
- [ ] All spacing values mapped
- [ ] All typography tokens mapped
- [ ] All effects (shadows, radius, gradients, z-index) mapped
- [ ] No orphaned old variables
- [ ] No duplicate new names

---

### Task 1.7: Draft Migration Guide
**Effort:** 30min | **Priority:** MEDIUM  
**Description:** Create developer guide for using new variables

**Deliverable:** `MIGRATION-GUIDE.md`

**Sections:**
- Quick-start: Use new names instead of old
- FAQ: Why the change? Timeline?
- Code examples: Before & after
- Troubleshooting: Common issues

**Acceptance:**
- [ ] Guide addresses common use cases
- [ ] Before/after code examples clear
- [ ] Timeline explained (Tier 1 by Jan 15, Tier 2 by Jan 31)
- [ ] v2.0.0 breaking change notice included
- [ ] Reviewed for clarity

---

### Task 1.8: Commit Phase 1 Deliverables
**Effort:** 15min | **Priority:** HIGH  
**Description:** Commit all Phase 1 documentation

**Commands:**
```bash
git add .github/specs/010-css-token-modernization/NAMING-CONVENTION.md
git add .github/specs/010-css-token-modernization/MAPPING-TABLE.md
git add .github/specs/010-css-token-modernization/MIGRATION-GUIDE.md
git add .github/specs/010-css-token-modernization/010-VARIABLE-AUDIT.txt
git commit -m "[010-T1.8] feat(spec-010): Define CSS token naming convention & migration guide

- Document semantic naming for colors, spacing, typography, effects
- Create mapping table (old --wp--preset-- to new names)
- Draft migration guide for developers
- Audit existing variables: XX total, YY categories

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZi8Fhx1YZMN9BVjeD6"
```text

**Acceptance:**
- [ ] All Phase 1 files committed
- [ ] Commit message clear and descriptive
- [ ] No build errors

---

## Phase 2: Create Mapping & Migration Path

**Duration:** Week 2 (Dec 16–22) | **Effort:** 4h | **Status:** 📋 Planned

### Task 2.1: Review Current `_globals.scss`
**Effort:** 30min | **Priority:** HIGH  
**Description:** Understand current variable structure and organization

**Commands:**
```bash
wc -l src/styles/_globals.scss
grep -c "^--wp--preset--" src/styles/_globals.scss
head -50 src/styles/_globals.scss  # Review structure
```text

**Acceptance:**
- [ ] Current file structure understood
- [ ] All old variable names identified
- [ ] No surprises or edge cases found
- [ ] Notes documented

---

### Task 2.2: Add New Semantic Variables to `_globals.scss`
**Effort:** 1h 30min | **Priority:** HIGH  
**Description:** Insert all new semantic CSS variables

**Structure (organize by category):**
```scss
/* ========== COLORS ========== */
--color-neon-pink: #FF1493;
--color-gray-50: #F9FAFB;
/* ... etc */

/* ========== SPACING ========== */
--spacing-xs: 0.25rem;
--spacing-sm: 0.5rem;
/* ... etc */

/* ========== TYPOGRAPHY ========== */
--font-heading: 'Space Grotesk', sans-serif;
--font-body: 'Inter', sans-serif;
/* ... etc */

/* ========== EFFECTS ========== */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--radius-md: 0.375rem;
/* ... etc */
```text

**Acceptance:**
- [ ] All new variables added
- [ ] Organized by category
- [ ] Values match old `--wp--preset--*` values
- [ ] No duplicates
- [ ] File is valid SCSS (compiles without errors)

---

### Task 2.3: Create Alias Layer
**Effort:** 1h | **Priority:** HIGH  
**Description:** Map all old names to new names (backward compatibility)

**Pattern:**
```scss
/* Aliases for backward compatibility (deprecated in v2.0.0) */
--wp--preset--color--neon-pink: var(--color-neon-pink);
--wp--preset--spacing--md: var(--spacing-md);
/* ... etc */
```text

**Acceptance:**
- [ ] 100% of old variables aliased
- [ ] All aliases use `var()` reference to new names
- [ ] No hardcoded values in aliases
- [ ] File compiles without errors
- [ ] Alias section clearly marked as deprecated

---

### Task 2.4: Validate Alias Coverage
**Effort:** 30min | **Priority:** HIGH  
**Description:** Confirm no orphaned old variables

**Commands:**
```bash
# Generate list of all old variables from original _globals.scss
grep "^--wp--preset--" src/styles/_globals.scss | cut -d: -f1 | sort > old-vars.txt

# Check if each is in aliases
while IFS= read -r var; do
  grep -q "$var:" src/styles/_globals.scss || echo "MISSING: $var"
done < old-vars.txt
```text

**Acceptance:**
- [ ] All old variables have aliases
- [ ] No orphaned variables found
- [ ] Zero missing aliases
- [ ] Report generated: `010-ALIAS-COVERAGE.txt`

---

### Task 2.5: Create Fallback Strategy Document
**Effort:** 30min | **Priority:** MEDIUM  
**Description:** Document what to do if migration fails

**Deliverable:** `ROLLBACK-STRATEGY.md`

**Sections:**
- When to rollback
- Rollback steps (git reset, revert PR, etc.)
- How to communicate rollback
- Next steps after rollback

**Acceptance:**
- [ ] Clear rollback procedure documented
- [ ] Git commands provided
- [ ] Timeline for assessment (how long to decide to rollback)
- [ ] Communication plan included

---

### Task 2.6: Commit Phase 2 Deliverables
**Effort:** 15min | **Priority:** HIGH  
**Description:** Commit updated `_globals.scss` with new variables and aliases

**Commands:**
```bash
git add src/styles/_globals.scss
git add .github/specs/010-css-token-modernization/ROLLBACK-STRATEGY.md
git commit -m "[010-T2.6] feat(spec-010): Add semantic CSS variables & alias layer

- Define all new semantic variables (colors, spacing, typography, effects)
- Create backward-compatible alias layer (old --wp--preset-- names)
- Alias coverage: 100% (XXX old variables mapped)
- Fallback strategy documented

Variables: YY new, ZZ aliases
CSS compiles: ✓

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZi8Fhx1YZMN9BVjeD6"
```text

**Acceptance:**
- [ ] `_globals.scss` updated and committed
- [ ] All new variables present
- [ ] All aliases present
- [ ] CSS builds without errors
- [ ] `npm test` still passes

---

## Phase 3: Update CSS Files (Batched)

**Duration:** Weeks 3–6 (Dec 23 — Jan 15) | **Effort:** 20h | **Status:** 📋 Planned

**Strategy:** 5 batches, test after each, commit after each

### Batch 1: tokens/ Directory (5 files, ~1–2h)

#### Task 3.1.1: Audit tokens/ Files
**Effort:** 15min | **Priority:** HIGH  
**Description:** List all 5 files and old variable references

**Commands:**
```bash
find src/styles/tokens/ -name "*.scss" -o -name "*.css" | wc -l
grep -r "--wp--preset--" src/styles/tokens/ | wc -l
grep -r "--wp--preset--" src/styles/tokens/
```text

**Acceptance:**
- [ ] 5 files identified
- [ ] Old variable count: X
- [ ] File list: `010-BATCH1-FILES.txt`

---

#### Task 3.1.2: Migrate tokens/ Files
**Effort:** 1h | **Priority:** HIGH  
**Description:** Replace old variable names in all 5 files

**Commands (example):**
```bash
# For each file, replace old names with new
sed -i 's/--wp--preset--color--neon-pink/--color-neon-pink/g' src/styles/tokens/colors.scss
sed -i 's/--wp--preset--spacing--/--spacing-/g' src/styles/tokens/spacing.scss
# ... etc
```text

**Acceptance:**
- [ ] All 5 files updated
- [ ] Zero old variable references in tokens/
- [ ] CSS compiles without errors
- [ ] Variables referenced correctly in `_globals.scss`

---

#### Task 3.1.3: Run Tests (Batch 1)
**Effort:** 15min | **Priority:** HIGH  
**Description:** Validate no regressions in Batch 1

**Commands:**
```bash
npm test:unit
npm run build
```text

**Acceptance:**
- [ ] All 1169+ tests pass
- [ ] Build succeeds with zero errors/warnings
- [ ] No new console warnings

---

#### Task 3.1.4: Commit Batch 1
**Effort:** 15min | **Priority:** HIGH  
**Description:** Commit tokens/ migration

**Commands:**
```bash
git add src/styles/tokens/
git commit -m "[010-T3.1.4] refactor(tokens): Migrate to semantic CSS variable naming

Batch 1 (tokens/): 5 files updated
- XX old variable references replaced
- YY new semantic variables in use
- All tests passing ✓
- Build succeeds ✓

Files: colors.scss, spacing.scss, typography.scss, effects.scss, gradients.scss

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZi8Fhx1YZMN9BVjeD6"
```text

**Acceptance:**
- [ ] Batch 1 committed
- [ ] Tests passing after commit
- [ ] Build clean

---

### Batch 2: effects/ Directory (2 files, ~1h)

#### Task 3.2.1: Migrate effects/ Files
**Effort:** 45min | **Priority:** HIGH  
**Description:** Update 2 files in effects/

**Acceptance:**
- [ ] 2 files updated
- [ ] Zero old variable references
- [ ] All tests pass
- [ ] Build succeeds

#### Task 3.2.2: Commit Batch 2
**Effort:** 15min | **Priority:** HIGH  
**Description:** Commit effects/ migration

**Acceptance:**
- [ ] Batch 2 committed
- [ ] Tests green

---

### Batch 3: components/ Directory (7 files, ~2–3h)

#### Task 3.3.1: Migrate components/ Files
**Effort:** 2h | **Priority:** HIGH  
**Description:** Update 7 component CSS files

**Acceptance:**
- [ ] 7 files updated
- [ ] Zero old variable references in components/
- [ ] Component tests pass
- [ ] Build succeeds

#### Task 3.3.2: Commit Batch 3
**Effort:** 15min | **Priority:** HIGH  
**Description:** Commit components/ migration

**Acceptance:**
- [ ] Batch 3 committed
- [ ] All tests pass

---

### Batch 4: themes/ Directory (4 files, ~1–2h)

#### Task 3.4.1: Migrate themes/ Files
**Effort:** 1h 30min | **Priority:** HIGH  
**Description:** Update 4 theme files

**Note:** Validate theme switching still works

**Acceptance:**
- [ ] 4 files updated
- [ ] Zero old variable references in themes/
- [ ] Theme switching functional
- [ ] Build succeeds

#### Task 3.4.2: Commit Batch 4
**Effort:** 15min | **Priority:** HIGH  
**Description:** Commit themes/ migration

**Acceptance:**
- [ ] Batch 4 committed
- [ ] Tests pass

---

### Batch 5: blocks/ Directory (103 files, ~12–15h)

**Strategy:** Split into 4 sub-batches

#### Task 3.5.1: Migrate Structural Blocks (~25 files)
**Effort:** 3h | **Priority:** HIGH  
**Description:** Update layout, container, section blocks

**Files:** Blocks with structural purpose (layout, container, section, row, column, etc.)

**Acceptance:**
- [ ] ~25 files updated
- [ ] All structural blocks using new variables
- [ ] Zero old references
- [ ] Tests pass
- [ ] Build succeeds

#### Task 3.5.2: Commit Structural Blocks
**Effort:** 15min | **Priority:** HIGH  

**Acceptance:**
- [ ] Sub-batch 1 committed

#### Task 3.5.3: Migrate Content Blocks (~30 files)
**Effort:** 4h | **Priority:** HIGH  
**Description:** Update text, image, quote, heading blocks

**Acceptance:**
- [ ] ~30 files updated
- [ ] Tests pass
- [ ] Build succeeds

#### Task 3.5.4: Commit Content Blocks
**Effort:** 15min | **Priority:** HIGH  

#### Task 3.5.5: Migrate Interactive Blocks (~25 files)
**Effort:** 3h | **Priority:** HIGH  
**Description:** Update button, form, navigation, menu blocks

**Acceptance:**
- [ ] ~25 files updated
- [ ] Tests pass
- [ ] Build succeeds

#### Task 3.5.6: Commit Interactive Blocks
**Effort:** 15min | **Priority:** HIGH  

#### Task 3.5.7: Migrate Specialized Blocks (~23 files)
**Effort:** 3h | **Priority:** HIGH  
**Description:** Update table, carousel, gallery, custom blocks

**Acceptance:**
- [ ] ~23 files updated
- [ ] Tests pass
- [ ] Build succeeds

#### Task 3.5.8: Commit Specialized Blocks
**Effort:** 15min | **Priority:** HIGH  

---

### Task 3.6: Full Grep Audit (All 126 Files)
**Effort:** 30min | **Priority:** HIGH  
**Description:** Confirm zero old variable references remain

**Commands:**
```bash
grep -r "--wp--preset--" src/styles/ 2>/dev/null | grep -v node_modules
# Should return NOTHING (zero matches)
```text

**Acceptance:**
- [ ] Zero matches found
- [ ] Report: `010-GREP-AUDIT-FINAL.txt` (empty or "No matches")
- [ ] All 126 files validated

---

### Task 3.7: Final Phase 3 Test Run
**Effort:** 30min | **Priority:** HIGH  
**Description:** Full test suite + build validation

**Commands:**
```bash
npm test  # All 1169+ tests
npm run build  # Production build
```text

**Acceptance:**
- [ ] All tests passing
- [ ] Build succeeds with zero errors/warnings
- [ ] No new console warnings

---

**Phase 3 Checkpoint:**  
✅ All 126 CSS files migrated  
✅ All tests passing  
✅ Build validates  
✅ Zero old variable references  
✅ **TIER 1 COMPLETE** (by Jan 15)

---

## Phase 4: Update TypeScript/React Files

**Duration:** Weeks 6–7 (Jan 16–22) | **Effort:** 4h | **Status:** 📋 Planned (TIER 2)

### Task 4.1: Search for Hardcoded References
**Effort:** 30min | **Priority:** HIGH  
**Description:** Find all hardcoded old variable names in React/TS files

**Commands:**
```bash
grep -r "--wp--preset--" src/ --include="*.tsx" --include="*.ts" --include="*.jsx" --include="*.js"
grep -r "wp--preset" src/ --include="*.tsx" --include="*.ts"
```text

**Acceptance:**
- [ ] All hardcoded references identified
- [ ] List created: `010-HARDCODED-REFS.txt`
- [ ] File count: X files need updates

---

### Task 4.2: Update Component Files
**Effort:** 2h | **Priority:** HIGH  
**Description:** Replace hardcoded references in React/TS files

**Example:**
```tsx
// Before
const styles = {
  color: 'var(--wp--preset--color--neon-pink)'
};

// After
const styles = {
  color: 'var(--color-neon-pink)'
};
```text

**Acceptance:**
- [ ] All hardcoded references updated
- [ ] Zero old variable names in React/TS code
- [ ] Component tests pass
- [ ] Build succeeds

---

### Task 4.3: Update TypeScript Types
**Effort:** 1h | **Priority:** MEDIUM  
**Description:** Update any type definitions referencing CSS variables

**Acceptance:**
- [ ] Type definitions updated
- [ ] TypeScript compiles without errors
- [ ] No new type warnings

---

### Task 4.4: Run Component Tests
**Effort:** 30min | **Priority:** HIGH  
**Description:** Validate all component tests pass

**Commands:**
```bash
npm test  # Full suite
npm run build  # Production build
```text

**Acceptance:**
- [ ] All tests passing
- [ ] Build succeeds
- [ ] No new warnings

---

### Task 4.5: Commit Phase 4
**Effort:** 15min | **Priority:** HIGH  
**Description:** Commit React/TS updates

**Acceptance:**
- [ ] Phase 4 committed
- [ ] Tests passing after commit

---

## Phase 5: Testing & Validation

**Duration:** Weeks 7–8 (Jan 23–31) | **Effort:** 8h | **Status:** 📋 Planned (TIER 2)

### Task 5.1: Run Full Test Suite
**Effort:** 1h | **Priority:** HIGH  
**Description:** Execute complete test suite and document results

**Commands:**
```bash
npm test 2>&1 | tee 010-TEST-RESULTS.txt
```text

**Acceptance:**
- [ ] All 1169+ tests passing
- [ ] Test results logged to `010-TEST-RESULTS.txt`
- [ ] Any failures documented and fixed before proceeding
- [ ] Coverage metrics noted

---

### Task 5.2: Visual Regression Testing (Homepage)
**Effort:** 1h | **Priority:** HIGH  
**Description:** Test homepage appearance after migration

**Method:**
- Take screenshot before migration (reference)
- Take screenshot after migration (current)
- Compare for visual regressions
- Document findings

**Tools:** Playwright, manual screenshot comparison, or Chromatic

**Acceptance:**
- [ ] Homepage visual tested
- [ ] Before/after screenshots documented
- [ ] Zero unexpected visual changes
- [ ] Any expected changes noted

---

### Task 5.3: Visual Regression Testing (About Page)
**Effort:** 30min | **Priority:** HIGH  
**Description:** Test about page appearance

**Acceptance:**
- [ ] About page visual tested
- [ ] Screenshots compared
- [ ] Zero visual regressions

---

### Task 5.4: Visual Regression Testing (Blog)
**Effort:** 30min | **Priority:** HIGH  
**Description:** Test blog index and single post pages

**Acceptance:**
- [ ] Blog pages tested
- [ ] Screenshots compared
- [ ] Zero visual regressions

---

### Task 5.5: Visual Regression Testing (Remaining Pages)
**Effort:** 1h | **Priority:** HIGH  
**Description:** Test contact, events, speaking, media pages

**Acceptance:**
- [ ] 5 remaining core pages tested
- [ ] All screenshots documented
- [ ] Zero visual regressions

---

### Task 5.6: Performance Baseline
**Effort:** 1h | **Priority:** MEDIUM  
**Description:** Measure CSS performance before & after

**Metrics:**
- CSS file size (minified)
- Build time
- Lighthouse score (if applicable)

**Commands:**
```bash
du -sh src/styles/
npm run build --time  # Build timing
wc -l src/styles/_globals.scss  # Variable count
```text

**Acceptance:**
- [ ] CSS file size measured
- [ ] Build time measured
- [ ] Lighthouse score (if applicable)
- [ ] Baseline saved to `010-PERFORMANCE-BASELINE.md`
- [ ] No unexpected degradation

---

### Task 5.7: Accessibility Audit
**Effort:** 1h | **Priority:** MEDIUM  
**Description:** Validate WCAG 2.2 AA compliance

**Tools:** axe DevTools, Lighthouse, manual audit

**Checks:**
- Color contrast (6:1+ for normal text, 4.5:1+ for headings)
- No color-only indicators (icons, text also needed)
- Keyboard navigation still works

**Acceptance:**
- [ ] No new accessibility issues introduced
- [ ] All 8 core pages pass axe audit
- [ ] Color contrast validated

---

### Task 5.8: Documentation & Changelog
**Effort:** 1h | **Priority:** HIGH  
**Description:** Update changelog and documentation

**Files to update:**
- `CHANGELOG.md` — Add breaking change notice for v2.0.0
- `README.md` — Link to migration guide if applicable
- Release notes — Explain reason for change

**Example CHANGELOG entry:**
```markdown
## v2.0.0 (2027-02-01) - BREAKING

### Changed
- **BREAKING:** Remove WordPress-aligned CSS prefixes (`--wp--preset--*`)
  - All CSS custom properties now use semantic naming
  - Examples: `--color-neon-pink`, `--spacing-md`, `--font-heading`
  - Migration guide: See [MIGRATION-GUIDE.md](./github/specs/010-css-token-modernization/MIGRATION-GUIDE.md)
  - Aliases provided in v1.1.0 for gradual adoption

### Migration Path
1. Update your CSS to use new semantic variable names
2. See `--color-*`, `--spacing-*`, `--font-*`, `--shadow-*`, `--radius-*`, `--z-*`, `--gradient-*`
3. All functionality identical; only naming changed
```text

**Acceptance:**
- [ ] CHANGELOG.md updated with breaking change
- [ ] Migration guide linked in release notes
- [ ] Reason for change explained
- [ ] v2.0.0 version in package.json

---

### Task 5.9: Build Validation & Performance Check
**Effort:** 30min | **Priority:** HIGH  
**Description:** Final production build validation

**Commands:**
```bash
npm run build
npm run build:analyze  # (if available)
du -sh dist/  # Final bundle size
```text

**Acceptance:**
- [ ] Production build succeeds
- [ ] Zero build errors/warnings
- [ ] Bundle size same or smaller than before
- [ ] No unexpected optimization issues

---

### Task 5.10: Create Release Tag
**Effort:** 30min | **Priority:** HIGH  
**Description:** Tag v2.0.0 and prepare for release

**Commands:**
```bash
git tag -a v2.0.0 -m "Release v2.0.0: Remove WordPress CSS prefixes, modernize token system

BREAKING CHANGE: Old --wp--preset--* variable names removed.
See MIGRATION-GUIDE.md for upgrade path.

Semantic naming: --color-*, --spacing-*, --font-*, etc.
All functionality identical; only naming changed.
"
git push origin v2.0.0
```text

**Acceptance:**
- [ ] v2.0.0 tag created
- [ ] Tag pushed to remote
- [ ] GitHub Release created with changelog
- [ ] Release notes include migration guide link

---

**Phase 5 Checkpoint:**  
✅ All tests passing  
✅ Visual regression complete (8 pages)  
✅ Performance baseline documented  
✅ CHANGELOG.md updated  
✅ v2.0.0 tagged and released

---

## Post-Release Tasks

### Task 6.1: Merge to Main
**Effort:** 15min | **Priority:** HIGH  
**Description:** Merge feature branch to main

**Commands:**
```bash
git checkout main
git pull origin main
git merge feat/spec-010-css-token-modernization --no-ff -m "Merge spec-010: CSS token modernization (v2.0.0)"
git push origin main
```text

**Acceptance:**
- [ ] Branch merged to main
- [ ] CI passes on main
- [ ] v2.0.0 tag on main

---

### Task 6.2: Close Issue #766
**Effort:** 5min | **Priority:** HIGH  
**Description:** Close GitHub issue with summary comment

**Comment template:**
```markdown
✅ Spec 010 complete! All deliverables shipped:

**What Changed:**
- Removed verbose --wp--preset--* variable names
- Implemented semantic CSS variable naming (--color-*, --spacing-*, etc.)
- All 126 CSS files migrated
- v2.0.0 released with breaking change

**Timeline:**
- Phase 1: Convention (Dec 15) ✅
- Phase 2: Alias layer (Dec 22) ✅
- Phase 3: CSS migration (Jan 15) ✅
- Phase 4–5: Testing & release (Jan 31) ✅

**Documentation:**
- [NAMING-CONVENTION.md](.github/specs/010-css-token-modernization/NAMING-CONVENTION.md)
- [MIGRATION-GUIDE.md](.github/specs/010-css-token-modernization/MIGRATION-GUIDE.md)
- [Changelog](./CHANGELOG.md#v200-2027-02-01---breaking)

**Migration Path:** See [MIGRATION-GUIDE.md](.github/specs/010-css-token-modernization/MIGRATION-GUIDE.md) for upgrade instructions.
```text

**Acceptance:**
- [ ] Issue closed
- [ ] Summary comment posted
- [ ] Linked to v2.0.0 release

---

## Task Summary by Priority

### HIGH Priority (Must Complete)
- All Phase 1 tasks (define convention)
- All Phase 2 tasks (alias layer)
- All Phase 3 tasks (CSS migration)
- All Phase 5 core tasks (tests, visual regression, build validation)
- Merge & release

**Total:** ~30 tasks, ~32 hours

### MEDIUM Priority (Should Complete if Time)
- Phase 4 (React/TS updates)
- Performance baseline documentation
- Accessibility audit

**Total:** ~8 tasks, ~6 hours

### LOW Priority (Nice-to-Have)
- Detailed performance analysis
- Extended visual regression (>8 pages)
- Performance optimization

---

## Weekly Tracking Template

```text
Week of Dec 10:
- [ ] T1.1: Audit variables
- [ ] T1.2: Color naming
- [ ] T1.3: Spacing naming
- [ ] T1.4: Typography naming
- [ ] T1.5: Effects naming
- [ ] T1.6: Mapping table
- [ ] T1.7: Migration guide
- [ ] T1.8: Commit Phase 1
Status: ___/8 complete

Week of Dec 16:
- [ ] T2.1–2.6: Create alias layer
Status: ___/6 complete

Weeks of Dec 23, Dec 30, Jan 6, Jan 13:
- [ ] T3.1–3.6: Migrate 126 CSS files (batched)
Status: ___/5 batches complete

Week of Jan 20:
- [ ] T4.1–4.5: Update React/TS files
Status: ___/5 complete

Week of Jan 27:
- [ ] T5.1–5.10: Testing & release
Status: ___/10 complete
```text

---

## Notes

- **Flexible Scheduling:** Complete tasks at your own pace; no daily standups
- **Weekly Check-In:** Friday self-review against plan
- **Commit After Each Batch:** Easy to rollback if issues found
- **Testing Cadence:** Run `npm test` after each Phase 3 batch, not just at end
- **Blockers:** Document any issues found (use GitHub discussions if needed)

---

**Task List Status:** ✅ Ready to Execute  
**Total Tasks:** 41  
**Est. Time:** ~38 hours  
**Timeline:** Dec 10 — Jan 31, 2027

Generated by Claude Haiku 4.5  
Session: https://claude.ai/code/session_01CADHZi8Fhx1YZMN9BVjeD6
