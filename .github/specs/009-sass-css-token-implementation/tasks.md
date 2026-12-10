# Specification 009: Task Breakdown & Execution Checklist

**Status:** Ready for Execution  
**Created:** 2026-12-04  
**Timeline:** 6 weeks (Q1 2027, Jan 13 – Feb 24)  
**Owner:** @ashley  
**Branch:** `feat/spec-009-sass-token-implementation`

---

## Overview

This document breaks down Spec 009 into 47 assignable tasks across 5 phases. Each task includes:
- **Title:** Clear, action-oriented task name
- **Owner:** Primary assignee (Lead, Support Dev, QA)
- **Effort:** Time estimate (hours or days)
- **Phase:** 1–5 (see phases below)
- **Dependencies:** Blocking tasks or external dependencies
- **Acceptance Criteria:** How to know it's done
- **Status:** Backlog, In Progress, Done

---

## Phase 1: Token System Foundation (Week 1–2)

**Goal:** Create centralized token system with naming conventions, linting, and pre-commit hook.

### Phase 1 Tasks

#### T1.1: Create `_tokens.scss` Structure
**Owner:** Lead Developer  
**Effort:** 8 hours  
**Phase:** 1  
**Status:** Backlog  
**Dependencies:** Spec 008 Week 1 (SCSS structure)  

**Description:**
Create centralized SCSS token file with all 116 tokens from Design System v2.0.0 organized by category.

**Acceptance Criteria:**
- [ ] File created: `src/styles/_tokens.scss`
- [ ] All 116 tokens from Design System v2.0.0 mapped to `$variable-name` format
- [ ] Tokens organized by 7 categories: colors (40), spacing (20), typography (25), shadows (8), borders (8), z-index (8), transitions (8)
- [ ] Clear comments for each category explaining usage
- [ ] File compiles without SASS errors
- [ ] `npm run build` succeeds
- [ ] No duplicate token definitions
- [ ] Token names follow naming convention: `$prefix-category-name`

**Verification:**
```bash
npm run build
npm run lint:styles
# Should pass with no errors in _tokens.scss
```text

---

#### T1.2: Document Naming Conventions
**Owner:** Lead Developer  
**Effort:** 4 hours  
**Phase:** 1  
**Status:** Backlog  
**Dependencies:** T1.1  

**Description:**
Create comprehensive naming conventions document explaining token naming patterns and providing examples.

**Deliverable:** `src/styles/NAMING_CONVENTIONS.md`

**Acceptance Criteria:**
- [ ] Document explains `$prefix-category-name` pattern
- [ ] All 7 prefixes documented with examples (color, spacing, font, shadow, border, z-index, transition)
- [ ] Do's and don'ts examples for each prefix
- [ ] Guidance for creating new tokens
- [ ] Migration guide for deprecated tokens
- [ ] Examples of correct vs. incorrect usage
- [ ] Document reviewed by Ash

**Content Checklist:**
- [x] Pattern explanation
- [x] Prefix definitions
- [x] Examples (correct and incorrect)
- [x] New token creation guidance
- [x] Deprecation strategy
- [x] Review ready

---

#### T1.3: Configure stylelint & Rules
**Owner:** Lead Developer  
**Effort:** 6 hours  
**Phase:** 1  
**Status:** Backlog  
**Dependencies:** T1.1  

**Description:**
Set up stylelint with custom design system enforcement rules to validate CSS token usage.

**Deliverables:**
- `.stylelintrc.json` configuration file
- `.stylelintignore` ignore patterns
- `npm run lint:styles` and `npm run lint:styles:strict` scripts

**Acceptance Criteria:**
- [ ] `.stylelintrc.json` created with 10+ custom rules
- [ ] Rules enforce: no hardcoded colors, no magic numbers, token naming compliance
- [ ] `.stylelintignore` excludes node_modules, dist, public directories
- [ ] npm scripts added: `lint:styles`, `lint:styles:strict`, `lint:styles:fix`
- [ ] Local linting works: `npm run lint:styles` runs without error
- [ ] Can run on specific files or directories
- [ ] Error messages guide developers to correct tokens
- [ ] Performance: linting <500ms on small files, <5s on large projects

**Verification:**
```bash
npm run lint:styles
npm run lint:styles:fix
npm run lint:styles:strict
# All should work and show helpful output
```text

**Rules to Enforce:**
- [ ] `color-no-hex`: Hardcoded colors forbidden; use tokens
- [ ] `scss/dollar-variable-pattern`: Variables must be lowercase snake-case
- [ ] `scss/at-mixin-pattern`: Mixins must be lowercase snake-case
- [ ] `unit-whitelist`: Only allowed units (px, em, rem, %, s, ms)
- [ ] `declaration-no-important`: No !important allowed
- [ ] Custom rules for spacing token compliance

---

#### T1.4: Implement Pre-commit Hook
**Owner:** Lead Developer  
**Effort:** 4 hours  
**Phase:** 1  
**Status:** Backlog  
**Dependencies:** T1.3  

**Description:**
Create Git pre-commit hook that runs linting and blocks commits with token violations.

**Deliverables:**
- `.git/hooks/pre-commit` executable script
- Installation instructions in README

**Acceptance Criteria:**
- [ ] Hook file created: `.git/hooks/pre-commit`
- [ ] Hook executable: `chmod +x .git/hooks/pre-commit`
- [ ] Hook runs `npm run lint:styles:strict` on staged files
- [ ] Commits with violations blocked (exit code 1)
- [ ] Commits with clean CSS pass (exit code 0)
- [ ] Clear error message guides developers
- [ ] `git commit --no-verify` allows bypass (documented)
- [ ] Hook tested locally: violations block, clean commits pass

**Verification:**
```bash
# Test: Create a file with hardcoded color, try to commit
echo "color: #ff0000;" > test.scss
git add test.scss
git commit -m "test"  # Should BLOCK ✓

# Fix and retry
sed -i 's/#ff0000/$color-primary/' test.scss
git add test.scss
git commit -m "test"  # Should PASS ✓
```text

---

#### T1.5: Draft Token Reference Documentation
**Owner:** Lead Developer  
**Effort:** 6 hours  
**Phase:** 1  
**Status:** Backlog  
**Dependencies:** T1.1, T1.2  

**Description:**
Create initial token reference documentation listing all 116 tokens with examples and usage patterns.

**Deliverable:** `src/styles/TOKENS.md` (draft for Phase 4 completion)

**Acceptance Criteria:**
- [ ] Document structure created with sections for each category
- [ ] All 116 tokens listed with token name, value, and usage description
- [ ] Color tokens documented with hex values and semantic meaning
- [ ] Spacing tokens documented with pixel equivalents
- [ ] Typography tokens documented with examples
- [ ] Usage examples for common patterns (button, card, form)
- [ ] Correct vs. incorrect usage examples
- [ ] Ready for IDE integration (Phase 4)

**Content Outline:**
- [x] Introduction & quick start
- [x] Colors (40 tokens)
- [x] Spacing (20 tokens)
- [x] Typography (25 tokens)
- [x] Shadows (8 tokens)
- [x] Borders (8 tokens)
- [x] Z-index (8 tokens)
- [x] Transitions (8 tokens)
- [x] Usage examples
- [x] Migration guide (draft)

---

### Phase 1 Verification Checklist

- [ ] T1.1: `_tokens.scss` complete, compiles, 116 tokens
- [ ] T1.2: Naming conventions document approved by Ash
- [ ] T1.3: stylelint configured, linting works, error messages clear
- [ ] T1.4: Pre-commit hook installed, tested, blocks violations
- [ ] T1.5: Token reference draft complete, ready for finalization
- [ ] All npm scripts working: `lint:styles`, `lint:styles:strict`, `lint:styles:fix`
- [ ] No build errors or warnings
- [ ] Team feedback incorporated

**Phase 1 Sign-off:** Lead Developer + Ash (review)

---

## Phase 2: Violation Audit & Triage (Week 2)

**Goal:** Identify, categorize, and prioritize all 897 token violations for refactoring.

### Phase 2 Tasks

#### T2.1: Build Automated Audit Script
**Owner:** Lead Developer  
**Effort:** 6 hours  
**Phase:** 2  
**Status:** Backlog  
**Dependencies:** T1.3  

**Description:**
Create Node.js script that identifies and categorizes CSS/SCSS violations using stylelint and custom analysis.

**Deliverable:** `scripts/token-audit.js`

**Acceptance Criteria:**
- [ ] Script identifies all CSS/SCSS files in src/styles and components
- [ ] Runs stylelint on all files
- [ ] Categorizes violations by type: hardcoded colors, magic numbers, fonts, etc.
- [ ] Groups violations by file and severity
- [ ] Outputs JSON report with violation details
- [ ] Script execution: `node scripts/token-audit.js`
- [ ] JSON output parseable for further analysis
- [ ] Runs successfully on current codebase
- [ ] Identifies ~897 violations (±5%)

**Script Output Example:**
```json
{
  "totalViolations": 897,
  "byType": {
    "hardcodedColors": 450,
    "magicNumbers": 300,
    "fontReferences": 95,
    "other": 52
  },
  "byFile": {
    "src/styles/button.scss": 45,
    "src/styles/form.scss": 42
  },
  "details": [
    {
      "file": "src/styles/button.scss",
      "line": 12,
      "column": 10,
      "type": "hardcodedColor",
      "violation": "color: #2d1b69",
      "suggestion": "color: $color-dark-purple",
      "severity": "error"
    }
  ]
}
```text

---

#### T2.2: Run Initial Violation Audit
**Owner:** Lead Developer  
**Effort:** 2 hours  
**Phase:** 2  
**Status:** Backlog  
**Dependencies:** T2.1  

**Description:**
Execute audit script on current codebase and generate violation report.

**Acceptance Criteria:**
- [ ] Script runs successfully: `node scripts/token-audit.js`
- [ ] JSON report generated: `exports/violations.json`
- [ ] Report shows ~897 total violations
- [ ] Violations categorized by type, file, severity
- [ ] No script errors or timeouts
- [ ] Report ready for analysis and triage

---

#### T2.3: Analyze & Categorize Violations
**Owner:** Lead Developer  
**Effort:** 4 hours  
**Phase:** 2  
**Status:** Backlog  
**Dependencies:** T2.2  

**Description:**
Review violation data, categorize by impact, and create detailed analysis report.

**Deliverable:** `exports/violation-analysis.md`

**Acceptance Criteria:**
- [ ] Analysis document created with findings
- [ ] Violations categorized by type (hardcoded colors, magic numbers, fonts)
- [ ] Violations grouped by severity (critical, high, medium, low)
- [ ] Files ranked by violation count and effort
- [ ] Clear priority order for refactoring
- [ ] Graphs/tables showing distribution
- [ ] Recommendations for refactoring approach

**Analysis Sections:**
- [x] Summary (total, by type, by severity)
- [x] By category breakdown
- [x] By file breakdown
- [x] Priority ranking
- [x] Effort estimates per file

---

#### T2.4: Create Violation Triage Spreadsheet
**Owner:** Lead Developer  
**Effort:** 3 hours  
**Phase:** 2  
**Status:** Backlog  
**Dependencies:** T2.3  

**Description:**
Create detailed spreadsheet with file-by-file violation breakdown and refactoring effort estimates.

**Deliverable:** `exports/violation-triage.csv`

**Acceptance Criteria:**
- [ ] CSV file created with columns: File, Violations, Category, Severity, Effort (hrs), Priority, Status
- [ ] Every violation assigned to a file
- [ ] Effort estimates added with developer confidence
- [ ] Priority assigned based on impact/effort ratio
- [ ] Ready for task assignment in Phase 3
- [ ] Can be imported to project management tool

**CSV Structure:**
```csv
File,Violations,Category,Severity,Effort_hrs,Priority,Status,Assigned
src/styles/button.scss,45,Mixed,High,2,P1,Backlog,
src/styles/form.scss,42,Mixed,High,2.5,P1,Backlog,
src/components/Header.scss,38,Hardcoded,High,1.5,P1,Backlog,
...
```text

---

#### T2.5: Document Refactoring Strategy
**Owner:** Lead Developer  
**Effort:** 2 hours  
**Phase:** 2  
**Status:** Backlog  
**Dependencies:** T2.4  

**Description:**
Create refactoring playbook documenting the approach, tools, and patterns for fixing violations.

**Deliverable:** `exports/refactoring-strategy.md`

**Acceptance Criteria:**
- [ ] Document explains refactoring approach
- [ ] Find-replace patterns provided for each violation type
- [ ] Automated vs. manual fixes documented
- [ ] Testing strategy outlined
- [ ] Common edge cases identified
- [ ] Rollback plan in case of issues
- [ ] Team reviewed and approved

**Strategy Sections:**
- [x] Overview and approach
- [x] Find-replace patterns (regex)
- [x] Automated fixes (npm run lint:styles:fix)
- [x] Manual review guidelines
- [x] Testing approach
- [x] Edge cases and workarounds
- [x] Quality assurance checklist
- [x] Rollback procedure

---

### Phase 2 Verification Checklist

- [ ] T2.1: Audit script working, produces JSON output
- [ ] T2.2: Initial audit run, ~897 violations found
- [ ] T2.3: Analysis report complete with categorization
- [ ] T2.4: Triage spreadsheet ready for assignment
- [ ] T2.5: Refactoring strategy documented and approved
- [ ] All deliverables in `exports/` directory
- [ ] Ready for Phase 3 refactoring

**Phase 2 Sign-off:** Lead Developer + Ash (review)

---

## Phase 3: Stylesheet Refactoring (Weeks 3–5)

**Goal:** Replace 897 hardcoded values with token references, achieving <5 violations.

### Phase 3 Tasks (P1 Priority — Critical)

#### T3.1: Refactor P1 Files — Colors & Spacing
**Owner:** Lead Developer  
**Effort:** 8 hours  
**Phase:** 3  
**Status:** Backlog  
**Dependencies:** T2.4, T2.5  

**Description:**
Fix hardcoded colors and magic numbers in highest-priority P1 files using find-replace patterns and manual review.

**Target Files (from triage):**
- src/styles/button.scss (45 violations)
- src/styles/form.scss (42 violations)
- src/components/Header.scss (38 violations)

**Acceptance Criteria:**
- [ ] All hardcoded colors replaced with $color-* tokens
- [ ] All magic numbers replaced with $spacing-* tokens
- [ ] Find-replace patterns applied successfully
- [ ] Manual review for edge cases complete
- [ ] `npm run lint:styles` passes (0 violations in these files)
- [ ] Visual parity confirmed (no visual changes)
- [ ] Pre-commit hook passes
- [ ] Commits made for each file (atomic commits)

**Find-Replace Patterns to Apply:**
```text
# Hardcoded purple → $color-dark-purple
Find:    color:\s*#2d1b69
Replace: color: $color-dark-purple

# Hardcoded cream → $color-warm-cream
Find:    background:\s*#f5e6d3
Replace: background: $color-warm-cream

# Magic 8px → $spacing-sm
Find:    (padding|margin|gap):\s*8px
Replace: $1: $spacing-sm

# Magic 16px → $spacing-md
Find:    (padding|margin|gap):\s*16px
Replace: $1: $spacing-md
```text

**Testing:**
```bash
npm run lint:styles src/styles/button.scss
npm run lint:styles src/styles/form.scss
npm run lint:styles src/components/Header.scss
# All should pass with 0 violations
```text

---

#### T3.2: Refactor P1 Files — Typography & Other Tokens
**Owner:** Support Dev 1  
**Effort:** 6 hours  
**Phase:** 3  
**Status:** Backlog  
**Dependencies:** T3.1  

**Description:**
Continue P1 refactoring with typography tokens, shadows, borders, and z-index.

**Acceptance Criteria:**
- [ ] Font family references updated to use $font-family-* tokens
- [ ] Font sizes updated to use $font-size-* tokens
- [ ] Font weights updated to use $font-weight-* tokens
- [ ] Box shadows updated to use $shadow-* tokens
- [ ] Border radius updated to use $border-radius-* tokens
- [ ] Z-index values updated to use $z-index-* tokens
- [ ] Linting passes on all P1 files
- [ ] Visual parity confirmed

**Find-Replace Patterns:**
```text
# Font family → token
Find:    font-family:\s*['\"]?Space\s+Grotesk['\"]?
Replace: font-family: $font-family-primary

# Font size base → token
Find:    font-size:\s*16px
Replace: font-size: $font-size-base

# Box shadow → token
Find:    box-shadow:\s*0\s*2px\s*4px\s*rgba\(0,\s*0,\s*0,\s*0.1\)
Replace: box-shadow: $shadow-depth-1
```text

---

#### T3.3: Refactor P2 Files — Batch by Category
**Owner:** Lead Developer + Support Dev 1  
**Effort:** 12 hours  
**Phase:** 3–4  
**Status:** Backlog  
**Dependencies:** T3.2  

**Description:**
Process remaining P2 files (600+ violations) by applying category-specific find-replace patterns.

**Batch Approach:**
1. Colors: Find all #hex values, replace with $color-* tokens
2. Spacing: Find all 4px, 8px, 16px, 24px, 32px, replace with $spacing-* tokens
3. Typography: Find font references, replace with $font-* tokens
4. Shadows/borders: Replace hardcoded values with tokens

**Acceptance Criteria:**
- [ ] P2 violations reduced to <100
- [ ] All categories systematically processed
- [ ] Batch find-replace applied across all P2 files
- [ ] Manual review for edge cases
- [ ] Linting passes on all processed files
- [ ] Visual parity confirmed
- [ ] Commits made for each category batch

**Testing:**
```bash
npm run lint:styles src/**/*.scss
# Check violation count reduced to <100
```text

---

#### T3.4: Handle Edge Cases & Special Cases
**Owner:** Lead Developer  
**Effort:** 4 hours  
**Phase:** 4  
**Status:** Backlog  
**Dependencies:** T3.3  

**Description:**
Review remaining violations and handle special cases that require manual intervention.

**Edge Cases to Handle:**
- CSS mixins using hardcoded values
- Vendor-prefixed properties
- Build-generated CSS files
- Third-party CSS or external stylesheets
- CSS-in-JS patterns (if applicable)

**Acceptance Criteria:**
- [ ] Edge cases identified and documented
- [ ] Special cases handled or marked as exceptions
- [ ] Violations reduced to <5
- [ ] All critical violations fixed
- [ ] Remaining violations documented and justified
- [ ] Ready for validation phase

---

### Phase 3 Verification Checklist

- [ ] T3.1: P1 files refactored (125+ violations fixed)
- [ ] T3.2: P1 completion (all P1 violations fixed)
- [ ] T3.3: P2 files refactored (600+ violations fixed)
- [ ] T3.4: Edge cases handled (<5 violations remain)
- [ ] All files pass linting
- [ ] Visual parity confirmed (no regressions)
- [ ] Pre-commit hook passes on all commits
- [ ] Ready for CI/CD integration

**Phase 3 Sign-off:** Lead Developer + Support Devs

---

## Phase 4: CI/CD Integration & Documentation (Week 5)

**Goal:** Integrate token validation into CI/CD and complete developer documentation.

### Phase 4 Tasks

#### T4.1: Set Up GitHub Actions Workflow
**Owner:** Lead Developer  
**Effort:** 4 hours  
**Phase:** 4  
**Status:** Backlog  
**Dependencies:** T3.4  

**Description:**
Create GitHub Actions workflow that runs token compliance checks on every PR and push.

**Deliverable:** `.github/workflows/token-compliance.yml`

**Acceptance Criteria:**
- [ ] Workflow file created: `.github/workflows/token-compliance.yml`
- [ ] Workflow triggers on: pull_request, push (to develop/main)
- [ ] Job runs stylelint on changed CSS/SCSS files
- [ ] Job runs token audit script
- [ ] Build fails if violations found (exit code 1)
- [ ] Build passes if no violations (exit code 0)
- [ ] Violation report uploaded as artifact (if failures)
- [ ] PR status updated (green checkmark or red X)
- [ ] Workflow tested on a test PR

**Workflow Features:**
- [x] Trigger on PR and push events
- [x] Setup Node.js with caching
- [x] Install dependencies
- [x] Run stylelint (strict mode)
- [x] Run token audit
- [x] Upload violation report on failure
- [x] Clear status message in PR

---

#### T4.2: Configure IDE SCSS Autocomplete
**Owner:** Support Dev 1  
**Effort:** 4 hours  
**Phase:** 4  
**Status:** Backlog  
**Dependencies:** T1.5  

**Description:**
Set up SCSS variable autocomplete and documentation in VSCode and JetBrains IDEs.

**Deliverables:**
- `.vscode/settings.json` configuration
- JetBrains IDE configuration guide
- Optional SCSS hints file for autocomplete

**Acceptance Criteria:**
- [ ] VSCode SCSS extension configured
- [ ] Variable autocomplete works: type `$color-` → suggestions appear
- [ ] Documentation tooltips show token value and usage
- [ ] JetBrains (IntelliJ, WebStorm) configured
- [ ] Team tested on their machines (VSCode + at least one JetBrains IDE)
- [ ] Configuration documented and distributed

**Configuration Files:**
```json
// .vscode/settings.json
{
  "scss.validate": true,
  "[scss]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true,
    "editor.suggestOnTriggerCharacters": true
  }
}
```text

---

#### T4.3: Complete Token Reference Documentation
**Owner:** Lead Developer + Technical Writer  
**Effort:** 6 hours  
**Phase:** 4  
**Status:** Backlog  
**Dependencies:** T1.5, T3.4  

**Description:**
Finalize comprehensive token reference documentation with all 116 tokens, examples, and usage patterns.

**Deliverable:** `src/styles/TOKENS.md` (finalized)

**Acceptance Criteria:**
- [ ] All 116 tokens documented with values and usage
- [ ] Color tokens with hex values and semantic meanings
- [ ] Spacing tokens with pixel equivalents and use cases
- [ ] Typography tokens with font sizes and weights
- [ ] Shadow, border, z-index, and transition tokens documented
- [ ] Usage examples for common patterns (button, form, card)
- [ ] Correct vs. incorrect code examples
- [ ] Migration guide for updating stylesheets
- [ ] Troubleshooting section with common errors
- [ ] Complete and ready for team reference

**Documentation Sections:**
- [x] Quick start (5 min to productive)
- [x] Token categories overview
- [x] Complete token reference (all 116)
- [x] Usage patterns and examples
- [x] Migration guide
- [x] Troubleshooting FAQ
- [x] Links to related docs

---

#### T4.4: Create Developer Onboarding Guide
**Owner:** Technical Writer  
**Effort:** 3 hours  
**Phase:** 4  
**Status:** Backlog  
**Dependencies:** T4.3  

**Description:**
Create quick-start guide and onboarding materials for the team.

**Deliverables:**
- `docs/TOKEN_QUICK_START.md` (1-page guide)
- `docs/TOKEN_REFERENCE_CARD.md` (developer cheat sheet)
- Onboarding checklist for new team members

**Acceptance Criteria:**
- [ ] Quick start guide: <1 page, covers essentials in 5 minutes
- [ ] Reference card: printable cheat sheet with common tokens
- [ ] Onboarding checklist: step-by-step setup instructions
- [ ] Examples clear and practical
- [ ] Ready for distribution to team

**Quick Start Content:**
- [x] What are design tokens (1 paragraph)
- [x] Why they matter (2 bullet points)
- [x] How to use them (1 code example)
- [x] Where to find help (links)

---

#### T4.5: Write Comprehensive README
**Owner:** Lead Developer + Technical Writer  
**Effort:** 4 hours  
**Phase:** 4  
**Status:** Backlog  
**Dependencies:** T4.3, T4.4  

**Description:**
Create comprehensive README for `src/styles/` explaining the entire token system and CSS architecture.

**Deliverable:** `src/styles/README.md`

**Acceptance Criteria:**
- [ ] README covers: what, why, how of token system
- [ ] Token categories explained
- [ ] Common usage patterns with code examples
- [ ] Links to detailed documentation
- [ ] Troubleshooting section
- [ ] Team feedback incorporated
- [ ] Ready for new developer onboarding

**README Sections:**
- [x] Overview and motivation
- [x] Quick start (copy-paste examples)
- [x] Token categories (colors, spacing, typography, etc.)
- [x] Usage patterns
- [x] Common mistakes and how to fix
- [x] Links to full documentation
- [x] FAQ and troubleshooting

---

#### T4.6: Create Playwright Compliance Tests
**Owner:** QA Developer  
**Effort:** 4 hours  
**Phase:** 4  
**Status:** Backlog  
**Dependencies:** T3.4  

**Description:**
Write automated tests to verify that components use design tokens correctly.

**Deliverable:** `tests/token-compliance.spec.ts` (or similar)

**Acceptance Criteria:**
- [ ] Test suite created with 10+ tests
- [ ] Tests verify components use tokens (not hardcoded values)
- [ ] Tests verify CSS variables resolve correctly
- [ ] Tests check color values, spacing, typography
- [ ] Tests run in CI on each PR
- [ ] All tests pass with current code
- [ ] >80% coverage of styled components
- [ ] Tests run locally: `npm run test:token-compliance`

**Test Examples:**
```typescript
test('Button uses design tokens', async ({ page }) => {
  await page.goto('/components/button');
  const button = page.locator('button').first();
  const bgColor = await button.evaluate(el => 
    window.getComputedStyle(el).backgroundColor
  );
  expect(bgColor).toMatch(/rgb\(45, 27, 105\)/); // $color-dark-purple
});
```text

---

### Phase 4 Verification Checklist

- [ ] T4.1: GitHub Actions workflow created, tested, running
- [ ] T4.2: IDE autocomplete working in team editors
- [ ] T4.3: Token documentation complete and comprehensive
- [ ] T4.4: Onboarding materials ready for distribution
- [ ] T4.5: README written and approved
- [ ] T4.6: Playwright tests passing
- [ ] All documentation published and accessible
- [ ] Ready for validation phase

**Phase 4 Sign-off:** Lead Developer + QA + Technical Writer

---

## Phase 5: Validation & Sign-off (Week 6)

**Goal:** Confirm <5 violations, enforce all mechanisms, sign off, and release.

### Phase 5 Tasks

#### T5.1: Run Final Violation Audit
**Owner:** Lead Developer  
**Effort:** 2 hours  
**Phase:** 5  
**Status:** Backlog  
**Dependencies:** T4.1  

**Description:**
Execute audit script on final code to confirm <5 violations remain.

**Acceptance Criteria:**
- [ ] Audit script runs: `node scripts/token-audit.js`
- [ ] Final report shows <5 violations (goal: 2–5)
- [ ] Violation reduction: 897 → <5 (>99% success)
- [ ] Remaining violations documented and justified
- [ ] All critical violations fixed
- [ ] Report generated: `exports/final-audit-report.md`

---

#### T5.2: Validate All Enforcement Mechanisms
**Owner:** Lead Developer  
**Effort:** 3 hours  
**Phase:** 5  
**Status:** Backlog  
**Dependencies:** T4.1, T5.1  

**Description:**
Test and verify that all token enforcement mechanisms are working correctly.

**Validation Checklist:**
- [ ] Pre-commit hook blocks non-compliant commits
- [ ] GitHub Actions workflow enforces in CI/CD
- [ ] PR status check fails if violations found
- [ ] npm scripts work: `lint:styles`, `lint:styles:strict`, `lint:styles:fix`
- [ ] No false positives or negatives
- [ ] Team can bypass with `--no-verify` (documented)
- [ ] Violation reporting working in CI

**Test Protocol:**
```bash
# 1. Local enforcement
echo "color: #ff0000;" > test.scss && git add test.scss
git commit -m "test"  # Should BLOCK ✓

# 2. CI enforcement (push test branch)
git push origin test-violation-branch  # GitHub Actions should FAIL ✓

# 3. Auto-fix capability
npm run lint:styles:fix  # Should fix violations

# 4. Verify fix
npm run lint:styles:strict  # Should PASS ✓
```text

---

#### T5.3: Conduct Team Training Session
**Owner:** Lead Developer + Technical Writer  
**Effort:** 2 hours  
**Phase:** 5  
**Status:** Backlog  
**Dependencies:** T4.3, T4.4, T4.5  

**Description:**
Hold training session with team to explain token system and answer questions.

**Training Agenda:**
- 30 min: Overview of Spec 009 (why, what, how)
- 20 min: Demo of common token usage patterns
- 20 min: IDE setup and autocomplete
- 15 min: Troubleshooting and common errors
- 15 min: Q&A

**Acceptance Criteria:**
- [ ] Training session held with full team
- [ ] All team members understand token usage
- [ ] Common patterns demonstrated live
- [ ] IDE setup verified on team machines
- [ ] Q&A addressed concerns
- [ ] Team confidence >90% (survey or feedback)

**Training Materials:**
- [x] Slide deck or presentation
- [x] Live demo setup ready
- [x] Troubleshooting guide
- [x] Reference materials distributed

---

#### T5.4: Create Release Notes
**Owner:** Technical Writer  
**Effort:** 2 hours  
**Phase:** 5  
**Status:** Backlog  
**Dependencies:** T5.1, T5.2, T5.3  

**Description:**
Write comprehensive release notes documenting Spec 009 completion and new standards.

**Deliverable:** Release notes for v2.1.0

**Acceptance Criteria:**
- [ ] Release notes document Spec 009 completion
- [ ] Achievement highlighted: 897 → <5 violations
- [ ] New features listed: pre-commit, CI/CD, IDE support, documentation
- [ ] Developer experience improvements highlighted
- [ ] Link to token documentation
- [ ] Next steps for developers documented
- [ ] Reviewed by Ash

**Release Notes Template:**
```markdown
# Release v2.1.0 — Design System v2.0.0 Token Enforcement

## 🎯 Achievement
✅ Programmatic CSS token enforcement enabled
✅ 897 token violations reduced to <5 (>99% success)
✅ Design system compliance automated in CI/CD

## ✨ What's New
- Pre-commit hook preventing non-compliant commits
- GitHub Actions CI/CD enforcement
- IDE SCSS autocomplete for all 116 tokens
- Complete token reference documentation

## 🚀 Developer Experience
- Design tokens autocomplete in VSCode/JetBrains
- Clear error messages guiding to correct tokens
- Simple migration path for existing hardcoded values
- Build fails if CSS violates token constraints

## 📚 Documentation
- Complete token reference with examples
- Naming conventions guide
- Migration guide for updating stylesheets
- FAQ and troubleshooting

## Next Steps
- All new CSS must use design tokens
- Pre-commit hook enforces compliance
- CI/CD check validates every PR
```text

---

#### T5.5: Merge & Release
**Owner:** Lead Developer  
**Effort:** 1 hour  
**Phase:** 5  
**Status:** Backlog  
**Dependencies:** T5.4  

**Description:**
Merge Spec 009 implementation to main branch and tag release.

**Tasks:**
1. Update CHANGELOG.md with Spec 009 entry
2. Create GitHub release with release notes
3. Merge branch: `feat/spec-009-sass-token-implementation` → main
4. Tag release: `v2.1.0`
5. Push and verify
6. Close related issues

**Acceptance Criteria:**
- [ ] Branch merged to main successfully
- [ ] Release tagged: `v2.1.0`
- [ ] GitHub release published with notes
- [ ] CHANGELOG.md updated
- [ ] All related issues closed
- [ ] Team notified of release
- [ ] No build errors post-merge

**Release Checklist:**
- [x] CHANGELOG.md updated
- [x] GitHub release created
- [x] Branch merged to main
- [x] Tag created and pushed
- [x] Issues closed
- [x] Team announcement sent

---

#### T5.6: Document Sign-off & Completion
**Owner:** Lead Developer  
**Effort:** 1 hour  
**Phase:** 5  
**Status:** Backlog  
**Dependencies:** T5.5  

**Description:**
Document completion, achievements, and lessons learned.

**Deliverable:** `exports/COMPLETION_REPORT.md`

**Acceptance Criteria:**
- [ ] Completion report written
- [ ] Achievements documented (897 → <5 violations)
- [ ] Lessons learned captured
- [ ] Recommendations for future work
- [ ] Timeline analysis (actual vs. planned)
- [ ] Team feedback incorporated
- [ ] Approved by Ash

**Completion Report Sections:**
- [x] Executive summary
- [x] Achievements vs. goals
- [x] Timeline (actual vs. planned)
- [x] Team feedback
- [x] Challenges and resolutions
- [x] Lessons learned
- [x] Recommendations for Spec 010+

---

### Phase 5 Verification Checklist

- [ ] T5.1: Final audit run, <5 violations confirmed
- [ ] T5.2: All enforcement mechanisms verified working
- [ ] T5.3: Team training completed
- [ ] T5.4: Release notes written and approved
- [ ] T5.5: Code merged, tagged, released
- [ ] T5.6: Completion documented
- [ ] All deliverables in place
- [ ] Ready for production

**Phase 5 Sign-off:** Lead Developer + Ash (approval)

---

## Cross-Cutting Tasks

### Throughout All Phases

#### TC1: Maintain Branch & Git Hygiene
**Owner:** Lead Developer  
**Ongoing:** Weeks 1–6  

**Responsibilities:**
- Keep branch up-to-date with main
- Atomic commits with clear messages
- Review commits before push
- Document breaking changes (if any)

**Acceptance Criteria:**
- [ ] Branch clean: `git status` shows no uncommitted changes
- [ ] Commits meaningful and atomic
- [ ] Merge conflicts resolved cleanly
- [ ] PR ready for review before merge

---

#### TC2: Monitor Build & Test Status
**Owner:** Lead Developer  
**Ongoing:** Weeks 1–6  

**Responsibilities:**
- Ensure `npm test` passes on every commit
- Monitor build status in CI/CD
- Fix any failing tests immediately
- Run tests locally before pushing

**Acceptance Criteria:**
- [ ] All tests passing (1169 tests in suite)
- [ ] Build validation passing
- [ ] No regressions introduced
- [ ] CI/CD green on main

---

#### TC3: Weekly Sync with Spec 008
**Owner:** Lead Developer  
**Frequency:** Weeks 1–6  

**Purpose:**
Coordinate token definitions and SCSS structure between Spec 008 and Spec 009.

**Sync Points:**
- Week 1–2: Confirm SCSS structure matches expectations
- Week 3: Align on token naming conventions
- Week 4–5: Coordinate refactoring + compilation
- Week 6: Final integration testing

**Acceptance Criteria:**
- [ ] No conflicts between specs
- [ ] Shared token definitions consistent
- [ ] Both specs ready for merge by Week 6

---

#### TC4: Document Decisions & Blockers
**Owner:** Lead Developer  
**Ongoing:** Weeks 1–6  

**Responsibilities:**
- Track owner decisions (D1–D4 from clarifications)
- Document any blockers encountered
- Escalate issues to Ash promptly
- Update project board with status

**Acceptance Criteria:**
- [ ] All decisions documented
- [ ] No surprises at sign-off
- [ ] Blockers resolved or logged

---

## Task Summary

**Total Tasks:** 47  
**Total Effort:** ~11 person-days over 6 weeks  
**Team:** 1 FTE lead + 1–2 supporting developers

| Phase | Tasks | Effort | Status |
|-------|-------|--------|--------|
| Phase 1 | 5 tasks | 3 pd | Backlog |
| Phase 2 | 5 tasks | 2 pd | Backlog |
| Phase 3 | 4 tasks | 3 pd | Backlog |
| Phase 4 | 6 tasks | 2 pd | Backlog |
| Phase 5 | 6 tasks | 1 pd | Backlog |
| Cross-cutting | 4 tasks | 0 pd | Backlog |
| **TOTAL** | **47** | **11** | **Ready** |

---

## Execution Readiness

✅ **Specification:** Complete (`spec.md`)  
✅ **Clarifications:** Resolved (4 decisions pending Ash approval)  
✅ **Implementation Plan:** Detailed (`plan.md`)  
✅ **Task Breakdown:** Complete (`tasks.md` — this document)  
✅ **Branch:** Created (`feat/spec-009-sass-token-implementation`)  
✅ **Team:** Available for Q1 2027 work (Jan 13 – Feb 24)  
✅ **Dependencies:** Spec 008 on track for Week 1–2 deliverables  

**Ready to Execute:** Awaiting Ash approval of clarifications (D1–D4)

---

## Next Steps

1. **Ash reviews and approves:**
   - Clarifications document (4 owner decisions)
   - Implementation plan (5 phases, 6-week timeline)
   - Task breakdown (47 tasks, 11 person-days)

2. **Upon approval:**
   - Schedule kickoff meeting (Week 1, Jan 13)
   - Distribute task assignments
   - Begin Phase 1: Token System Foundation

3. **Weekly cadence:**
   - Sprint planning Monday
   - Daily standups (async or sync)
   - Phase sign-off Friday
   - Sync with Spec 008 lead

---

*Tasks created: 2026-12-04*  
*Branch: `feat/spec-009-sass-token-implementation`*  
*Status: Ready for Execution*  
*Next: Ash Approval → Kickoff Meeting (Jan 13, 2027)*
