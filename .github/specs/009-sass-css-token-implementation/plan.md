# Specification 009: Implementation Plan

**Status:** Ready for Execution  
**Created:** 2026-12-04  
**Status:** Ready for Execution
**Created:** 2026-12-04
**Timeline:** 6 weeks (Q1 2027)
**Owner:** @ashley
---

## Executive Summary

Implement programmatic CSS token enforcement across ThisOneTimeOnAcidCom in 6 weeks through 5 sequential phases, reducing 897 token violations to <5. Work runs parallel with Spec 008 (SASS Architecture) weeks 2–6, sharing token definitions and sync points.

**Timeline:** Jan 13 – Feb 24, 2027 (6 weeks)  
**Team:** 2–3 developers (1 FTE lead + 1–2 supporting)  
**Timeline:** Jan 13 – Feb 24, 2027 (6 weeks)
**Team:** 2–3 developers (1 FTE lead + 1–2 supporting)
**Key Dependency:** Spec 008 Week 1–2 deliverables (SCSS structure, `_tokens.scss`)
---

## Phase Breakdown

```text
Week 1–2: Setup & Token Audit
  ├─ Phase 1: Token System Foundation
  └─ Phase 2: Violation Audit & Triage

Week 3–5: Refactoring & Integration
  ├─ Phase 3: Stylesheet Refactoring
  ├─ Phase 4: CI/CD Integration & Documentation
  └─ Phase 5: Validation & Sign-off

Parallel: Spec 008 (SASS Architecture)
  ├─ Week 1–2: Create SCSS structure
  ├─ Week 2–3: Sync token definitions
  └─ Week 4–6: Build compilation + linting
```text

```text
```text

```text
Create centralized token system with naming conventions, linting rules, and pre-commit hook.
```text
**Deliverables:**
- ✅ `src/styles/_tokens.scss` with 116 tokens organized by category
- ✅ Token naming convention document (`NAMING_CONVENTIONS.md`)
- ✅ `.stylelintrc.json` with design system rules
- ✅ Pre-commit hook script (`.git/hooks/pre-commit`)
- ✅ `src/styles/TOKENS.md` with token reference (draft)

**Timeline:** 5 business days (5 person-days)

### Phase 1 Milestones

#### M1.1: Token File Structure & Organization (Days 1–2)
**Deliverable:** `_tokens.scss` with all 116 tokens organized by category

```scss
// src/styles/_tokens.scss
```text
// COLORS (40 tokens)
```text
$color-deepest-dark: #0a0505;
$color-dark-purple: #2d1b69;
// ... (38 more)

// SPACING (20 tokens)
// Base unit 8px + scale
$spacing-unit: 8px;
$spacing-xs: calc($spacing-unit * 0.5); // 4px
// ... (18 more)

// TYPOGRAPHY (25 tokens)
$font-family-primary: 'Space Grotesk', sans-serif;
$font-size-base: 16px;
// ... (23 more)

// SHADOWS (8 tokens)
$shadow-depth-1: 0 2px 4px rgba(0, 0, 0, 0.1);
// ... (7 more)

// BORDERS (8 tokens)
$border-radius-small: 4px;
// ... (7 more)

// Z-INDEX (8 tokens)
$z-index-base: 0;
$z-index-dropdown: 100;
// ... (6 more)

// TRANSITIONS (8 tokens)
$transition-duration-fast: 150ms;
// ... (7 more)
```text

```text
- [ ] All 116 tokens from Design System v2.0.0 mapped to `$variable-name` format
```text
- [ ] No duplicate values; each token defined once
- [ ] File compiles without SASS errors

**Effort:** 2 person-days  
**Owner:** Lead Developer
**Effort:** 2 person-days
---

#### M1.2: Naming Convention Documentation (Days 2–3)
**Deliverable:** `NAMING_CONVENTIONS.md` with examples and rules

**Content:**
```markdown
# Token Naming Conventions
```text
## Pattern
$prefix-category-name

## Prefixes
- $color-* : Color tokens (primary, secondary, text, background, border)
- $spacing-* : Spacing tokens (xs, sm, md, lg, xl, unit)
- $font-* : Typography tokens (family, size, weight, line-height)
- $shadow-* : Shadow tokens (depth-1 through depth-4, inset)
- $border-* : Border tokens (radius, width)
- $z-* : Z-index tokens (base, dropdown, modal, tooltip, overlay)
- $transition-* : Transition tokens (duration, easing)

## Examples
✅ $color-primary-dark
✅ $spacing-unit
✅ $font-size-heading-1
✅ $shadow-depth-2
✅ $border-radius-medium
❌ $primary-color (wrong order)
❌ $pad-16 (magic number, not semantic)
❌ $colorPrimary (camelCase, not snake-case)
```text

```text
- [ ] Naming pattern documented with rationale
```text
- [ ] Guidance for creating new tokens
```text
**Effort:** 1 person-day  
**Owner:** Lead Developer + Ash (review)
**Effort:** 1 person-day
---

#### M1.3: stylelint Configuration & Rules (Days 2–3)
**Deliverable:** `.stylelintrc.json` with design system enforcement rules

**Configuration:**
```json
{
```text
  "ignoreFiles": ["node_modules/**", "dist/**", "public/**"],
  "rules": {
```text
"color-no-hex": [true, {
```text
      "severity": "error",
      "message": "Use CSS variable (--color-*) or SCSS token ($color-*) instead of hardcoded hex"
```text
}],
```text
      "message": "Use CSS variable (--color-_) or SCSS token ($color-_) instead of hardcoded hex"
```text
"scss/dollar-variable-pattern": ["^[a-z]([a-z0-9-]*)?$", {
```text
      "message": "SCSS variables must be lowercase with hyphens: $variable-name"
```text
}],
```text
```text
"scss/at-mixin-pattern": ["^[a-z]([a-z0-9-]*)?$"],
```text
```text
"unit-whitelist": ["px", "em", "rem", "%", "s", "ms"],
```text
```text
"declaration-no-important": ["error", {
```text
      "severity": "error"
```text
}]
```text
  }
}
```text

```text
- [ ] stylelint installed and configured
- [ ] Runs locally: `npm run lint:styles`
- [ ] Runs in CI: GitHub Actions workflow
- [ ] 10+ custom rules enforcing token usage
- [ ] Clear error messages guiding developers to correct tokens

**Effort:** 1.5 person-days  
**Owner:** Lead Developer
**Effort:** 1.5 person-days
---

#### M1.4: Pre-commit Hook Implementation (Days 3–4)
**Deliverable:** `.git/hooks/pre-commit` script blocking non-compliant commits

**Hook Script:**
```bash
#!/bin/bash
# .git/hooks/pre-commit

echo "🔍 Checking CSS token compliance..."

# Run strict linting on staged files
npm run lint:styles:strict -- --allow-empty-input

LINT_STATUS=$?

if [ $LINT_STATUS -ne 0 ]; then
  echo ""
  echo "❌ CSS linting failed. Violations found:"
  echo ""
  echo "   Run: npm run lint:styles -- --fix (auto-fixes most issues)"
  echo "   Or: npm run lint:styles (see detailed report)"
  echo ""
  echo "   To bypass (not recommended):"
  echo "   git commit --no-verify"
  echo ""
  exit 1
fi

echo "✅ CSS tokens compliant. Commit allowed."
exit 0
```text

```text
```json
```text
```text
```text
"lint:css:check": "stylelint 'src/**/*.{css,scss}' --formatter verbose",
```text
```text
"lint:css:strict": "stylelint 'src/**/*.{css,scss}' --max-warnings 0",
```text
```text
"lint:css:check": "stylelint 'src/*_/_.{css,scss}' --formatter verbose",
```text
```text
"lint:css:strict": "stylelint 'src/*_/_.{css,scss}' --max-warnings 0",
```text
```text
"lint:css:fix": "stylelint 'src/*_/_.{css,scss}' --fix"
```text
```text

```text
The token enforcement runs through Lefthook's `css-tokens` command, which:
- Lints only staged CSS/SCSS files (prevents blocking unrelated commits)
- Runs before commit via pre-commit hook
- Uses existing `.lefthook.yaml` configuration
- Allows `git commit --no-verify` bypass for emergencies

**Success Criteria:**
- [ ] Hook installed at `.git/hooks/pre-commit`
- [ ] Hook executable (`chmod +x .git/hooks/pre-commit`)
- [ ] Pre-commit blocks commits with linting violations
- [ ] `git commit --no-verify` allows bypass for edge cases (documented)
- [ ] npm scripts working locally

**Effort:** 1 person-day  
**Owner:** Lead Developer
**Effort:** 1 person-day
---

#### M1.5: Token Reference Documentation (Days 4–5)
**Deliverable:** `src/styles/TOKENS.md` with all 116 tokens, examples, and usage guide

**Structure:**
```markdown
# Design System v2.0.0 Tokens

## Color Tokens (40 total)

### Palette Colors

| Token | Value | Usage |
|-------|-------|-------|




| $color-deepest-dark | #0a0505 | Primary dark background |

| $color-dark-purple | #2d1b69 | Secondary text, borders |
| ... | ... | ... |

### Semantic Colors

| Token | Value | Usage |




|-------|-------|-------|

| $color-text | maps to palette | All body text |
| $color-text-secondary | maps to palette | Secondary text |

| ... | ... | ... |

## Spacing Tokens (20 total)

$spacing-unit = 8px (base)

| Factor | Token | Value | Usage |

|--------|-------|-------|-------|
| 0.5x | $spacing-xs | 4px | Tight spacing |

| 1x | $spacing-sm | 8px | Standard gap |
| ... | ... | ... | ... |

## Usage Examples

### ✅ Correct Token Usage
```text
.button {
  color: $color-text;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-small;
  box-shadow: $shadow-depth-1;
  transition: background $transition-duration-fast $transition-easing-ease-out;
}
```text

### ❌ Incorrect (Hardcoded Values)
```text
.button {
  color: #000;
  padding: 8px 16px;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
```text

## Migration Guide
When you encounter hardcoded values or old token names:
1. Find the token in this reference
2. Update your CSS to use the token
3. If token doesn't exist, propose new one (see NAMING_CONVENTIONS.md)

**Success Criteria:**
- [ ] All 116 tokens documented with examples
- [ ] Usage patterns clear (correct vs. incorrect)
- [ ] Migration guide helpful for developers
- [ ] Ready for IDE integration (next phase)

**Effort:** 1.5 person-days
**Owner:** Lead Developer + Technical Writer

---

### Phase 1 Dependencies & Blockers

| Dependency | Provider | Status | Impact |

|-----------|----------|--------|--------|
| Design System v2.0.0 tokens | Spec 004 | ✅ Ready | Needed for token definitions |

| SCSS structure | Spec 008 Week 1 | ⏳ In progress | Needed for `_tokens.scss` location |
| Vite SCSS support | Existing | ✅ Ready | Build system ready |

| npm packages (stylelint) | npm | ✅ Ready | Pre-installed in dev deps |

---

### Phase 1 Risk Assessment

| Risk | Probability | Impact | Mitigation |

|------|-------------|--------|-----------|
| Token definitions incomplete | Low | High | Validate against Spec 004 token list |

| Naming convention conflicts | Low | Medium | Review with team early; document rationale |
| Pre-commit hook friction | Medium | Medium | Allow `--no-verify` for emergencies; document |

| stylelint performance slow | Low | Medium | Optimize ignore patterns; cache linting results |

---

## Phase 2: Violation Audit & Triage (Week 2)

**Goal:**
Identify, categorize, and prioritize all 897 token violations for refactoring.

**Deliverables:**
- ✅ Violation audit report (897 violations categorized by type/file/severity)
- ✅ Violation triage spreadsheet (file-by-file, effort estimates)
- ✅ Refactoring priority queue (critical → nice-to-have)
- ✅ Automated audit script (`scripts/token-audit.js`)

**Timeline:** 5 business days (3 person-days)

### Phase 2 Milestones

#### M2.1: Automated Violation Detection (Days 1–2)
**Deliverable:** `scripts/token-audit.js` script identifying and categorizing violations

**Script Features:**
```text
// scripts/token-audit.js

const fs = require('fs');
const path = require('path');

// 1. Find all CSS/SCSS files
const findStylesheets = (dir) => { /_ ... _/ };

// 2. Run stylelint on each file, capture violations
const auditStyles = async () => { /_ ... _/ };

// 3. Categorize violations:
//    - Hardcoded colors (#ff0000, rgb(255, 0, 0))
//    - Magic numbers (8px, 16px, not from $spacing-*)
//    - Missing tokens (font: 'Arial' instead of $font-family-primary)
//    - Invalid token references
const categorizeViolations = (violations) => { /_ ... _/ };

// 4. Generate report
const report = {
  totalViolations: 897,
  byType: { hardcodedColors: 450, magicNumbers: 300, ... },
  byFile: { 'src/styles/button.scss': 45, ... },
  bySeverity: { error: 600, warning: 297 },
  detailedList: [ ... ]
};
```text

**Success Criteria:**
- [ ] Script identifies all 897 violations (or count ± 5%)
- [ ] Violations categorized by type (hardcoded color, magic number, etc.)
- [ ] Violations categorized by file (refactoring order)
- [ ] Violations categorized by severity (critical vs. minor)
- [ ] JSON output for analysis and tracking

**Effort:** 1.5 person-days
**Owner:** Lead Developer

---

#### M2.2: Violation Report & Analysis (Days 2–3)
**Deliverable:** `exports/violation-audit-report.md` with findings and triage

**Report Structure:**
```text
# Token Violation Audit Report

**Date:** 2027-01-20
**Total Violations:** 897
**Audit Tool:** scripts/token-audit.js

## Summary by Category

| Category | Count | % | Examples |

|----------|-------|---|----------|
| Hardcoded colors (#fff, rgb, hsl) | 450 | 50% | #2d1b69, rgb(255,0,0) |

| Magic numbers (spacing, sizing) | 300 | 33% | padding: 8px, margin: 16px |
| Font references (not tokenized) | 95 | 11% | font-family: 'Arial' |

| Other (shadows, borders, etc.) | 52 | 6% | box-shadow: 0 2px 4px |

## Summary by Severity

| Severity | Count | Blocking | Action |

|----------|-------|----------|--------|
| Critical (breaking tokens) | 100 | Yes | Fix in Phase 3 |

| High (non-compliant) | 600 | Yes | Fix in Phase 3 |
| Medium (warning) | 150 | No | Fix if time permits |

| Low (deprecated) | 47 | No | Document for future |

## Summary by File

| File | Violations | Effort (hrs) | Priority |

|------|-----------|--------------|----------|
| src/styles/button.scss | 45 | 2 | P1 |

| src/styles/form.scss | 42 | 2.5 | P1 |
| src/components/Header.scss | 38 | 1.5 | P1 |

| ... | ... | ... | ... |

## Refactoring Queue (Priority Order)

**P1 (Critical, Week 3–4):**
- src/styles/button.scss (45 violations, 2 hours)
- src/styles/form.scss (42 violations, 2.5 hours)
- src/components/Header.scss (38 violations, 1.5 hours)

**P2 (High, Week 4–5):**
- ... (300+ violations)

**P3 (Nice-to-have, Week 5+):**
- ... (150 violations)
```text

**Success Criteria:**
- [ ] Report shows exact violation counts by category
- [ ] Files prioritized by effort vs. impact
- [ ] Clear refactoring queue for Phase 3
- [ ] Violations tracked and assignable
- [ ] Report reviewed with Ash for approval

**Effort:** 1 person-day
**Owner:** Lead Developer + Ash (review)

---

#### M2.3: Triage Spreadsheet & Task Backlog (Days 3–5)
**Deliverable:** `exports/violation-triage.csv` with refactoring task breakdown

**Spreadsheet Columns:**
```text
| File | Violations | Category | Severity | Effort (hrs) | Priority | Assigned | Status |
| src/styles/button.scss | 45 | Hardcoded colors | High | 2 | P1 | — | Backlog |
| src/styles/form.scss | 42 | Mixed violations | High | 2.5 | P1 | — | Backlog |
...
```text

**Success Criteria:**
- [ ] Every violation assigned to a file
- [ ] Effort estimates added (developer confidence >80%)
- [ ] Priority assigned based on impact/effort ratio
- [ ] Spreadsheet exported to CSV for tracking
- [ ] Ready for task assignment in Phase 3

**Effort:** 0.5 person-days
**Owner:** Lead Developer

---

### Phase 2 Sync Point: Spec 008 Integration

**Checkpoint:** Confirm Spec 008 has completed SCSS structure setup.

**Verification:**
- [ ] `src/styles/_tokens.scss` exists and compiles
- [ ] Naming conventions align between Spec 008 and Spec 009
- [ ] No conflicts in token definitions
- [ ] Both teams ready for Phase 3 parallel work

**Owner:** Lead Developer + Spec 008 lead

---

## Phase 3: Stylesheet Refactoring (Weeks 3–5)

**Goal:**
Replace 897 hardcoded values with token references, reducing violations to <5.

**Deliverables:**
- ✅ Refactored stylesheets (all CSS/SCSS files updated)
- ✅ Refactoring log (what changed, why, verification)
- ✅ Visual regression testing (zero visual changes)

**Timeline:** 10 business days (8 person-days)

### Phase 3 Milestones

#### M3.1: P1 Refactoring (Critical, Days 1–4)
**Goal:** Fix ~200 critical violations in high-impact files

**Tasks:**
1. Update button, form, header components (highest violation count)
2. Use find-replace for systematic fixes (e.g., `color: #2d1b69` → `color: $color-dark-purple`)
3. Manual review for edge cases (CSS mixins, responsive logic, etc.)
4. Run linter after each file: `npm run lint:styles:fix`

**Success Criteria:**
- [ ] P1 violations reduced to <100
- [ ] All critical hardcoded colors replaced with tokens
- [ ] All critical magic numbers replaced with $spacing-* tokens
- [ ] Visual parity confirmed (no visual changes)
- [ ] Pre-commit hook passes

**Effort:** 3 person-days
**Owner:** Lead Developer + 1 supporting developer

---

#### M3.2: P2 Refactoring (High, Days 4–8)
**Goal:** Fix ~600 high-priority violations in remaining files

**Tasks:**
1. Batch process files by category (colors, spacing, typography)
2. Use find-replace patterns for each category
3. Manual review and testing
4. Incrementally commit changes (file by file)

**Success Criteria:**
- [ ] Violations reduced to <50
- [ ] All high-priority files refactored
- [ ] Linter reports <50 warnings
- [ ] No visual regressions

**Effort:** 4 person-days
**Owner:** Lead Developer + 1–2 supporting developers

---

#### M3.3: Edge Cases & Fine-tuning (Days 8–10)
**Goal:** Fix remaining <50 violations and edge cases

**Tasks:**
1. Review linter warnings and remaining violations
2. Handle special cases (CSS mixins, vendor prefixes, build-generated CSS)
3. Document exceptions and workarounds
4. Final linting pass and cleanup

**Success Criteria:**
- [ ] Violations reduced to <5
- [ ] No critical errors remain
- [ ] All warnings reviewed and justified
- [ ] Ready for CI/CD integration

**Effort:** 1.5 person-days
**Owner:** Lead Developer

---

### Phase 3 Automated Refactoring Patterns

**Find-Replace Patterns (find: regex, replace: pattern):**

**For .scss files** (use SCSS variables):
```text
# Hardcoded purple → $color-dark-purple
Find:    color:\s*#2d1b69
Replace: color: $color-dark-purple
```text

**For .css files** (use CSS custom properties):
```text
# Hardcoded purple → var(--color-dark-purple)
Find:    color:\s*#2d1b69
Replace: color: var(--color-dark-purple)

# Magic 8px spacing → $spacing-sm
| Find:    (padding|margin|gap):\s*8px |
Replace: $1: $spacing-sm

# Magic 16px spacing → $spacing-md
| Find:    (padding|margin|gap):\s*16px |
Replace: $1: $spacing-md

# Font family → $font-family-primary
Find:    font-family:\s*['\"]?Space\s+Grotesk['\"]?
Replace: font-family: $font-family-primary
```text

---

### Phase 3 Testing Strategy

1. **Automated Linting:** `npm run lint:styles` after each file
2. **Visual Regression:** Screenshot comparison before/after (Playwright)
3. **Manual Review:** Spot-check rendered pages in dev server
4. **Component Testing:** Verify buttons, forms, headers render correctly

---

## Phase 4: CI/CD Integration & Documentation (Week 5)

**Goal:**
Integrate token validation into CI/CD and complete developer documentation.

**Deliverables:**
- ✅ GitHub Actions workflow for token compliance check
- ✅ CI/CD pipeline passes with zero violations
- ✅ IDE configuration (SCSS autocomplete)
- ✅ Complete developer documentation

**Timeline:** 5 business days (3 person-days)

### Phase 4 Milestones

#### M4.1: GitHub Actions CI Workflow (Days 1–2)
**Deliverable:** `.github/workflows/token-compliance.yml` enforcing tokens in CI

**Workflow:**
```text
name: Token Compliance Check

on: [pull_request, push]

jobs:
  token-lint:
```text
runs-on: ubuntu-latest
```text
```text
steps:
```text
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run CSS token linting
        run: npm run lint:styles:strict

      - name: Run token audit
        run: node scripts/token-audit.js

      - name: Upload violation report (if failures)
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: token-violations-report
          path: exports/violation-audit-report.json
```text

**Success Criteria:**
- [ ] Workflow triggers on PR and push
- [ ] Linting check runs in CI
- [ ] Build fails if violations found
- [ ] Violation report generated and available
- [ ] PR status updated (pass/fail)

**Effort:** 1 person-day
**Owner:** Lead Developer

---

#### M4.2: IDE Configuration & Autocomplete (Days 1–3)
**Deliverable:** SCSS autocomplete setup for VSCode + JetBrains

**VSCode Setup:**
```text
// .vscode/settings.json
{
  "scss.validate": true,
  "scss.lint.compatibleVendorPrefixes": "warning",
  "[scss]": {
```text
"editor.defaultFormatter": "esbenp.prettier-vscode",
```text
```text
"editor.formatOnSave": true,
```text
```text
"editor.suggestOnTriggerCharacters": true
```text
  }
}
```text

**JetBrains Setup:**
- Enable SCSS support (built-in)
- Configure SCSS variable inspection
- Add custom inspections for token usage

**Autocomplete File:**
```text
// src/styles/_completions.scss (optional for IDE hints)
// This file provides autocomplete suggestions for SCSS variables

// Colors
$color-deepest-dark: #0a0505;
$color-dark-purple: #2d1b69;
// ... all 116 tokens with inline documentation
```text

**Success Criteria:**
- [ ] SCSS autocomplete works in VSCode
- [ ] Variable suggestions appear when typing `$color-`, `$spacing-`, etc.
- [ ] Documentation tooltips show token value and usage
- [ ] JetBrains IDE configured similarly
- [ ] Team tested on their machines

**Effort:** 1 person-day
**Owner:** Lead Developer + team (testing)

---

#### M4.3: Complete Developer Documentation (Days 2–5)
**Deliverable:** `src/styles/README.md` with full usage guide

**Documentation Contents:**
```text
# Design System v2.0.0 CSS/SCSS Tokens

## Quick Start

### Using a Color
```scss
.button {
  color: $color-primary;        // ✅ Correct
  color: #2d1b69;               // ❌ Wrong
}
```text
### Using Spacing
```scss
.card {
  padding: $spacing-md $spacing-lg; // ✅ Correct
  padding: 16px 32px;               // ❌ Wrong
}
```text
## Token Categories

1. **Colors** (40 tokens)
   - Palette: 9 colors × 4 shades
   - Semantic: text, background, border, overlay
   - See `TOKENS.md` for complete list

2. **Spacing** (20 tokens)
   - Base: 8px
   - Scale: 0.5x to 4x
   - Use for padding, margin, gap

3. **Typography** (25 tokens)
   - Font families, sizes, weights
   - Line heights and letter spacing
   - Semantic (heading-1, body-sm, etc.)

## Common Patterns

### Button Component
```scss
.button {
  color: $color-text;
  background: $color-primary;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-small;
  font-family: $font-family-primary;
  font-size: $font-size-button;
  box-shadow: $shadow-depth-1;
  transition: all $transition-duration-fast $transition-easing-ease-out;
}
```text
## When to Use Tokens vs. Create New

### Use Existing Token If...
- Color/spacing/font already in design system
- Value is reusable (not one-off)
- Fits a semantic category (primary, secondary, error)

### Create New Token If...
- Value needed in multiple places
- Aligns with design system strategy
- Not a one-off or temporary value

**Proposing a new token**
1. File issue with token name and usage rationale
2. Wait for design system owner approval
3. Add to `_tokens.scss`
4. Update linting rules if needed

## Migration Guide

Found a hardcoded value? Here's how to fix it:

1. **Identify the type:** color, spacing, font, shadow, border, z-index
2. **Look up the token:** Check `TOKENS.md` for the matching token
3. **Replace in CSS:**
```scss
   // Before
   color: #2d1b69;

   // After
   color: $color-dark-purple;
```text
4. **Test:** Run `npm run lint:styles` to verify
5. **Commit:** Pre-commit hook will pass ✅

## Troubleshooting

### "Linting error: Use token instead of hardcoded value"
Run: `npm run lint:styles -- --fix` (auto-fixes most)

### "IDE doesn't suggest $color-* tokens"
Restart VSCode or JetBrains IDE cache (Cmd+Shift+P → cache rebuild)

### "Token not found in list"
Check `TOKENS.md` or run `npm run lint:styles` for suggestions

**Success Criteria:**
- [ ] Documentation complete and comprehensive
- [ ] Examples for each token category
- [ ] Migration guide helpful for developers
- [ ] Troubleshooting section covers common issues
- [ ] Published to team wiki/docs site

**Effort:** 1 person-day
**Owner:** Lead Developer + Technical Writer

---

#### M4.4: Verification & Test Automation (Days 3–5)
**Deliverable:** Playwright tests for token compliance validation

**Test Suite:**
```typescript
// tests/token-compliance.spec.ts

test('Button component uses design tokens', async ({ page }) => {
  await page.goto('/components/button');

  const button = page.locator('button').first();
  const computedStyle = await button.evaluate(el =>
```text
window.getComputedStyle(el)
```text
  );

  // Verify color is from design system (not hardcoded)
  expect(computedStyle.color).toMatch(/rgb\(45, 27, 105\)/); // $color-dark-purple
});

test('All CSS variables resolve correctly', async ({ page }) => {
  await page.goto('/');

  const cssVars = await page.evaluate(() => {
```text
const styles = getComputedStyle(document.documentElement);
```text
```text
return {
```text
      colorPrimary: styles.getPropertyValue('--color-primary'),
      spacingUnit: styles.getPropertyValue('--spacing-unit'),
```text
};
```text
  });

  expect(cssVars.colorPrimary.trim()).toBe('#2d1b69');
  expect(cssVars.spacingUnit.trim()).toBe('8px');
});
```text
**Success Criteria:**
- [ ] Playwright tests cover main components
- [ ] Tests verify tokens are applied correctly
- [ ] Tests run in CI on each commit
- [ ] Tests pass with zero violations
- [ ] Coverage >80% of styled components

**Effort:** 1 person-day
**Owner:** QA Developer

---

## Phase 5: Validation & Sign-off (Week 6)

**Goal:**
Confirm <5 violations remain and all enforcement mechanisms working.

**Deliverables:**
- ✅ Final audit report (<5 violations)
- ✅ CI/CD pipeline validated
- ✅ Pre-commit hook tested
- ✅ Developer training + onboarding
- ✅ Release notes + merge to main

**Timeline:** 5 business days (2 person-days)

### Phase 5 Milestones

#### M5.1: Final Violation Audit (Days 1–2)
**Deliverable:** `exports/final-audit-report.md` confirming <5 violations

**Report Contents:**
```markdown
# Final Token Compliance Audit

**Date:** 2027-02-20
**Before:** 897 violations
**After:** 2 violations (99.8% reduction)
**Status:** ✅ PASS

## Remaining Violations (2)

| File | Type | Line | Violation | Reason | Resolution |

|------|------|------|-----------|--------|------------|
| src/styles/deprecated.scss | Hardcoded | 42 | color: #fff | Legacy/deprecated | Will remove in v3.0 |

| src/components/external.scss | Font | 15 | font: 'custom-vendor' | Vendor font | Exception documented |

## Verification Checklist

- [x] stylelint passes with 0 warnings
- [x] Pre-commit hook working
- [x] CI/CD compliance check passing
- [x] All component tests passing
- [x] Visual parity confirmed (zero regressions)
- [x] Developer documentation complete
- [x] IDE autocomplete working
- [x] Team training completed

## Sign-off

Signed: Claude Haiku 4.5
Date: 2027-02-20
Status: **READY FOR PRODUCTION**
```text
**Success Criteria:**
- [ ] Violations reduced to <5 (goal achieved)
- [ ] All critical violations fixed
- [ ] Remaining violations documented and justified
- [ ] Ready for release

**Effort:** 1 person-day
**Owner:** Lead Developer

---

#### M5.2: CI/CD & Enforcement Validation (Days 2–3)
**Deliverable:** Verification that all enforcement mechanisms working

**Checklist:**
- [ ] `.git/hooks/pre-commit` blocks commits with violations
- [ ] `.github/workflows/token-compliance.yml` enforces in CI
- [ ] PR status checks fail if violations found
- [ ] Violation report generated and available
- [ ] Developers can bypass with `--no-verify` (documented)
- [ ] npm scripts working: `lint:styles`, `lint:styles:strict`, `lint:styles:fix`

**Testing Protocol:**
1. **Local:** Create a test violation, attempt commit → blocked ✅
2. **CI:** Push test branch with violation → CI fails ✅
3. **Bypass:** Test `--no-verify` → logs bypass event ✅
4. **Fix:** Apply linting fix → passes ✅

**Success Criteria:**
- [ ] All enforcement mechanisms verified working
- [ ] No false positives or negatives
- [ ] Team confident in validation

**Effort:** 0.5 person-days
**Owner:** Lead Developer

---

#### M5.3: Developer Training & Onboarding (Days 3–4)
**Deliverable:** Team training session + onboarding documentation

**Training Agenda:**
- 30 min: Overview of token system (why, what, how)
- 20 min: Demo of common token usage patterns
- 20 min: IDE setup and autocomplete
- 15 min: Troubleshooting and common errors
- 15 min: Q&A

**Onboarding Documentation:**
- Quick start guide (1 page)
- Token reference card (colors, spacing, typography)
- FAQ and troubleshooting
- Links to full documentation

**Success Criteria:**
- [ ] Team training session completed
- [ ] Team demonstrates token usage correctly
- [ ] Onboarding docs distributed and accessible
- [ ] Confidence level >90% from team survey

**Effort:** 0.5 person-days
**Owner:** Lead Developer + Technical Writer

---

#### M5.4: Release & Sign-off (Days 4–5)
**Deliverable:** Merge Spec 009 to main, tag release

**Release Tasks:**
1. Update `CHANGELOG.md` with Spec 009 completion
2. Create release notes documenting token system
3. Merge `feat/spec-009-sass-token-implementation` to main
4. Tag release: `v2.1.0` (minor version bump)
5. Update GitHub milestone/project board
6. Close related issues (#ABC, #DEF, etc.)

**Release Notes:**
```markdown
# Release v2.1.0 — Design System v2.0.0 Token Enforcement

**🎯 Achievement:** 897 CSS token violations reduced to <5 through systematic enforcement.

**✨ What's New:**
- Programmatic CSS token enforcement via stylelint
- Pre-commit hook preventing non-compliant commits
- CI/CD validation ensuring token compliance
- IDE SCSS autocomplete for all 116 design tokens
- Complete token reference documentation

**🔧 Developer Experience:**
- Design tokens autocomplete in VSCode/JetBrains
- Clear error messages guiding developers to correct tokens
- Simple migration path for existing hardcoded values
- Build fails if CSS violates token constraints

**📚 Documentation:**
- Complete token reference with examples
- Naming conventions guide
- Migration guide for updating stylesheets
- FAQ and troubleshooting

**🚀 Next Steps:**
- All new CSS must use design tokens
- Pre-commit hook enforces compliance
- CI/CD check validates every PR
- Deprecated tokens tracked and migrated by v3.0.0

See: .github/specs/009-sass-css-token-implementation/
```text
**Success Criteria:**
- [ ] PR merged to main
- [ ] Release tagged and published
- [ ] Release notes visible in GitHub releases
- [ ] Team notified of new standards
- [ ] All enforcement mechanisms live in production

**Effort:** 0.5 person-days
**Owner:** Lead Developer + Ash (approval)

---

## Cross-Phase Dependencies

```text
Phase 1: Setup ✅
  ├─ BLOCKEDBY: Spec 008 Week 1 (SCSS structure)
  └─ BLOCKS: Phase 2 (need tokens.scss to audit)

Phase 2: Audit ✅
  ├─ DEPENDS: Phase 1
  └─ BLOCKS: Phase 3 (need violation triage)

Phase 3: Refactoring ✅
  ├─ DEPENDS: Phase 2
  ├─ PARALLEL: Spec 008 Week 4–6 (SCSS compilation)
  └─ BLOCKS: Phase 4 (need clean stylesheets)

Phase 4: CI Integration ✅
  ├─ DEPENDS: Phase 3
  └─ BLOCKS: Phase 5 (need working CI)

Phase 5: Validation ✅
  └─ DEPENDS: Phase 4

Spec 008 (Parallel) ✅
  └─ SYNC: Week 2–3 (align token definitions)
```text
---

## Resource Plan

### Team Composition

| Role | FTE | Weeks | Responsibility |

|------|-----|-------|-----------------|
| Lead Developer | 1.0 | 6 | Phases 1–5, all deliverables |

| Supporting Dev 1 | 0.5 | 4 | Phases 2–3 refactoring |
| Supporting Dev 2 | 0.5 | 2 | Phase 3 edge cases |

| QA Developer | 0.3 | 2 | Phase 4 testing |
| Ash (Owner) | 0.1 | 6 | Reviews, decisions, sign-off |

**Total Effort:** ~11 person-days over 6 weeks (1.5 FTE equivalent)

---

## Timeline & Milestones

```text
Q1 2027: Spec 009 Execution (Jan 13 – Feb 24)

Week 1–2: Setup & Audit (Jan 13–24)
  ├─ M1.1–M1.5: Token system foundation
  ├─ M2.1–M2.3: Violation audit & triage
  └─ Sync: Spec 008 Week 1–2

Week 3–5: Refactoring & Integration (Jan 27–Feb 21)
  ├─ M3.1–M3.3: Stylesheet refactoring
  ├─ M4.1–M4.4: CI integration & docs
  └─ Parallel: Spec 008 Week 4–6

Week 6: Validation & Sign-off (Feb 24–28)
  ├─ M5.1–M5.4: Final audit + release
  └─ DONE ✅

Merge to main & release v2.1.0 by end of February
```text
---

## Success Metrics & Validation

| Metric | Target | How to Measure | Pass/Fail |

|--------|--------|----------------|-----------|
| Violation reduction | 897 → <5 | Automated audit script | ✅ |

| Linting compliance | 100% | CI/CD check passes | ✅ |
| Pre-commit enforcement | 0 bypasses | Commit log audit | ✅ |

| Token coverage | >98% | CSS analysis | ✅ |
| Visual parity | 100% | Screenshot regression tests | ✅ |

| Developer adoption | >90% | Pre-commit usage stats | ✅ |
| CI pass rate | 100% | GitHub Actions dashboard | ✅ |

| Documentation | Complete | Checklist review | ✅ |

---

## Risk Mitigation

| Risk | Probability | Impact | Mitigation |

|------|-------------|--------|-----------|
| Token definitions misaligned with Spec 008 | Low | High | Weekly sync meetings Week 1–2 |

| Refactoring introduces visual regressions | Low | High | Playwright visual regression tests |
| Developer resistance to enforcement | Medium | Medium | Training + clear documentation |

| Pre-commit hook causes workflow friction | Medium | Low | Allow --no-verify bypass with logging |
| stylelint performance degradation | Low | Medium | Optimize ignore patterns; cache results |

| CI/CD check too strict | Low | Medium | Tiered severity (error vs. warning) |

---

## Sign-off & Approval

| Role | Status | Signature |

|------|--------|-----------|
| Lead Developer | ⏳ Ready | — |

| Ash (Owner) | ⏳ Approval Pending | — |
| Spec 008 Lead | ⏳ Coordination Ready | — |

**Next:** Ash approves plan; execution begins Week 1 (Jan 13, 2027)

---

_Implementation plan created: 2026-12-04_
_Branch: `feat/spec-009-sass-token-implementation`_
_Next: Run `/speckit-tasks` to generate task list_
