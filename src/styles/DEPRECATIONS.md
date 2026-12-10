# SCSS Deprecations — Migration Guide

> **Status:** Phase 1C-3 (Spec 008 CSS Token Migration)  
> **Last Updated:** 2026-12-10  
> **Target Removal:** End of Phase 2 (2027-02-28)

## Overview

This document tracks deprecated SCSS variables, patterns, and utilities as part of the **Spec 008: CSS Token Modernization** initiative. The design system is transitioning from ad-hoc variable names to a semantic-first token system.

**Timeline:**
- **Phase 1 (Complete):** New token system defined and backward-compatible aliases added
- **Phase 2 (In Progress):** Components refactored to use new tokens; old patterns flagged for removal
- **Final (Q2 2027):** All deprecated patterns removed; cleanup complete

---

## Deprecation Levels

### 🟡 Level 1: Aliased (Safe to Use)

Old variables are aliased to new tokens. **No action required** until Phase 2 ends, but migration is encouraged.

**Example:**
```scss
// OLD (deprecated but safe)
color: $font-body;

// NEW (recommended)
color: $typography-font-body;
```scss

**Alias reference:** See `src/styles/_tokens.scss` for all backward-compatibility aliases.

### 🟠 Level 2: Flagged for Removal

Variables exist but have no modern equivalent or are scheduled for removal. **Should be refactored** in Phase 2.

**Example:**
```scss
// OLD (deprecated, refactor now)
padding: $spacing-md;  // Use $spacing-16 instead

// NEW (refactor to this)
padding: $spacing-16;
```scss

### 🔴 Level 3: Removed

Old patterns no longer exist. **Compilation errors** if used. Must refactor before merging to main.

**Timeline:** End of Phase 2 (Feb 2027)

---

## Deprecated Variables & Aliases

### Font Families (Aliased ✅)

| Old Name | Maps To | Status | Notes |
|----------|---------|--------|-------|
| `$font-display` | `$typography-font-display` | ✅ Aliased | Use for headings |
| `$font-heading` | `$typography-font-display` | ✅ Aliased | Same as `$font-display` |
| `$font-body` | `$typography-font-body` | ✅ Aliased | Use for body text |
| `$font-ui` | `$typography-font-body` | ✅ Aliased | Same as `$font-body` |
| `$font-mono` | `$typography-font-mono` | ✅ Aliased | Use for code |

**Migration Example:**
```scss
// Before
font-family: $font-heading;

// After
font-family: $typography-font-display;
```scss

### Font Sizes (Aliased ✅)

| Old Name | Maps To | Status |
|----------|---------|--------|
| `$font-body-size-16` | `$typography-size-base` | ✅ Aliased |
| `$font-ui-size-14` | `$typography-size-sm` | ✅ Aliased |
| `$font-ui-size-16` | `$typography-size-base` | ✅ Aliased |

**Migration Example:**
```scss
// Before
font-size: $font-body-size-16;

// After
font-size: $typography-size-base;
```scss

### Line Heights (Aliased ✅)

| Old Name | Maps To | Status |
|----------|---------|--------|
| `$line-height-tight` | `$typography-line-height-tight` | ✅ Aliased |
| `$line-height-normal` | `$typography-line-height-normal` | ✅ Aliased |

**Migration Example:**
```scss
// Before
line-height: $line-height-normal;

// After
line-height: $typography-line-height-normal;
```scss

### Spacing Shortcuts (Aliased ✅)

| Old Name | Maps To | Status |
|----------|---------|--------|
| `$spacing-xs` | `$spacing-8` | ✅ Aliased |
| `$spacing-sm` | `$spacing-12` | ✅ Aliased |
| `$spacing-md` | `$spacing-16` | ✅ Aliased |
| `$spacing-lg` | `$spacing-24` | ✅ Aliased |
| `$spacing-xl` | `$spacing-32` | ✅ Aliased |

**Migration Example:**
```scss
// Before
padding: $spacing-lg;
margin: $spacing-md;

// After
padding: $spacing-24;
margin: $spacing-16;
```scss

### Transitions (Aliased ✅)

| Old Name | Maps To | Status |
|----------|---------|--------|
| `$transition-fast` | `$transition-duration-fast` | ✅ Aliased |
| `$transition-base` | `$transition-duration-normal` | ✅ Aliased |
| `$transition-slow` | `$transition-duration-slow` | ✅ Aliased |
| `$easing-ease-out` | `ease-out` | ✅ Aliased |

**Migration Example:**
```scss
// Before
transition: all $transition-base $easing-ease-out;

// After
transition: all $transition-duration-normal ease-out;
```scss

---

## Deprecated Patterns & Mixins

### CSS Value References (Flagged for Removal ⚠️)

Old SCSS files use hardcoded colors and CSS variable references. These should be refactored to use semantic tokens.

**Before (Deprecated):**
```scss
.button {
  background-color: var(--wp--preset--color--neon-pink);
  color: var(--wp--preset--color--warm-cream);
  font-size: var(--font-body-size-16);
}
```scss

**After (Recommended):**
```scss
.button {
  background-color: $color-accent-primary;
  color: $color-text-primary;
  font-size: $typography-size-base;
}
```scss

### Hardcoded Color Values (Flagged for Removal ⚠️)

Any hardcoded hex colors, RGB, or HSL values should use tokens instead.

**Before (Deprecated):**
```scss
.card {
  background-color: #0a0a0a;
  color: #FFFFFF;
  border: 1px solid #333333;
}
```scss

**After (Recommended):**
```scss
.card {
  background-color: $color-bg-dark;
  color: $color-text-primary;
  border: $border-width-thin solid $color-border-default;
}
```scss

### Legacy Mixin Patterns (Flagged for Removal ⚠️)

Old mixins that duplicate token logic should be replaced with direct token usage.

**Before (Deprecated):**
```scss
@include heading(32, 700);
@include body-text(16, 400);
```scss

**After (Recommended):**
```scss
// For headings
font-family: $typography-font-display;
font-size: $typography-size-3xl;
font-weight: $typography-weight-bold;
line-height: $typography-line-height-tight;

// For body text
font-family: $typography-font-body;
font-size: $typography-size-base;
font-weight: $typography-weight-normal;
line-height: $typography-line-height-normal;
```scss

---

## Migration Strategy

### Phase 1: Foundation (✅ Complete)

- Define new semantic token system (116 tokens)
- Create backward-compatibility aliases
- Document naming conventions and usage patterns
- **Status:** Tokens, themes, and deprecation guide complete

### Phase 2: Refactor Components (In Progress)

**Timeline:** Weeks 1–8 (Jan–Feb 2027)

**Priority:**
1. **Tier 1 (Critical):** Homepage, about, book, navigation (high traffic)
2. **Tier 2 (Important):** Blog, portfolio, journal (medium traffic)
3. **Tier 3 (Nice-to-have):** Archives, old pages (low traffic)

**For each component:**
1. Replace hardcoded colors with tokens
2. Replace spacing shortcuts with explicit tokens
3. Replace font sizes with semantic sizes
4. Remove CSS variable references; use SCSS directly
5. Test for visual regressions

**Example refactor (component):**

```scss
// Before
.portfolio-card {
  background-color: var(--wp--preset--color--dark-bg);
  color: var(--wp--preset--color--light-text);
  padding: var(--wp--spacing--md);
  border-radius: var(--wp--border-radius--lg);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

// After
.portfolio-card {
  background-color: $color-bg-dark;
  color: $color-text-primary;
  padding: $spacing-16;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-md;
}
```scss

### Phase 3: Cleanup & Removal (Feb 28, 2027)

**Timeline:** Week 9–10

- Remove all deprecated variable aliases
- Remove old CSS files no longer needed
- Update documentation
- Final build verification
- Tag v3.0.0 release

---

## Refactoring Checklist

Use this checklist when migrating a component or file:

- [ ] All hardcoded colors replaced with `$color-*` tokens
- [ ] All spacing values replaced with `$spacing-*` tokens
- [ ] All font sizes use `$typography-size-*` tokens
- [ ] All font families use `$typography-font-*` tokens
- [ ] All line heights use `$typography-line-height-*` tokens
- [ ] All shadows use `$shadow-*` tokens
- [ ] All border radii use `$border-radius-*` tokens
- [ ] All transitions use `$transition-*` tokens
- [ ] No CSS variables (`var(--...)`) in SCSS
- [ ] No old-style variable references (`$spacing-md`, etc.)
- [ ] Build passes without errors
- [ ] Visual regression testing complete
- [ ] No console warnings

---

## Common Refactoring Patterns

### Pattern 1: Spacing Replacement

**Before:**
```scss
padding: $spacing-md $spacing-lg;
margin-bottom: $spacing-sm;
gap: $spacing-xl;
```scss

**After:**
```scss
padding: $spacing-16 $spacing-24;
margin-bottom: $spacing-12;
gap: $spacing-32;
```scss

### Pattern 2: Color Replacement

**Before:**
```scss
background-color: #0a0a0a;
color: #FFFFFF;
border-color: #333333;

&:hover {
  background-color: #1a1a1a;
}
```scss

**After:**
```scss
background-color: $color-bg-dark;
color: $color-text-primary;
border-color: $color-border-default;

&:hover {
  background-color: $color-bg-input-hover;
}
```scss

### Pattern 3: Typography Replacement

**Before:**
```scss
font-family: $font-heading;
font-size: 32px;
font-weight: 700;
line-height: 1.2;
```scss

**After:**
```scss
font-family: $typography-font-display;
font-size: $typography-size-3xl;
font-weight: $typography-weight-bold;
line-height: $typography-line-height-tight;
```scss

### Pattern 4: Effects Replacement

**Before:**
```scss
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
border-radius: 8px;
transition: all 200ms ease-in-out;
```scss

**After:**
```scss
box-shadow: $shadow-md;
border-radius: $border-radius-md;
transition: all $transition-duration-normal $transition-easing-in-out;
```scss

---

## Troubleshooting

### "Undefined variable" error during build

**Cause:** Using old variable name that has no token mapping.

**Solution:**
1. Check `src/styles/_tokens.scss` for available tokens
2. Find the closest semantic match
3. Replace with new token name
4. Rebuild

**Example:**
```scss
Error: Undefined variable `$color-custom-purple`

// Find in TOKENS: $color-accent-secondary or similar
// Replace in code:
color: $color-accent-secondary;
```scss

### Variable name unclear—what's the semantic match?

**Use this lookup table:**

| Old Pattern | Semantic Category | Example New Token |
|-------------|-------------------|-------------------|
| `*-dark` | Background | `$color-bg-dark` |
| `*-light` | Background | `$color-bg-light` (use light theme) |
| `*-primary` | Accent | `$color-accent-primary` |
| `*-secondary` | Accent | `$color-accent-secondary` |
| Font size `14`, `16`, `32` | Typography | `$typography-size-sm`, `$typography-size-base`, `$typography-size-3xl` |
| Spacing `8`, `16`, `24` | Spacing | `$spacing-8`, `$spacing-16`, `$spacing-24` |

### Component looks different after refactor

**Likely cause:** Old hardcoded value differs from token value.

**Solution:**
1. Compare old value with token value
2. Decide: Keep token for consistency, or adjust token?
3. If token is wrong, update it in `src/styles/_tokens.scss`
4. Test visually on mobile, tablet, desktop

---

## Timeline & Milestones

| Date | Milestone | Status |
|------|-----------|--------|
| Dec 10, 2026 | Phase 1C complete: tokens, themes, deprecations | ✅ Done |
| Jan 15, 2027 | Tier 1 components refactored | 📅 Scheduled |
| Jan 31, 2027 | Tier 2 components refactored | 📅 Scheduled |
| Feb 15, 2027 | Tier 3 components refactored | 📅 Scheduled |
| Feb 28, 2027 | Cleanup & old aliases removed | 📅 Scheduled |
| Mar 1, 2027 | v3.0.0 release | 📅 Scheduled |

---

## Questions & Support

**During Phase 2 refactoring:**
1. Check this document for the token mapping
2. Search `src/styles/_tokens.scss` for the semantic token
3. Review migration examples above
4. Test the component visually after refactor
5. Ask in #design-system Slack channel if stuck

**Before removing deprecated code:**
1. Run `npm test` to verify all tests pass
2. Run `npm run build` to verify build succeeds
3. Check git blame to ensure no active components depend on it
4. Create PR with deprecation removal

---

## References

- **Token System:** `src/styles/_tokens.scss`
- **Naming Convention:** `src/styles/NAMING.md`
- **Theme System:** `src/styles/_theme-dark.scss`, `src/styles/_theme-light.scss`
- **Spec 008:** `.github/specs/008-css-migration-phase2/`
- **Migration Plan:** `.github/specs/008-css-migration-phase2/plan.md`

---

**Last updated:** 2026-12-10  
**Version:** 1.0.0  
**Approval:** Spec 008 Phase 1C-3 Complete
