# Specification 010 — Phase 5 Execution Plan

**Status:** 🚀 Ready to Execute  
**Status:** 🚀 Ready to Execute
**Branch:** `feat/spec-010-phase-5`
**Timeline:** Dec 9, 2026 — Jan 31, 2027
**Owner:** Ash Shaw (solo, flexible)

---

## Overview

Phase 5 validates the complete CSS token modernization through testing, visual regression, performance measurement, and final release. This phase confirms zero regressions and production readiness.

**Deliverables:**
- ✅ Full test suite validation (1,690+ tests)
- ✅ Visual regression testing (8+ key pages)
- ✅ Performance baseline documented
- ✅ Accessibility audit (WCAG 2.2 AA)
- ✅ v2.0.0 release tag
- ✅ Merge to main & close issue #766

---

## Phase 4 → Phase 5 Handoff

**Completed in Phase 4:**
- 8 React/TypeScript component files updated
- 38 hardcoded CSS variable references migrated
- PR #788 merged to main (commit: 58432f45)
- All CI checks passing on main

**Phase 5 Starting Point:**
```bash
Branch: feat/spec-010-phase-5
Base: origin/main (includes Phase 4 work)
Commits: Ready to add testing & validation
```text
```
```text

## Execution Checklist

### Task 5.1: Full Test Suite Validation

**Effort:** 1h | **Priority:** HIGH

```bash
```
```text
```
**Acceptance:**
- [ ] All 1,690+ tests passing
- [ ] Zero new failures
- [ ] Test results logged
- [ ] Any failures fixed before proceeding

**Expected Result:** ✅ All green

---

### Task 5.2: Build Validation

**Effort:** 30min | **Priority:** HIGH

```bash
npm run build
du -sh dist/
wc -l src/styles/_globals.scss
```text
```
```text
- [ ] Production build succeeds
- [ ] Zero build errors/warnings
- [ ] Bundle size documented
- [ ] No unexpected size growth

**Expected Result:** ✅ Build clean, same or smaller

---

### Task 5.3: Visual Regression Testing

**Method:** Playwright screenshots + manual comparison

**Pages to Test:**
1. Homepage
2. About page
3. Blog index
4. Single blog post
5. Contact page
6. Events page
7. Speaking page
8. Media/Portfolio page

**Effort:** 3–4h total

**Commands:**

**Option A: Playwright functional tests (non-visual)**
```bash
```
```text
```

**Option B: Manual visual baseline comparison (recommended)**
```bash
# Navigate to each of these 8 pages in browser:
# 1. Homepage
# 2. About page
# 3. Contact page
# 4. Journal
# 5. The Book page
# 6. Read the Draft page
# 7. Newsletter signup
# 8. E-book reader

# For each page:
# - Take screenshot at desktop (1440px), tablet (768px), mobile (375px)
# - Compare visually against pre-migration baseline
# - Document any CSS-related visual changes
```text
```
```text
- [ ] Functional test passes (Option A) or visual comparison complete (Option B)
- [ ] Compared against baseline (pre-migration state)
- [ ] Zero unexpected visual changes
- [ ] Any expected changes documented

**Expected Result:** ✅ All pages render identically

---

### Task 5.4: Performance Baseline

**Effort:** 1h | **Priority:** MEDIUM

```bash
```
du -sh src/styles/

# CSS size (built, in assets)
find dist/assets -name "*.css" -exec du -sh {} +

# Build time
time npm run build

# Variable count (from source, accounts for indentation and both token files)
echo "Color tokens:" && grep -e "--color-" src/styles/_globals.scss src/styles/_design-tokens.scss | grep -v "^[[:space:]]*/" | wc -l
echo "Spacing tokens:" && grep -e "--spacing-" src/styles/_globals.scss src/styles/_design-tokens.scss | grep -v "^[[:space:]]*/" | wc -l
echo "Font tokens:" && grep -e "--font-" src/styles/_globals.scss src/styles/_design-tokens.scss | grep -v "^[[:space:]]*/" | wc -l

# File sizes (built)
ls -lh dist/assets/*.css
```text
```
**Document in:** `010-PERFORMANCE-BASELINE.md`

**Acceptance:**
- [ ] CSS size measured (source & minified)
- [ ] Build time measured
- [ ] Variable count by category documented
- [ ] No unexpected size/time regression

**Expected Result:** ✅ Same or improved

---

### Task 5.5: Accessibility Audit

**Effort:** 1h | **Priority:** MEDIUM

**Manual Checks:**
- Color contrast (6:1+ for body text, 4.5:1+ for headings)
- No color-only indicators
- Keyboard navigation works
- Screen reader announces elements correctly

**Tools:**
- Axe DevTools browser extension
- Lighthouse (Chrome DevTools)
- Manual keyboard testing

**Acceptance:**
- [ ] No new accessibility issues
- [ ] 8 core pages pass axe audit
- [ ] Color contrast meets WCAG AA
- [ ] Keyboard navigation functional

**Expected Result:** ✅ WCAG 2.2 AA compliant

---

### Task 5.6: Create Final Grep Audit

**Effort:** 15min | **Priority:** HIGH

**Compatibility Strategy:** Specification 010 uses a backward-compatible alias layer where old `--wp--preset--*` names are defined as aliases pointing to new semantic tokens (e.g., `--wp--preset--color--neon-pink: var(--color-neon-pink)`). These aliases allow existing code to work unchanged while encouraging migration to semantic names.
**Compatibility Strategy:*_ Specification 010 uses a backward-compatible alias layer where old `--wp--preset--_` names are defined as aliases pointing to new semantic tokens (e.g., `--wp--preset--color--neon-pink: var(--color-neon-pink)`). These aliases allow existing code to work unchanged while encouraging migration to semantic names.
*_Compatibility Strategy:__ Specification 010 uses a backward-compatible alias layer where old `--wp--preset--_` names are defined as aliases pointing to new semantic tokens (e.g., `--wp--preset--color--neon-pink: var(--color-neon-pink)`). These aliases allow existing code to work unchanged while encouraging migration to semantic names.
# Confirm zero active component usage of old variable names
# (Aliases are OK; active usage in source code must be zero)
grep -r -e "--wp--preset--" src/ 2>/dev/null | grep -v "node_modules" | grep -v "_design-tokens.scss" | grep -v "_globals.scss" | wc -l
# Should output: 0 (aliases in token files are excluded; component usage is zero)

# Document in: 010-FINAL-GREP-AUDIT.txt
grep -r -e "--wp--preset--" src/ 2>/dev/null | grep -v "node_modules" | grep -v "_design-tokens.scss" | grep -v "_globals.scss" > .github/specs/010-css-token-modernization/010-FINAL-GREP-AUDIT.txt
# Should be empty (no active component usage)
```text
```
```text
- [ ] Zero active component usage found
- [ ] Report generated
- [ ] Logged in Phase 5 deliverables
- [ ] Backward-compatible aliases in _design-tokens.scss verified present

**Expected Result:** ✅ Zero active component usage of old variables; aliases in place for compatibility

---

### Task 5.7: Update CHANGELOG.md

**Effort:** 30min | **Priority:** HIGH

**Add entry for v2.0.0:**

```markdown
```

### BREAKING CHANGES
- **Removed:** Old WordPress-aligned CSS variable names (`--wp--preset--*`)
- **Removed:*_ Old WordPress-aligned CSS variable names (`--wp--preset--_`)
- *_Removed:__ Old WordPress-aligned CSS variable names (`--wp--preset--_`)
  - **Migration Guide:** See [Specification 010 Docs](./.github/specs/010-css-token-modernization/)

### Added
- Semantic CSS variable naming convention
  - **Colors:** `--color-{name}` (e.g., `--color-neon-pink`, `--color-gray-50`)
  - **Spacing:** `--spacing-{size}` (e.g., `--spacing-sm`, `--spacing-md`)
  - **Typography:** `--font-{type}` (e.g., `--font-heading`, `--font-body`)
  - **Effects:** `--shadow-{type}`, `--radius-{size}`, `--gradient-{name}`, `--z-{layer}`

### Changed
- Modernized CSS architecture to framework-agnostic semantics
- Improved developer experience with self-documenting variable names
- Reduced cognitive load for token discovery and usage

### Quality Assurance
- ✅ All 1,690+ unit tests passing
- ✅ Build validation: 0 errors, 0 warnings
- ✅ Visual regression: 8 pages tested
- ✅ Performance: CSS size same or improved
- ✅ Accessibility: WCAG 2.2 AA compliant

### Migration Path
1. Update CSS/SCSS files to reference new semantic variable names
2. Update React/TypeScript components that reference old names
3. Use new naming convention for all future token definitions
4. See documentation in `.github/specs/010-css-token-modernization/`
```text
```
**Acceptance:**
- [ ] CHANGELOG.md updated with v2.0.0 entry
- [ ] Breaking change clearly marked
- [ ] Migration guide linked
- [ ] Timeline & completion status documented

---

### Task 5.8: Commit Release Artefacts

**Effort:** 10min | **Priority:** HIGH

**Commit all Phase 5 reports and CHANGELOG updates:**

```bash
git add .github/specs/010-css-token-modernization/010-*.txt CHANGELOG.md
git commit -m "docs(spec-010): Phase 5 test results, baselines, and v2.0.0 release notes"
git push origin feat/spec-010-phase-5
```text
```
```text
- [ ] All Phase 5 reports committed
- [ ] CHANGELOG.md updated and committed
- [ ] Branch pushed to remote
- [ ] Ready for merge to main

---

### Task 5.9: Merge to Main & Verify CI

**Effort:** 30min | **Priority:** HIGH

```bash
```
git checkout main
git pull origin main
git merge feat/spec-010-phase-5 --no-ff -m "Merge Phase 5: CSS Token Modernization Testing & Release (v2.0.0)"
git push origin main

# Wait for main CI to pass on GitHub
# Check: https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/actions
```text
```
**Acceptance:**
- [ ] Phase 5 branch merged to main
- [ ] Main CI passes (all checks green)
- [ ] No merge conflicts
- [ ] Ready to tag validated main revision

---

### Task 5.10: Create Release Tag on Main

**Effort:** 15min | **Priority:** HIGH

**Create tag pointing to validated main commit:**

```bash
# Ensure we're on main with latest validated commit
git checkout main
git pull origin main

# Create annotated tag
git tag -a v2.0.0 -m "Release v2.0.0: CSS Token Modernization

BREAKING CHANGE: Old --wp--preset--* variable names removed.

Semantic naming: --color-*, --spacing-*, --font-*, etc.
Semantic naming: --color-_, --spacing-_, --font-*, etc.

Quality Gates (main branch):
- 1,690+ tests passing ✓
- Build validation ✓
- Visual regression testing ✓
- Performance baseline stable ✓
- Accessibility audit ✓
- CI passes on main ✓

Migration: See .github/specs/010-css-token-modernization/
"

git push origin v2.0.0
```text
```
```text
- [ ] v2.0.0 tag created on main
- [ ] Tag message clear and descriptive
- [ ] Tag pushed to remote
- [ ] Points to validated main commit

---

### Task 5.11: Create GitHub Release

**Effort:** 10min | **Priority:** HIGH

**Create GitHub Release from the v2.0.0 tag:**

```bash
```
  --title "v2.0.0: CSS Token Modernization" \
  --notes "See tag message for release notes"
```text
```
**Or via GitHub UI:**
1. Go to https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/releases
2. Click "Draft a new release"
3. Select tag: v2.0.0
4. Title: "v2.0.0: CSS Token Modernization"
5. Description: Paste tag message content
6. Click "Publish release"

**Acceptance:**
- [ ] GitHub Release created from v2.0.0 tag
- [ ] Release page displays changelog & migration info
- [ ] Release is public and visible

---

### Task 5.12: Close Issue #766

**Effort:** 10min | **Priority:** HIGH

**Comment on GitHub issue:**

```````````markdown
✅ **Specification 010 Complete!** 
✅ **Specification 010 Complete!**
All deliverables shipped and validated:

## What Changed
- Removed verbose `--wp--preset--*` variable names
- Implemented semantic CSS variable naming:
  - `--color-{name}`, `--spacing-{size}`, `--font-{type}`, `--shadow-{type}`, etc.
- All 126 CSS files migrated
- All React/TypeScript components updated
- v2.0.0 released as a breaking change

## Implementation Timeline
| Phase | Work | Completion |


|-------|------|-----------|
| Phase 1 | Define naming convention | ✅ Dec 2026 |
| Phase 2 | Create alias layer | ✅ Dec 2026 |
| Phase 3 | Migrate 126 CSS files | ✅ Jan 2027 |
| Phase 4 | Update React/TS components | ✅ Dec 9, 2026 |
| Phase 5 | Testing & v2.0.0 release | ✅ Dec 9, 2026 |

## Quality Assurance
- ✅ 1,690+ unit tests passing
- ✅ Build succeeds (0 errors, 0 warnings)
- ✅ Visual regression testing (8 pages)
- ✅ Performance baseline stable
- ✅ Accessibility: WCAG 2.2 AA compliant

## Documentation
- [CSS Variable Naming Convention](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/010-css-token-modernization/NAMING-CONVENTION.md)
- [Changelog v2.0.0](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/CHANGELOG.md)

## For Users
To use the new semantic variables:

```
// Before (deprecated)
color: var(--wp--preset--color--neon-pink);

// After (new)
color: var(--color-neon-pink);
```text

**Migration Required:** Update any hardcoded references to old variable names.

---
_Generated by Claude Haiku 4.5_
_Session: https://claude.ai/code/session_01CADHZhTzLVmhofc1YXqRqW_
```````````

**Acceptance:**
- [ ] Comment posted on issue #766
- [ ] Issue marked as closed
- [ ] Linked to v2.0.0 release

---

## Deliverables Checklist

By end of Phase 5:

```markdown
# Phase 5 Deliverables Checklist

Deliverables:
- [ ] 010-TEST-RESULTS.txt (1,690+ tests passing)
- [ ] 010-FINAL-GREP-AUDIT.txt (zero old variables)
- [ ] 010-PERFORMANCE-BASELINE.md (metrics documented)
- [ ] Updated CHANGELOG.md (v2.0.0 entry)
- [ ] v2.0.0 git tag (on main)
- [ ] Issue #766 closed with summary
- [ ] PR merged to main

Quality Gates:
- [ ] All tests passing
- [ ] Build succeeds
- [ ] Visual regression complete
- [ ] Performance stable
- [ ] Accessibility audit passed
- [ ] CI green on main
```

---

## Success Criteria

✅ **Phase 5 Complete When:**
1. All 1,690+ tests passing
2. Build validation succeeds
3. Visual regression testing complete (zero unexpected changes)
4. Performance baseline documented and stable
5. Accessibility audit passed (WCAG 2.2 AA)
6. v2.0.0 tag created and pushed
7. Phase 5 branch merged to main
8. Issue #766 closed
9. All deliverables documented

---

## Timeline

- **Start:** Dec 9, 2026 (after Phase 4 merge)
- **Target Completion:** Dec 10–15, 2026 (5 days)
- **v2.0.0 Release:** Dec 9–10, 2026
- **Final Merge to Main:** Dec 10–15, 2026

---

## Notes

- Phase 5 is straightforward validation work (no code changes, only testing)
- All infrastructure from Phases 1–4 is in place
- Use this plan as a checklist during execution
- Document findings in `.github/specs/010-css-token-modernization/` directory
- Commit after Phase 5 completion with comprehensive summary

---

**Phase 5 Status:** 🚀 Ready to Execute
**Previous Phases:** ✅ 1–4 Complete (100% done)
**Expected Effort:** ~8 hours total
**Next Step:** Begin Task 5.1 (run full test suite)

Generated by Claude Haiku 4.5
Session: https://claude.ai/code/session_01CADHZhTzLVmhofc1YXqRqW
