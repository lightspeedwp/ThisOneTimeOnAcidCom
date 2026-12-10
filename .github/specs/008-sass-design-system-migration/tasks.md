# Specification 008: SASS Design System Migration — Task Breakdown

**Status:** Ready for Implementation
**Owner:** @ashley
**Created:** 2026-12-09
**Branch:** `feat/sass-design-system-migration`

---

## Overview

This document breaks down the extended 4-phase implementation plan into 28 actionable tasks with:
- Live site design audit + token extraction + SCSS setup (Phase 1)
- Gradual migration + page design alignment (Phase 2, 3 parallel tracks)
- Governance & validation (Phase 3)
- Documentation & rollout (Phase 4)

**Total Tasks:** 28
**Total Estimated Effort:** ~153 person-hours over 6–8 weeks

---

## Phase 1: Token Extraction & SCSS Structure (Week 1–2)

**Goal:** Set up SCSS tooling and extract all design tokens
**Effort:** 40 hours (~20 story points)
**Owner:** Lead Developer

### Milestone 1.1: SCSS Tooling Setup (5–8 hours, 3 SP)

#### Task 1.1.1: Install SASS Package
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Add `sass` package to `devDependencies` in `package.json`
- Run `npm install` and verify installation
- Verify Vite compiles `.scss` files automatically
- Create test file: `src/styles/test.scss`
- Verify build produces `dist/app.css` without errors

**Acceptance Criteria:**
- [ ] `sass` v1.69+ installed
- [ ] `npm run build` compiles `.scss` → `.css` without errors
- [ ] No new Vite configuration needed
- [ ] Build output includes compiled CSS

**Blockers:** None
**Testing:** Manual build verification

---

#### Task 1.1.2: Create SCSS Directory Structure
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Create directory: `src/styles/`
- Create partial files:
  - `_tokens.scss` (empty; to be populated)
  - `_mixins.scss` (empty; to be populated)
  - `_base.scss` (empty; to be populated)
  - `_typography.scss` (empty; to be populated)
  - `_utilities.scss` (empty; to be populated)
- Create `index.scss` orchestration file with imports
- Rename/move `default-shadcn-theme.css` → backup

**Acceptance Criteria:**
- [ ] Directory structure created
- [ ] All 5 partial files exist
- [ ] `index.scss` imports all partials in correct order
- [ ] Build succeeds with empty partials (produces valid CSS)

**Blockers:** Task 1.1.1 (SASS install)
**Testing:** Build verification

---

#### Task 1.1.3: Setup Build Scripts
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Add script: `"build:css"` to run Vite CSS compilation
- Add script: `"dev:css"` for watch mode (optional)
- Update `package.json` to reference SCSS entry point
- Verify scripts work locally
- Document in README

**Acceptance Criteria:**
- [ ] `npm run build:css` works
- [ ] `npm run build` includes CSS compilation
- [ ] Scripts documented in README

**Blockers:** Task 1.1.1 & 1.1.2
**Testing:** Manual script verification

---

### Milestone 1.2: Token Extraction (10–12 hours, 5–6 SP)

#### Task 1.2.1: Audit & Inventory Current CSS
| **Effort:** 3 hours | **SP:** 2 | **Assignee:** Dev + QA |
**Description:**
- Read through `default-shadcn-theme.css` completely
- Create spreadsheet/table of all CSS values by category:
  - **Colors:** Extract all hex/rgb values, grouping by semantic use (primary, success, warning, etc.)
  - **Spacing:** Extract all px values (margins, paddings, gaps)
  - **Typography:** Extract font families, sizes, weights, line heights
  - **Shadows:** Extract box-shadow definitions
  - **Border Radius:** Extract border-radius values
  - **Z-index:** Extract z-index values
  - **Transitions:** Extract animation/transition definitions
- Document current CSS variable names (--color-primary, etc.)
- Note which values are currently CSS custom properties vs. hardcoded

**Deliverable:** `INVENTORY.md` or spreadsheet with 150+ entries
**Acceptance Criteria:**
- [ ] All CSS values extracted to inventory
- [ ] Grouped by token category
- [ ] Current CSS variable names documented
- [ ] Any computed values (calc(), gradients) noted

**Blockers:** None
**Testing:** Peer review of inventory

---

#### Task 1.2.2: Define Token Naming Convention
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Architect + Dev |
**Description:**
- Review current CSS variable naming (--color-primary, etc.)
- Define SCSS variable naming convention:
  - Pattern: `$<category>-<semantic>-<scale>` (e.g., `$color-primary-500`)
  - Document rationale for each part
  - Establish consistency rules
- Create examples for each token category
- Document in `src/styles/README.md` (draft)

**Deliverable:** Naming convention documented
**Acceptance Criteria:**
- [ ] Convention defined and documented
- [ ] Examples for all token categories
- [ ] Team consensus on naming
- [ ] README draft updated

**Blockers:** Task 1.2.1
**Testing:** Peer review; team sign-off

---

#### Task 1.2.3: Extract & Organize Token Values
| **Effort:** 5 hours | **SP:** 2 | **Assignee:** Dev |
**Description:**
- For each token category (colors, spacing, typography, etc.):
  - Convert CSS values → SCSS variables using naming convention
  - Organize values logically (e.g., color scale 50–900)
  - Add comments explaining semantic use
  - Handle computed values (calc(), gradients) appropriately
- Create `_tokens.scss` with:
  - Organized sections for each category
  - Inline comments for semantic meaning
  - Proper grouping (primary colors, then secondary, etc.)
- Verify all 150+ values extracted

**Deliverable:** Complete `_tokens.scss`
**Acceptance Criteria:**
- [ ] All inventory values → SCSS variables
- [ ] Proper naming convention applied
- [ ] Organized into logical sections
- [ ] Comments explain semantic use
- [ ] File compiles without errors
- [ ] Zero style values lost in translation

**Blockers:** Task 1.2.1 & 1.2.2
**Testing:** Code review; CSS generation verification

---

#### Task 1.2.4: Create Mixin Library
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Create `_mixins.scss` with commonly used patterns:
  - **Responsive breakpoints:** `@mixin respond-to($breakpoint)`
  - **Flexbox utilities:** `@mixin flex-center`, `@mixin flex-between`, etc.
  - **Text utilities:** `@mixin truncate`, `@mixin line-clamp($lines)`, etc.
  - **Elevation/shadows:** `@mixin elevation($level)` mapping to token values
  - **Responsive text:** `@mixin responsive-font-size($mobile, $desktop)`
- Document each mixin with usage examples
- Keep library minimal; avoid over-engineering

**Deliverable:** `_mixins.scss` with 10–15 reusable mixins
**Acceptance Criteria:**
- [ ] Common patterns captured as mixins
- [ ] Each mixin documented with usage
- [ ] Mixins map to token values where applicable
- [ ] File compiles without errors

**Blockers:** Task 1.1.3
**Testing:** Code review; example usage verification

---

### Milestone 1.3: SCSS Structure Integration (8–10 hours, 4–5 SP)

#### Task 1.3.1: Create Global Base Styles
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Create `_base.scss` with:
  - CSS resets (using Tailwind/normalize baseline)
  - Global font definitions (from `_tokens.scss`)
  - Root CSS custom properties (convert SCSS variables → CSS vars)
  - Base heading, paragraph, link styles
  - Form element resets
- Avoid duplicating Tailwind's defaults
- Reference token variables for consistency

**Deliverable:** `_base.scss` with global styles
**Acceptance Criteria:**
- [ ] Base styles defined
- [ ] All token references work
- [ ] File compiles without errors
- [ ] Consistent with Tailwind baseline

**Blockers:** Task 1.2.3
**Testing:** Visual inspection

---

#### Task 1.3.2: Create Typography Styles
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Create `_typography.scss` with:
  - Font-face declarations (if any custom fonts)
  - Utility classes for text sizes (`.text-sm`, `.text-base`, `.text-lg`, etc.)
  - Utility classes for font weights (`.font-normal`, `.font-bold`, etc.)
  - Line height utilities
  - Letter spacing utilities
  - All referencing `_tokens.scss` values
- Keep utilities that don't conflict with Tailwind

**Deliverable:** `_typography.scss` with font utilities
**Acceptance Criteria:**
- [ ] Typography tokens defined
- [ ] Utility classes created
- [ ] All reference token variables
- [ ] File compiles without errors

**Blockers:** Task 1.2.3
**Testing:** Code review

---

#### Task 1.3.3: Create Utilities (if needed)
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Review if additional CSS utilities are needed beyond Tailwind
- Create `_utilities.scss` with:
  - Custom utilities (if needed)
  - Layout helpers
  - Other cross-cutting concerns
- Use sparingly; prefer Tailwind utilities where possible

**Deliverable:** `_utilities.scss` (may be minimal)
**Acceptance Criteria:**
- [ ] Utilities defined (or file marked as unused)
- [ ] All reference token variables
- [ ] No duplication with Tailwind

**Blockers:** Task 1.2.3
**Testing:** Code review

---

#### Task 1.3.4: Compile & Verify Output
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev + QA |
**Description:**
- Run `npm run build`
- Compare generated CSS with original `default-shadcn-theme.css`
- Verify CSS is functionally identical:
  - Same color values (may be different format, e.g., hex vs. rgb)
  - Same spacing values
  - Same font definitions
  - Same shadows and other values
- Document any intentional differences
- Fix any issues with token extraction or compilation

**Deliverable:** Build verification report
**Acceptance Criteria:**
- [ ] Build succeeds without errors
- [ ] Generated CSS matches original (functionally)
- [ ] No CSS values lost
- [ ] All tokens properly compiled

**Blockers:** Task 1.3.1–1.3.3
**Testing:** CSS comparison; build verification

---

### Milestone 1.4: Visual Regression Testing (5–8 hours, 3–4 SP)

#### Task 1.4.1: Setup Visual Testing Baseline
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** QA |
**Description:**
- Build current site with original CSS (baseline)
- Run site locally on key pages:
  - Homepage
  - Components showcase (if available)
  - Forms page
  - Buttons, cards, modals
- Take screenshots at multiple breakpoints (mobile, tablet, desktop)
- Store baseline screenshots for comparison
- Document environment (browser, OS, screen size)

**Deliverable:** Baseline screenshots
**Acceptance Criteria:**
- [ ] Baseline screenshots captured
- [ ] All key pages covered
- [ ] Multiple breakpoints tested
- [ ] Environment documented

**Blockers:** None (use original CSS)
**Testing:** Manual

---

#### Task 1.4.2: Run with SCSS-Generated CSS
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** QA |
**Description:**
- Build site with new SCSS-generated CSS
- Run site locally on same pages
- Take screenshots at same breakpoints
- Store SCSS screenshots for comparison

**Deliverable:** SCSS screenshots
**Acceptance Criteria:**
- [ ] Screenshots captured with SCSS CSS
- [ ] Same pages and breakpoints as baseline
- [ ] Screenshots ready for comparison

**Blockers:** Task 1.3.4 & 1.4.1
**Testing:** Manual

---

#### Task 1.4.3: Compare & Report Regressions
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** QA |
**Description:**
- Compare baseline vs. SCSS screenshots side-by-side
- Use visual diff tools (Chromatic, Percy, manual pixel-peeping, etc.)
- Document any differences found
- For each difference, determine if:
  - **Expected:** Intentional rounding or format change (OK)
  - **Bug:** Actual visual regression (needs fixing)
  - **Question:** Unclear if regression (escalate)
- Create bug report for any regressions found

**Deliverable:** Visual regression report
**Acceptance Criteria:**
- [ ] All pages compared
- [ ] Differences documented
- [ ] Categorized as expected/bug/question
- [ ] Bugs reported with evidence

**Blockers:** Task 1.4.2
**Testing:** Manual visual inspection

---

#### Task 1.4.4: Fix Any Regressions
| **Effort:** 2–3 hours | **SP:** 1–2 | **Assignee:** Dev |
**Description:**
- For each regression found in Task 1.4.3:
  - Identify root cause (token value, mixin, etc.)
  - Fix the SCSS/token definition
  - Rebuild and verify fix
  - Re-test with QA
- Iterate until zero regressions

**Deliverable:** Fixed SCSS code
**Acceptance Criteria:**
- [ ] All regressions addressed
- [ ] Fixes verified by QA
- [ ] Zero visual differences remaining
- [ ] Build succeeds

**Blockers:** Task 1.4.3
**Testing:** Visual regression re-testing

---

## Phase 2: Build Configuration & Token Linting (Week 2–3)

**Goal:** Add build-time validation to enforce token usage
**Effort:** 30 hours (~15 story points)
**Owner:** Lead Developer + DevOps

### Milestone 2.1: stylelint Setup (8–10 hours, 4–5 SP)

#### Task 2.1.1: Install stylelint Packages
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Add to devDependencies:
  - `stylelint`
  - `stylelint-config-standard-scss`
  - `postcss` (dependency)
- Run `npm install`
- Verify versions compatible with Vite

**Deliverable:** Packages installed
**Acceptance Criteria:**
- [ ] stylelint v15+ installed
- [ ] SCSS config installed
- [ ] No dependency conflicts
- [ ] Versions documented

**Blockers:** None
**Testing:** `npm list stylelint`

---

#### Task 2.1.2: Create stylelint Configuration
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Create `.stylelintrc.json` with:
  - `extends: ["stylelint-config-standard-scss"]`
  - Standard CSS rules (no unused selectors, etc.)
  - SCSS-specific rules (variable naming, nesting, etc.)
  - Custom rules (defined in Task 2.2)
  - Ignore patterns (node_modules, dist, etc.)
- Document each rule with rationale
- Test with existing CSS files

**Deliverable:** `.stylelintrc.json`
**Acceptance Criteria:**
- [ ] Configuration file created
- [ ] Standard rules enabled
- [ ] Custom rule references added
- [ ] Linting runs without errors on existing code

**Blockers:** Task 2.1.1
*_Testing:** `npx stylelint src/styles/**/_.scss`

---

#### Task 2.1.3: Add Lint Scripts to package.json
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Add scripts:
  - `"lint:css"` — Run stylelint on all CSS/SCSS
  - `"lint:css:fix"` — Auto-fix lint issues
  - `"lint"` — Include CSS linting in main lint script
- Update README with lint command documentation
- Test scripts locally

**Deliverable:** Updated `package.json`
**Acceptance Criteria:**
- [ ] Scripts added
- [ ] Scripts execute correctly
- [ ] Documented in README

**Blockers:** Task 2.1.2
**Testing:** `npm run lint:css`

---

#### Task 2.1.4: Integrate with CI/CD
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** DevOps |
**Description:**
- Update GitHub Actions workflow (`.github/workflows/*.yml`):
  - Add step: `npm run lint:css` after build step
  - Fail workflow if linting errors detected
  - Report lint errors in PR
- Test workflow locally (act) or in test branch
- Document in CONTRIBUTING.md

**Deliverable:** Updated GitHub Actions workflow
**Acceptance Criteria:**
- [ ] Lint step added to CI
- [ ] Workflow fails on lint errors
- [ ] PR comments show lint errors
- [ ] Workflow tested and working

**Blockers:** Task 2.1.3
**Testing:** Push test branch; verify CI/CD

---

#### Task 2.1.5: Setup Lefthook Pre-commit Hook
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Update Lefthook configuration (`.lefthook.yml` or `lefthook-local.yml`):
  - Add hook: `npm run lint:css` before commit
  - Option to auto-fix or warn
  - Staged files only (don't lint entire repo)
- Test locally:
  - Try to commit file with lint error
  - Verify hook blocks commit
  - Verify `--no-verify` bypasses (should require explicit override)
- Document in CONTRIBUTING.md

**Deliverable:** Updated Lefthook configuration
**Acceptance Criteria:**
- [ ] Pre-commit hook configured
- [ ] Hook runs stylelint on staged files
- [ ] Hook blocks commits with lint errors
- [ ] Developers can override with `--no-verify`
- [ ] Tested locally

**Blockers:** Task 2.1.3
**Testing:** Local commit attempts

---

### Milestone 2.2: Custom Token Enforcement Rules (8–10 hours, 4–5 SP)

#### Task 2.2.1: Create Custom stylelint Rule Plugin
| **Effort:** 3 hours | **SP:** 2 | **Assignee:** Dev |
**Description:**
- Create file: `scripts/stylelint-custom-rules.js`
- Implement custom rules:
  1. **no-hardcoded-colors:** Warn if CSS contains hex/rgb values not from token
  2. **no-hardcoded-spacing:** Warn if padding/margin not from token
  3. **no-hardcoded-font-size:** Warn if font-size not from token
  4. **token-naming:** Enforce token naming conventions in `_tokens.scss`
- Each rule should:
  - Check for violations
  - Suggest token to use
  - Provide clear error message
  - Have option to auto-fix (where possible)
- Document rule implementation

**Deliverable:** Custom rule plugin
**Acceptance Criteria:**
- [ ] Rules implemented
- [ ] Rules detect violations correctly
- [ ] Error messages clear and helpful
- [ ] Code documented

**Blockers:** Task 2.1.1
**Testing:** Unit tests for each rule

---

#### Task 2.2.2: Test Custom Rules
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- For each custom rule, test:
  - **Valid usage:** Token from `_tokens.scss` → no error
  - **Invalid usage:** Hardcoded value → error detected
  - **Edge cases:** Gradients, computed values, etc.
- Create test CSS files with violations
- Verify lint errors caught
- Verify lint messages are helpful
- Document test cases

**Deliverable:** Test cases & results
**Acceptance Criteria:**
- [ ] All rules tested
- [ ] Valid usage passes
- [ ] Violations detected
- [ ] Error messages clear

**Blockers:** Task 2.2.1
**Testing:** Manual testing with test CSS files

---

#### Task 2.2.3: Update stylelint Configuration
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Update `.stylelintrc.json`:
  - Reference custom rule plugin
  - Enable all custom rules
  - Configure severity (error vs. warning)
  - Set options for each rule
- Test with real project SCSS files
- Fix any false positives

**Deliverable:** Updated `.stylelintrc.json`
**Acceptance Criteria:**
- [ ] Custom rules enabled
- [ ] Configuration correct
- [ ] No false positives on valid code
- [ ] Linting runs without errors

**Blockers:** Task 2.2.2
*_Testing:** `npx stylelint src/styles/**/_.scss`

---

#### Task 2.2.4: Create Rule Documentation
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Document each custom rule in `src/styles/README.md`:
  - Rule name and purpose
  - What triggers the error
  - How to fix (what token to use)
  - Examples of valid and invalid code
- Create separate `src/styles/LINTING.md` if comprehensive
- Provide clear guidance for developers

**Deliverable:** Rule documentation
**Acceptance Criteria:**
- [ ] Rules documented
- [ ] Examples provided
- [ ] Clear fix guidance
- [ ] Developers can self-serve

**Blockers:** Task 2.2.1–2.2.3
**Testing:** Peer review; dev feedback

---

### Milestone 2.3: Validation Testing (8–10 hours, 4–5 SP)

#### Task 2.3.1: Test Rules on Existing Code
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Run stylelint on existing `src/styles/` SCSS code
- Review all lint errors reported
- For each error, determine if:
  - **Legitimate violation:** Fix the SCSS code
  - **False positive:** Adjust rule or add exception
  - **Intentional:** Add inline `/_ stylelint-disable-line _/` comment
- Iterate until clean linting

**Deliverable:** Clean lint report
**Acceptance Criteria:**
- [ ] Linting runs on all SCSS files
- [ ] All violations addressed or exempted
- [ ] Clean build with 0 errors
- [ ] No unintended disables

**Blockers:** Task 2.2.4
**Testing:** `npm run lint:css`

---

#### Task 2.3.2: Test CI/CD Failure on Violation
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Create test branch
- Intentionally add hardcoded color to SCSS file
- Commit and push to test branch
- Verify:
  - Pre-commit hook blocks commit (or warns)
  - CI/CD workflow detects violation
  - PR shows lint error
  - Build fails
- Remove test violation
- Verify build passes again
- Document process

**Deliverable:** Validation testing report
**Acceptance Criteria:**
- [ ] Pre-commit hook works
- [ ] CI/CD detects violations
- [ ] PR feedback shown
- [ ] Build fails appropriately
- [ ] Clean build succeeds

**Blockers:** Task 2.3.1
**Testing:** Test branch push

---

#### Task 2.3.3: Test Auto-fix Capability
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- For rules that support auto-fix:
  - Create test file with violations
  - Run `npm run lint:css:fix`
  - Verify violations auto-corrected
  - Review auto-fixed code for correctness
- Document which rules support auto-fix
- Update developer guide

**Deliverable:** Auto-fix testing report
**Acceptance Criteria:**
- [ ] Auto-fix capability tested
- [ ] Fixes are correct
- [ ] Developer guide updated

**Blockers:** Task 2.3.1
**Testing:** Manual auto-fix testing

---

#### Task 2.3.4: Team Walkthrough & Feedback
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev + Team |
**Description:**
- Brief team on new linting rules
- Demo:
  - How to run `npm run lint:css` locally
  - What each rule catches
  - How to use auto-fix
  - How to handle false positives
- Gather feedback on rule strictness
- Adjust rules if needed (based on consensus)
- Document decisions

**Deliverable:** Team feedback & decisions
**Acceptance Criteria:**
- [ ] Team understands rules
- [ ] Feedback collected
- [ ] Rules adjusted if needed
- [ ] Team consensus on strictness

**Blockers:** Task 2.3.1–2.3.3
**Testing:** Team meeting notes

---

## Phase 3: Documentation & Developer Guidelines (Week 3–4)

**Goal:** Document token system and establish clear patterns
**Effort:** 20 hours (~10 story points)
**Owner:** Technical Writer + Lead Developer

### Milestone 3.1: Token Taxonomy Documentation (5–6 hours, 2–3 SP)

#### Task 3.1.1: Document Token Categories
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Tech Writer |
**Description:**
- Create comprehensive section in `src/styles/README.md`:
  - **Colors:** Explain semantic naming (primary, secondary, success, etc.)
  - **Spacing:** Explain base unit (8px) and scale (xs–xl)
  - **Typography:** Explain font families, sizes, weights, line heights
  - **Shadows:** Explain elevation levels (sm, md, lg)
  - **Border Radius:** Explain radius scales
  - **Z-index:** Explain stacking context layers
  - **Transitions:** Explain animation durations and easing
- Include visual examples of each category
- Explain "why" naming conventions exist

**Deliverable:** Token category documentation
**Acceptance Criteria:**
- [ ] All categories documented
- [ ] Naming conventions explained
- [ ] Visual examples provided
- [ ] Clear and accessible writing

**Blockers:** None (can work in parallel)
**Testing:** Peer review

---

#### Task 3.1.2: Create Token Inventory Document
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Generate or manually create token inventory:
  - All token values organized by category
  - Current SCSS variable names
  - Semantic meaning of each token
  - Usage recommendations
- Format as markdown table or generated doc
- Link from README
- Keep synchronized with `_tokens.scss`

**Deliverable:** Token inventory
**Acceptance Criteria:**
- [ ] All tokens listed
- [ ] Values documented
- [ ] Semantic meaning clear
- [ ] Easy to reference

**Blockers:** None (use Phase 1 inventory)
**Testing:** Verification against `_tokens.scss`

---

#### Task 3.1.3: Create Semantic Naming Guide
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Architect |
**Description:**
- Document naming philosophy:
  - Why semantic names (primary) vs. hex values (#0070f3)
  - How to decide when to create new tokens vs. reuse existing
  - When to use scale numbers (500) vs. names (medium)
  - Examples of good vs. bad naming
- Provide decision tree for naming new tokens
- Document in `src/styles/README.md`

**Deliverable:** Semantic naming guide
**Acceptance Criteria:**
- [ ] Philosophy documented
- [ ] Decision tree provided
- [ ] Examples clear
- [ ] Team consensus

**Blockers:** None
**Testing:** Team review

---

### Milestone 3.2: Usage Patterns & Examples (6–8 hours, 3–4 SP)

#### Task 3.2.1: Create "Add a New Token" Guide
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Step-by-step guide: "How to add a new color token"
- Include:
  1. Identify semantic use (is this primary, secondary, etc.?)
  2. Check existing tokens (is there a close match?)
  3. Add to `_tokens.scss` following naming convention
  4. Add JSDoc comment with semantic meaning
  5. Update token inventory documentation
  6. Test with `npm run lint:css`
  7. Update design system docs
- Provide template code snippet
- Link from README

**Deliverable:** "Add a token" guide
**Acceptance Criteria:**
- [ ] Guide clear and step-by-step
- [ ] Template code provided
- [ ] Testing instructions included
- [ ] Linked from README

**Blockers:** Task 3.1.1
**Testing:** Follow guide yourself; verify clarity

---

#### Task 3.2.2: Create Common Usage Examples
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Document common patterns with examples:
  - **Using color tokens:** `.btn { color: $color-primary-500; }`
  - **Using spacing:** `.card { padding: $spacing-md; }`
  - **Using typography:** `.text { font-size: $font-size-lg; }`
  - **Using mixins:** `@include flex-center;`
  - **Responsive utilities:** `@include respond-to('md') { ... }`
  - **Deprecating tokens:** How to mark token as `@deprecated`
- Provide before/after examples (old CSS vs. new SCSS)
- Format as markdown with syntax highlighting

**Deliverable:** Usage examples
**Acceptance Criteria:**
- [ ] Examples for all common patterns
- [ ] Before/after shown
- [ ] Code syntax highlighted
- [ ] Clear and copy-paste ready

**Blockers:** Task 3.1.1
**Testing:** Code review

---

#### Task 3.2.3: Create "Extend Design System" Guide
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Architect + Dev |
**Description:**
- Guide for developers adding new styles:
  - When to add a new token vs. use existing
  - How to extend color scale (add `$color-primary-600`?)
  - How to add new spacing values
  - How to deprecate old tokens
  - Review process for design system changes
- Provide checklist for design system PRs
- Establish governance rules (who approves, etc.)

**Deliverable:** "Extend design system" guide
**Acceptance Criteria:**
- [ ] Guidelines clear
- [ ] Checklist provided
- [ ] Governance defined
- [ ] Linked from README

**Blockers:** Task 3.1.1
**Testing:** Team review

---

### Milestone 3.3: IDE & Tooling Support (4–5 hours, 2 SP)

#### Task 3.3.1: Configure VS Code Snippets
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Create `.vscode/scss.code-snippets` with snippets for:
  - Common token prefixes: `color-`, `spacing-`, `font-`, `shadow-`, etc.
  - Mixin shortcuts: `@include flex-`, `@include respond-`, etc.
  - Boilerplate: `.placeholder { }` with token reference examples
- Each snippet includes:
  - Trigger keyword
  - Replacement text
  - Placeholder for developer input
- Test in VS Code (snippet completion should work)
- Document in README (how to enable snippets)

**Deliverable:** VS Code snippets file
**Acceptance Criteria:**
- [ ] Snippets created for common patterns
- [ ] Autocomplete works
- [ ] Placeholders helpful
- [ ] Tested in VS Code

**Blockers:** None
**Testing:** Manual VS Code testing

---

#### Task 3.3.2: Add JSDoc Comments to Tokens
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Add JSDoc-style comments to `_tokens.scss`:
  - Semantic meaning of each token
  - Usage recommendations
  - Related tokens (if applicable)
- Example:
```scss
  /// Primary color for interactive elements (buttons, links, etc.)
  /// Use $color-primary-500 for standard state
  /// Use $color-primary-700 for hover/active state
  $color-primary-500: #0070f3;
```text
- Enable IDE tooltips to show comments on hover
- Test in VS Code (hover should show comment)

**Deliverable:** JSDoc comments in `_tokens.scss`
**Acceptance Criteria:**
- [ ] All major tokens documented
- [ ] Comments show on hover in IDE
- [ ] Comments guide developer usage
- [ ] Tested in VS Code

**Blockers:** None (can work in parallel)
**Testing:** Manual IDE testing

---

#### Task 3.3.3: Create IDE Setup Guide
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Document in README:
  - How to get SCSS syntax highlighting
  - How to enable snippets in VS Code
  - How to get autocomplete for tokens
  - Recommended VS Code extensions (if any)
  - Troubleshooting common issues
- Provide step-by-step setup instructions
- Include screenshots if helpful

**Deliverable:** IDE setup guide
**Acceptance Criteria:**
- [ ] Instructions clear
- [ ] Step-by-step provided
- [ ] Troubleshooting included
- [ ] Linked from README

**Blockers:** Task 3.3.1 & 3.3.2
**Testing:** Follow guide yourself

---

### Milestone 3.4: Deprecation Process (2–3 hours, 1 SP)

#### Task 3.4.1: Create Deprecation Guide & Template
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Document deprecation process:
  1. Mark token with `@deprecated` comment in `_tokens.scss`
  2. Include: reason, replacement token, removal date (12 months from now)
  3. Update `src/styles/DEPRECATIONS.md` with entry
  4. Add stylelint rule to warn on deprecated token usage (implemented in Phase 2)
- Provide template comment:
```scss
  /// @deprecated Use $color-primary-500 instead
  /// Removal target: 2027-12-02 (12 months from now)
  /// Reason: Explicit scale naming for consistency
  $color-primary: #0070f3;
```text
- Create `src/styles/DEPRECATIONS.md` template

**Deliverable:** Deprecation guide & template
**Acceptance Criteria:**
- [ ] Process documented
- [ ] Template provided
- [ ] `DEPRECATIONS.md` created
- [ ] Team consensus on 12-month window

**Blockers:** None
**Testing:** Peer review

---

#### Task 3.4.2: Implement Deprecation Warnings
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Add stylelint rule (Phase 2, Task 2.2.1) to detect deprecated token usage
- Rule should:
  - Parse `@deprecated` comments in `_tokens.scss`
  - Warn developers when deprecated tokens are used
  - Suggest replacement token
  - Include removal date in warning message
- Test with deprecated token
- Document in linting guide

**Deliverable:** Deprecation warning system
**Acceptance Criteria:**
- [ ] Rule detects deprecated token usage
- [ ] Warning message helpful
- [ ] Replacement token suggested
- [ ] Tested and working

**Blockers:** Task 2.2.1
**Testing:** Use deprecated token; verify warning

---

## Phase 4: Team Launch & Handoff (Week 4)

**Goal:** Deploy, train team, monitor
**Effort:** 15 hours (~8 story points)
**Owner:** QA Lead + Dev + Team Lead

### Milestone 4.1: Pre-Launch QA & Performance (5–6 hours, 2–3 SP)

#### Task 4.1.1: Full Site QA Testing
| **Effort:** 3 hours | **SP:** 2 | **Assignee:** QA |
**Description:**
- Comprehensive testing:
  - All pages (homepage, about, contact, etc.)
  - All components (buttons, cards, forms, modals, etc.)
  - All responsive breakpoints (mobile, tablet, desktop)
  - All browser/OS combinations (Chrome, Firefox, Safari, etc.)
  - Accessibility (keyboard navigation, screen readers, contrast)
  - Performance (Core Web Vitals, load time)
- Use testing checklist from spec.md
- Document any bugs found (create issues)
- Verify zero visual regressions

**Deliverable:** QA testing report
**Acceptance Criteria:**
- [ ] All pages tested
- [ ] All components tested
- [ ] All breakpoints tested
- [ ] No regressions found
- [ ] Bugs documented (if any)

**Blockers:** Phase 1–3 complete
**Testing:** Manual QA

---

#### Task 4.1.2: Performance Benchmarking
| **Effort:** 1.5 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Compare performance before/after SCSS migration:
  - Build time (npm run build)
  - Bundle size (CSS file size)
  - Runtime performance (Core Web Vitals, Lighthouse score)
  - CSS compilation time
- Measure on clean machine (not development machine)
- Document baseline vs. new performance
- Create performance report

**Deliverable:** Performance benchmark report
**Acceptance Criteria:**
- [ ] Build time measured (should be ≤2% increase)
- [ ] Bundle size measured (should be ≤2% change)
- [ ] Runtime performance verified (no degradation)
- [ ] Report documented

**Blockers:** Phase 3 complete
**Testing:** Benchmark tools (Lighthouse, etc.)

---

#### Task 4.1.3: Accessibility Audit
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** QA |
**Description:**
- Run accessibility audit (axe DevTools, WAVE, etc.)
- Verify:
  - No new contrast issues (colors unchanged)
  - No new semantic issues
  - No new keyboard navigation issues
  - Screen reader still works
- Compare with baseline audit (if available)
- Document any changes (should be none)

**Deliverable:** Accessibility audit report
**Acceptance Criteria:**
- [ ] Audit run on key pages
- [ ] No new issues introduced
- [ ] Contrast verified (should be unchanged)
- [ ] Report documented

**Blockers:** Phase 3 complete
**Testing:** Accessibility tools

---

### Milestone 4.2: PR Creation & Code Review (3–4 hours, 2 SP)

#### Task 4.2.1: Create Draft PR
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Create PR from `feat/sass-design-system-migration` → `main`
- PR title: "feat: Migrate CSS to SASS with design system governance (Spec 008)"
- PR description includes:
  - Link to spec 008
  - Link to clarifications.md
  - Link to plan.md
  - Summary of changes (file structure, tokens, linting)
  - Testing evidence (QA report, performance benchmarks)
  - Deployment notes
  - Migration guide for other developers
- Mark as DRAFT until ready for review
- Request review from @ashley and architecture team

**Deliverable:** Draft PR
**Acceptance Criteria:**
- [ ] PR created as draft
- [ ] Title and description clear
- [ ] Links to spec docs
- [ ] Testing evidence included
- [ ] Review requested

**Blockers:** Phase 1–3 complete
**Testing:** N/A

---

#### Task 4.2.2: Address Review Comments
| **Effort:** 1.5 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Monitor PR for review comments
- For each comment:
  - Understand reviewer's concern
  - Discuss if necessary
  - Make changes (if needed)
  - Commit and push changes
  - Reply to comment explaining resolution
- Iterate until approved
- Update PR description if scope changes

**Deliverable:** Addressed review comments
**Acceptance Criteria:**
- [ ] All comments addressed
- [ ] Changes made and committed
- [ ] Replies explain resolution
- [ ] PR approved by reviewers

**Blockers:** Task 4.2.1
**Testing:** Code review feedback

---

#### Task 4.2.3: Verify CI/CD Passes
| **Effort:** 0.5 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Monitor CI/CD pipeline while PR is open
- Verify all checks pass:
  - Build succeeds
  - Tests pass (unit, e2e, etc.)
  - Lint passes (CSS linting included)
  - No new issues introduced
- If checks fail:
  - Investigate root cause
  - Fix and push
  - Re-run CI/CD
- Document any CI/CD issues encountered

**Deliverable:** CI/CD verification
**Acceptance Criteria:**
- [ ] All CI checks pass
- [ ] No unresolved issues
- [ ] Build green

**Blockers:** Task 4.2.1
**Testing:** GitHub Actions dashboard

---

### Milestone 4.3: Team Training & Communication (3–4 hours, 2 SP)

#### Task 4.3.1: Prepare Training Materials
| **Effort:** 1.5 hours | **SP:** 1 | **Assignee:** Tech Writer |
**Description:**
- Create training slides or document:
  - What changed (CSS → SCSS)
  - Why it matters (design system governance)
  - How to use the new system (token taxonomy, naming)
  - Demo: Adding a new token
  - Demo: Running lint
  - Demo: Fixing lint errors
  - Q&A section with common questions
- Include links to documentation
- Send to team 24 hours before training session

**Deliverable:** Training materials
**Acceptance Criteria:**
- [ ] Materials clear and comprehensive
- [ ] Demos prepared
- [ ] Links to docs included
- [ ] Shared with team in advance

**Blockers:** Phase 3 complete
**Testing:** Self-review; peer feedback

---

#### Task 4.3.2: Conduct Team Training Session
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev + Team Lead |
**Description:**
- 30–45 minute team meeting:
  - Recap of SASS migration goals
  - Demo of new token system
  - Walk-through of common tasks (use a token, add a token)
  - Demo of IDE support (autocomplete, snippets)
  - Demo of linting (what errors look like, how to fix)
  - Q&A session
  - Provide links to documentation
- Record session (if possible) for async viewing
- Document questions asked and answers

**Deliverable:** Team training session
**Acceptance Criteria:**
- [ ] Session conducted
- [ ] All team members present (or recording available)
- [ ] Demo successful
- [ ] Q&A addressed
- [ ] Team feels confident

**Blockers:** Task 4.3.1
**Testing:** Team feedback

---

#### Task 4.3.3: Create Post-Launch Runbook
| **Effort:** 1 hour | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Document common questions and issues post-launch:
  - "How do I use a color token?"
  - "How do I add a new color?"
  - "What does this lint error mean?"
  - "How do I deprecate a token?"
  - "How do I report a design system issue?"
  - "Who do I ask if I have questions?"
  - Troubleshooting common problems
- Link to detailed documentation
- Provide contact/channel for questions
- Post in team wiki or Slack

**Deliverable:** Post-launch runbook
**Acceptance Criteria:**
- [ ] Common questions answered
- [ ] Troubleshooting provided
- [ ] Clear escalation path
- [ ] Linked from README

**Blockers:** Task 4.3.1 & 4.3.2
**Testing:** Team review

---

### Milestone 4.4: Merge & Monitor (2–3 hours, 1–2 SP)

#### Task 4.4.1: Mark PR Ready & Merge
| **Effort:** 0.5 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Change PR from DRAFT to READY FOR REVIEW
- Wait for final team sign-off (if needed)
- Merge PR to `main` (squash or rebase, per team preference)
- Verify build deploys successfully
- Delete feature branch (`feat/sass-design-system-migration`)
- Create GitHub Release notes (optional)

**Deliverable:** Merged PR
**Acceptance Criteria:**
- [ ] PR merged to main
- [ ] CI/CD passes
- [ ] Deploy successful
- [ ] Feature branch deleted

**Blockers:** Task 4.2.3 & 4.3.2
**Testing:** Deployment verification

---

#### Task 4.4.2: Monitor for Issues Post-Launch
| **Effort:** 2 hours | **SP:** 1 | **Assignee:** Dev + QA |
**Description:**
- For 1 week post-launch, monitor:
  - CI/CD lint failures (any new CSS violations caught by linting?)
  - Developer questions/slack messages (what's confusing?)
  - Bug reports (any visual regressions in production?)
  - Performance metrics (any degradation?)
  - Accessibility reports (any issues?)
- Respond quickly to issues
- Fix bugs if found
- Clarify documentation if confusion found
- Document lessons learned

**Deliverable:** Post-launch monitoring report
**Acceptance Criteria:**
- [ ] Issues monitored daily
- [ ] Developer questions answered
- [ ] Bugs fixed (if any)
- [ ] Documentation clarified (if needed)
- [ ] Lessons learned documented

**Blockers:** Task 4.4.1
**Testing:** Monitoring logs, Slack history, etc.

---

#### Task 4.4.3: Close Spec 008
| **Effort:** 0.5 hours | **SP:** 1 | **Assignee:** Dev |
**Description:**
- Update spec 008 status to "COMPLETE"
- Archive specs/008-sass-design-system-migration/ (if template says to)
- Update CATALOG.md to mark spec as complete
- Create summary of outcomes:
  - What was delivered
  - Any learnings or adjustments from plan
  - Future work (Phase 2 token export, etc.)
- Link from spec.md to any follow-up specs

**Deliverable:** Closed spec 008
**Acceptance Criteria:**
- [ ] Spec marked complete
- [ ] CATALOG.md updated
- [ ] Summary documented
- [ ] Future work linked

**Blockers:** Task 4.4.1 & 4.4.2
**Testing:** Verification

---

## Task Summary Table

| Phase | Milestone | Task Count | Total Hours | Total SP |

|-------|-----------|-----------|-------------|----------|

| **1** | 1.1 | 3 | 5–8 | 3 |

| **1** | 1.2 | 4 | 10–12 | 5–6 |

| **1** | 1.3 | 4 | 8–10 | 4–5 |

| **1** | 1.4 | 4 | 5–8 | 3–4 |

| **2** | 2.1 | 5 | 8–10 | 4–5 |

| **2** | 2.2 | 4 | 8–10 | 4–5 |

| **2** | 2.3 | 4 | 8–10 | 4–5 |

| **3** | 3.1 | 3 | 5–6 | 2–3 |

| **3** | 3.2 | 3 | 6–8 | 3–4 |

| **3** | 3.3 | 3 | 4–5 | 2 |

| **3** | 3.4 | 2 | 2–3 | 1 |

| **4** | 4.1 | 3 | 5–6 | 2–3 |

| **4** | 4.2 | 3 | 3–4 | 2 |

| **4** | 4.3 | 3 | 3–4 | 2 |

| **4** | 4.4 | 3 | 2–3 | 1–2 |

| **TOTAL** | - | **54** | **120–140 hours** | **~65 SP** |

---

## Dependency Graph

```text
Phase 1: Foundation
├── M1.1 (Tooling) [3–5 days]
│   ├── Task 1.1.1 ✓
│   ├── Task 1.1.2 ✓
│   └── Task 1.1.3 ✓
│
├── M1.2 (Token Extraction) [5–7 days] [Depends: M1.1]
│   ├── Task 1.2.1 ✓
│   ├── Task 1.2.2 ✓
│   ├── Task 1.2.3 ✓
│   └── Task 1.2.4 ✓
│
├── M1.3 (SCSS Integration) [5–7 days] [Depends: M1.2]
│   ├── Task 1.3.1 ✓
│   ├── Task 1.3.2 ✓
│   ├── Task 1.3.3 ✓
│   └── Task 1.3.4 ✓
│
└── M1.4 (Regression Testing) [3–4 days] [Depends: M1.3]
```text
├── Task 1.4.1 ✓
```text
```text
├── Task 1.4.2 ✓
```text
```text
├── Task 1.4.3 ✓
```text
```text
└── Task 1.4.4 ✓
```text

Phase 2: Governance [Depends: Phase 1]
├── M2.1 (stylelint) [5–7 days]
│   ├── Task 2.1.1 ✓
│   ├── Task 2.1.2 ✓
│   ├── Task 2.1.3 ✓
│   ├── Task 2.1.4 ✓
│   └── Task 2.1.5 ✓
│
├── M2.2 (Custom Rules) [5–7 days] [Parallel with M2.1]
│   ├── Task 2.2.1 ✓
│   ├── Task 2.2.2 ✓
│   ├── Task 2.2.3 ✓
│   └── Task 2.2.4 ✓
│
└── M2.3 (Validation) [3–4 days] [Depends: M2.1 & M2.2]
```text
├── Task 2.3.1 ✓
```text
```text
├── Task 2.3.2 ✓
```text
```text
├── Task 2.3.3 ✓
```text
```text
└── Task 2.3.4 ✓
```text

Phase 3: Documentation [Parallel with Phase 2 (mostly)]
├── M3.1 (Token Taxonomy) [2–3 days]
│   ├── Task 3.1.1 ✓
│   ├── Task 3.1.2 ✓
│   └── Task 3.1.3 ✓
│
├── M3.2 (Usage Patterns) [3–4 days]
│   ├── Task 3.2.1 ✓
│   ├── Task 3.2.2 ✓
│   └── Task 3.2.3 ✓
│
├── M3.3 (IDE Support) [2–3 days]
│   ├── Task 3.3.1 ✓
│   ├── Task 3.3.2 ✓
│   └── Task 3.3.3 ✓
│
└── M3.4 (Deprecation) [1–2 days] [Depends: Phase 2]
```text
├── Task 3.4.1 ✓
```text
```text
└── Task 3.4.2 ✓
```text

Phase 4: Launch [Depends: Phase 1–3]
├── M4.1 (QA & Performance) [2–3 days]
│   ├── Task 4.1.1 ✓
│   ├── Task 4.1.2 ✓
│   └── Task 4.1.3 ✓
│
├── M4.2 (PR & Review) [1–2 days] [Depends: M4.1]
│   ├── Task 4.2.1 ✓
│   ├── Task 4.2.2 ✓
│   └── Task 4.2.3 ✓
│
├── M4.3 (Team Training) [1 day] [Parallel with M4.2]
│   ├── Task 4.3.1 ✓
│   ├── Task 4.3.2 ✓
│   └── Task 4.3.3 ✓
│
└── M4.4 (Merge & Monitor) [1+ days] [Depends: M4.2 & M4.3]
```text
├── Task 4.4.1 ✓
```text
```text
├── Task 4.4.2 ✓
```text
```text
└── Task 4.4.3 ✓
```text
```text
---

## Effort & Resource Allocation

**Total Effort:** 54 tasks, 120–140 hours, ~65 story points
**Duration:** 4 weeks (can be compressed or extended based on team capacity)

**Recommended Team:**
- **Lead Developer:** 60 hours (token extraction, SCSS setup, linting, training)
- **QA Lead:** 15 hours (visual regression testing, pre-launch QA)
- **Technical Writer:** 10 hours (documentation, training materials)
- **DevOps/Infrastructure:** 5 hours (CI/CD integration)
- **Architect:** 5 hours (review, guidance, naming conventions)
- **Team Lead:** 3 hours (communication, training session)

**Total:** 1.5–2 FTE for 4 weeks

---

## Acceptance Criteria Checklist

### Pre-Launch Sign-Off
- [ ] All 54 tasks completed
- [ ] 0 visual regressions verified
- [ ] 0 CI/CD lint failures
- [ ] All documentation written and reviewed
- [ ] Team trained and confident
- [ ] Performance benchmarks acceptable

### Post-Launch Monitoring (1 week)
- [ ] No critical bugs in production
- [ ] CI/CD lint rules working as expected
- [ ] Team successfully using token system
- [ ] Documentation clear and helpful
- [ ] Issues/questions tracked and resolved

---

## Related Documentation

- **Spec 008:** `.github/specs/008-sass-design-system-migration/spec.md`
- **Clarifications:** `.github/specs/008-sass-design-system-migration/clarifications.md`
- **Plan:** `.github/specs/008-sass-design-system-migration/plan.md`
- **Contributing Guide:** `CONTRIBUTING.md`
- **Code of Conduct:** `CODE_OF_CONDUCT.md`

---

## Next Steps

After task creation:
1. ⏭️ Review tasks with team
2. ⏭️ Assign tasks to team members
3. ⏭️ Prioritize and sequence tasks
4. ⏭️ Create tickets/issues in project management tool
5. ⏭️ Begin Phase 1 implementation

---

**Tasks Version:** 1.0
**Last Updated:** 2026-12-02
**Author:** Claude Haiku 4.5
