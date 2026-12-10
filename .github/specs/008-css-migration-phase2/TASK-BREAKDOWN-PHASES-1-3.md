# Spec 008: Task Breakdown — 41 Actionable Tasks (Phases 1–3)
**Date:** 2026-12-10  
**Status:** ✅ TASKS LOCKED  
**Timeline:** Dec 11–14, 2026 (4 days)  
**Total Tasks:** 41  
**Effort:** 11–17 hours  

---

## How to Use This Task List

1. **Daily Planning:** Select 8–12 tasks per day (4-hour batches)
2. **Dependencies:** Tasks are ordered; complete them in sequence
3. **Validation:** Run tests after each major milestone
4. **PR Updates:** Update PR #792 description as phases complete
5. **Tracking:** Check off ✅ as you complete each task

---

## PHASE 1: Safe Hex Replacements (Dec 11–12)

### Day 1 (Dec 11): Preparation & High-Impact Files

#### Milestone M1.1: Prepare & Audit (1–2 hrs)

**Task 1.1.1:** Verify test suite baseline
- **Goal:** Ensure 1,690 tests pass before Phase 1 starts
- **Action:** Run `npm test:unit` and capture output
- **Expected Result:** ✅ 1,690 tests passing
- **Effort:** 10 mins
- **Dependency:** None (first task)
- **Success Criteria:**
  - Full test suite runs without errors
  - Total: 1,690 tests passing
  - No skipped or pending tests
- **Resources:** Terminal, npm

**Task 1.1.2:** Capture visual regression baseline
- **Goal:** Create screenshot reference for 8 key pages at 4 breakpoints
- **Action:**
  1. Open each page at 1024px breakpoint in browser
  2. Take screenshot and save to `/tmp/baseline-{page}-1024px.png`
  3. Repeat for 320px, 768px, 1366px breakpoints
- **Expected Result:** 32 baseline screenshots (8 pages × 4 breakpoints)
- **Effort:** 30 mins
- **Dependency:** Task 1.1.1
- **Success Criteria:**
  - All 32 screenshots captured
  - Clear, consistent lighting/zoom
  - Covers all major content areas
- **Pages to Screenshot:** homepage, about, book, ebook, search, gallery, journal, events
- **Resources:** Browser, screenshot tool

**Task 1.1.3:** Create Phase 1 remapping reference document
- **Goal:** Document hex-to-token replacements for quick reference
- **Action:**
  ```text
  Create PHASE-1-REMAPPING.md with:
  - #fff → var(--color-warm-cream)
  - #FFF → var(--color-warm-cream)
  - #FFFFFF → var(--color-warm-cream)
  - #f6f2eb → var(--color-warm-cream)
  - #F6F2EB → var(--color-warm-cream)
  - #cfc7bb → var(--color-warm-tan)
  - #CFC7BB → var(--color-warm-tan)
  ```text
- **Expected Result:** Quick reference for all Phase 1 replacements
- **Effort:** 10 mins
- **Dependency:** Task 1.1.2
- **Success Criteria:**
  - Document includes all 7 color patterns
  - Organized by color (white/cream/tan)
  - Examples shown for each
- **Resources:** Text editor

**Task 1.1.4:** Create Phase 1 audit checklist
- **Goal:** Checklist of 105 CSS files to process
- **Action:**
  ```text
  Create PHASE-1-CHECKLIST.md with:
  - [ ] book-dark-mode.css (171 instances) — HIGH PRIORITY
  - [ ] ebook-enhanced-contrast.css (72 instances) — HIGH PRIORITY
  - [ ] search.css (55 instances) — HIGH PRIORITY
  - [ ] stickers-page.css (43 instances) — HIGH PRIORITY
  - [ ] mobile-menu.css (34 instances) — HIGH PRIORITY
  - [ ] [60 remaining files with instance counts]
  ```text
- **Expected Result:** Prioritized checklist for all 105 files
- **Effort:** 10 mins
- **Dependency:** Task 1.1.3
- **Success Criteria:**
  - All 105 CSS files listed
  - Prioritized by instance count
  - Easy to track progress
- **Resources:** Audit data from HARDCODED-COLOR-AUDIT.md

#### Milestone M1.2: Migrate High-Impact Files (2–3 hrs)

**Task 1.2.1:** Migrate book-dark-mode.css
- **Goal:** Replace all #fff, #f6f2eb, #cfc7bb in first file (171 instances)
- **Action:**
  1. Open `src/styles/blocks/book-dark-mode.css`
  2. Find all `#fff`, `#FFF`, `#f6f2eb`, `#F6F2EB`, `#cfc7bb`, `#CFC7BB`
  3. Replace with `var(--color-warm-cream)` or `var(--color-warm-tan)`
  4. Run `npm test:unit` → verify 1,690 passing
  5. Run `npm run lint:css` → verify clean
  6. Commit: `refactor(colors): Replace hardcoded white/cream/tan → tokens in book-dark-mode.css`
- **Expected Result:** All 171 hex colors → tokens, tests passing
- **Effort:** 30 mins
- **Dependency:** Task 1.1.4
- **Success Criteria:**
  - All target colors replaced
  - 1,690 tests passing
  - CSS linting clean
  - Commit pushed
- **Files:** src/styles/blocks/book-dark-mode.css
- **Resources:** Code editor, terminal, npm

**Task 1.2.2:** Migrate ebook-enhanced-contrast.css
- **Goal:** Replace all in-system colors (72 instances)
- **Action:** [Same as 1.2.1]
- **Expected Result:** All 72 colors → tokens, tests passing
- **Effort:** 20 mins
- **Dependency:** Task 1.2.1
- **Files:** src/styles/blocks/ebook-enhanced-contrast.css

**Task 1.2.3:** Migrate search.css
- **Goal:** Replace all in-system colors (55 instances)
- **Action:** [Same as 1.2.1]
- **Expected Result:** All 55 colors → tokens, tests passing
- **Effort:** 15 mins
- **Dependency:** Task 1.2.2
- **Files:** src/styles/blocks/search.css

**Task 1.2.4:** Migrate stickers-page.css
- **Goal:** Replace all in-system colors (43 instances)
- **Action:** [Same as 1.2.1]
- **Expected Result:** All 43 colors → tokens, tests passing
- **Effort:** 15 mins
- **Dependency:** Task 1.2.3
- **Files:** src/styles/blocks/stickers-page.css

**Task 1.2.5:** Migrate mobile-menu.css
- **Goal:** Replace all in-system colors (34 instances)
- **Action:** [Same as 1.2.1]
- **Expected Result:** All 34 colors → tokens, tests passing
- **Effort:** 15 mins
- **Dependency:** Task 1.2.4
- **Files:** src/styles/blocks/mobile-menu.css

#### Milestone M1.4 (AM): Validation of High-Impact Files
**Task 1.2.6:** Visual spot-check high-impact files
- **Goal:** Verify no visual regressions on 5 high-impact pages
- **Action:**
  1. Open each of 5 corresponding pages in browser (at 1024px)
  2. Compare with baseline screenshots from Task 1.1.2
  3. Look for color changes, spacing issues, layout shifts
  4. Document any visual differences
- **Expected Result:** All 5 pages render correctly
- **Effort:** 20 mins
- **Dependency:** Task 1.2.5
- **Success Criteria:**
  - No visual regressions
  - Colors appear consistent
  - No layout shifts
  - Spot check at 1024px only (detailed check on Day 2)
- **Resources:** Browser, baseline screenshots

---

### Day 2 (Dec 12): Remaining Files & Validation

#### Milestone M1.3: Migrate Remaining Files (2–3 hrs)

**Task 1.3.1:** Migrate Tier 2 files (batch 1)
- **Goal:** Process next 10 files (~50 instances total)
- **Action:**
  1. Group files: about-page.css, about-dropdown.css, archive-filters.css, etc.
  2. Process each file (same as Task 1.2.1)
  3. Run tests after batch
  4. Commit batch: `refactor(colors): Replace colors → tokens in about-* and archive-* files`
- **Expected Result:** All 10 files migrated, tests passing
- **Effort:** 45 mins
- **Dependency:** Task 1.2.6
- **Files:** 10 Tier 2 CSS files
- **Success Criteria:**
  - All 10 files processed
  - 1,690 tests passing
  - Batch committed

**Task 1.3.2:** Migrate Tier 2 files (batch 2)
- **Goal:** Process next 10 files
- **Action:** [Same as 1.3.1]
- **Expected Result:** All 10 files migrated
- **Effort:** 45 mins
- **Dependency:** Task 1.3.1
- **Files:** 10 more Tier 2 CSS files

**Task 1.3.3:** Migrate Tier 3 files (batch 1)
- **Goal:** Process next 15 files
- **Action:** [Same as 1.3.1, larger batch]
- **Expected Result:** All 15 files migrated
- **Effort:** 45 mins
- **Dependency:** Task 1.3.2
- **Files:** 15 Tier 3 CSS files

**Task 1.3.4:** Migrate Tier 3 files (batch 2)
- **Goal:** Process remaining 25 files
- **Action:** [Same as 1.3.1]
- **Expected Result:** All 25 files migrated, Phase 1 complete
- **Effort:** 45 mins
- **Dependency:** Task 1.3.3
- **Files:** 25 remaining CSS files

#### Milestone M1.4: Validation & Merge Prep (1 hr)

**Task 1.4.1:** Run full test suite
- **Goal:** Ensure 1,690 tests pass after all Phase 1 changes
- **Action:** Run `npm test:unit`
- **Expected Result:** ✅ 1,690 tests passing
- **Effort:** 10 mins
- **Dependency:** Task 1.3.4
- **Success Criteria:**
  - All 1,690 tests passing
  - No failures or skips
  - No timeout errors

**Task 1.4.2:** Run CSS linting
- **Goal:** Verify no CSS linting errors
- **Action:** Run `npm run lint:css`
- **Expected Result:** ✅ Zero lint warnings
- **Effort:** 10 mins
- **Dependency:** Task 1.4.1
- **Success Criteria:**
  - Zero lint errors
  - Zero lint warnings
  - Clean output

**Task 1.4.3:** Run build validation
- **Goal:** Ensure build passes after all changes
- **Action:** Run `npm run build`
- **Expected Result:** ✅ Build succeeds in 2–3 seconds
- **Effort:** 10 mins
- **Dependency:** Task 1.4.2
- **Success Criteria:**
  - Build completes successfully
  - No errors or warnings
  - Build time 2–3 seconds

**Task 1.4.4:** Visual regression testing (8 pages × 4 breakpoints)
- **Goal:** Verify no visual regressions on all 32 screenshots
- **Action:**
  1. Take new screenshots of 8 pages at 4 breakpoints (320px, 768px, 1024px, 1366px)
  2. Compare with baselines from Task 1.1.2
  3. Document any differences
- **Expected Result:** No visual regressions, colors match baseline
- **Effort:** 20 mins
- **Dependency:** Task 1.4.3
- **Success Criteria:**
  - All 32 visual checks passed
  - No unexpected color changes
  - No layout shifts
  - Responsive at all 4 breakpoints

**Task 1.4.5:** WCAG 2.2 AA compliance verification
- **Goal:** Ensure accessibility compliance maintained
- **Action:**
  1. Run accessibility audit on 4 key pages (homepage, about, book, ebook)
  2. Check contrast ratios (should be unchanged)
  3. Verify no keyboard navigation issues
  4. Check screen reader compatibility
- **Expected Result:** ✅ WCAG 2.2 AA compliance maintained
- **Effort:** 10 mins
- **Dependency:** Task 1.4.4
- **Success Criteria:**
  - Contrast ratios unchanged from baseline
  - No new accessibility issues
  - Keyboard navigation working
  - Screen reader compatibility maintained

**Task 1.4.6:** Review all Phase 1 commits
- **Goal:** Ensure commit history is clean and logical
- **Action:**
  1. Run `git log --oneline` to view all Phase 1 commits
  2. Review each commit message
  3. Verify 8–10 commits (high-impact + batches)
- **Expected Result:** Clean commit history with logical grouping
- **Effort:** 5 mins
- **Dependency:** Task 1.4.5
- **Success Criteria:**
  - Commits are logical
  - Messages follow pattern: `refactor(colors): Replace colors → tokens in {file}`
  - No merge conflicts

**Task 1.4.7:** Update PR #792 with Phase 1 results
- **Goal:** Document Phase 1 completion in PR
- **Action:**
  1. Update PR #792 description with:
     - Phase 1 ✅ COMPLETE
     - 227/227 hex colors replaced
     - 1,690 tests passing
     - 32/32 visual checks passed
     - 8–10 commits
     - Next: Phase 2 (opacity variants)
- **Expected Result:** PR #792 updated with Phase 1 summary
- **Effort:** 10 mins
- **Dependency:** Task 1.4.6
- **Success Criteria:**
  - PR description includes Phase 1 results
  - Commit links included
  - Next phase clearly marked

---

## PHASE 2: RGB Opacity Variants (Dec 12–13)

### Day 2 (Dec 12) PM & Day 3 (Dec 13): Opacity Patterns

#### Milestone M2.1: Prepare Opacity Mapping (1 hr)

**Task 2.1.1:** Scan CSS files for RGB opacity patterns
- **Goal:** Identify all `rgb(X X X / Y%)` patterns in 105 files
- **Action:**
  1. Use grep to find: `grep -r "rgb([0-9]" src/styles/blocks/*.css`
  2. Create list of unique patterns
  3. Group by color: white, black, yellow, pink
- **Expected Result:** Complete inventory of all opacity patterns
- **Effort:** 20 mins
- **Dependency:** None (can start parallel to Phase 1 if desired)
- **Success Criteria:**
  - All rgb opacity patterns identified
  - Grouped by color family
  - Counts verified against HARDCODED-COLOR-AUDIT.md

**Task 2.1.2:** Create opacity-to-token mapping reference
- **Goal:** Document all rgb patterns and their token equivalents
- **Action:**
  ```text
  Create PHASE-2-OPACITY-MAPPING.md:
  - rgb(255 255 255 / 96%) → var(--rgb-warm-cream-96)
  - rgb(255 255 255 / 90%) → var(--rgb-warm-cream-90)
  - rgb(0 0 0 / 50%) → var(--rgb-deepest-dark-50)
  - [all remaining patterns]
  ```text
- **Expected Result:** Complete opacity mapping reference
- **Effort:** 15 mins
- **Dependency:** Task 2.1.1
- **Success Criteria:**
  - All ~88 patterns mapped
  - Each has correct token equivalent
  - Organized by color

**Task 2.1.3:** Identify non-standard opacity values
- **Goal:** Find any rgb patterns NOT covered by tokens
- **Action:**
  1. Compare mapping against available tokens
  2. Identify any missing opacity values
  3. Determine fallback strategy (round to nearest? create new token?)
- **Expected Result:** List of non-standard values and handling approach
- **Effort:** 10 mins
- **Dependency:** Task 2.1.2
- **Success Criteria:**
  - All patterns can be mapped
  - Fallback strategy documented
  - 100% coverage confirmed

**Task 2.1.4:** Create Phase 2 file processing checklist
- **Goal:** List all files needing opacity replacements
- **Action:**
  1. Create PHASE-2-CHECKLIST.md
  2. List files by opacity pattern type (white, black, yellow, pink)
  3. Include instance counts
- **Expected Result:** Prioritized checklist for Phase 2
- **Effort:** 10 mins
- **Dependency:** Task 2.1.3
- **Success Criteria:**
  - All ~30–40 files listed
  - Grouped by pattern type
  - Instance counts included

#### Milestone M2.2: Migrate Files with Opacity Patterns (3–4 hrs)

**Task 2.2.1:** Migrate white opacity files (batch 1)
- **Goal:** Replace rgb(255 255 255 / X%) patterns (~25 instances)
- **Action:**
  1. Find files with white opacity patterns
  2. Replace with `var(--rgb-warm-cream-X%)`
  3. Run tests
  4. Commit: `refactor(colors): Replace white opacity → tokens in {files}`
- **Expected Result:** All white opacity patterns replaced
- **Effort:** 30 mins
- **Dependency:** Task 2.1.4
- **Success Criteria:**
  - All ~25 white opacity instances replaced
  - 1,690 tests passing
  - CSS linting clean
  - Batch committed

**Task 2.2.2:** Migrate black opacity files
- **Goal:** Replace rgb(0 0 0 / X%) patterns (~20 instances)
- **Action:** [Same as 2.2.1]
- **Expected Result:** All black opacity patterns replaced
- **Effort:** 20 mins
- **Dependency:** Task 2.2.1
- **Success Criteria:**
  - All ~20 black opacity instances replaced
  - Tests passing
  - Committed

**Task 2.2.3:** Migrate accent color opacity files (yellow & pink)
- **Goal:** Replace rgb(244 255 60 / X%) and rgb(255 58 174 / X%) (~18 instances)
- **Action:** [Same as 2.2.1]
- **Expected Result:** All accent opacity patterns replaced
- **Effort:** 15 mins
- **Dependency:** Task 2.2.2
- **Success Criteria:**
  - All ~18 accent opacity instances replaced
  - Tests passing
  - Committed

#### Milestone M2.3: Visual Regression Testing (1–2 hrs)

**Task 2.3.1:** Take new screenshots (8 pages × 4 breakpoints)
- **Goal:** Capture Phase 2 state for comparison
- **Action:**
  1. Take fresh screenshots of 8 key pages at 4 breakpoints
  2. Save as `/tmp/phase2-{page}-{breakpoint}.png`
- **Expected Result:** 32 new screenshots for Phase 2 comparison
- **Effort:** 20 mins
- **Dependency:** Task 2.2.3
- **Success Criteria:**
  - All 32 screenshots captured
  - Clear and consistent
  - Covers all content areas

**Task 2.3.2:** Compare opacity rendering
- **Goal:** Verify opacity precision matches baseline
- **Action:**
  1. Compare Phase 2 screenshots with Phase 1 baseline
  2. Focus on opacity rendering: shadows, glows, overlays
  3. Document any opacity-related visual changes
- **Expected Result:** Opacity rendering verified as correct
- **Effort:** 20 mins
- **Dependency:** Task 2.3.1
- **Success Criteria:**
  - Opacity rendering matches baseline
  - No unexpected blending changes
  - Shadows and glows intact
  - All 32 visual checks passed

**Task 2.3.3:** Dark mode opacity verification
- **Goal:** Verify opacity on dark backgrounds
- **Action:**
  1. Load dark mode on 4 key pages
  2. Verify opacity on dark backgrounds (should not change)
  3. Check shadow depth, glow intensity
- **Expected Result:** Dark mode opacity verified
- **Effort:** 10 mins
- **Dependency:** Task 2.3.2
- **Success Criteria:**
  - Dark mode opacity correct
  - Shadows and glows render properly
  - No contrast issues

#### Milestone M2.4: Validation & Integration (1 hr)

**Task 2.4.1:** Run full test suite
- **Goal:** Ensure 1,690 tests pass after Phase 2
- **Action:** Run `npm test:unit`
- **Expected Result:** ✅ 1,690 tests passing
- **Effort:** 10 mins
- **Dependency:** Task 2.3.3
- **Success Criteria:**
  - All 1,690 tests passing

**Task 2.4.2:** Run CSS linting
- **Goal:** Verify no CSS errors after opacity replacements
- **Action:** Run `npm run lint:css`
- **Expected Result:** ✅ Zero lint warnings
- **Effort:** 10 mins
- **Dependency:** Task 2.4.1
- **Success Criteria:**
  - Zero lint errors/warnings

**Task 2.4.3:** Run build validation
- **Goal:** Ensure build succeeds
- **Action:** Run `npm run build`
- **Expected Result:** ✅ Build passes (2–3s)
- **Effort:** 10 mins
- **Dependency:** Task 2.4.2
- **Success Criteria:**
  - Build succeeds
  - No errors/warnings

**Task 2.4.4:** WCAG 2.2 AA compliance (opacity focus)
- **Goal:** Verify opacity changes don't break accessibility
- **Action:**
  1. Run accessibility audit on 4 key pages
  2. Check contrast ratios (opacity shouldn't change them)
  3. Verify no visual accessibility issues
- **Expected Result:** ✅ WCAG 2.2 AA maintained
- **Effort:** 10 mins
- **Dependency:** Task 2.4.3
- **Success Criteria:**
  - Contrast ratios maintained
  - No new accessibility issues
  - Opacity precision correct

**Task 2.4.5:** Review Phase 2 commits
- **Goal:** Verify commit history is clean
- **Action:** View all Phase 2 commits with `git log`
- **Expected Result:** 3–4 logical commits
- **Effort:** 5 mins
- **Dependency:** Task 2.4.4
- **Success Criteria:**
  - Commits logical
  - Messages follow pattern

**Task 2.4.6:** Update PR #792 with Phase 2 results
- **Goal:** Document Phase 2 completion
- **Action:**
  1. Update PR #792 with:
     - Phase 2 ✅ COMPLETE
     - 88/88 opacity patterns replaced
     - 1,690 tests passing
     - 32/32 visual checks passed
     - Next: Phase 3 (custom color review)
- **Expected Result:** PR #792 updated with Phase 2 summary
- **Effort:** 10 mins
- **Dependency:** Task 2.4.5
- **Success Criteria:**
  - PR updated with Phase 2 results
  - Ready for Phase 3

---

## PHASE 3: Custom Color Review & Documentation (Dec 13–14)

### Day 3 (Dec 13) PM & Day 4 (Dec 14): Custom Colors

#### Milestone M3.1: Audit Remaining Colors (1 hr)

**Task 3.1.1:** Scan for remaining hardcoded colors (post-Phase 1 & 2)
- **Goal:** Identify all colors still hardcoded after Phases 1–2
- **Action:**
  1. Use grep to find remaining colors
  2. Create inventory of unique colors
  3. Categorize: custom-black | decorative | brand | gradient
- **Expected Result:** Complete list of ~71 remaining colors
- **Effort:** 20 mins
- **Dependency:** None (can start anytime after Phase 2 begins)
- **Success Criteria:**
  - All remaining colors identified
  - Categorized correctly
  - Counts verified

**Task 3.1.2:** Create remaining colors audit report
- **Goal:** Document all remaining hardcoded colors
- **Action:**
  ```text
  Create PHASE-3-COLORS-AUDIT.md:
  
  Custom Blacks (30 instances):
  - rgb(15 15 15 / X%) in {files}
  
  Decorative Neons (20 instances):
  - #FF10F0, #39FF14, #00F7FF in {files}
  
  Brand Colors (6 instances):
  - Facebook, Spotify, LinkedIn, Instagram in {files}
  
  Gradient/Shadow Effects (15 instances):
  - gradient stops in {files}
  ```text
- **Expected Result:** Complete audit report with file locations
- **Effort:** 20 mins
- **Dependency:** Task 3.1.1
- **Success Criteria:**
  - All ~71 colors documented
  - File locations included
  - Categories clear

**Task 3.1.3:** Identify any unexpected patterns
- **Goal:** Catch any color patterns not matching expected categories
- **Action:**
  1. Review audit report for surprises
  2. Investigate any unexpected hardcoded colors
  3. Document reasons for each
- **Expected Result:** No surprises; all colors explained
- **Effort:** 10 mins
- **Dependency:** Task 3.1.2
- **Success Criteria:**
  - All colors categorized
  - No unexplained patterns
  - Audit complete

#### Milestone M3.2: Custom Black Decision (1 hr)

**Task 3.2.1:** Analyze rgb(15 15 15) usage patterns
- **Goal:** Understand why rgb(15 15 15) is used vs deepest-dark
- **Action:**
  1. Find all files using rgb(15 15 15)
  2. Check context: dark mode, gradients, overlays?
  3. Load pages with this color and visually inspect
- **Expected Result:** Clear understanding of custom black's purpose
- **Effort:** 15 mins
- **Dependency:** Task 3.1.3
- **Success Criteria:**
  - Usage patterns understood
  - Purpose documented
  - Comparison with deepest-dark clear

**Task 3.2.2:** Test rgb(15 15 15) vs deepest-dark
- **Goal:** Determine visual impact if changed
- **Action:**
  1. Create test file replacing rgb(15 15 15) with --color-deepest-dark
  2. Load dark mode pages in browser
  3. Compare contrast and appearance
  4. Document visual impact
- **Expected Result:** Clear data on visual impact
- **Effort:** 20 mins
- **Dependency:** Task 3.2.1
- **Success Criteria:**
  - Visual impact documented
  - Contrast impact clear
  - Decision informed

**Task 3.2.3:** Lock custom black decision
- **Goal:** Decide whether to keep or map rgb(15 15 15)
- **Action:**
  1. Review analysis from 3.2.1 and 3.2.2
  2. Decision: Approve custom black OR Map to deepest-dark
  3. Document decision with rationale
  4. **Recommendation:** Approve custom black (likely intentional for dark mode)
- **Expected Result:** Decision locked in PHASE-3-DECISION.md
- **Effort:** 10 mins
- **Dependency:** Task 3.2.2
- **Success Criteria:**
  - Decision documented
  - Rationale clear
  - Approved or mapped
  - Recommendation considered

**Task 3.2.4:** Update files with decision
- **Goal:** Implement custom black decision
- **Action:**
  - **If approved:** Add code comments explaining custom black
  - **If mapped:** Replace rgb(15 15 15) with --color-deepest-dark tokens
- **Expected Result:** All custom black colors handled per decision
- **Effort:** 20 mins
- **Dependency:** Task 3.2.3
- **Success Criteria:**
  - Decision implemented
  - Comments added (if approved)
  - Tests still passing

#### Milestone M3.3: Document Out-of-System Colors (1 hr)

**Task 3.3.1:** Add comments to decorative neon colors
- **Goal:** Document why neon colors stay hardcoded
- **Action:**
  1. Find all decorative neon colors (#FF10F0, #39FF14, etc.)
  2. Add code comments:
     ```css
     /* Decorative neon pink: intentional design accent,
        not part of core palette */
     color: #FF10F0;
     ```
  3. Commit: `docs(colors): Add explanatory comments for decorative neon colors`
- **Expected Result:** All decorative colors documented
- **Effort:** 15 mins
- **Dependency:** Task 3.2.4
- **Success Criteria:**
  - All decorative colors have comments
  - Comments explain design intent
  - Committed

**Task 3.3.2:** Add comments to brand colors
- **Goal:** Document why brand colors stay hardcoded
- **Action:**
  1. Find all brand colors (Facebook, Spotify, etc.)
  2. Add code comments:
     ```css
     /* Facebook official brand color: third-party branding,
        cannot change per brand guidelines */
     color: #1877F2;
     ```
  3. Commit: `docs(colors): Add explanatory comments for brand colors`
- **Expected Result:** All brand colors documented
- **Effort:** 10 mins
- **Dependency:** Task 3.3.1
- **Success Criteria:**
  - All brand colors have comments
  - Brand compliance noted
  - Committed

**Task 3.3.3:** Add comments to gradient/shadow effects
- **Goal:** Document why gradient/shadow colors stay hardcoded
- **Action:**
  1. Find gradient stops and shadow colors
  2. Add code comments:
     ```css
     /* Gradient: intentional design effect, gradient stops
        are part of visual design theme */
     background: linear-gradient(...);
     ```
  3. Commit: `docs(colors): Add explanatory comments for gradient effects`
- **Expected Result:** All effects documented
- **Effort:** 10 mins
- **Dependency:** Task 3.3.2
- **Success Criteria:**
  - All effects documented
  - Design rationale noted
  - Committed

**Task 3.3.4:** Create final "Approved Out-of-System Colors" document
- **Goal:** Create permanent reference for why some colors stay hardcoded
- **Action:**
  ```text
  Create APPROVED-OUT-OF-SYSTEM-COLORS.md:
  
  ## Decorative Neon Colors (Keep Hardcoded)
  - #FF10F0 (neon pink): Design accent, not palette
  - #39FF14 (neon lime): Animation highlight, not palette
  - ... etc
  
  ## Brand Colors (Keep Hardcoded)
  - #1877F2 (Facebook): Official brand color
  - ... etc
  
  ## Gradient/Shadow Effects (Keep Hardcoded)
  - Gradient stops: Part of intentional design effects
  - ... etc
  
  Rationale: These colors are intentional design choices not
  part of the core 9-color palette.
  ```text
- **Expected Result:** Permanent documentation of approved colors
- **Effort:** 10 mins
- **Dependency:** Task 3.3.3
- **Success Criteria:**
  - All approved colors documented
  - Rationale clear
  - File created and linked

#### Milestone M3.4: Final Validation (1 hr)

**Task 3.4.1:** Run full test suite
- **Goal:** Ensure 1,690 tests pass after Phase 3
- **Action:** Run `npm test:unit`
- **Expected Result:** ✅ 1,690 tests passing
- **Effort:** 10 mins
- **Dependency:** Task 3.3.4
- **Success Criteria:**
  - All 1,690 tests passing

**Task 3.4.2:** Run CSS linting
- **Goal:** Verify CSS clean after all phases
- **Action:** Run `npm run lint:css`
- **Expected Result:** ✅ Zero lint warnings
- **Effort:** 10 mins
- **Dependency:** Task 3.4.1
- **Success Criteria:**
  - Zero lint errors/warnings

**Task 3.4.3:** Run build validation
- **Goal:** Final build check
- **Action:** Run `npm run build`
- **Expected Result:** ✅ Build passes
- **Effort:** 10 mins
- **Dependency:** Task 3.4.2
- **Success Criteria:**
  - Build succeeds

**Task 3.4.4:** WCAG 2.2 AA final compliance check
- **Goal:** Verify all phases maintain accessibility
- **Action:**
  1. Run accessibility audit on 4 key pages
  2. Final contrast ratio check
  3. Keyboard navigation verification
- **Expected Result:** ✅ WCAG 2.2 AA maintained
- **Effort:** 10 mins
- **Dependency:** Task 3.4.3
- **Success Criteria:**
  - Full compliance maintained
  - No new issues

**Task 3.4.5:** Review all Phase 3 commits
- **Goal:** Verify Phase 3 commit history
- **Action:** Review all Phase 3 commits with `git log`
- **Expected Result:** 3–4 logical commits (custom black + neon + brand + effects)
- **Effort:** 5 mins
- **Dependency:** Task 3.4.4
- **Success Criteria:**
  - Commits logical
  - Messages follow pattern

**Task 3.4.6:** Update CLAUDE.md with Spec 008 completion
- **Goal:** Mark Spec 008 as complete in project docs
- **Action:**
  1. Update CLAUDE.md with:
     - Spec 008: ✅ COMPLETE (Phases 1–3 finished Dec 11–14)
     - All 1,312 colors: ✅ 100% categorized
     - 1,690 tests: ✅ Passing
     - Visual regression: ✅ Passed (32/32 checks)
     - Next: Merge PR #792 to main
  2. Commit: `docs: Mark Spec 008 CSS color remediation complete`
- **Expected Result:** CLAUDE.md updated with completion status
- **Effort:** 10 mins
- **Dependency:** Task 3.4.5
- **Success Criteria:**
  - CLAUDE.md updated
  - Status clear
  - Next steps noted

**Task 3.4.7:** Update PR #792 final status and prepare for merge
- **Goal:** Complete PR #792 and prepare for merge to main
- **Action:**
  1. Update PR #792 description with:
     - Phase 1 ✅ COMPLETE (227 hex colors → tokens)
     - Phase 2 ✅ COMPLETE (88 opacity patterns → tokens)
     - Phase 3 ✅ COMPLETE (71 colors categorized & documented)
     - Total: 1,312/1,312 hardcoded instances processed
     - Quality Gates:
       - ✅ 1,690 unit tests passing
       - ✅ CSS linting clean
       - ✅ Build validation passing
       - ✅ 32/32 visual regression checks passed
       - ✅ WCAG 2.2 AA compliance maintained
       - ✅ All commits pushed
       - ✅ Ready for review and merge to main
  2. Mark PR as ready for review
- **Expected Result:** PR #792 complete and ready to merge
- **Effort:** 10 mins
- **Dependency:** Task 3.4.6
- **Success Criteria:**
  - PR status updated
  - All quality gates documented
  - Ready for merge to main

---

## Daily Task Summary

| Day | Date | Phase | Tasks | Hours | Milestones |
|-----|------|-------|-------|-------|-----------|
| 1 | Dec 11 | 1 | M1.1–M1.2 (10 tasks) | 3–4 | Prep + 5 high-impact files |
| 2 | Dec 12 | 1 & 2 | M1.3–M2.1 (11 tasks) | 4–5 | Remaining files + opacity prep |
| 3 | Dec 13 | 2 & 3 | M2.2–M3.2 (11 tasks) | 3–4 | Opacity + custom black decision |
| 4 | Dec 14 | 3 | M3.3–M3.4 (9 tasks) | 2–3 | Documentation + final validation |
| **TOTAL** | **Dec 11–14** | **1–3** | **41 tasks** | **11–17h** | **All phases complete** |

---

## Success Criteria Checklist

### Post-Phase 1 (Dec 12)
- [ ] 227 hex colors replaced → tokens
- [ ] 1,690 tests passing
- [ ] CSS linting clean
- [ ] 32/32 visual checks passed
- [ ] WCAG 2.2 AA compliance maintained
- [ ] PR #792 updated

### Post-Phase 2 (Dec 13)
- [ ] 88 opacity patterns replaced → tokens
- [ ] 1,690 tests passing (no regressions)
- [ ] Opacity rendering verified
- [ ] Dark mode opacity correct
- [ ] PR #792 updated

### Post-Phase 3 (Dec 14)
- [ ] 71 remaining colors categorized
- [ ] Custom black decision locked
- [ ] Decorative neons documented
- [ ] Brand colors documented
- [ ] Gradient/shadow effects documented
- [ ] 1,690 tests passing (final)
- [ ] CLAUDE.md updated
- [ ] PR #792 ready for merge

---

## Tips for Success

1. **Daily Check-ins:** End each day by updating PR #792 with progress
2. **Test After Batches:** Run test suite after each batch (every 10–15 files)
3. **Visual Spot Checks:** Daily quick visual check of key pages
4. **Commit Discipline:** Logical, grouped commits (high-impact → batches → effects)
5. **Documentation Trail:** Comment on why colors stay hardcoded as you go
6. **No Merge Until Complete:** Keep PR #792 as draft until all 41 tasks done

---

**Task Breakdown Status:** ✅ LOCKED & READY  
**Total Tasks:** 41  
**Estimated Effort:** 11–17 hours over 4 days  
**Next Step:** Begin Day 1 tasks (Tasks 1.1.1 → 1.1.2 → 1.1.3 → 1.1.4)

---

*Generated by `/speckit-tasks` on 2026-12-10*  
*Ready to execute starting Dec 11, 2026*
