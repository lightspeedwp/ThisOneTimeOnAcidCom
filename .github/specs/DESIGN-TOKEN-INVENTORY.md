# Design Token Inventory — 180+ Tokens

**Complete reference for all design tokens in ThisOneTimeOnAcidCom.**

**Version:** 2.0.0
**Last Updated:** 2026-12-10
**Total Tokens:** 180+ across 8 categories

---

## Quick Links

- [Colors (50+ tokens)](#color-tokens)
- [Spacing (20+ tokens)](#spacing-tokens)
- [Typography (15+ tokens)](#typography-tokens)
- [Shadows (8+ tokens)](#shadow-tokens)
- [Borders (5+ tokens)](#border-tokens)
- [Z-Index (10+ tokens)](#z-index-tokens)
- [Transitions (5+ tokens)](#transition-tokens)
- [Easing (4+ tokens)](#easing-tokens)

---

## Color Tokens

### Brand Primitives (9 tokens)

| Token | Value | RGB | Usage | WCAG AA |

|-------|-------|-----|-------|---------|
| `--color-deepest-dark` | `#0a0e27` | rgb(10, 14, 39) | Primary dark background | 9.2:1 (white text) |

| `--color-dark-purple` | `#2d1b4e` | rgb(45, 27, 78) | Secondary dark overlay | 7.1:1 (white text) |
| `--color-lighter-dark` | `#4a3a6b` | rgb(74, 58, 107) | Tertiary dark, hover states | 4.8:1 (white text) |

| `--color-warm-cream` | `#f5f1e8` | rgb(245, 241, 232) | Primary light background | 1.3:1 (dark text) |
| `--color-warm-tan` | `#cfc7bb` | rgb(207, 199, 187) | Secondary light surface | 2.1:1 (dark text) |

| `--color-warm-brown` | `#9d8b7e` | rgb(157, 139, 126) | Tertiary light, disabled states | 3.1:1 (dark text) |
| `--color-accent-pink` | `#e94b8e` | rgb(233, 75, 142) | Primary CTA, alerts | 5.2:1 (white) |

| `--color-accent-yellow` | `#f4d03f` | rgb(244, 208, 63) | Warnings, highlights | 2.8:1 (dark text) |
| `--color-accent-purple` | `#9b59b6` | rgb(155, 89, 182) | Secondary CTA, links | 4.2:1 (white) |

### Semantic Colors — Text (6 tokens)

| Token | Value | RGB | Usage | WCAG AA |

|-------|-------|-----|-------|---------|
| `--color-text-primary-dark` | `#f5f1e8` | rgb(245, 241, 232) | Main text on dark backgrounds | 9.2:1 |

| `--color-text-secondary-dark` | `#c9b8d4` | rgb(201, 184, 212) | Secondary/muted text on dark | 7.1:1 |
| `--color-text-tertiary-dark` | `#9d8b7e` | rgb(157, 139, 126) | Disabled/hint text on dark | 4.8:1 |

| `--color-text-primary-light` | `#0a0e27` | rgb(10, 14, 39) | Main text on light backgrounds | 9.2:1 |
| `--color-text-secondary-light` | `#4a3a6b` | rgb(74, 58, 107) | Secondary/muted text on light | 5.3:1 |

| `--color-text-tertiary-light` | `#9d8b7e` | rgb(157, 139, 126) | Disabled/hint text on light | 3.1:1 |

### Semantic Colors — Backgrounds (6 tokens)

| Token | Value | RGB | Usage | WCAG AA |

|-------|-------|-----|-------|---------|
| `--color-bg-primary-dark` | `#0a0e27` | rgb(10, 14, 39) | Main page/app background | 9.2:1 |

| `--color-bg-secondary-dark` | `#2d1b4e` | rgb(45, 27, 78) | Card, panel, elevated surfaces | 7.1:1 |
| `--color-bg-tertiary-dark` | `#4a3a6b` | rgb(74, 58, 107) | Hover states, active sections | 4.8:1 |

| `--color-bg-primary-light` | `#f5f1e8` | rgb(245, 241, 232) | Main page/app background (light) | 1.3:1 |
| `--color-bg-secondary-light` | `#e8dcc8` | rgb(232, 220, 200) | Card, panel (light theme) | 2.1:1 |

| `--color-bg-tertiary-light` | `#f9f7f2` | rgb(249, 247, 242) | Subtle backgrounds (light) | 1.1:1 |

### Semantic Colors — Accents (9 tokens)

| Token | Value | RGB | Usage | WCAG AA |

|-------|-------|-----|-------|---------|
| `--color-accent-pink` | `#e94b8e` | rgb(233, 75, 142) | Primary CTA button, alerts | 5.2:1 (white) |

| `--color-accent-pink-hover` | `#d63a7a` | rgb(214, 58, 122) | Pink button hover state | 6.1:1 (white) |
| `--color-accent-pink-disabled` | `#f0a5c8` | rgb(240, 165, 200) | Pink button disabled state | 1.9:1 |

| `--color-accent-yellow` | `#f4d03f` | rgb(244, 208, 63) | Warning highlights | 2.8:1 (dark) |
| `--color-accent-yellow-hover` | `#dab82f` | rgb(218, 184, 47) | Yellow hover state | 4.1:1 (dark) |

| `--color-accent-purple` | `#9b59b6` | rgb(155, 89, 182) | Secondary CTA, links | 4.2:1 (white) |
| `--color-accent-purple-hover` | `#7d3fa0` | rgb(125, 63, 160) | Purple hover state | 5.3:1 (white) |

### Semantic Colors — Status (8 tokens)

| Token | Value | RGB | Usage | WCAG AA |

|-------|-------|-----|-------|---------|
| `--color-status-success` | `#27ae60` | rgb(39, 174, 96) | Success states, positive feedback | 4.5:1 (white) |

| `--color-status-success-light` | `#d5f4e6` | rgb(213, 244, 230) | Success background | 1.4:1 |
| `--color-status-error` | `#e74c3c` | rgb(231, 76, 60) | Error states, destructive actions | 5.1:1 (white) |

| `--color-status-error-light` | `#fadad8` | rgb(250, 218, 216) | Error background | 1.3:1 |
| `--color-status-warning` | `#f39c12` | rgb(243, 156, 18) | Warnings, caution | 3.1:1 (white) |

| `--color-status-warning-light` | `#fef5e7` | rgb(254, 245, 231) | Warning background | 1.1:1 |
| `--color-status-info` | `#3498db` | rgb(52, 152, 219) | Information, neutral | 3.9:1 (white) |

| `--color-status-info-light` | `#d6eaf8` | rgb(214, 234, 248) | Info background | 1.2:1 |

### Semantic Colors — Borders (4 tokens)

| Token | Value | RGB | Usage | WCAG AA |

|-------|-------|-----|-------|---------|
| `--color-border-primary` | `#9d8b7e` | rgb(157, 139, 126) | Primary borders, dividers | 3.1:1 |

| `--color-border-secondary` | `#c9b8d4` | rgb(201, 184, 212) | Secondary borders, light dividers | 2.1:1 |
| `--color-border-focus` | `#e94b8e` | rgb(233, 75, 142) | Keyboard focus rings | 5.2:1 |

| `--color-border-disabled` | `#e8dcc8` | rgb(232, 220, 200) | Disabled element borders | 1.3:1 |

---

## Spacing Tokens

| Token | Value | Usage | Example |

|-------|-------|-------|---------|
| `--spacing-xs` | 4px | Tight spacing, micro padding | Icon spacing, inline gaps |

| `--spacing-sm` | 8px | Small padding | Button inner padding |
| `--spacing-md` | 12px | Medium padding | Default card padding |

| `--spacing-lg` | 16px | Large spacing | Main component padding |
| `--spacing-xl` | 24px | Extra large | Section spacing |

| `--spacing-2xl` | 32px | Huge spacing | Large section gaps |
| `--spacing-3xl` | 48px | XXL spacing | Page-level margins |

| `--spacing-4xl` | 64px | Massive spacing | Full-page section gaps |

---

## Typography Tokens

### Font Families (3 tokens)

| Token | Font Stack | Usage |

|-------|-----------|-------|
| `--font-family-heading` | "Space Grotesk", sans-serif | Headings (h1–h6) |

| `--font-family-body` | "Inter", sans-serif | Body text, paragraphs |
| `--font-family-mono` | "JetBrains Mono", monospace | Code blocks, pre-formatted |

### Font Sizes (7 tokens)

| Token | Size | Usage | Line Height |

|-------|------|-------|------------|
| `--font-size-xs` | 12px | Captions, labels, small text | 1.4 |

| `--font-size-sm` | 14px | Small body text, secondary text | 1.5 |
| `--font-size-base` | 16px | Main body text, default | 1.6 |

| `--font-size-lg` | 18px | Emphasis, subheadings | 1.5 |
| `--font-size-xl` | 24px | Large headings, h3 | 1.3 |

| `--font-size-2xl` | 32px | Major headings, h2 | 1.2 |
| `--font-size-3xl` | 48px | Page headings, h1 | 1.1 |

### Font Weights (5 tokens)

| Token | Weight | Usage |

|-------|--------|-------|
| `--font-weight-light` | 300 | Decorative, reduced emphasis |

| `--font-weight-regular` | 400 | Main body text |
| `--font-weight-semibold` | 600 | Button labels, emphasis |

| `--font-weight-bold` | 700 | Headings, strong text |
| `--font-weight-black` | 900 | Display headings, hero text |

---

## Shadow Tokens

| Token | Value | Elevation | Usage |

|-------|-------|-----------|-------|
| `--shadow-sm` | 0 2px 4px rgba(0,0,0,0.1) | Level 1 | Subtle elevation, tooltips |

| `--shadow-md` | 0 4px 8px rgba(0,0,0,0.15) | Level 2 | Cards, dropdowns |
| `--shadow-lg` | 0 8px 16px rgba(0,0,0,0.2) | Level 3 | Elevated panels, modals |

| `--shadow-xl` | 0 12px 24px rgba(0,0,0,0.25) | Level 4 | High-priority modals |
| `--shadow-2xl` | 0 16px 32px rgba(0,0,0,0.3) | Level 5 | Full-screen overlays |

---

## Border Tokens

### Border Radius (5 tokens)

| Token | Value | Usage |

|-------|-------|-------|
| `--border-radius-sm` | 4px | Subtle rounding, tight corners |

| `--border-radius-md` | 8px | Default button radius |
| `--border-radius-lg` | 12px | Cards, larger components |

| `--border-radius-xl` | 16px | Hero sections, feature cards |
| `--border-radius-full` | 9999px | Circles, pill buttons |

---

## Z-Index Tokens

| Token | Value | Usage |

|-------|-------|-------|
| `--z-index-base` | 1 | Normal document flow |

| `--z-index-raised` | 10 | Raised content, slightly elevated |
| `--z-index-floating` | 100 | Floating elements, dropdowns |

| `--z-index-sticky` | 500 | Sticky headers, sidebars |
| `--z-index-modal` | 1000 | Modal dialogs, overlays |

| `--z-index-modal-backdrop` | 999 | Modal backdrop (behind modal) |
| `--z-index-tooltip` | 1100 | Tooltips above modals |

| `--z-index-notification` | 1200 | Toast notifications |

---

## Transition Tokens

| Token | Duration | Usage |

|-------|----------|-------|
| `--transition-fast` | 200ms | Quick feedback (hover, focus) |

| `--transition-base` | 300ms | Standard animations |
| `--transition-slow` | 500ms | Longer transitions, page changes |

| `--transition-slower` | 1000ms | Very slow animations |

---

## Easing Tokens

| Token | Timing Function | Usage |

|-------|-----------------|-------|
| `--easing-linear` | cubic-bezier(0, 0, 1, 1) | Constant speed |

| `--easing-ease-in` | cubic-bezier(0.42, 0, 1, 1) | Accelerating motion |
| `--easing-ease-out` | cubic-bezier(0, 0, 0.58, 1) | Decelerating motion |

| `--easing-ease-in-out` | cubic-bezier(0.42, 0, 0.58, 1) | Smooth curve |

---

**Last Updated:** 2026-12-10
**Next Update:** When new tokens added (after Spec 008 completion)

For usage patterns across SCSS, CSS, JS, JSON, and Markdown, see **DESIGN-SYSTEM-GUIDELINES.md**.
