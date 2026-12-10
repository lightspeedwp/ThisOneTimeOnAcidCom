# Spec 008: Implementation Plan — Phases 1–3 CSS Color Remediation
**Date:** 2026-12-10
**Status:** ✅ PLAN LOCKED
**Timeline:** Dec 11–14, 2026 (4 days)
**Total Effort:** 11–17 hours
**Branch:** `feat/spec-008-hard-coded-audit`
**PR:** #792

---

## Executive Summary

**Three-phase remediation** to replace 1,312 hardcoded color instances with design tokens:

| Phase | Focus | Scope | Effort | Days | Risk |

|-------|-------|-------|--------|------|------|
| **1** | Safe hex replacements | ~220 instances | 4–6h | 1–2 | LOW ✅ |

| **2** | RGB opacity variants | ~100 instances | 4–6h | 1–2 | LOW ✅ |
| **3** | Custom color review | ~50 instances | 3–5h | 1 | LOW ✅ |

| **TOTAL** | — | ~1,312 | 11–17h | 3–5 | LOW ✅ |

**All decisions locked. Ready to implement immediately.**

---

## Phase 1: Safe Hex Replacements (Priority 1)

### Overview
Replace pure white/cream/tan hex colors with design tokens. Highest impact (~220 instances), lowest risk (exact palette matches).

### Scope

| Color | From | To | Instances |

|-------|------|-----|-----------|
| Pure white | `#fff`, `#FFF`, `#FFFFFF`, `#ffffff` | `var(--color-warm-cream)` | ~186 |

| Warm cream | `#F6F2EB`, `#f6f2eb` | `var(--color-warm-cream)` | ~26 |
| Warm tan | `#CFC7BB`, `#cfc7bb` | `var(--color-warm-tan)` | ~15 |

| **TOTAL** | — | — | **~227** |

### Milestones

#### M1.1: Prepare & Audit (Dec 11, AM — 1–2 hrs)
**Goal:** Set up tooling and baseline for Phase 1.

**Tasks:**
- [ ] Create a Phase 1 audit checklist (top 5 files + others)
- [ ] Verify test suite baseline (should see 1,690 tests passing)
- [ ] Create a remapping reference doc (old hex → new token mapping)
- [ ] Set up visual regression testing baseline (screenshots of 8 key pages)

**Success Criteria:**
- ✅ Checklist created with file order
- ✅ Tests baseline confirmed: 1,690 passing
- ✅ Remapping doc ready
- ✅ Visual regression baseline captured

#### M1.2: Migrate High-Impact Files (Dec 11, PM — 2–3 hrs)
**Goal:** Complete top 5 files with 60% of Phase 1 instances.

**Files (In Priority Order):**
1. `book-dark-mode.css` (171 instances) → Replace all white/cream/tan
2. `ebook-enhanced-contrast.css` (72 instances) → Replace all white/cream/tan
3. `search.css` (55 instances) → Replace all white/cream/tan
4. `stickers-page.css` (43 instances) → Replace all white/cream/tan
5. `mobile-menu.css` (34 instances) → Replace all white/cream/tan

**Tasks (Per File):**
- [ ] Read CSS file
- [ ] Find all `#fff`, `#FFF`, `#f6f2eb`, `#cfc7bb` instances
- [ ] Replace with token variables
- [ ] Run full test suite (should still see 1,690 passing)
- [ ] Check CSS linting (should be clean)
- [ ] Visual check on corresponding page (at 1024px breakpoint)
- [ ] Commit with message: `refactor(colors): Replace hardcoded white/cream/tan → tokens in {file}`

**Success Criteria (Per File):**
- ✅ All target hex colors replaced
- ✅ 1,690 tests still passing
- ✅ CSS linting clean
- ✅ No visual changes on page
- ✅ Committed and pushed

**Effort Estimate:** 30 mins per file × 5 = 2.5 hours

#### M1.3: Migrate Remaining Files (Dec 12, Full Day — 2–3 hrs)
**Goal:** Complete all remaining 60 files with ~40 instances.

**Files:**
- Remaining 60 CSS files (1–30 instances each)
- Lower priority (smaller impact)

**Tasks (Batch Approach):**
- [ ] Group files by category (components, pages, utilities)
- [ ] Process in batches (5–10 files per batch)
- [ ] Run tests after each batch
- [ ] Spot-check visual rendering after each batch
- [ ] Commit batch: `refactor(colors): Replace hardcoded colors → tokens in {category} files`

**Success Criteria:**
- ✅ All ~227 instances replaced across 105 files
- ✅ 1,690 tests passing
- ✅ CSS linting clean
- ✅ No visual regressions (8 key pages checked)
- ✅ All commits pushed

**Effort Estimate:** 2–3 hours

#### M1.4: Validation & Merge (Dec 12, PM — 1 hr)
**Goal:** Final validation before moving to Phase 2.

**Tasks:**
- [ ] Run full test suite (npm test:unit)
- [ ] Run CSS linting (npm run lint:css)
- [ ] Run build validation (npm run build)
- [ ] Visual regression testing (8 key pages × 4 breakpoints)
- [ ] WCAG 2.2 AA compliance verification (auto + spot check)
- [ ] Review all commits (should be ~8–10 commits)
- [ ] Update PR #792 description with Phase 1 results

**Success Criteria:**
- ✅ 1,690 unit tests passing
- ✅ CSS linting clean (zero warnings)
- ✅ Build passing (2–3s, no errors/warnings)
- ✅ No visual regressions on 8 key pages
- ✅ WCAG 2.2 AA compliance maintained
- ✅ All commits reviewed and pushed

**Effort Estimate:** 1 hour

### Phase 1 Summary
- **Total Effort:** 4–6 hours
- **Days:** 1–2 (Dec 11–12)
- **Files Changed:** 105 CSS files
- **Instances Replaced:** ~227
- **Result:** Zero hardcoded in-system palette colors
- **Testing:** Continuous validation after each file/batch
- **Risk:** LOW ✅ (exact palette matches, no ambiguity)

---

## Phase 2: RGB Opacity Variants (Priority 2)

### Overview
Replace hardcoded RGB colors with existing palette + new opacity tokens. Medium impact (~100 instances), low risk (tokens ready).

### Scope

| Color Pattern | To | Instances |

|---------------|-----|-----------|
| `rgb(255 255 255 / X%)` | `var(--rgb-warm-cream-X%)` | ~50 |

| `rgb(0 0 0 / X%)` | `var(--rgb-deepest-dark-X%)` | ~20 |
| `rgb(244 255 60 / X%)` | `var(--rgb-accent-yellow-X%)` | ~10 |

| `rgb(255 58 174 / X%)` | `var(--rgb-accent-pink-X%)` | ~8 |
| **TOTAL** | — | **~88** |

### Available Tokens (All Created in Phase 0)
```scss
/_ Warm cream opacity variants _/
--rgb-warm-cream-96, --rgb-warm-cream-90, --rgb-warm-cream-10,
--rgb-warm-cream-8, --rgb-warm-cream-5, --rgb-warm-cream-3

/_ Deepest dark opacity variants _/
--rgb-deepest-dark-95, --rgb-deepest-dark-94, --rgb-deepest-dark-90,
--rgb-deepest-dark-50, --rgb-deepest-dark-30, --rgb-deepest-dark-20, --rgb-deepest-dark-10

/_ Accent colors opacity variants _/
--rgb-accent-yellow-80, --rgb-accent-yellow-60, --rgb-accent-yellow-40
--rgb-accent-pink-50, --rgb-accent-pink-20, --rgb-accent-pink-15
```text
### Milestones

#### M2.1: Prepare Opacity Mapping (Dec 12, PM — 1 hr)
**Goal:** Create opacity-to-token mapping reference.

**Tasks:**
- [ ] Scan all 105 CSS files for RGB opacity patterns
- [ ] Create mapping doc: `rgb(255 255 255 / 96%)` → `--rgb-warm-cream-96`
- [ ] Identify any non-standard opacity values (not covered by tokens)
- [ ] Create fallback strategy for non-standard values (if any)

**Success Criteria:**
- ✅ All `rgb(X X X / Y%)` patterns identified
- ✅ Mapping doc created with 100% coverage
- ✅ Fallback strategy documented (if needed)

**Effort Estimate:** 1 hour

#### M2.2: Migrate Files with Opacity Patterns (Dec 13, Full Day — 3–4 hrs)
**Goal:** Replace all RGB opacity variants with new tokens.

**Files:**
- All files using `rgb(255 255 255 / X%)` → warm-cream opacity
- All files using `rgb(0 0 0 / X%)` → deepest-dark opacity
- All files using accent color opacity patterns

**Tasks (Per File/Batch):**
- [ ] Find RGB opacity patterns
- [ ] Replace with corresponding token variable
- [ ] Run full test suite (1,690 tests should pass)
- [ ] Visual check: Focus on opacity rendering (shadows, glows, overlays)
- [ ] Spot check breakpoints (mobile, tablet, desktop)
- [ ] Commit: `refactor(colors): Replace rgb opacity patterns → tokens in {file}`

**Success Criteria (Per File/Batch):**
- ✅ All RGB opacity patterns replaced
- ✅ 1,690 tests passing
- ✅ Opacity rendering matches original (visual spot check)
- ✅ No unexpected layout shifts or blending changes
- ✅ Committed and pushed

**Effort Estimate:** 3–4 hours

#### M2.3: Visual Regression Testing (Dec 13, PM — 1–2 hrs)
**Goal:** Ensure opacity changes don't degrade visual appearance.

**Testing Approach:**
- 8 Key Pages: homepage, about, book, ebook, search, gallery, journal, events
- 4 Breakpoints: 320px, 768px, 1024px, 1366px
- **Total:** 32 visual checks

**Tasks:**
- [ ] Take screenshots of 8 key pages at 4 breakpoints (baseline already captured in Phase 1)
- [ ] Compare new screenshots with Phase 1 baseline
- [ ] Look for: opacity changes, blending differences, shadow depth changes, glow effects
- [ ] Document any visual differences (expected vs. unexpected)
- [ ] Spot-check dark mode on 4 key pages (opacity on dark backgrounds)

**Success Criteria:**
- ✅ All 32 visual checks passed (opacity rendering matches baseline)
- ✅ No unexpected visual regressions
- ✅ Dark mode opacity verified
- ✅ Results documented

**Effort Estimate:** 1–2 hours

#### M2.4: Validation & Integration (Dec 13, PM — 1 hr)
**Goal:** Final validation before moving to Phase 3.

**Tasks:**
- [ ] Run full test suite (npm test:unit)
- [ ] Run CSS linting (npm run lint:css)
- [ ] Run build validation (npm run build)
- [ ] WCAG 2.2 AA compliance check (focus on contrast with opacity changes)
- [ ] Review all Phase 2 commits
- [ ] Update PR #792 description with Phase 2 results

**Success Criteria:**
- ✅ 1,690 unit tests passing
- ✅ CSS linting clean
- ✅ Build passing
- ✅ WCAG 2.2 AA compliance maintained (opacity doesn't break contrast)
- ✅ All commits reviewed

**Effort Estimate:** 1 hour

### Phase 2 Summary
- **Total Effort:** 4–6 hours
- **Days:** 1–2 (Dec 12–13)
- **Files Changed:** ~30–40 CSS files
- **Instances Replaced:** ~88
- **Result:** Zero hardcoded RGB opacity from palette
- **Testing:** Continuous validation + visual regression
- **Risk:** LOW ✅ (tokens ready, opacity precision maintained)

---

## Phase 3: Custom Color Review & Documentation (Priority 3)

### Overview
Audit remaining hardcoded colors and lock decisions. Lowest risk (mostly documentation), ensures 100% categorization.

### Scope

| Category | Instances | Decision |

|----------|-----------|----------|
| Custom blacks (rgb(15 15 15)) | ~30 | ⚠️ REVIEW |

| Decorative neons (#FF10F0, etc.) | ~20 | ✅ KEEP |
| Brand colors (Facebook, etc.) | ~6 | ✅ KEEP |

| Gradient/shadow effects | ~15 | ✅ KEEP |
| **TOTAL** | **~71** | — |

### Milestones

#### M3.1: Audit Remaining Colors (Dec 13, PM — 1 hr)
**Goal:** Categorize all remaining hardcoded colors.

**Tasks:**
- [ ] Scan all 105 CSS files for remaining hardcoded colors (post-Phase 1 & 2)
| - [ ] Categorize each: custom-black | decorative | brand | gradient |
- [ ] Create final audit report: color → file → decision
- [ ] Identify any unexpected patterns

**Success Criteria:**
- ✅ All ~71 remaining colors identified
- ✅ Each categorized correctly
- ✅ Audit report created
- ✅ No new surprises

**Effort Estimate:** 1 hour

#### M3.2: Custom Black Decision (Dec 14, AM — 1 hr)
**Goal:** Decide whether custom blacks (rgb(15 15 15)) should be tokenized.

**Analysis:**
- **Question:** Is rgb(15 15 15) intentional (design choice) or accidental (close to deepest-dark)?
- **Files:** Identify which files use it (dark mode, gradients, overlays)
- **Impact:** If tokenized, would it affect dark mode appearance?

**Decision Options:**
1. **Option A: Approve Custom Black** (Recommended)
   - Accept rgb(15 15 15) as intentional design choice for dark mode contrast
   - Keep hardcoded (not tokenize)
   - Document in code comments: "Custom dark value for enhanced dark mode contrast"

2. **Option B: Map to Deepest-Dark**
   - Replace rgb(15 15 15) with --color-deepest-dark (rgb(11 11 16))
   - Risk: May reduce dark mode contrast slightly
   - Benefit: 100% palette alignment

**Tasks:**
- [ ] Review all files using rgb(15 15 15)
- [ ] Check dark mode pages (look for visual differences if changed)
- [ ] Make decision: Approve vs. Map to token
- [ ] Document decision in code comments
- [ ] Update CLARIFICATION doc if decision changes

**Success Criteria:**
- ✅ Decision locked (Approve OR Map)
- ✅ All files updated with comments if needed
- ✅ CLARIFICATION doc updated
- ✅ Commits with decision rationale

**Effort Estimate:** 1 hour

**Recommendation:** Option A (Approve Custom Black) — It's likely intentional for dark mode contrast, and changing it could degrade UX.

#### M3.3: Document Out-of-System Colors (Dec 14, AM — 1 hr)
**Goal:** Document why decorative and brand colors stay hardcoded.

**Decorative Colors (Keep As-Is):**
- Neon pink (`#FF10F0`), neon lime (`#39FF14`), neon cyan (`#00F7FF`), neon orange (`#FF6B00`)
- **Why:** Intentional design accents, not part of core palette
- **Documentation:** Add comments explaining design intent

**Brand Colors (Keep As-Is):**
- Facebook (`#1877F2`), Spotify (`#1ED760`), LinkedIn (`#0A66C2`), Instagram (`#E1306C`)
- **Why:** Third-party branding, cannot change
- **Documentation:** Add comments explaining brand compliance

**Gradient/Shadow Effects (Keep As-Is):**
- Gradient stops with decorative colors
- Shadow colors for visual effects
- **Why:** Part of intentional design effects
- **Documentation:** Add comments explaining effect

**Tasks:**
- [ ] Add code comments to decorative color usages
- [ ] Add code comments to brand color usages
- [ ] Add code comments to gradient/shadow effects
- [ ] Create final documentation: "Approved Out-of-System Colors" section
- [ ] Link documentation in CLARIFICATION doc

**Success Criteria:**
- ✅ All decorative colors have explanatory comments
- ✅ All brand colors have explanatory comments
- ✅ All effects documented
- ✅ Final documentation published
- ✅ CLARIFICATION doc cross-linked

**Effort Estimate:** 1 hour

#### M3.4: Final Validation (Dec 14, PM — 1 hr)
**Goal:** Complete Phase 3 and prepare for merge.

**Tasks:**
- [ ] Run full test suite (npm test:unit)
- [ ] Run CSS linting (npm run lint:css)
- [ ] Run build validation (npm run build)
- [ ] WCAG 2.2 AA compliance final check
- [ ] Review all Phase 3 commits
- [ ] Update PR #792 final description with all phases complete
- [ ] Update CLAUDE.md with Spec 008 completion status

**Success Criteria:**
- ✅ 1,690 unit tests passing
- ✅ CSS linting clean
- ✅ Build passing
- ✅ WCAG 2.2 AA compliance verified
- ✅ All 1,312 color instances categorized
- ✅ PR #792 ready for review/merge

**Effort Estimate:** 1 hour

### Phase 3 Summary
- **Total Effort:** 3–5 hours
- **Days:** 1 (Dec 14)
- **Files Changed:** Comments only (no color changes)
- **Instances Reviewed:** ~71
- **Result:** 100% categorization of all hardcoded colors
- **Testing:** Final validation sweep
- **Risk:** LOW ✅ (documentation only)

---

## Cross-Phase Considerations

### Continuous Testing Strategy
After each phase:
```bash
npm test:unit                 # 1,690 tests must pass
npm run lint:css              # CSS linting clean
npm run build                 # Build validation
```text
### Visual Regression Testing
- **Phase 1:** Baseline capture + 8 key pages
- **Phase 2:** Opacity precision verification
- **Phase 3:** Final spot check

### Documentation Trail
- **Phase 1:** Hex replacement decisions
- **Phase 2:** Opacity variant decisions
- **Phase 3:** Out-of-system color explanations

---

## Success Criteria (All Phases)

### Code Quality
- ✅ 1,690 unit tests passing
- ✅ CSS linting clean (zero warnings)
- ✅ Build validation passing (2–3s, zero errors)
- ✅ No configuration drift

### Visual Quality
- ✅ No visual regressions on 8 key pages
- ✅ No layout shifts or unexpected spacing changes
- ✅ Opacity rendering matches baseline
- ✅ Dark mode appearance maintained

### Accessibility
- ✅ WCAG 2.2 AA compliance maintained
- ✅ Contrast ratios unchanged
- ✅ No impact on keyboard navigation
- ✅ No impact on screen reader compatibility

### Completeness
- ✅ All 1,312 hardcoded instances processed
- ✅ 1,312 → 0 palette color instances (Phases 1–2)
- ✅ All remaining colors categorized (Phase 3)
- ✅ Decisions documented

### Merge Readiness
- ✅ All commits pushed to remote
- ✅ PR #792 updated with phase results
- ✅ Branch history clean and logical
- ✅ No merge conflicts

---

## Risk Assessment & Mitigation

| Risk | Severity | Mitigation |

|------|----------|-----------|
| Opacity precision loss | LOW | Visual regression testing |

| Custom blacks affecting dark mode | MEDIUM | Test dark mode after Phase 1 |
| Gradient stops changing | LOW | Keep gradient colors hardcoded |

| Test suite false positives | LOW | Run full suite after each file |
| Merge conflicts | LOW | Frequent push to remote |

---

## Timeline Summary

| Phase | Start | End | Duration | Effort |

|-------|-------|-----|----------|--------|
| **Phase 1** | Dec 11, AM | Dec 12, PM | 1.5 days | 4–6h |

| **Phase 2** | Dec 12, PM | Dec 13, PM | 1.5 days | 4–6h |
| **Phase 3** | Dec 13, PM | Dec 14, PM | 1 day | 3–5h |

| **TOTAL** | Dec 11 | Dec 14 | 4 days | 11–17h |

**Merge to main:** Dec 15 (after final validation)

---

## Implementation Checklist

### Pre-Implementation (Dec 10, PM)
- [ ] Read and approve this implementation plan
- [ ] Verify test suite baseline (1,690 tests)
- [ ] Capture visual regression baseline
- [ ] Review CLARIFICATION-AUDIT-FINDINGS.md

### Phase 1 (Dec 11–12)
- [ ] M1.1: Prepare & audit
- [ ] M1.2: Migrate high-impact files (5 files)
- [ ] M1.3: Migrate remaining files (60 files)
- [ ] M1.4: Validation & merge prep
- [ ] Update PR #792 with Phase 1 results

### Phase 2 (Dec 12–13)
- [ ] M2.1: Prepare opacity mapping
- [ ] M2.2: Migrate opacity patterns
- [ ] M2.3: Visual regression testing
- [ ] M2.4: Validation & integration
- [ ] Update PR #792 with Phase 2 results

### Phase 3 (Dec 13–14)
- [ ] M3.1: Audit remaining colors
- [ ] M3.2: Custom black decision
- [ ] M3.3: Document out-of-system colors
- [ ] M3.4: Final validation
- [ ] Update PR #792 final status

### Merge (Dec 15)
- [ ] All phases complete
- [ ] All tests passing
- [ ] PR #792 ready for review
- [ ] Merge to main

---

**Implementation Plan Status:** ✅ LOCKED & READY
**Next Step:** Execute Phase 1 starting Dec 11, AM
**Questions?** Review CLARIFICATION-AUDIT-FINDINGS.md or update plan via `/speckit-tasks`

---

_Generated by `/speckit-plan` on 2026-12-10_
_Ready for `/speckit-tasks` task breakdown_
