# CSS Token Naming Convention — Specification 010

**Effective Date:** v1.0.0 (Feb 2027)  
**Maintained By:** Ash Shaw  
**Last Updated:** 2026-12-09

---

## Overview

This document defines semantic, framework-agnostic CSS custom property naming conventions to replace verbose WordPress-aligned prefixes (`--wp--preset--*`).

**Philosophy:** Shorter, clearer, more maintainable variable names that reflect actual use, not framework conventions.

---

## 1. COLOR TOKENS

**Pattern:** `--color-{semantic-name}` or `--color-{hue}-{shade}`

### Primary Colors
```scss
--color-primary          // Primary brand color (neon pink by default)
--color-secondary        // Secondary brand color
--color-accent           // Accent color for highlights
--color-background       // Page background
--color-surface          // Surface/card background
--color-text             // Primary text color
--color-text-secondary   // Secondary text color
```text

### Named Colors (Semantic)
```scss
--color-neon-pink        // Bright accent
--color-cyberpunk-purple // Purple accent
--color-warm-cream       // Warm neutral
--color-dark-purple      // Dark brand color
--color-error            // Error/danger state
--color-warning          // Warning state
--color-success          // Success state
--color-info             // Info state
```text

### Grayscale
```scss
--color-gray-50          // Lightest
--color-gray-100
--color-gray-200
--color-gray-300
--color-gray-400
--color-gray-500         // Mid-tone
--color-gray-600
--color-gray-700
--color-gray-800
--color-gray-900         // Darkest
--color-black            // Pure black
--color-white            // Pure white
```text

### Mapping (Old → New)

| Old | New |
|-----|-----|
| `--wp--preset--color--neon-pink` | `--color-neon-pink` |
| `--wp--preset--color--warm-cream` | `--color-warm-cream` |
| `--wp--preset--color--dark-purple` | `--color-dark-purple` |
| `--wp--preset--color--warm-brown` | `--color-warm-brown` |
| `--wp--preset--color--warm-tan` | `--color-warm-tan` |

---

## 2. SPACING TOKENS

**Pattern:** `--spacing-{size}` (Tailwind-inspired scale)

```scss
--spacing-xs             // 0.25rem (4px)
--spacing-sm             // 0.5rem (8px)
--spacing-md             // 1rem (16px)
--spacing-lg             // 1.5rem (24px)
--spacing-xl             // 2rem (32px)
--spacing-2xl            // 3rem (48px)
--spacing-3xl            // 4rem (64px)
--spacing-4xl            // 6rem (96px)
```text

### Usage Examples
```scss
padding: var(--spacing-md);
margin: var(--spacing-lg) var(--spacing-sm);
gap: var(--spacing-xs);
```text

### Mapping (Old → New)

| Old | New |
|-----|-----|
| `--wp--preset--spacing--small` | `--spacing-sm` |
| `--wp--preset--spacing--medium` | `--spacing-md` |
| `--wp--preset--spacing--large` | `--spacing-lg` |

---

## 3. TYPOGRAPHY TOKENS

**Pattern:** `--font-{type}`, `--font-size-{size}`, `--line-height-{height}`

### Font Families
```scss
--font-heading           // Heading font (Space Grotesk)
--font-body              // Body font (Inter)
--font-mono              // Monospace font (for code)
--font-system            // System font stack
```text

### Font Sizes
```scss
--font-size-xs           // 0.75rem (12px)
--font-size-sm           // 0.875rem (14px)
--font-size-base         // 1rem (16px)
--font-size-lg           // 1.125rem (18px)
--font-size-xl           // 1.25rem (20px)
--font-size-2xl          // 1.5rem (24px)
--font-size-3xl          // 1.875rem (30px)
--font-size-4xl          // 2.25rem (36px)
--font-size-5xl          // 3rem (48px)
```text

### Font Weights
```scss
--font-weight-light      // 300
--font-weight-normal     // 400
--font-weight-medium     // 500
--font-weight-semibold   // 600
--font-weight-bold       // 700
--font-weight-extrabold  // 800
```text

### Line Heights
```scss
--line-height-tight      // 1.2
--line-height-normal     // 1.5
--line-height-relaxed    // 1.75
--line-height-loose      // 2
```text

### Letter Spacing
```scss
--letter-spacing-tight   // -0.02em
--letter-spacing-normal  // 0
--letter-spacing-wide    // 0.05em
```text

### Usage Examples
```scss
font-family: var(--font-heading);
font-size: var(--font-size-lg);
font-weight: var(--font-weight-bold);
line-height: var(--line-height-normal);
letter-spacing: var(--letter-spacing-wide);
```text

### Mapping (Old → New)

| Old | New |
|-----|-----|
| `--wp--preset--font-size--small` | `--font-size-sm` |
| `--wp--preset--font-size--medium` | `--font-size-base` |
| `--wp--preset--font-size--large` | `--font-size-lg` |

---

## 4. SHADOW TOKENS

**Pattern:** `--shadow-{type}` or `--shadow-{color}-{intensity}`

### Elevation Shadows
```scss
--shadow-sm              // Subtle shadow (1px elevation)
--shadow-md              // Medium shadow (2-4px elevation)
--shadow-lg              // Large shadow (8-12px elevation)
--shadow-xl              // Extra large shadow (16-24px)
--shadow-2xl             // Maximum shadow (32px+)
```text

### Color-Specific Shadows
```scss
--shadow-neon-pink       // Neon pink glow
--shadow-neon-pink-sm    // Subtle glow
--shadow-neon-pink-md    // Medium glow
--shadow-neon-pink-lg    // Strong glow
--shadow-purple-md       // Purple glow
--shadow-none            // No shadow
```text

### Usage Examples
```scss
box-shadow: var(--shadow-lg);
box-shadow: var(--shadow-neon-pink-md);
filter: drop-shadow(var(--shadow-sm));
```text

### Note
Existing `--shadow-*` variables already follow semantic naming. These will be consolidated and standardized.

---

## 5. BORDER RADIUS TOKENS

**Pattern:** `--radius-{size}`

```scss
--radius-none            // 0 (no radius)
--radius-xs              // 0.25rem (4px)
--radius-sm              // 0.375rem (6px)
--radius-md              // 0.5rem (8px)
--radius-lg              // 0.75rem (12px)
--radius-xl              // 1rem (16px)
--radius-2xl             // 1.5rem (24px)
--radius-full            // 9999px (fully rounded)
```text

### Usage Examples
```scss
border-radius: var(--radius-md);
border-top-left-radius: var(--radius-lg);
```text

---

## 6. Z-INDEX TOKENS

**Pattern:** `--z-{layer}`

```scss
--z-dropdown             // 10 (dropdowns, popovers)
--z-sticky               // 20 (sticky headers)
--z-fixed                // 30 (fixed elements)
--z-modal-backdrop       // 40 (modal backdrop)
--z-modal                // 50 (modal dialog)
--z-popover              // 60 (top popovers)
--z-tooltip              // 70 (tooltips)
--z-notification         // 80 (notifications/toasts)
```text

### Usage Examples
```scss
z-index: var(--z-modal);
z-index: var(--z-notification);
```text

### Note
Existing `--z-*` variables already follow semantic naming. No changes needed; standard maintained.

---

## 7. GRADIENT TOKENS

**Pattern:** `--gradient-{name}`

```scss
--gradient-cyberpunk     // Primary cyberpunk gradient
--gradient-neon          // Neon accent gradient
--gradient-warm          // Warm gradient (cream to brown)
--gradient-cool          // Cool gradient (blues/purples)
--gradient-monochrome    // Grayscale gradient
--gradient-transparent   // Transparent to color fade
```text

### Usage Examples
```scss
background: linear-gradient(135deg, var(--gradient-cyberpunk));
background: radial-gradient(circle, var(--gradient-neon));
```text

### Note
Existing `--gradient-*` variables already follow semantic naming. No changes needed; standard maintained.

---

## Naming Principles

### ✅ DO
- Use lowercase with hyphens (`--my-variable`)
- Use semantic names that describe purpose, not value
- Group related tokens with prefixes (`--color-*`, `--spacing-*`)
- Use size scales (xs, sm, md, lg, xl) for consistency
- Reference Tailwind/shadcn conventions where applicable

### ❌ DON'T
- Don't use `wp`, `preset`, or framework-specific prefixes
- Don't use color names as semantic meaning (e.g., `--blue-link` when it's not always blue)
- Don't abbreviate excessively; clarity beats brevity
- Don't create one-off variables; stick to the scale
- Don't use uppercase or underscores

---

## Migration Strategy

### Phase 1: Documentation (This Document) ✅
- Define all naming conventions
- Create mapping tables (old → new)
- Provide migration guide

### Phase 2: Alias Layer
- Keep old `--wp--preset--*` variables in `_globals.scss`
- Map them to new semantic names
- Update all CSS files to use new names

### Phase 3: CSS File Migration
- Update 126 CSS files to use new variable names
- Verify visual regression testing passes
- Build and deploy to staging

### Phase 4: React/TypeScript Updates
- Search for hardcoded variable references
- Update any component-level variable usage
- Ensure consistency across codebase

### Phase 5: Testing & Cleanup
- Run full test suite
- Perform visual regression testing
- Remove alias layer (optional in v2.0.0)

---

## Developer Migration Guide

### Quick Start

Replace old WordPress-style variables with new semantic names:

```scss
// OLD (Don't use)
color: var(--wp--preset--color--neon-pink);
padding: var(--wp--preset--spacing--medium);

// NEW (Use this)
color: var(--color-neon-pink);
padding: var(--spacing-md);
```text

### Why This Change?
1. **Cleaner code** — Shorter, more readable variable names
2. **Better semantics** — Names reflect actual use, not framework conventions
3. **Framework agnostic** — No WordPress dependency in naming
4. **Improved DX** — Developers understand token purpose at a glance

### Finding Variables
Use IDE search to find variable references:
- Search: `--wp--preset--`
- Replace with new semantic names (see mapping tables above)

### Common Patterns

#### Colors
```scss
// Primary color (neon pink)
color: var(--color-neon-pink);
background: var(--color-neon-pink);
border-color: var(--color-neon-pink);

// Grayscale
background: var(--color-gray-100);
color: var(--color-gray-900);
```text

#### Spacing
```scss
// Padding
padding: var(--spacing-md);
padding: var(--spacing-lg) var(--spacing-sm);

// Margin
margin: var(--spacing-md) 0;

// Gap (flexbox/grid)
gap: var(--spacing-xs);
```text

#### Typography
```scss
font-family: var(--font-heading);
font-size: var(--font-size-lg);
font-weight: var(--font-weight-bold);
line-height: var(--line-height-normal);
```text

### Need Help?
See the full specification at: `.github/specs/010-css-token-modernization/spec.md`

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-12-09 | Initial semantic naming convention |

---

**Next Step:** Create mapping table and migration path in Phase 2.
