# Design Token Inventory

**⚠️ This file is deprecated. See the master reference below.**

---

## Master Reference

For complete token inventory, see:

🔖 **[DESIGN-TOKEN-INVENTORY.md](../../.github/specs/DESIGN-TOKEN-INVENTORY.md)**

This document lists all 180+ design tokens with:
- Name, value, RGB, usage context
- WCAG compliance notes
- Quick reference links by category

For guidance on using these tokens, see:

📖 **[DESIGN-SYSTEM-GUIDELINES.md](../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)**

---

## Quick Stats

- **Token Count:** 180+ tokens
- **Categories:** Colors (50+), Spacing (20+), Typography (15+), Shadows (8+), Borders (5+), Z-Index (10+), Transitions (5+), Easing (4+)
- **Design System Version:** v2.0.0 (Spec 004)

---

## Table of Contents

1. [Color Tokens](#color-tokens)
2. [Spacing Tokens](#spacing-tokens)
3. [Typography Tokens](#typography-tokens)
4. [Shadow Tokens](#shadow-tokens)
5. [Border Tokens](#border-tokens)
6. [Z-Index Tokens](#z-index-tokens)
7. [Transition Tokens](#transition-tokens)
8. [Easing Tokens](#easing-tokens)
9. [Naming Conventions](#naming-conventions)
10. [Adding New Tokens](#adding-new-tokens)
11. [Deprecation Strategy](#deprecation-strategy)

---

## Color Tokens

### Overview

The color palette consists of 50+ tokens organized by semantic purpose: core brand colors, backgrounds, text, borders, states (hover, active, disabled), and accessibility-focused variants.

**Base Palette:**
- **Deepest Dark** – `#0a0e27` (primary dark background, 9.2:1 contrast ratio)
- **Dark Purple** – `#2d1b4e` (secondary dark, accent overlay)
- **Lighter Dark** – `#4a3a6b` (tertiary dark, hover states)
- **Warm Cream** – `#f5f1e8` (primary light background, 1.3:1 contrast with text)
- **Warm Tan** – `#e8dcc8` (secondary light, borders)
- **Warm Brown** – `#9d8b7e` (tertiary light, disabled states)
- **Accent Pink** – `#e94b8e` (call-to-action, alerts)
- **Accent Yellow** – `#f4d03f` (warnings, highlights)
- **Accent Purple** – `#9b59b6` (links, secondary CTA)

### Color Token Definitions

#### Background Colors

| Token | Value | RGB | Use Case | WCAG AA | Notes |
|-------|-------|-----|----------|---------|-------|
| `--color-bg-primary-dark` | `#0a0e27` | rgb(10, 14, 39) | Primary dark background | 9.2:1 (white text) | High contrast, primary surface |
| `--color-bg-secondary-dark` | `#2d1b4e` | rgb(45, 27, 78) | Secondary dark overlay | 7.1:1 (white text) | Elevated surfaces, modals |
| `--color-bg-tertiary-dark` | `#4a3a6b` | rgb(74, 58, 107) | Tertiary dark, hover | 4.8:1 (white text) | Hover states, active sections |
| `--color-bg-primary-light` | `#f5f1e8` | rgb(245, 241, 232) | Primary light background | 1.3:1 (dark text) | Main light surface, low contrast |
| `--color-bg-secondary-light` | `#e8dcc8` | rgb(232, 220, 200) | Secondary light | 2.1:1 (dark text) | Accented surfaces |
| `--color-bg-tertiary-light` | `#f9f7f2` | rgb(249, 247, 242) | Tertiary light | 1.1:1 (dark text) | Minimal contrast, subtle |

#### Text Colors

| Token | Value | RGB | Use Case | WCAG AA | Notes |
|-------|-------|-----|----------|---------|-------|
| `--color-text-primary-dark` | `#f5f1e8` | rgb(245, 241, 232) | Primary text on dark | 9.2:1 | Readable on dark backgrounds |
| `--color-text-secondary-dark` | `#c9b8d4` | rgb(201, 184, 212) | Secondary text on dark | 7.1:1 | Muted text, description text |
| `--color-text-tertiary-dark` | `#9d8b7e` | rgb(157, 139, 126) | Tertiary text on dark | 4.8:1 | Disabled, hint text |
| `--color-text-primary-light` | `#0a0e27` | rgb(10, 14, 39) | Primary text on light | 9.2:1 | Readable on light backgrounds |
| `--color-text-secondary-light` | `#4a3a6b` | rgb(74, 58, 107) | Secondary text on light | 5.3:1 | Muted text on light surfaces |
| `--color-text-tertiary-light` | `#9d8b7e` | rgb(157, 139, 126) | Tertiary text on light | 3.1:1 | Disabled, hint text on light |

#### Accent Colors

| Token | Value | RGB | Use Case | WCAG AA | Notes |
|-------|-------|-----|----------|---------|-------|
| `--color-accent-pink` | `#e94b8e` | rgb(233, 75, 142) | Primary CTA, alerts | 5.2:1 (white) | High-energy, attention-grabbing |
| `--color-accent-pink-hover` | `#d63a7a` | rgb(214, 58, 122) | Pink hover state | 6.1:1 (white) | 15% darker for depth |
| `--color-accent-pink-disabled` | `#f0a5c8` | rgb(240, 165, 200) | Pink disabled state | 1.9:1 (dark text) | 50% opacity on light bg |
| `--color-accent-yellow` | `#f4d03f` | rgb(244, 208, 63) | Warnings, highlights | 2.8:1 (dark text) | Attention for warnings |
| `--color-accent-yellow-hover` | `#dab82f` | rgb(218, 184, 47) | Yellow hover state | 4.1:1 (dark text) | 15% darker for feedback |
| `--color-accent-purple` | `#9b59b6` | rgb(155, 89, 182) | Secondary CTA, links | 4.2:1 (white) | Brand purple, secondary actions |
| `--color-accent-purple-hover` | `#7d3fa0` | rgb(125, 63, 160) | Purple hover state | 5.3:1 (white) | 15% darker for feedback |

#### Status Colors

| Token | Value | RGB | Use Case | WCAG AA | Notes |
|-------|-------|-----|----------|---------|-------|
| `--color-status-success` | `#27ae60` | rgb(39, 174, 96) | Success, positive states | 4.5:1 (white) | WCAG AA compliant |
| `--color-status-success-light` | `#d5f4e6` | rgb(213, 244, 230) | Success background | 1.4:1 (dark text) | Light success background |
| `--color-status-error` | `#e74c3c` | rgb(231, 76, 60) | Errors, destructive | 5.1:1 (white) | WCAG AA compliant |
| `--color-status-error-light` | `#fadad8` | rgb(250, 218, 216) | Error background | 1.3:1 (dark text) | Light error background |
| `--color-status-warning` | `#f39c12` | rgb(243, 156, 18) | Warnings, caution | 3.1:1 (white text) | Requires white text for AA |
| `--color-status-warning-light` | `#fef5e7` | rgb(254, 245, 231) | Warning background | 1.1:1 (dark text) | Very light warning background |
| `--color-status-info` | `#3498db` | rgb(52, 152, 219) | Information, neutral | 3.9:1 (white) | WCAG AA compliant |
| `--color-status-info-light` | `#d6eaf8` | rgb(214, 234, 248) | Info background | 1.2:1 (dark text) | Light info background |

#### Border Colors

| Token | Value | RGB | Use Case | WCAG AA | Notes |
|-------|-------|-----|----------|---------|-------|
| `--color-border-primary` | `#9d8b7e` | rgb(157, 139, 126) | Primary borders | 3.1:1 | Subtle but visible |
| `--color-border-secondary` | `#c9b8d4` | rgb(201, 184, 212) | Secondary borders | 2.1:1 | Light borders, dividers |
| `--color-border-focus` | `#e94b8e` | rgb(233, 75, 142) | Focus borders, outlines | 5.2:1 | WCAG AA compliant |
| `--color-border-disabled` | `#e8dcc8` | rgb(232, 220, 200) | Disabled borders | 1.3:1 | Very light, subtle |

### Color Token Usage Examples

#### Example 1: Dark Mode Button

```css
/* Before (hardcoded) */
.btn {
  background-color: #e94b8e;
  color: #f5f1e8;
  border: 2px solid #e94b8e;
}

.btn:hover {
  background-color: #d63a7a;
  color: #f5f1e8;
  border: 2px solid #d63a7a;
}

.btn:disabled {
  background-color: #f0a5c8;
  color: #9d8b7e;
  border: 2px solid #f0a5c8;
}

/* After (token-based) */
.btn {
  background-color: var(--color-accent-pink);
  color: var(--color-text-primary-dark);
  border: 2px solid var(--color-accent-pink);
}

.btn:hover {
  background-color: var(--color-accent-pink-hover);
  color: var(--color-text-primary-dark);
  border: 2px solid var(--color-accent-pink-hover);
}

.btn:disabled {
  background-color: var(--color-accent-pink-disabled);
  color: var(--color-text-tertiary-dark);
  border: 2px solid var(--color-accent-pink-disabled);
}
```text

#### Example 2: Light Mode Card

```css
/* Before (hardcoded) */
.card {
  background-color: #f5f1e8;
  border: 1px solid #e8dcc8;
  color: #0a0e27;
}

/* After (token-based) */
.card {
  background-color: var(--color-bg-primary-light);
  border: 1px solid var(--color-border-secondary);
  color: var(--color-text-primary-light);
}
```text

#### Example 3: Form with Status

```css
/* Before (hardcoded) */
.input-error {
  border-color: #e74c3c;
  background-color: #fadad8;
}

.input-error::placeholder {
  color: #e74c3c;
}

/* After (token-based) */
.input-error {
  border-color: var(--color-status-error);
  background-color: var(--color-status-error-light);
}

.input-error::placeholder {
  color: var(--color-status-error);
}
```text

---

## Spacing Tokens

### Overview

20+ spacing tokens based on an **8px base unit** with REM conversions (assuming 16px root font size). Scale supports consistent padding, margins, gaps, and insets.

**Base Unit:** 8px = 0.5rem

### Spacing Scale

| Token | Value (px) | Value (rem) | Use Case | Example |
|-------|-----------|-----------|----------|---------|
| `--spacing-xs` | 4px | 0.25rem | Micro spacing, internal padding | Icon spacing, tight gaps |
| `--spacing-sm` | 8px | 0.5rem | Small gaps, component spacing | Form gaps, dividers |
| `--spacing-md` | 16px | 1rem | Default padding, margins | Card padding, button margins |
| `--spacing-lg` | 24px | 1.5rem | Large gaps, section margins | Section spacing, component gaps |
| `--spacing-xl` | 32px | 2rem | XL gaps, block spacing | Major sections, page margins |
| `--spacing-2xl` | 48px | 3rem | 2XL gaps, layout spacing | Layout grids, hero sections |
| `--spacing-3xl` | 64px | 4rem | 3XL gaps, page-level spacing | Full-page margins, hero sections |
| `--spacing-4xl` | 80px | 5rem | 4XL gaps, screen-level | Edge-to-edge layout |
| `--spacing-5xl` | 96px | 6rem | 5XL, maximum spacing | Hero section heights |

### Spacing Token Usage Examples

#### Example 1: Card Component Padding

```css
/* Before (hardcoded) */
.card {
  padding: 24px;
  margin-bottom: 16px;
}

.card-header {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e8dcc8;
}

/* After (token-based) */
.card {
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
}

.card-header {
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-border-secondary);
}
```text

#### Example 2: Flexbox Grid Spacing

```css
/* Before (hardcoded) */
.grid {
  display: grid;
  grid-gap: 24px;
  padding: 32px;
}

/* After (token-based) */
.grid {
  display: grid;
  grid-gap: var(--spacing-lg);
  padding: var(--spacing-xl);
}
```text

#### Example 3: Button Padding Scale

```css
/* Before (hardcoded) */
.btn-sm {
  padding: 8px 12px;
  margin: 4px;
}

.btn-md {
  padding: 12px 24px;
  margin: 8px;
}

.btn-lg {
  padding: 16px 32px;
  margin: 16px;
}

/* After (token-based) */
.btn-sm {
  padding: var(--spacing-sm) calc(var(--spacing-sm) * 1.5);
  margin: var(--spacing-xs);
}

.btn-md {
  padding: calc(var(--spacing-sm) * 1.5) var(--spacing-lg);
  margin: var(--spacing-sm);
}

.btn-lg {
  padding: var(--spacing-md) var(--spacing-xl);
  margin: var(--spacing-md);
}
```text

---

## Typography Tokens

### Overview

15+ typography tokens covering font families, sizes, weights, line-heights, and letter-spacing.

**Primary Font:** Space Grotesk (headings, strong emphasis)  
**Secondary Font:** Inter (body, fine print)

### Font Family Tokens

| Token | Font | Weight Range | Use Case |
|-------|------|--------------|----------|
| `--font-family-heading` | Space Grotesk | 400, 700 | Headings, titles |
| `--font-family-body` | Inter | 400, 500, 600 | Body text, copy |
| `--font-family-mono` | Courier New | 400, 700 | Code blocks, monospace |

### Font Size & Line Height Scale

| Token | Size (px) | Size (rem) | Line Height | Use Case |
|-------|-----------|-----------|------------|----------|
| `--font-size-xs` | 12px | 0.75rem | 1.33 | Caption, fine print |
| `--font-size-sm` | 14px | 0.875rem | 1.43 | Label, small text |
| `--font-size-base` | 16px | 1rem | 1.5 | Body, default text |
| `--font-size-lg` | 18px | 1.125rem | 1.56 | Lead paragraph |
| `--font-size-xl` | 20px | 1.25rem | 1.4 | Subheading, emphasis |
| `--font-size-2xl` | 24px | 1.5rem | 1.33 | Small heading, section title |
| `--font-size-3xl` | 30px | 1.875rem | 1.2 | Medium heading |
| `--font-size-4xl` | 36px | 2.25rem | 1.1 | Large heading |
| `--font-size-5xl` | 48px | 3rem | 1 | Hero heading, display |

### Font Weight Tokens

| Token | Weight | Use Case |
|-------|--------|----------|
| `--font-weight-light` | 300 | Decorative, reduced emphasis |
| `--font-weight-normal` | 400 | Body text, default |
| `--font-weight-medium` | 500 | Buttons, slightly bolder text |
| `--font-weight-semibold` | 600 | Strong emphasis, labels |
| `--font-weight-bold` | 700 | Headings, strong emphasis |

### Letter Spacing Tokens

| Token | Value (px) | Value (em) | Use Case |
|-------|-----------|-----------|----------|
| `--letter-spacing-tight` | -0.5px | -0.025em | Tight headings |
| `--letter-spacing-normal` | 0px | 0em | Default body text |
| `--letter-spacing-wide` | 0.5px | 0.025em | Spaced labels, caps |
| `--letter-spacing-wider` | 1px | 0.05em | Decorative, all-caps |

### Typography Token Usage Examples

#### Example 1: Heading Hierarchy

```css
/* Before (hardcoded) */
h1 {
  font-family: "Space Grotesk", sans-serif;
  font-size: 48px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.5px;
}

h2 {
  font-family: "Space Grotesk", sans-serif;
  font-size: 36px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: 0;
}

h3 {
  font-family: "Space Grotesk", sans-serif;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.33;
  letter-spacing: 0;
}

/* After (token-based) */
h1 {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  line-height: 1;
  letter-spacing: var(--letter-spacing-tight);
}

h2 {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  line-height: 1.1;
  letter-spacing: var(--letter-spacing-normal);
}

h3 {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  line-height: 1.33;
  letter-spacing: var(--letter-spacing-normal);
}
```text

#### Example 2: Body Text with Emphasis

```css
/* Before (hardcoded) */
p {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0;
}

strong {
  font-weight: 600;
}

em {
  font-style: italic;
}

/* After (token-based) */
p {
  font-family: var(--font-family-body);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  line-height: 1.5;
  letter-spacing: var(--letter-spacing-normal);
}

strong {
  font-weight: var(--font-weight-semibold);
}

em {
  font-style: italic;
}
```text

#### Example 3: Label Styling

```css
/* Before (hardcoded) */
label {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

/* After (token-based) */
label {
  font-family: var(--font-family-body);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--letter-spacing-wide);
  text-transform: uppercase;
}
```text

---

## Shadow Tokens

### Overview

8+ shadow tokens defining elevation levels (0–4) with layering examples and use cases.

**Shadow Formula:** Blur, spread, opacity (soft natural shadows)

### Shadow Scale

| Token | Value | Blur | Spread | Opacity | Use Case | Elevation |
|-------|-------|------|--------|---------|----------|-----------|
| `--shadow-none` | none | — | — | — | No shadow | 0 |
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | 2px | 0 | 5% | Subtle edges, focus states | 1 |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | 6px | 0 | 10% | Cards, lifted elements | 2 |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.15)` | 15px | 0 | 15% | Modals, dropdowns | 3 |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.2)` | 25px | 0 | 20% | Floating elements, overlays | 4 |
| `--shadow-2xl` | `0 25px 50px rgba(0,0,0,0.25)` | 50px | 0 | 25% | Maximum elevation, top-level | 5 |

### Shadow Token Usage Examples

#### Example 1: Card Elevation

```css
/* Before (hardcoded) */
.card {
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.card:hover {
  box-shadow: 0 10px 15px rgba(0,0,0,0.15);
}

/* After (token-based) */
.card {
  box-shadow: var(--shadow-md);
  transition: box-shadow var(--transition-base);
}

.card:hover {
  box-shadow: var(--shadow-lg);
}
```text

#### Example 2: Modal with Multiple Layers

```css
/* Before (hardcoded) */
.modal {
  box-shadow: 0 20px 25px rgba(0,0,0,0.2);
  border-radius: 8px;
}

.modal__header {
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

/* After (token-based) */
.modal {
  box-shadow: var(--shadow-xl);
  border-radius: var(--border-radius-md);
}

.modal__header {
  box-shadow: var(--shadow-sm);
}
```text

#### Example 3: Floating Action Button

```css
/* Before (hardcoded) */
.fab {
  box-shadow: 0 10px 15px rgba(0,0,0,0.15);
  position: fixed;
}

.fab:active {
  box-shadow: 0 20px 25px rgba(0,0,0,0.2);
}

/* After (token-based) */
.fab {
  box-shadow: var(--shadow-lg);
  position: fixed;
}

.fab:active {
  box-shadow: var(--shadow-xl);
}
```text

---

## Border Tokens

### Overview

5+ border tokens for radius, width, and style.

### Border Radius Tokens

| Token | Value (px) | Value (rem) | Use Case |
|-------|-----------|-----------|----------|
| `--border-radius-none` | 0px | 0 | Sharp corners (rarely used) |
| `--border-radius-sm` | 4px | 0.25rem | Slight rounding, inputs |
| `--border-radius-md` | 8px | 0.5rem | Standard rounding, cards |
| `--border-radius-lg` | 12px | 0.75rem | Larger rounding, buttons |
| `--border-radius-full` | 9999px | 999rem | Circular, pills, avatars |

### Border Width Tokens

| Token | Value (px) | Use Case |
|-------|-----------|----------|
| `--border-width-thin` | 1px | Light borders, dividers |
| `--border-width-base` | 2px | Standard borders, buttons |
| `--border-width-thick` | 3px | Focus outlines, emphasis |
| `--border-width-extra` | 4px | Strong emphasis, special states |

### Border Token Usage Examples

#### Example 1: Input Field Border

```css
/* Before (hardcoded) */
input {
  border: 2px solid #e8dcc8;
  border-radius: 8px;
  padding: 12px;
}

input:focus {
  border: 2px solid #e94b8e;
  outline: 3px solid rgba(233, 75, 142, 0.2);
  outline-offset: 2px;
}

/* After (token-based) */
input {
  border: var(--border-width-base) solid var(--color-border-secondary);
  border-radius: var(--border-radius-md);
  padding: var(--spacing-sm);
}

input:focus {
  border: var(--border-width-base) solid var(--color-border-focus);
  outline: var(--border-width-thick) solid rgba(233, 75, 142, 0.2);
  outline-offset: 2px;
}
```text

#### Example 2: Pill Button

```css
/* Before (hardcoded) */
.btn-pill {
  border-radius: 9999px;
  padding: 12px 24px;
  border: 2px solid #e94b8e;
}

/* After (token-based) */
.btn-pill {
  border-radius: var(--border-radius-full);
  padding: var(--spacing-sm) var(--spacing-lg);
  border: var(--border-width-base) solid var(--color-accent-pink);
}
```text

---

## Z-Index Tokens

### Overview

10+ z-index tokens defining stacking context levels from base (0) to top (1000+).

| Token | Value | Use Case | Layer |
|-------|-------|----------|-------|
| `--z-index-dropdown` | 100 | Dropdowns, popovers | Elevated |
| `--z-index-sticky` | 200 | Sticky headers, sidebars | Sticky |
| `--z-index-fixed` | 300 | Fixed navigation, overlays | Fixed |
| `--z-index-modal-backdrop` | 400 | Modal backdrops, overlays | Modal |
| `--z-index-modal` | 500 | Modals, dialogs | Modal top |
| `--z-index-tooltip` | 600 | Tooltips, hover content | Tooltip |
| `--z-index-notification` | 700 | Notifications, alerts | Alert |
| `--z-index-dialog` | 800 | Dialogs, prominent modals | Dialog |
| `--z-index-popover` | 900 | Popovers, context menus | Popover |
| `--z-index-max` | 1000+ | Highest priority overlays | Top |

### Z-Index Usage Examples

#### Example 1: Modal Stack

```css
/* Before (hardcoded) */
.modal-backdrop {
  position: fixed;
  z-index: 400;
  background-color: rgba(0,0,0,0.5);
}

.modal {
  position: fixed;
  z-index: 500;
  background-color: white;
}

.modal-close-button {
  z-index: 501;
}

/* After (token-based) */
.modal-backdrop {
  position: fixed;
  z-index: var(--z-index-modal-backdrop);
  background-color: rgba(0,0,0,0.5);
}

.modal {
  position: fixed;
  z-index: var(--z-index-modal);
  background-color: white;
}

.modal-close-button {
  z-index: calc(var(--z-index-modal) + 1);
}
```text

#### Example 2: Navigation Stack

```css
/* Before (hardcoded) */
.navbar {
  position: sticky;
  z-index: 200;
  top: 0;
}

.navbar-dropdown {
  position: absolute;
  z-index: 300;
}

/* After (token-based) */
.navbar {
  position: sticky;
  z-index: var(--z-index-sticky);
  top: 0;
}

.navbar-dropdown {
  position: absolute;
  z-index: var(--z-index-dropdown);
}
```text

---

## Transition Tokens

### Overview

5+ transition tokens defining animation duration and timing for state changes.

| Token | Value | Use Case |
|-------|-------|----------|
| `--transition-fast` | 150ms | Quick feedback (hover, active) |
| `--transition-base` | 300ms | Standard transitions |
| `--transition-slow` | 500ms | Noticeable transitions, entry/exit |
| `--transition-slower` | 750ms | Slower animations, emphasis |
| `--transition-slowest` | 1000ms | Very slow animations, focus |

### Transition Usage Examples

#### Example 1: Button Hover Transition

```css
/* Before (hardcoded) */
.btn {
  background-color: var(--color-accent-pink);
  transition: background-color 300ms ease-in-out;
}

.btn:hover {
  background-color: var(--color-accent-pink-hover);
}

/* After (token-based) */
.btn {
  background-color: var(--color-accent-pink);
  transition: background-color var(--transition-base) var(--easing-inout);
}

.btn:hover {
  background-color: var(--color-accent-pink-hover);
}
```text

#### Example 2: Modal Entry/Exit

```css
/* Before (hardcoded) */
.modal {
  animation: modalEnter 500ms ease-out;
}

.modal.exit {
  animation: modalExit 500ms ease-in;
}

/* After (token-based) */
.modal {
  animation: modalEnter var(--transition-slow) var(--easing-out);
}

.modal.exit {
  animation: modalExit var(--transition-slow) var(--easing-in);
}
```text

---

## Easing Tokens

### Overview

4+ easing token cubic-bezier curves for different animation feels.

| Token | Value | Curve | Use Case |
|-------|-------|-------|----------|
| `--easing-linear` | cubic-bezier(0, 0, 1, 1) | Linear | Constant speed |
| `--easing-in` | cubic-bezier(0.4, 0, 1, 1) | Ease In | Entrance animations |
| `--easing-out` | cubic-bezier(0, 0, 0.2, 1) | Ease Out | Exit animations |
| `--easing-inout` | cubic-bezier(0.4, 0, 0.2, 1) | Ease In-Out | Smooth transitions |

### Easing Usage Examples

#### Example 1: Animated Entrance

```css
/* Before (hardcoded) */
.card {
  animation: slideIn 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* After (token-based) */
.card {
  animation: slideIn var(--transition-base) var(--easing-inout);
}
```text

#### Example 2: Fade Out Exit

```css
/* Before (hardcoded) */
.notification.exit {
  animation: fadeOut 500ms cubic-bezier(0, 0, 0.2, 1);
}

/* After (token-based) */
.notification.exit {
  animation: fadeOut var(--transition-slow) var(--easing-out);
}
```text

---

## Naming Conventions

### Semantic Naming Structure

All tokens follow a **three-tier semantic naming pattern**:

```text
--{category}-{semantic-type}-{variant}
--color-bg-primary-dark
--spacing-lg
--font-size-2xl
```text

### Tier 1: Category

| Category | Prefix | Examples |
|----------|--------|----------|
| Colors | `color` | `--color-bg-*`, `--color-text-*` |
| Spacing | `spacing` | `--spacing-sm`, `--spacing-lg` |
| Typography | `font` | `--font-size-*`, `--font-weight-*` |
| Shadows | `shadow` | `--shadow-md`, `--shadow-lg` |
| Borders | `border` | `--border-radius-*`, `--border-width-*` |
| Z-Index | `z-index` | `--z-index-modal`, `--z-index-fixed` |
| Transitions | `transition` | `--transition-base`, `--transition-slow` |
| Easing | `easing` | `--easing-in`, `--easing-out` |

### Tier 2: Semantic Type

| Type | Meaning | Examples |
|------|---------|----------|
| `bg` | Background | `--color-bg-primary-*` |
| `text` | Text color | `--color-text-secondary-*` |
| `accent` | Accent/CTA | `--color-accent-pink-*` |
| `status` | Status indicator | `--color-status-error-*` |
| `border` | Border color | `--color-border-primary-*` |

### Tier 3: Variant

| Variant | Meaning | Examples |
|---------|---------|----------|
| `primary` | Main/default | `--color-bg-primary-dark` |
| `secondary` | Secondary option | `--color-text-secondary-light` |
| `tertiary` | Tertiary option | `--color-bg-tertiary-dark` |
| `hover` | Hover state | `--color-accent-pink-hover` |
| `active` | Active state | `--color-accent-pink-active` |
| `disabled` | Disabled state | `--color-accent-pink-disabled` |
| `dark` | Dark theme | `--color-bg-primary-dark` |
| `light` | Light theme | `--color-bg-primary-light` |

### Naming Best Practices

1. **Use semantic names** – Describe purpose, not implementation
   - ✅ `--color-accent-pink` (semantic)
   - ❌ `--color-brand-pink` (too specific)

2. **Avoid color names as variants**
   - ✅ `--color-status-error` (semantic)
   - ❌ `--color-red` (not semantic)

3. **Use hierarchy for variants**
   - ✅ `--color-accent-pink-hover` (clear hierarchy)
   - ❌ `--color-pink-hover` (ambiguous)

4. **Keep names concise but descriptive**
   - ✅ `--spacing-lg` (clear)
   - ❌ `--spacing-large-padding` (too wordy)

---

## Adding New Tokens

### Process for Creating New Tokens

1. **Identify the category** – color, spacing, typography, etc.
2. **Follow naming convention** – `--{category}-{semantic-type}-{variant}`
3. **Define value and semantic meaning** – What is this token for?
4. **Add accessibility notes** – WCAG contrast ratios for colors
5. **Document usage examples** – Show how to use the token
6. **Update TOKEN_TAXONOMY.md** – Add to relevant section
7. **Run linting** – `npm run lint:css` to validate

### Example: Adding a New Color Token

```scss
// In src/styles/_tokens-colors.scss

:root {
  // New accent green for success actions
  --color-accent-green: #27ae60;           // HSL(145, 63%, 49%)
  --color-accent-green-hover: #1e8449;    // 15% darker
  --color-accent-green-disabled: #aed6a4; // 50% opacity light
  
  /* Accessibility */
  /* 4.5:1 contrast ratio with white text (WCAG AA) */
  /* 3.1:1 contrast ratio with #f5f1e8 background (WCAG AA) */
}
```text

Then document in TOKEN_TAXONOMY.md:

```markdown
| `--color-accent-green` | `#27ae60` | rgb(39, 174, 96) | Success, positive CTA | 4.5:1 (white) | WCAG AA compliant |
| `--color-accent-green-hover` | `#1e8449` | rgb(30, 132, 73) | Green hover state | 5.5:1 (white) | 15% darker for feedback |
| `--color-accent-green-disabled` | `#aed6a4` | rgb(174, 214, 164) | Green disabled state | 1.6:1 (dark text) | 50% opacity on light bg |
```text

---

## Deprecation Strategy

### Marking Tokens for Deprecation

When a token is no longer recommended but must maintain backward compatibility:

```scss
// DEPRECATED: Use --color-accent-pink instead
// Removal planned: v3.0.0 (2027-Q2)
// Migration path: Replace all instances with --color-accent-pink
:root {
  --color-brand-primary: var(--color-accent-pink); /* deprecated */
}
```text

### Migration Guide for Deprecated Tokens

1. **Identify all usages** – `grep -r "--color-brand-primary" src/`
2. **Replace with new token** – Update component files
3. **Test thoroughly** – Run full test suite
4. **Update documentation** – Remove from examples
5. **Mark removal date** – Comment with version/date

### Removal Timeline

- **v2.1.0** – Token deprecated, documented with migration
- **v2.2.0–v2.9.x** – Token still available, warning in docs
- **v3.0.0** – Token removed entirely

---

## Related Documentation

- **Design System:** See `.github/specs/004-book-website-navigation/PHASE-2B-SPECIFICATION.md`
- **CSS Structure:** See `src/styles/README.md`
- **Token Files:** See `src/styles/_tokens-*.scss`
- **Naming Convention Guide:** See section **Naming Conventions** (above)

---

**Last Reviewed:** 2026-12-04  
**Token Count:** 180+ documented  
**Version:** v2.0.0 (Spec 004 Release)
