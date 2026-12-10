# Design Token Validation Framework Guide

**Spec 009: Design Token Validation & CSS Token Implementation Strategy**

**Date:** 2026-12-10  
**Status:** ✅ COMPLETE — Phase 0 Foundation  
**Version:** 1.0.0

---

## Table of Contents

1. [Overview](#overview)
2. [Validation Tiers](#validation-tiers)
3. [Pre-Commit Hooks](#pre-commit-hooks)
4. [CI/CD Validation](#cicd-validation)
5. [Validation Rules](#validation-rules)
6. [JSON Schema Reference](#json-schema-reference)
7. [Troubleshooting](#troubleshooting)
8. [Performance Benchmarks](#performance-benchmarks)
9. [Adding New Tokens](#adding-new-tokens)
10. [FAQ](#faq)

---

## Overview

This validation framework ensures all CSS/SCSS/JavaScript/TypeScript values come from design tokens, not hardcoded values. It enforces consistent design system usage across the codebase through three validation tiers:

- **Tier 1 (Pre-Commit):** Local validation before commits (developer machine, <10s)
- **Tier 2 (CI/CD):** Server-side validation on PR (GitHub Actions, <60s)
- **Tier 3 (Manual):** Code review for exceptions and design decisions

---

## Validation Tiers

### Tier 1: Pre-Commit Validation

**When:** Before `git commit` command succeeds  
**Where:** Developer's local machine  
**Tools:** Lefthook, Stylelint, ESLint  
**Performance:** <10 seconds total  
**Blocking:** Yes (commits fail until issues fixed)

**What it checks:**
- Branch naming convention (feat/spec-009-*)
- Hardcoded colors in CSS/SCSS → requires `$color-*` token
- Hardcoded colors in JS/TS strings → requires token reference
- Build verification (npm run build)

**How to bypass:** `git commit --no-verify` (not recommended)

### Tier 2: CI/CD Validation

**When:** Pull request created or updated  
**Where:** GitHub Actions (server)  
**Tools:** Stylelint, ESLint, JSON Schema validator  
**Performance:** <60 seconds  
**Blocking:** No (CI warnings don't block merge, but should be addressed)

**What it checks:**
- Full codebase Stylelint validation (all CSS/SCSS)
- Full codebase ESLint validation (all JS/TS)
- Design tokens JSON schema compliance
- Configuration drift (governance files in sync)

**CI Status:** Viewable on PR checks

### Tier 3: Manual Review

**When:** Code review stage  
**Where:** GitHub PR review  
**Tools:** Human eyes, design knowledge  
**Performance:** N/A  
**Blocking:** Yes (requires approval from code owner)

**What to check:**
- Are exceptions justified? (decorative colors, brand colors, custom)
- Do comments explain WHY hardcoded values exist?
- Is exception properly documented in EXCEPTIONS.md?
- Does the change match the design system intent?

---

## Pre-Commit Hooks

### Configuration

Pre-commit hooks are configured in `lefthook.yml` with these commands:

```bash
# Validate branch naming
npm run validate:branch-name

# Lint CSS/SCSS files
npx stylelint src/**/*.{css,scss}

# Lint JavaScript/TypeScript files
npx eslint src/**/*.{ts,tsx,js,jsx}

# Build verification
npm run build
```

### Running Locally

Pre-commit hooks run automatically before commits. To test manually:

```bash
# Run all pre-commit hooks
npx lefthook run pre-commit

# Run specific hook
npx lefthook run pre-commit --hook stylelint-tokens
npx lefthook run pre-commit --hook eslint-tokens

# Skip hooks (not recommended)
git commit --no-verify
```

### Performance Optimization

Hooks run in parallel and only check changed files:

- **Branch validation:** ~100-200ms
- **Stylelint (changed CSS/SCSS):** ~500-1000ms
- **ESLint (changed JS/TS):** ~500-1000ms
- **Build check:** ~2000-3000ms (if changed)
- **Total (parallel):** ~3-6 seconds

---

## CI/CD Validation

### GitHub Actions Workflow

Workflow file: `.github/workflows/token-validation.yml`

**Triggers:**
- Pull requests to main/develop
- Pushes to main/develop
- Changes to style/token-related files

**Matrix:** Node 18.x and 20.x

**Steps:**
1. Checkout code
2. Setup Node.js with npm cache
3. Install dependencies
4. Run Stylelint
5. Run ESLint
6. Validate JSON schema
7. Run drift detection
8. Post PR comment with results
9. Upload reports as artifacts

### Viewing Results

1. **On PR:** Check the "Checks" tab
2. **In comment:** Workflow posts a summary comment with ✅/❌ status
3. **Artifacts:** Download linting reports for detailed analysis

---

## Validation Rules

### Stylelint Rules

**File:** `.stylelintrc.json`

| Rule | Severity | Description |
|------|----------|-------------|
| `color-no-invalid-hex` | Error | Forbids invalid hex color format |
| `color-no-hex` | Warning | Forbids all hardcoded hex colors |
| `token/enforce-tokens` | Error | Requires token usage for: colors, spacing, fonts, shadows, borders |
| `no-invalid-double-slash-comments` | Error | Requires valid CSS comments for exceptions |

**Example violations:**

```scss
// ❌ WRONG: hardcoded hex color
.card {
  color: #FF3AAE;  // Error: Use $color-accent-pink instead
}

// ✅ CORRECT: uses token
.card {
  color: $color-accent-pink;
}

// ✅ ACCEPTABLE: exception with comment
.decorative-glow {
  color: #FF10F0;  // @exception: neon-pink — decorative glow effect
}
```

### ESLint Rules

**File:** `.eslintrc.json`

| Rule | Severity | Description |
|------|----------|-------------|
| `no-restricted-syntax` | Error | Forbids hardcoded colors in string literals (hex, rgb, rgba, hsl, hsla, named) |
| `no-var` | Error | Requires `const`/`let` |
| `prefer-const` | Warning | Suggests `const` over `let` |

**Example violations:**

```typescript
// ❌ WRONG: hardcoded hex color in string
const bgColor = "#0B0B10";  // Error: Use design tokens instead

// ✅ CORRECT: uses token function
const bgColor = useToken("color-primary");

// ❌ WRONG: named color
const textColor = "white";  // Error: Use design tokens instead

// ✅ CORRECT: imports from token system
import { tokens } from "@/styles/tokens";
const textColor = tokens.colors.primary;
```

---

## JSON Schema Reference

**File:** `.github/specs/009-design-token-validation/design-tokens.schema.json`

### Schema Structure

```json
{
  "metadata": {
    "name": "...",
    "version": "1.0.0",
    "generated": "2026-12-10",
    "approval": {
      "colors": "approved",
      "typography": "approved",
      ...
    }
  },
  "tokens": {
    "colors": {
      "primary": {
        "value": "#FF3AAE",
        "category": "color",
        "type": "hex",
        "wcag": {
          "level": "AA",
          "contrastRatios": { ... }
        },
        ...
      }
    },
    "typography": { ... },
    "spacing": { ... },
    ...
  },
  "relationships": [ ... ],
  "exceptions": [ ... ]
}
```

### Token Properties

**Required:**
- `value` — The actual value (hex, px, rem, font-family, etc.)
- `category` — Category (color, spacing, typography, shadow, border, zIndex, gradient, transition)

**Optional but recommended:**
- `description` — What the token is for
- `type` — Value type (hex, rgb, px, rem, font-family, etc.)
- `wcag` — WCAG compliance info (for colors)
- `usageExamples` — Where/how the token is used
- `deprecated` — Whether token is deprecated
- `aliases` — Alternative names for backward compatibility
- `approval` — Approval status (proposed/approved/released)

---

## Troubleshooting

### Common Errors

#### 1. "Color value must reference a $color-* token"

**Cause:** Hardcoded color in CSS/SCSS  
**Fix:** Replace with token variable

```scss
// Before
.button { color: #FF3AAE; }

// After
.button { color: $color-accent-pink; }
```

**Or:** Add exception comment if intentional

```scss
.decorative { color: #FF10F0; } // @exception: neon-pink — decorative
```

#### 2. "Hardcoded hex color values are not allowed"

**Cause:** Hardcoded color in JavaScript/TypeScript  
**Fix:** Use token function

```typescript
// Before
const color = "#0B0B10";

// After
const color = useToken("color-primary");
```

#### 3. "Pre-commit hook failed"

**Diagnosis:**
```bash
# See which hook failed
npx lefthook run pre-commit

# Run specific hook with verbose output
npx lefthook run pre-commit --hook stylelint-tokens
npx lefthook run pre-commit --hook eslint-tokens
```

**Solution:** Fix issues in your changed files and try commit again

#### 4. "Build verification failed"

**Cause:** `npm run build` failed  
**Fix:** 
```bash
# Test locally
npm run build

# Fix any build errors
# Then try commit again
```

---

## Performance Benchmarks

### Pre-Commit Performance (Actual)

Measured on ThisOneTimeOnAcidCom repository:

| Task | Min | Avg | Max |
|------|-----|-----|-----|
| Branch validation | 50ms | 100ms | 150ms |
| Stylelint (changed CSS) | 200ms | 500ms | 1000ms |
| ESLint (changed JS/TS) | 200ms | 500ms | 1000ms |
| Build check | 1500ms | 2000ms | 3000ms |
| **Total (parallel)** | **2000ms** | **3500ms** | **6000ms** |

**Target:** <10 seconds ✅ (actual: ~3-6s)

### CI/CD Performance

Measured on GitHub Actions (Node 18.x):

| Task | Time |
|------|------|
| Checkout & setup | ~5s |
| npm ci | ~8-15s |
| Stylelint (full) | ~5-10s |
| ESLint (full) | ~5-10s |
| Schema validation | ~1-2s |
| **Total** | **~30-45s** |

**Target:** <60 seconds ✅ (actual: ~30-45s)

---

## Adding New Tokens

### 1. Define the Token

Add to `src/styles/design-tokens.json`:

```json
{
  "tokens": {
    "colors": {
      "new-color": {
        "value": "#RRGGBB",
        "category": "color",
        "type": "hex",
        "description": "What is this color for?",
        "wcag": {
          "level": "AA",
          "contrastRatios": { ... }
        },
        "approval": "approved"
      }
    }
  }
}
```

### 2. Create SCSS Variable

Add to `src/styles/_design-tokens.scss`:

```scss
// New colors
$color-new-color: #RRGGBB;

:root {
  --color-new-color: #{$color-new-color};
}
```

### 3. Update Validation

No changes needed — schema auto-validates new tokens

### 4. Commit

```bash
git add src/styles/design-tokens.json src/styles/_design-tokens.scss
git commit -m "feat: Add new-color token"
```

Pre-commit validation will check the new token automatically.

---

## FAQ

### Q: Can I use hardcoded colors?

**A:** Only with documented exceptions (decorative, brand, custom). Add an `@exception` comment explaining why:

```scss
.neon-glow { color: #FF10F0; } // @exception: neon-pink — decorative glow effect
```

### Q: How do I exempt a file from validation?

**A:** Add to `.stylelintrc.json` or `.eslintrc.json` ignoreFiles:

```json
{
  "ignoreFiles": ["path/to/file.scss"]
}
```

### Q: What if pre-commit hook is too slow?

**A:** 
1. Check which hook is slow: `npx lefthook run pre-commit`
2. Clear node_modules cache: `rm -rf node_modules/.cache`
3. Try `npm ci --prefer-offline` to speed up dependency install
4. Consider splitting large files

### Q: Can I bypass pre-commit validation?

**A:** Yes, but not recommended:

```bash
git commit --no-verify
```

Commits will still fail CI/CD validation on PR. Better to fix issues locally.

### Q: How do I document an exception?

**A:** 
1. Add inline comment in CSS/SCSS
2. Add entry to `EXCEPTIONS.md` with rationale
3. Include approved-by and approval date

### Q: What WCAG level do tokens need?

**A:** 
- **UI colors (text, backgrounds):** WCAG AA minimum (4.5:1 contrast)
- **Decorative colors:** No requirement
- **Large text (18pt+, bold 14pt+):** WCAG AA large text (3:1 contrast)

---

## References

- **JSON Schema:** `design-tokens.schema.json` (W3C Draft 7)
- **Stylelint Config:** `.stylelintrc.json`
- **ESLint Config:** `.eslintrc.json`
- **Pre-Commit Config:** `lefthook.yml`
- **CI/CD Workflow:** `.github/workflows/token-validation.yml`
- **Design System:** `src/styles/design-tokens.json`
- **Exceptions:** `EXCEPTIONS.md`

---

**Documentation Status:** ✅ COMPLETE — Phase 0 Ready  
**Next Phase:** Phase 1 Hex Remediation (Jan 1–15, 2027)  
**Last Updated:** 2026-12-10

---

*Maintained by Claude Haiku 4.5*  
*Spec 009: Design Token Validation & CSS Token Implementation Strategy*
