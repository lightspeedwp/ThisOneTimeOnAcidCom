# Specification 003 Phase 2b: Task Breakdown

**Status:** Ready for execution  
**Branch:** `feat/spec-003-phase-2b-token-alignment`  
**Timeline:** 3–4 days (18–27 hours)  
**Total Tasks:** 37  

---

## Day 1: Old Token Migration (7 files)

**Goal:** Migrate all files from `--wp--preset--*` naming to v2.0 tokens  
**Effort:** 3–5 hours  
**Files affected:** 7  

### Task T001: TypeformEmbed.md — Migrate 6 token references
- **File:** `guidelines/components/TypeformEmbed.md`
- **Work:** Replace all `--wp--preset--*` with v2.0 tokens
- **Example mappings:**
  - `--wp--preset--color--neon-pink` → `--color-neon-pink`
  - `--wp--preset--border-radius--xl` → `--border-radius-xl`
  - `--wp--preset--shadow--card` → `--shadow-md`
- **Success criteria:** All 6 tokens migrated; file lints clean
- **Est. time:** 20 min
- **Status:** ⬜ Not started

### Task T002: design-system-reference.md — Migrate 15+ token references
- **File:** `guidelines/design-tokens/design-system-reference.md`
- **Work:** Highest priority; this file documents tokens, so update all references
- **Strategy:** Grep for all `wp--preset` instances; replace each one
- **Success criteria:** Zero `wp--preset` remaining; file lints clean
- **Est. time:** 45 min
- **Status:** ⬜ Not started

### Task T003: responsive-design.md — Migrate 4 spacing tokens
- **File:** `guidelines/responsive-design.md`
- **Work:** Replace spacing token references (e.g., `--wp--preset--spacing--md` → `--spacing-md`)
- **Success criteria:** All 4 tokens migrated; linting passes
- **Est. time:** 15 min
- **Status:** ⬜ Not started

### Task T004: responsive/README.md — Migrate 3 spacing tokens
- **File:** `guidelines/responsive/README.md`
- **Work:** Similar to T003; spacing token migration
- **Success criteria:** 3 tokens migrated; linting passes
- **Est. time:** 10 min
- **Status:** ⬜ Not started

### Task T005: wordpress-preset-system.md — Rewrite for v2.0
- **File:** `guidelines/wordpress-preset-system.md`
- **Work:** This file is about old WordPress tokens; rewrite to reference v2.0 instead
- **Strategy:** Explain v2.0 naming convention; show old → new mapping; deprecate old approach
- **Success criteria:** File explains v2.0, not WordPress legacy tokens; linting passes
- **Est. time:** 60 min (most complex; content rewrite)
- **Status:** ⬜ Not started

### Task T006: accessibility-report-feb-2025.md — Migrate 2 tokens
- **File:** `guidelines/accessibility-report-feb-2025.md`
- **Work:** Replace 2 token references (likely colors or spacing)
- **Success criteria:** 2 tokens migrated; linting passes
- **Est. time:** 10 min
- **Status:** ⬜ Not started

### Task T007: performance-optimization-report.md — Migrate 1 token
- **File:** `guidelines/performance-optimization-report.md`
- **Work:** Replace 1 `wp--preset` reference
- **Success criteria:** Token migrated; linting passes
- **Est. time:** 5 min
- **Status:** ⬜ Not started

### Task T008: Day 1 Verification
- **Work:** Verify all 7 files are complete and linting clean
- **Checklist:**
  - [ ] All 7 files edited
  - [ ] `grep -r "wp--preset" guidelines/ | grep -c "TYPE"` = 0 (zero old tokens)
  - [ ] `npm run lint:markdown guidelines/` passes
  - [ ] `git status` shows only expected files modified
- **Success criteria:** All checks pass; ready for Day 2
- **Est. time:** 15 min
- **Status:** ⬜ Not started

### Task T009: Day 1 Commit
- **Work:** Commit all Day 1 changes
- **Command:**
  ```bash
  git add guidelines/components/TypeformEmbed.md \
    guidelines/design-tokens/design-system-reference.md \
    guidelines/responsive-design.md \
    guidelines/responsive/README.md \
    guidelines/wordpress-preset-system.md \
    guidelines/accessibility-report-feb-2025.md \
    guidelines/performance-optimization-report.md
  
  git commit -m "docs: migrate old wp--preset tokens to design system v2.0 (Day 1)"
  ```
- **Success criteria:** Commit succeeds; pre-commit hooks pass
- **Est. time:** 5 min
- **Status:** ⬜ Not started

**Day 1 Summary:**
- ✅ 7 files migrated from old tokens
- ✅ All linting passes
- ✅ Zero hardcoded colors (focus: tokens only)
- ✅ Committed to branch

---

## Days 2–3: Hardcoded Color Replacement (40 files)

**Goal:** Replace hardcoded hex/RGB colors with v2.0 token references  
**Effort:** 8–12 hours (spread across 2 days)  
**Files affected:** 40  

### Task T010: Create color mapping reference (before starting)
- **Work:** Build a quick lookup table of common colors → tokens for Day 2–3
- **Reference:**
  ```
  #FF006E → --color-neon-pink
  #00F5FF → --color-neon-cyan
  #FFFF00 → --color-neon-yellow
  #39FF14 → --color-neon-green
  #BC13FE → --color-neon-purple
  #f6f2eb → --color-warm-cream
  #8B6F47 → --color-warm-brown
  #0a0a0a → --color-deepest-dark
  [... see plan.md for complete list]
  ```
- **Success criteria:** Reference list saved locally; ready for quick lookup
- **Est. time:** 10 min
- **Status:** ⬜ Not started

### Task T011–T020: Color Palette & Icon Files (10 files)
**Day 2 Morning (2–3 hours)**

#### T011: color-palette.md — Replace 5 hex colors
- **File:** `guidelines/color-palette.md`
- **Work:** Replace neon colors with token names
- **Example:** `Neon Pink: #FF006E` → `Neon Pink: --color-neon-pink`
- **Est. time:** 15 min

#### T012–T020: Component/Icon files (9 files, varied colors)
- **Files:** ColorfulIcons.md, Logo.md, SearchBar.md, + 6 more (smaller components)
- **Work:** 1–2 colors per file; use mapping reference from T010
- **Strategy:** Process in parallel; each ~10–15 min per file
- **Est. time:** 2 hours for 9 files

### Task T021–T035: Major Component Files (15 files)
**Day 2 Afternoon + Day 3 Morning (5–7 hours)**

#### T021: Footer.md — Replace 3–5 colors
#### T022: Pagination.md — Replace 2–3 colors
#### T023: ImageGallery.md — Replace 2–3 colors
#### T024: LoadingSpinner.md — Replace 1–2 colors
#### T025: ShareComponent.md — Replace 2–3 colors
#### T026: BlogCard.md — Replace 3–4 colors
#### T027: SocialLinks.md — Replace 2–3 colors
#### T028: Header.md — Replace 3–4 colors
#### T029: HeroSection.md — Replace 3–5 colors
#### T030: Modal.md — Replace 2–3 colors
#### T031: CategoryFilter.md — Replace 1–2 colors
#### T032–T035: 4 more component files (2–3 colors each)

**Task pattern for each:**
- Open file
- Use `grep -E "#[0-9a-fA-F]{6}|rgb\(" filename` to find colors
- Match to v2.0 tokens using mapping from T010
- Replace in markdown (wrap token names in backticks)
- Lint file
- Est. time per file: 10–15 min

### Task T036: Days 2–3 Verification
- **Work:** Verify all 40 files complete and color-free
- **Checklist:**
  - [ ] All 40 files edited
  - [ ] `grep -rE "#[0-9a-fA-F]{6}|rgb\(" guidelines/ | grep -v "token\|example\|reference" | wc -l` = 0
  - [ ] `npm run lint:markdown guidelines/` passes (all 40 files)
  - [ ] No new errors in build
- **Success criteria:** All checks pass; ready for Day 4
- **Est. time:** 20 min
- **Status:** ⬜ Not started

### Task T037: Days 2–3 Commit
- **Work:** Commit all 40 color replacements
- **Command:**
  ```bash
  git add guidelines/
  git commit -m "docs: replace 40 hardcoded colors with design system v2.0 tokens (Days 2-3)"
  ```
- **Success criteria:** Commit succeeds; pre-commit hooks pass
- **Est. time:** 5 min
- **Status:** ⬜ Not started

**Days 2–3 Summary:**
- ✅ 40 files migrated from hardcoded colors
- ✅ All linting passes
- ✅ Zero hardcoded colors remaining (executable guidelines)
- ✅ Committed to branch

---

## Day 4: Reference Docs + Verification + Finalization

**Goal:** Create token mapping doc, update master reference, verify everything, finalize PR  
**Effort:** 7–10 hours  

### Task T038: Create DESIGN-TOKENS-REFERENCE.md
**Day 4 Morning (3–4 hours)**

- **File:** `guidelines/DESIGN-TOKENS-REFERENCE.md` (new)
- **Work:** Build comprehensive old → new token mapping
- **Structure:**
  ```markdown
  # Design Tokens Reference
  
  ## Quick Navigation
  - [Neon Colors](#neon-colors)
  - [Warm Colors](#warm-colors)
  - [Dark/Neutral Colors](#darkneutral-colors)
  - [Spacing Tokens](#spacing-tokens)
  - [Shadows, Borders, Z-Index, Transitions](#other-tokens)
  
  ## Neon Colors
  | Old | New | RGB | Used In |
  | --- | --- | --- | --- |
  | Various | --color-neon-pink | #FF006E | TypeformEmbed.md, Footer.md, ... |
  
  [... repeat for all 321 mappings, organized by category]
  
  ## Color Gaps (Phase 3 Candidates)
  [List any colors not in v2.0]
  ```
- **Success criteria:** Comprehensive mapping (321 instances); linting passes
- **Est. time:** 3–4 hours
- **Status:** ⬜ Not started

### Task T039: Update DESIGN-SYSTEM-GUIDELINES.md
**Day 4 Late Morning (2–3 hours)**

- **File:** `.github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md`
- **Work:** Add real examples from updated guidelines
- **Changes:**
  1. Add "Real-World Examples" section
  2. Show before/after from actual guidelines
  3. Add cross-references to updated files
  4. Add migration path section for legacy references
- **Success criteria:** Master reference includes guidelines examples; linting passes
- **Est. time:** 2–3 hours
- **Status:** ⬜ Not started

### Task T040: Run Comprehensive Verification
**Day 4 Afternoon (1–2 hours)**

- **Checklist:**
  ```bash
  # T040.1: Old tokens
  grep -r "wp--preset" guidelines/ | wc -l  # Should be 0
  
  # T040.2: Hardcoded colors
  grep -rE "#[0-9a-fA-F]{6}|rgb\(" guidelines/ | \
    grep -v "token\|example\|reference" | wc -l  # Should be 0
  
  # T040.3: Linting
  npm run lint:markdown guidelines/  # Should pass
  
  # T040.4: Build
  npm run build  # Should succeed
  
  # T040.5: Tests
  npm test  # Should pass
  
  # T040.6: Audit script (if exists)
  ./scripts/audit-guidelines-tokens.sh  # Should report 0 gaps
  ```
- **Success criteria:** All 6 checks pass ✅
- **Est. time:** 1–2 hours
- **Status:** ⬜ Not started

### Task T041: Final Git Status Check
**Day 4 Late Afternoon (15 min)**

- **Work:** Verify git status is clean and expected
- **Checklist:**
  - [ ] `git status` shows only spec/ and guidelines/ changes
  - [ ] No untracked files
  - [ ] No staged changes from other work
  - [ ] Ready to push
- **Success criteria:** `git status` clean; ready for PR
- **Est. time:** 5–10 min
- **Status:** ⬜ Not started

### Task T042: Final Commit & Push
**Day 4 EOD (10 min)**

- **Work:** Commit reference docs and push to remote
- **Commands:**
  ```bash
  git add guidelines/DESIGN-TOKENS-REFERENCE.md \
    .github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md \
    .github/specs/003-refactor-guidelines-phase-2b/
  
  git commit -m "docs: create design token reference and finalize Phase 2b"
  
  git push origin feat/spec-003-phase-2b-token-alignment
  ```
- **Success criteria:** Push succeeds; pre-push hooks pass; branch up-to-date on remote
- **Est. time:** 5–10 min
- **Status:** ⬜ Not started

### Task T043: Create Pull Request
**Day 4 Final (10 min)**

- **Work:** Create PR on GitHub for review
- **PR Details:**
  - **Title:** `feat: Align 47 guidelines with Design System v2.0 tokens`
  - **Branch:** `feat/spec-003-phase-2b-token-alignment` → `main`
  - **Description:**
    ```markdown
    ## Summary
    - Migrated 7 files from deprecated --wp--preset-- tokens to v2.0
    - Replaced hardcoded colors in 40 files with token references
    - Created DESIGN-TOKENS-REFERENCE.md (321-instance mapping)
    - Updated DESIGN-SYSTEM-GUIDELINES.md with real examples
    
    ## Changes
    - Total files updated: 47
    - Total mappings: 321
    - Tokens: Old WordPress (--wp--preset--*) → New semantic (--color-*, --spacing-*, etc.)
    - Zero hardcoded colors remaining
    
    ## Testing
    - [x] All files pass markdown linting
    - [x] Build succeeds
    - [x] All tests pass
    - [x] Audit verification passes (0 old tokens, 0 hardcoded colors)
    
    ## References
    - Specification: .github/specs/003-refactor-guidelines-phase-2b/spec.md
    - Audit Report: .github/specs/003-refactor-guidelines/GUIDELINES-TOKEN-ALIGNMENT-AUDIT.md
    - Design System v2.0: .github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md
    ```
  - **Status:** Draft (ready for review, not auto-merge)
- **Success criteria:** PR created; visible on GitHub; CI/CD running
- **Est. time:** 5–10 min
- **Status:** ⬜ Not started

**Day 4 Summary:**
- ✅ DESIGN-TOKENS-REFERENCE.md created (321 mappings)
- ✅ DESIGN-SYSTEM-GUIDELINES.md updated with examples
- ✅ All verification checks pass (0 old tokens, 0 hardcoded colors)
- ✅ PR created and ready for review

---

## Task Summary by Day

| Day | Tasks | Focus | Effort | Status |
|-----|-------|-------|--------|--------|
| **Day 1** | T001–T009 | Old token migration (7 files) | 3–5 hrs | ⬜ Ready |
| **Days 2–3** | T010–T037 | Hardcoded color replacement (40 files) | 8–12 hrs | ⬜ Ready |
| **Day 4** | T038–T043 | Reference docs + verification + PR | 7–10 hrs | ⬜ Ready |
| **TOTAL** | **43 tasks** | **47 files updated** | **18–27 hrs** | ⬜ Ready |

---

## Task Tracking

### How to Track Progress
- [ ] Copy this file locally
- [ ] Update status as you complete each task
- [ ] Change ⬜ to ✅ when done
- [ ] Add timestamps (optional): `✅ 10:30 AM`

### Progress Checkpoints
- **Day 1 EOD:** Tasks T001–T009 complete (100% old tokens done)
- **Day 3 EOD:** Tasks T010–T037 complete (100% colors done)
- **Day 4 EOD:** Tasks T038–T043 complete (spec 2b fully done)

---

## Dependencies & Blockers

| Task | Depends On | Blocker? |
|------|-----------|----------|
| T001–T007 | None | ❌ No |
| T008 | T001–T007 | ❌ No |
| T010 | None (reference) | ❌ No |
| T011–T035 | T010 | ❌ No |
| T036 | T011–T035 | ❌ No |
| T038 | T008, T036 | ❌ No |
| T039 | T038 | ❌ No |
| T040 | T038, T039 | ❌ No |
| T041 | T040 | ❌ No |
| T042 | T041 | ❌ No |
| T043 | T042 | ❌ No |

**No critical blockers.** Tasks can proceed as outlined; sequential within days.

---

## Success Criteria Checklist

- [ ] ✅ All 7 old-token files migrated (Day 1)
- [ ] ✅ All 40 color files migrated (Days 2–3)
- [ ] ✅ Zero `wp--preset--` references remaining
- [ ] ✅ Zero hardcoded colors remaining (executable guidelines)
- [ ] ✅ DESIGN-TOKENS-REFERENCE.md created (321 mappings)
- [ ] ✅ DESIGN-SYSTEM-GUIDELINES.md updated with examples
- [ ] ✅ All markdown linting passes
- [ ] ✅ Build succeeds
- [ ] ✅ All tests pass
- [ ] ✅ PR created and ready for review

---

**Task List Status:** ✅ Ready for Day 1 start  
**Last Updated:** 2026-12-12  
**Execution Approval:** All decisions locked (D1, D2, D3)  
**Clarifications:** All 10 questions resolved (Q1–Q10)  

---

**Start Day 1 whenever ready. Good luck! 🚀**
