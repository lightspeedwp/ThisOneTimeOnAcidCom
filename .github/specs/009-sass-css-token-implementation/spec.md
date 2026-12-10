# Specification 009: SASS/CSS Token Implementation

**Status:** Draft  
**Owner:** @ashley  
**Created:** 2026-12-04  
**Branch:** `feat/spec-009-sass-token-implementation`  
**Spec ID:** 009-sass-css-token-implementation

---

## Executive Summary

Implement programmatic enforcement of CSS/SCSS tokens across the ThisOneTimeOnAcidCom codebase to ensure all stylesheets comply with Design System v2.0.0. Transform 897 current token violations into a systematized token usage pattern where all styling references design tokens (colors, spacing, typography) through SCSS variables and linting rules that fail the build if violated.

**Current Violation Count:** 897 token enforcement violations in CSS/SCSS files  
**Tokens Defined:** 116 CSS variables in Design System v2.0.0  
**Scope:** All stylesheets (`src/styles/`, component-scoped CSS, Tailwind overrides)

---

## Vision & Goals

**Vision:**  
A single source of truth for design tokens where compliance is **enforced at build time**, making it impossible for developers to introduce tokens outside the approved system without CI/CD failure.

**Goals:**
1. 🎯 Reduce 897 token violations to <5 (zero non-compliant tokens)
2. 🎯 Establish consistent token naming conventions across all stylesheets
3. 🎯 Integrate token enforcement into CI/CD pipeline
4. 🎯 Provide developer tooling (IDE autocomplete, token reference documentation)
5. 🎯 Enable rapid design system updates (single point of change)
6. 🎯 Maintain 100% visual parity with current Design System v2.0.0

---

## Problem Statement

**Current State:**
- 897 violations of token usage across CSS/SCSS files
- No programmatic enforcement of Design System v2.0.0 tokens
- Developers don't know which values are "approved tokens" vs. one-off overrides
- Magic numbers (colors, spacing values) scattered across stylesheets
- Build chain has no validation step for token compliance
- Design system updates require manual edits across multiple files
- No IDE support for token autocomplete or discovery

**Pain Points:**
- Design System v2.0.0 defines 116 tokens, but enforcement is manual code review
- Color values hardcoded instead of using `var(--color-*)` references
- Spacing values mixed between SCSS variables, Tailwind classes, and magic numbers
- Typography token usage inconsistent across component stylesheets
- No way to prevent new violations from being introduced

**Desired State:**
- All CSS/SCSS references use defined design tokens
- Linting rules enforce token usage (e.g., no hardcoded colors, all colors via `var(--color-*)`)
- Build fails if CSS violates token constraints
- Developers have clear patterns for using and extending tokens
- IDE provides token autocomplete and reference
- Token violations tracked in CI/CD and reported in PRs

---

## Scope

### In Scope ✅

1. **Token Naming Convention**
   - Define SCSS variable naming pattern: `$color-primary`, `$spacing-unit`, `$typography-heading-1`
   - Map 116 tokens from Design System v2.0.0 to SCSS variable names
   - Document naming taxonomy (colors, spacing, typography, shadows, etc.)
   - Create naming conventions guide for new tokens

2. **SCSS Variable Setup**
   - Create `src/styles/_tokens.scss` as single source of truth
   - Organize tokens by category: colors, spacing, typography, shadows, borders, z-index, transitions
   - Establish token inheritance and fallback patterns
   - Set up theme variable mapping (dark/light mode support)

3. **Theme Variable Mapping**
   - Define how Design System v2.0.0 tokens map to CSS variables
   - Create theme-aware token system for light/dark mode
   - Document token inheritance (e.g., `--color-text` inherits from palette)
   - Establish fallback strategy for missing/deprecated tokens

4. **Token Enforcement**
   - Integrate stylelint with custom rules to enforce token usage
   - Configure linting rules: no hardcoded colors, all spacing from token scale
   - Add pre-commit hook to lint styles before commit
   - Add CI/CD step to validate CSS compliance and report violations
   - Generate violation report (count by category, file, severity)

5. **Stylesheet Refactoring**
   - Audit all stylesheets (`src/styles/`, component CSS, Tailwind overrides)
   - Identify and categorize 897 violations
   - Create refactoring checklist by stylesheet/component
   - Replace hardcoded values with token references
   - Update component styles to use SCSS variables

6. **IDE & Tooling Support**
   - Set up SCSS variable autocomplete in VSCode/JetBrains
   - Create token reference documentation (HTML/Markdown)
   - Generate visual token guide (colors, spacing, typography swatches)
   - Build token discovery tool (CLI or web-based)

7. **Documentation**
   - `src/styles/TOKENS.md` documenting all 116 tokens with examples
   - Naming conventions guide for developers
   - Linting rules and enforcement documentation
   - Migration guide for updating existing stylesheets
   - Examples for each token category (colors, spacing, typography)

8. **Build & CI Integration**
   - Update `package.json` scripts to compile SCSS with token validation
   - Configure stylelint with design system rules
   - Add GitHub Actions workflow step for token compliance check
   - Fail build if violations exceed threshold (0 allowed)
   - Publish violation report as CI artifact

### Out of Scope ❌

- Restructuring components or HTML markup
- Changing Design System v2.0.0 token values or definitions
- Updating component tests (CSS is implementation detail)
- Migrating inline styles or CSS-in-JS patterns beyond component scope
- Creating new design system variations (preserve v2.0.0 1:1)
- Integrating design tokens into Figma (future work, Spec 002 scope)
- Performance optimization of CSS delivery

---

## Success Criteria

### Functional Criteria

| # | Criterion | Measurement | Pass/Fail |
|---|-----------|-------------|-----------|
| 1 | Token violations reduced | 897 → <5 (zero non-compliant tokens) | ✓ |
| 2 | Naming convention established | All tokens follow `$prefix-category-name` pattern | ✓ |
| 3 | SCSS variables centralized | 116 tokens defined in `_tokens.scss` | ✓ |
| 4 | Linting enforced in CI | Build fails if CSS contains hardcoded values | ✓ |
| 5 | Pre-commit hook working | Developers cannot commit non-compliant CSS | ✓ |
| 6 | Theme mapping complete | Light/dark mode tokens mapped and documented | ✓ |
| 7 | Fallback strategy documented | Deprecation and migration path clear | ✓ |
| 8 | Zero visual regression | Pixel-perfect visual match post-refactor | ✓ |

### Non-Functional Criteria

| # | Criterion | Target | Notes |
|---|-----------|--------|-------|
| 9 | Build time impact | ≤ 5% increase | SCSS compilation + linting overhead |
| 10 | Bundle size | ≤ 2% change | Generated CSS should not bloat |
| 11 | Linting performance | <500ms per file | Pre-commit linting time acceptable |
| 12 | Accessibility preserved | WCAG 2.2 AA | No contrast or semantic changes |

### Developer Experience

| # | Criterion | Implementation |
|---|-----------|----------------|
| 13 | Token discovery | Autocomplete + documentation visible in IDE |
| 14 | Easy to use tokens | Using a token takes <30 seconds (variable name + reference) |
| 15 | Clear guidelines | Docs explain when/how to use tokens vs. create new ones |
| 16 | Linting errors helpful | Error messages guide developer to correct token |

---

## Assumptions & Dependencies

### Assumptions

1. ✅ **Design System v2.0.0 is canonical**  
   116 tokens defined in Spec 004; token values are locked and correct.

2. ✅ **Build Tool: Vite**  
   Project uses Vite with native SCSS support; no additional compiler needed.

3. ✅ **stylelint available**  
   Project can use stylelint for CSS linting governance.

4. **No breaking changes to component API**  
   Token refactoring is CSS-only; component props, classes, HTML remain unchanged.

5. ✅ **Tailwind CSS 4.1.12**  
   Project uses Tailwind utilities; custom CSS overrides to be mapped to tokens.

6. **Token violations are categorizable**  
   897 violations can be triaged and grouped by type (hardcoded colors, spacing, etc.).

7. **Developers have access to token documentation**  
   IDE autocomplete + reference guide sufficient for adoption.

### Dependencies

| Dependency | Type | Status | Notes |
|------------|------|--------|-------|
| Design System v2.0.0 tokens | Data | ✓ | Spec 004 provides 116 token definitions |
| stylelint | Build | ⚠️ Required | CSS linting validation |
| SCSS compiler | Build | ✓ | Vite native support |
| GitHub Actions CI | Infrastructure | ✓ | Needed for build validation |
| VSCode/IDE config | Dev | ⚠️ Required | SCSS autocomplete setup |
| Node.js / npm | Infrastructure | ✓ | Already in place |

---

## Technical Approach

### High-Level Architecture

```text
src/styles/
├── _tokens.scss              ← Central token definitions (116 tokens)
│   ├── colors/               ← 9-color palette + semantic colors
│   ├── spacing/              ← Base unit + scale (0.5x to 4x)
│   ├── typography/           ← Font sizes, weights, line heights
│   ├── shadows/              ← Depth levels 1–4
│   ├── borders/              ← Border radii scales
│   ├── z-index/              ← Layer system
│   └── transitions/          ← Easing + durations
├── _theme-dark.scss          ← Dark theme token mappings
├── _theme-light.scss         ← Light theme token mappings
├── _mixins.scss              ← Reusable patterns using tokens
├── default-shadcn-theme.css  ← Compiled output (tokens → CSS)
├── TOKENS.md                 ← Token documentation + examples
└── README.md                 ← Naming conventions + usage guide

Linting:
├── .stylelintrc.json         ← stylelint config + design system rules
├── .stylelintignore          ← Files exempt from linting
└── scripts/token-audit.js    ← Violation audit tool
```text

### Token Categories (116 total)

**Colors (40 tokens):**
- Palette: 9 colors × 4 shades each
- Semantic: text, backgrounds, borders, overlays

**Spacing (20 tokens):**
- Base: 8px unit
- Scale: 0.5x, 1x, 1.5x, 2x, 2.5x, 3x, 3.5x, 4x

**Typography (25 tokens):**
- Font families, sizes, weights, line heights, letter spacing

**Shadows (8 tokens):**
- Depth levels 1–4, inset variants

**Borders (8 tokens):**
- Border radii (small, medium, large), widths

**Z-Index (8 tokens):**
- Layer system (base, dropdown, modal, tooltip, etc.)

**Transitions (8 tokens):**
- Duration (fast, normal, slow), easing (ease-in, ease-out, ease-in-out)

### Implementation Phases

**Phase 1: Setup (Week 1)**
- Create `_tokens.scss` with 116 tokens
- Configure stylelint + custom rules
- Set up pre-commit hook
- Document naming convention

**Phase 2: Audit & Triage (Week 2)**
- Identify 897 violations by category
- Create violation report (by file, type, severity)
- Prioritize refactoring order

**Phase 3: Refactoring (Weeks 3–4)**
- Replace hardcoded values with token references
- Update component stylesheets
- Validate visual parity

**Phase 4: CI Integration & Documentation (Week 5)**
- Integrate token validation into GitHub Actions
- Publish CI check for PR validation
- Complete token reference documentation
- Set up IDE autocomplete

**Phase 5: Validation & Sign-off (Week 6)**
- Run full audit: verify <5 violations remain
- Test pre-commit + CI enforcement
- Developer training + onboarding
- Merge to main + tag release

---

## Acceptance Scenarios

### Scenario 1: Token Reference Works in CSS
**Given** a stylesheet needs a color value  
**When** developer uses `color: var(--color-primary);`  
**Then** color renders correctly and linter passes

### Scenario 2: Hardcoded Values Fail Linting
**Given** a stylesheet contains `color: #ff0000;` (hardcoded)  
**When** running `npm run lint:styles`  
**Then** linter fails with error "Use token --color-primary instead of hardcoded #ff0000"

### Scenario 3: Pre-commit Hook Prevents Violation
**Given** developer tries to commit CSS with hardcoded spacing  
**When** running `git commit`  
**Then** pre-commit hook blocks commit with linting error

### Scenario 4: Token Documentation Discoverable
**Given** developer needs to know available colors  
**When** opening `src/styles/TOKENS.md`  
**Then** all 40 color tokens listed with examples and usage

### Scenario 5: IDE Autocomplete Suggests Tokens
**Given** developer typing SCSS variable reference  
**When** typing `$color-` in VSCode  
**Then** autocomplete suggests all 40 color tokens with documentation

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Violation reduction | 897 → <5 | Pre/post audit count |
| Linting compliance | 100% | No hardcoded values in generated CSS |
| Build pass rate | 100% | All CI/CD checks pass |
| Developer adoption | >90% | Pre-commit hook usage in commits |
| Token coverage | >98% | % of CSS values using tokens |
| Documentation completeness | 100% | All 116 tokens documented with examples |
| IDE support | Available | SCSS autocomplete working in team IDEs |

---

## Related Specifications

| Spec | Relationship |
|------|--------------|
| [Spec 004: Book Website Navigation](../004-book-website-make/) | Defines Design System v2.0.0 (116 tokens) — Spec 009 enforces these |
| [Spec 008: SASS Design System Migration](../008-sass-design-system-migration/) | Architecture for SCSS setup — Spec 009 adds token enforcement layer |
| [Spec 002: Media Library](../002-media-library/) | Separate (storage focus); no direct dependency |
| [Spec 005: Reader Access](../005-reader-access/) | May reference design tokens; uses Spec 009 tokens for styling |

---

## Open Questions & Decisions

| # | Question | Status | Notes |
|---|----------|--------|-------|
| Q1 | Should deprecated tokens remain in `_tokens.scss` or be removed? | ⏳ Decide | Removal vs. deprecation pattern |
| Q2 | What severity for pre-commit hook violations? | ⏳ Decide | Error (block) or warning (allow) |
| Q3 | Should token violations in third-party CSS be ignored? | ⏳ Decide | Affects audit scope and linting config |
| Q4 | Timeline for Spec 008 → Spec 009 integration? | ⏳ Decide | Sequential or parallel execution |

---

## References

- [Spec 004: Design System v2.0.0 Tokens](./../004-book-website-make/spec.md#scope)
- [Spec 008: SASS Architecture](./../008-sass-design-system-migration/spec.md)
- stylelint documentation: https://stylelint.io/
- Design System v2.0.0 token definitions (116 tokens)
- 897 violation audit data (to be generated in Phase 2)

---

*Specification created: 2026-12-04*  
*Branch: `feat/spec-009-sass-token-implementation`*  
*Next: Run `/speckit-clarify` to resolve ambiguities*
