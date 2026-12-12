# Design Token Reference (N001)

**Version:** 1.0.0
**Status:** Canonical Reference
**Last Updated:** 2026-10-25
**Part of:** This One Time On Acid Design System

---

## Overview

Comprehensive reference for all design tokens used throughout the project, including colors, spacing, typography, animations, and iconography. This document serves as the single source of truth for design system values and their usage patterns.

---

## Table of Contents

1. [Color Tokens](#1-color-tokens)
2. [Spacing System](#2-spacing-system)
3. [Typography Scale](#3-typography-scale)
4. [Animation Tokens](#4-animation-tokens)
5. [Iconography System](#5-iconography-system)
6. [Implementation Guide](#6-implementation-guide)

---

## 1. Color Tokens

### Brand Palette

The primary brand palette consists of neon colors optimized for dark mode display:

- **Neon Pink:** `--color-neon-pink` (primary action, highlights)
- **Neon Cyan:** `--color-neon-cyan` (secondary, accents)
- **Neon Yellow:** `--color-neon-yellow` (warnings, critical attention)
- **Neon Green:** `--color-neon-green` (success, positive states)
- **Neon Purple:** `#BC13FE` (tertiary, special features)

### Neutral Palette

- **Light:** `#FFFFFF` (backgrounds, text on dark)
- **Medium:** `#888888` (borders, disabled states)
- **Dark:** `#000000` (backgrounds, text on light)

### Semantic Colors

- **Success:** `--color-neon-green` (form validation, confirmations)
- **Error:** `--color-neon-pink` (form errors, alerts)
- **Warning:** `--color-neon-yellow` (warnings, cautions)
- **Info:** `--color-neon-cyan` (informational content)

### Dark Mode Palette

All colors have dark mode variants. See `guidelines/design-tokens-reference.md` for complete dark mode implementation.

---

## 2. Spacing System

Spacing values use an 8px base unit, with `xs` (4px) as a half-step:

| Scale | Value | Use Case |
| ----- | ----- | -------- |
| xs | 4px | Micro-spacing (icon internal) |
| sm | 8px | Compact spacing |
| md | 16px | Default spacing |
| lg | 24px | Generous spacing |
| xl | 32px | Large sections |
| 2xl | 48px | Page sections |
| 3xl | 64px | Major layout breaks |

Reference: `guidelines/design-tokens-reference.md`

---

## 3. Typography Scale

Font stack: `Inter`, `system-ui`, `-apple-system`, sans-serif

| Level | Size | Line Height | Weight | Use Case |
| ----- | ---- | ----------- | ------ | -------- |
| h1 | 48px | 1.2 | Bold (700) | Page titles |
| h2 | 36px | 1.3 | Semibold (600) | Section headings |
| h3 | 28px | 1.4 | Semibold (600) | Subsections |
| h4 | 24px | 1.5 | Medium (500) | Small headings |
| body | 16px | 1.6 | Regular (400) | Body text |
| sm | 14px | 1.5 | Regular (400) | Captions, small text |

Reference: `guidelines/design-tokens-reference.md`

---

## 4. Animation Tokens

Key animation timing values:

| Name | Duration | Easing | Use Case |
| ---- | -------- | ------ | -------- |
| fast | 150ms | ease-out | Quick feedback |
| normal | 300ms | ease-in-out | Standard transitions |
| slow | 500ms | ease-out | Deliberate reveals |
| verySlow | 1000ms | ease-out | Entrance animations |

Reference: `guidelines/design-tokens-reference.md`

---

## 5. Iconography System

### Icon Sets

1. **Interface Icons** (`guidelines/media-guidelines.md`)
   - Navigation, UI controls, status indicators
   - 24px and 32px sizes

2. **Travel & Portfolio Icons** (`guidelines/media-guidelines.md`)
   - Festival locations, travel themes
   - Thematic icons for portfolio items

### Icon Usage

- All icons support dark/light mode variants
- Minimum size: 16px
- Padding: 8px minimum internal space
- Color: Inherit from parent or apply semantic color

---

## 6. Implementation Guide

### CSS Variables

Design tokens are implemented as CSS custom properties in your theme:

```css
:root {
  /* Colors */
  --color-primary: --color-neon-pink;
  --color-secondary: --color-neon-cyan;

  /* Spacing */
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;

  /* Typography */
  --text-size-base: 16px;
  --text-line-height-base: 1.6;
}
```

### Related Guidelines

- **Color Palette:** `guidelines/design-tokens-reference.md`
- **Typography Detailed:** `guidelines/design-tokens-reference.md`
- **Spacing Detailed:** `guidelines/design-tokens-reference.md`
- **Animations Detailed:** `guidelines/design-tokens-reference.md`
- **Neon System:** `guidelines/design-tokens-reference.md`
- **Light/Dark Mode:** `guidelines/design-tokens-reference.md`
- **Iconography Detailed:** `guidelines/design-tokens-reference.md`
- **Portfolio Tokens:** `guidelines/design-tokens-reference.md`

---

## Usage Examples

### Apply Brand Color

```tsx
<button className="button button--brand">
  Click Me
</button>
```

```css
.button--brand {
  color: var(--color-primary);
}
```

### Use Spacing Scale

```css
.card {
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  border-radius: 8px;
}
```

### Typography Hierarchy

```tsx
<h1 className="hero__title">
  Main Title
</h1>
```

```css
.hero__title {
  font-size: var(--text-size-h1);
}
```

---

## Consolidated G-Document References

This N-document (N001) consolidates content from and maintains cross-references to the following G-documents per the guidelines refactor (Specification 003):

- **Guidelines Preserved (Type 1 Relocation):** Old design-tokens/* files redirect here
  - `guidelines/design-tokens-reference.md` → reference maintained
  - `guidelines/design-tokens-reference.md` → reference maintained
  - `guidelines/design-tokens-reference.md` → reference maintained
  - `guidelines/design-tokens-reference.md` → reference maintained
  - `guidelines/design-tokens-reference.md` → reference maintained
  - `guidelines/design-tokens-reference.md` → reference maintained
  - `guidelines/design-tokens-reference.md` → reference maintained
  - `guidelines/design-tokens-reference.md` → reference maintained
  - `guidelines/design-tokens-reference.md` → reference maintained

All original files accessible as pointers to this canonical reference.

---

**Last Updated:** 2026-10-25
**Maintained by:** This One Time On Acid Portfolio Team
**Canonical Reference:** Yes
**N-Document ID:** N001 (Specification 003 - Guidelines Refactor)

