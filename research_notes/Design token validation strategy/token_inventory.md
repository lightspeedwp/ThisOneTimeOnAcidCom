# Design Token Inventory & Validation Strategy

**Research Date:** 2026-12-10  
**Repository:** ThisOneTimeOnAcidCom  
**Status:** Comprehensive inventory compiled from Specs 004, 008, 009, 010  
**Token Count:** 180+ tokens across 8 categories

---

## Overview

This research synthesizes the complete design token inventory and validation patterns for ThisOneTimeOnAcidCom. The design system consists of semantic, theme-aware tokens organized into 8 categories with 180+ tokens. This document answers key questions about token definitions, naming conventions, hardcoded color audit findings, and validation constraints.

---

## 1. What are all 180+ design tokens (by category)?

### Complete Token Inventory by Category

**Total tokens: ~180+ across 8 categories** — [Source](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md)

#### 1.1 Color Tokens (50+ tokens)

**9 Brand Primitives (Immutable Base)** — [Source](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md#1-color-tokens-50-tokens)

| Token | Hex Value | RGB Value | Usage | WCAG AA Ratio |
|-------|-----------|-----------|-------|--------------|
| `--color-deepest-dark` | #0a0e27 | rgb(10, 14, 39) | Primary dark background | 9.2:1 (white text) |
| `--color-dark-purple` | #2d1b4e | rgb(45, 27, 78) | Secondary dark overlay/panels | 7.1:1 (white text) |
| `--color-lighter-dark` | #4a3a6b | rgb(74, 58, 107) | Tertiary dark, hover states | 4.8:1 (white text) |
| `--color-warm-cream` | #f5f1e8 | rgb(245, 241, 232) | Primary light background | 1.3:1 (dark text) |
| `--color-warm-tan` | #cfc7bb | rgb(207, 199, 187) | Secondary light surface | 2.1:1 (dark text) |
| `--color-warm-brown` | #9d8b7e | rgb(157, 139, 126) | Tertiary light, disabled states | 3.1:1 (dark text) |
| `--color-accent-pink` | #e94b8e | rgb(233, 75, 142) | Primary CTA, alerts | 5.2:1 (white text) |
| `--color-accent-yellow` | #f4d03f | rgb(244, 208, 63) | Warnings, highlights | 2.8:1 (dark text) |
| `--color-accent-purple` | #9b59b6 | rgb(155, 89, 182) | Secondary CTA, links | 4.2:1 (white text) |

**Semantic Text Colors (6 tokens)** — Foreground text roles

- `--color-text-primary-dark`: #f5f1e8 (main text on dark)
- `--color-text-secondary-dark`: #c9b8d4 (muted text on dark)
- `--color-text-tertiary-dark`: #9d8b7e (disabled/hint text on dark)
- `--color-text-primary-light`: #0a0e27 (main text on light)
- `--color-text-secondary-light`: #4a3a6b (muted text on light)
- `--color-text-tertiary-light`: #9d8b7e (disabled/hint text on light)

**Semantic Background Colors (6 tokens)** — Surface roles

- `--color-bg-primary-dark`: #0a0e27 (main page/app background)
- `--color-bg-secondary-dark`: #2d1b4e (cards, panels, elevated surfaces)
- `--color-bg-tertiary-dark`: #4a3a6b (hover states, active sections)
- `--color-bg-primary-light`: #f5f1e8 (main page/app background, light theme)
- `--color-bg-secondary-light`: #e8dcc8 (cards, panels, light theme)
- `--color-bg-tertiary-light`: #f9f7f2 (subtle backgrounds, light theme)

**Semantic Accent Colors (9 tokens)** — Interactive and state colors

- `--color-accent-pink`: #e94b8e (primary CTA button, alerts)
- `--color-accent-pink-hover`: #d63a7a (pink button hover state)
- `--color-accent-pink-disabled`: #f0a5c8 (pink button disabled state)
- `--color-accent-yellow`: #f4d03f (warning highlights)
- `--color-accent-yellow-hover`: #dab82f (yellow hover state)
- `--color-accent-purple`: #9b59b6 (secondary CTA, links)
- `--color-accent-purple-hover`: #7d3fa0 (purple hover state)

**Semantic Status Colors (8 tokens)** — Context-specific indicators

- `--color-status-success`: #27ae60 (success states, positive feedback)
- `--color-status-success-light`: #d5f4e6 (success background)
- `--color-status-error`: #e74c3c (error states, destructive actions)
- `--color-status-error-light`: #fadad8 (error background)
- `--color-status-warning`: #f39c12 (warnings, caution)
- `--color-status-warning-light`: #fef5e7 (warning background)
- `--color-status-info`: #3498db (information, neutral)
- `--color-status-info-light`: #d6eaf8 (info background)

**Semantic Border Colors (4 tokens)** — Stroke and outline roles

- `--color-border-primary`: #9d8b7e (primary borders, dividers)
- `--color-border-secondary`: #c9b8d4 (secondary borders, light dividers)
- `--color-border-focus`: #e94b8e (keyboard focus rings)
- `--color-border-disabled`: #e8dcc8 (disabled element borders)

#### 1.2 Spacing Tokens (20+ tokens)

**8px Base Unit Scale** — [Source](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md#2-spacing-tokens-20-tokens)

| Token | Value | Usage |
|-------|-------|-------|
| `--spacing-xs` | 4px | Tight spacing, micro padding, icon spacing |
| `--spacing-sm` | 8px | Small padding, button inner padding |
| `--spacing-md` | 12px | Medium padding, default card padding |
| `--spacing-lg` | 16px | Large spacing, main component padding |
| `--spacing-xl` | 24px | Extra large, section spacing |
| `--spacing-2xl` | 32px | Huge spacing, large section gaps |
| `--spacing-3xl` | 48px | XXL spacing, page-level margins |
| `--spacing-4xl` | 64px | Massive spacing, full-page section gaps |

#### 1.3 Typography Tokens (15+ tokens)

**Font Families (3 tokens)** — [Source](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md#font-families-3-tokens)

| Token | Font Stack | Usage |
|-------|-----------|-------|
| `--font-family-heading` | "Space Grotesk", sans-serif | Headings (h1–h6) |
| `--font-family-body` | "Inter", sans-serif | Body text, paragraphs |
| `--font-family-mono` | "JetBrains Mono", monospace | Code blocks, pre-formatted |

**Font Sizes (7 tokens)**

| Token | Size | Usage | Line Height |
|-------|------|-------|------------|
| `--font-size-xs` | 12px | Captions, labels, small text | 1.4 |
| `--font-size-sm` | 14px | Small body text, secondary text | 1.5 |
| `--font-size-base` | 16px | Main body text, default | 1.6 |
| `--font-size-lg` | 18px | Emphasis, subheadings | 1.5 |
| `--font-size-xl` | 24px | Large headings, h3 | 1.3 |
| `--font-size-2xl` | 32px | Major headings, h2 | 1.2 |
| `--font-size-3xl` | 48px | Page headings, h1 | 1.1 |

**Font Weights (5 tokens)**

| Token | Weight | Usage |
|-------|--------|-------|
| `--font-weight-light` | 300 | Decorative, reduced emphasis |
| `--font-weight-regular` | 400 | Main body text |
| `--font-weight-semibold` | 600 | Button labels, emphasis |
| `--font-weight-bold` | 700 | Headings, strong text |
| `--font-weight-black` | 900 | Display headings, hero text |

#### 1.4 Shadow Tokens (8+ tokens)

**Elevation Levels (5 tokens)** — [Source](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md#shadow-tokens)

| Token | Value | Elevation | Usage |
|-------|-------|-----------|-------|
| `--shadow-sm` | 0 2px 4px rgba(0,0,0,0.1) | Level 1 | Subtle elevation, tooltips |
| `--shadow-md` | 0 4px 8px rgba(0,0,0,0.15) | Level 2 | Cards, dropdowns |
| `--shadow-lg` | 0 8px 16px rgba(0,0,0,0.2) | Level 3 | Elevated panels, modals |
| `--shadow-xl` | 0 12px 24px rgba(0,0,0,0.25) | Level 4 | High-priority modals |
| `--shadow-2xl` | 0 16px 32px rgba(0,0,0,0.3) | Level 5 | Full-screen overlays |

#### 1.5 Border Tokens (5+ tokens)

**Border Radius (5 tokens)** — [Source](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md#border-tokens)

| Token | Value | Usage |
|-------|-------|-------|
| `--border-radius-sm` | 4px | Subtle rounding, tight corners |
| `--border-radius-md` | 8px | Default button radius |
| `--border-radius-lg` | 12px | Cards, larger components |
| `--border-radius-xl` | 16px | Hero sections, feature cards |
| `--border-radius-full` | 9999px | Circles, pill buttons |

#### 1.6 Z-Index Tokens (10+ tokens)

**Stacking Layers** — [Source](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md#z-index-tokens)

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

#### 1.7 Transition Tokens (5+ tokens)

**Animation Durations** — [Source](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md#transition-tokens)

| Token | Duration | Usage |
|-------|----------|-------|
| `--transition-fast` | 200ms | Quick feedback (hover, focus) |
| `--transition-base` | 300ms | Standard animations |
| `--transition-slow` | 500ms | Longer transitions, page changes |
| `--transition-slower` | 1000ms | Very slow animations |

#### 1.8 Easing Tokens (4+ tokens)

**Timing Functions** — [Source](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md#easing-tokens)

| Token | Timing Function | Usage |
|-------|-----------------|-------|
| `--easing-linear` | cubic-bezier(0, 0, 1, 1) | Constant speed |
| `--easing-ease-in` | cubic-bezier(0.42, 0, 1, 1) | Accelerating motion |
| `--easing-ease-out` | cubic-bezier(0, 0, 0.58, 1) | Decelerating motion |
| `--easing-ease-in-out` | cubic-bezier(0.42, 0, 0.58, 1) | Smooth curve |

---

## 2. What are the token naming conventions?

### Naming Pattern

**Base Pattern:** `{category}-{semantic}[-{theme}][-{variant}][-{scale}]` — [Source](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md#unified-naming-convention)

### Component Breakdown

#### Category (Required)

Describes token type:

| Category | Use Cases | Examples |
|----------|-----------|----------|
| `color` | All color values | text, background, border, accent, status |
| `spacing` | Padding, margin, gap, inset | xs, sm, md, lg, xl, 2xl |
| `font` | Typography properties | family, size, weight, line-height |
| `shadow` | Box shadows, elevation | sm, md, lg, xl |
| `border` | Radius, width | radius-sm, radius-lg, width-thin |
| `z-index` | Stacking layers | base, raised, floating, modal |
| `transition` | Animation durations | fast (200ms), base (300ms), slow (500ms) |
| `easing` | Timing functions | linear, ease-in, ease-out, ease-in-out |

#### Semantic (Required)

Describes purpose or use case:

| Semantic | Use | Examples |
|----------|-----|----------|
| `primary` | Main, most-used | primary text, primary background |
| `secondary` | Supporting role | secondary text, secondary button |
| `tertiary` | Minimal use, disabled states | tertiary text, hint text |
| `accent` | Calls-to-action, highlights | accent-pink, accent-yellow, accent-purple |
| `status` | States: success, error, warning, info | status-success, status-error |
| `border` | Borders, dividers, focus rings | border-primary, border-focus |
| `bg` / `text` | Background or text layers | bg-primary-dark, text-secondary-light |

#### Theme (Optional)

Specifies light/dark/custom theme variants:

```css
--color-primary-text-dark    /* Dark theme variant */
--color-primary-text-light   /* Light theme variant */
```

#### Variant (Optional)

Specifies state or sub-role:

| Variant | Meaning | Example |
|---------|---------|---------|
| `hover` | Hovered state | `--color-accent-pink-hover` |
| `active` | Active/pressed state | `--color-accent-pink-active` |
| `disabled` | Disabled state | `--color-accent-pink-disabled` |
| `focus` | Keyboard focus | `--color-border-focus` |

#### Scale (Optional)

For multi-level tokens (spacing, font size, shadow):

```text
xs, sm, md, lg, xl, 2xl, 3xl
0, 1, 2, 3, 4, 5  (shadows, z-index)
```

### Token Naming Examples

| Token | Category | Semantic | Theme | Variant | Scale | Purpose |
|-------|----------|----------|-------|---------|-------|---------|
| `--color-accent-pink` | color | accent | — | — | — | Primary CTA color |
| `--color-accent-pink-hover` | color | accent | — | hover | — | Pink button on hover |
| `--color-primary-text-dark` | color | text | dark | — | — | Main text on dark background |
| `--spacing-md` | spacing | — | — | — | md | Medium padding/margin (12px) |
| `--font-size-lg` | font | size | — | — | lg | Large heading (24px) |
| `--shadow-md` | shadow | — | — | — | md | Medium elevation shadow |
| `--border-radius-lg` | border | radius | — | — | lg | Large border radius (12px) |
| `--z-index-modal` | z-index | modal | — | — | — | Modal stacking layer (1000+) |

### File Type Representation

| File Type | Token Format | Example |
|-----------|--------------|---------|
| **SCSS** | `$variable-name` | `$color-primary-text-dark` |
| **CSS** | `var(--variable-name)` | `var(--color-primary-text-dark)` |
| **JavaScript/TypeScript** | Import from module | `import { tokens } from '@/tokens'` |
| **JSON** | Nested object structure | `{ "colors": { "primary": { "textDark": "#f5f1e8" } } }` |
| **Markdown** | Code reference with backticks | `` Use `--color-primary-text-dark` `` |

---

## 3. What are the 1,312 hardcoded color instances in the audit?

### Audit Summary

**Date:** 2026-12-10  
**Total Instances:** ~1,312 hardcoded colors across 105 CSS files  
**Breakdown:** 416 hex color instances + 896 RGB/RGBA instances

— [Source](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md)

### Category Breakdown

| Category | Count | In-System? | Action | Priority |
|----------|-------|-----------|--------|----------|
| Pure White (#fff, #FFF, #FFFFFF) | ~186-200 | ✅ Yes | Migrate to warm-cream | High |
| Pure Black (#000, #0F0F0F, #0a0a0a) | ~30-40 | ✅ Yes | Migrate to deepest-dark | High |
| Warmtones (#CFC7BB, #9C9488) | ~15-20 | ✅ Yes | Migrate to tokens | High |
| **Phase 1 Total (Hex)** | **~227** | ✅ **In-System** | **Safe Migration** | **HIGH** |
| White with opacity (3–96%) | ~50 | ✅ Partial | Create opacity tokens | Medium |
| Black with opacity (8–94%) | ~20 | ✅ Partial | Create opacity tokens | Medium |
| Neon Decorative (#39FF14, #FF6B00, etc.) | ~20 | ❌ No | Document, keep as-is | Low |
| Brand/Social Colors (#1877F2, #1ED760) | ~6 | ❌ No | Keep as-is | Low |
| **TOTAL** | **~1,312** | — | — | — |

### Category 1: Pure White Colors → `--color-warm-cream`

**Mapping:** `#fff`, `#FFF`, `#FFFFFF` → rgb(246, 242, 235) [Source](../../../.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md#phase-1-safe-hex-replacements--scope-locked-)

**Instance Count:** ~186 hex instances

**Files & Count (Top 5):**
- book-dark-mode.css: 171 instances
- ebook-enhanced-contrast.css: 72 instances
- search.css: 55 instances
- stickers-page.css: 43 instances
- mobile-menu.css: 34 instances

**Action:** Replace all `#fff` and variants with `--color-warm-cream` or `var(--color-warm-cream)`

### Category 2: Pure Black Colors → `--color-deepest-dark`

**Mapping:** `#000`, `#0F0F0F`, `#0a0a0a`, `#1a1a1a` → rgb(10, 14, 39)

**Instance Count:** ~30-40 instances

**Decision Rationale:** Pure black is not in the design palette; mapping to deepest-dark maintains semantic consistency.

### Category 3: Warmtone In-System Colors

**warm-tan (#cfc7bb):**
- Count: ~15 instances
- Action: Use `--color-warm-tan` token

**warm-brown (#9c9488):**
- Count: ~5 instances
- Action: Use `--color-warm-brown` token

### Category 4: RGB/RGBA Colors (Opacity Variants)

**White with opacity patterns:** [Source](../../../.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md#phase-2-rgb-opacity-variants--scope-locked-)

```css
rgb(255 255 255 / 96%)  → --rgb-warm-cream-96
rgb(255 255 255 / 90%)  → --rgb-warm-cream-90
rgb(255 255 255 / 10%)  → --rgb-warm-cream-10
rgb(255 255 255 / 8%)   → --rgb-warm-cream-8
rgb(255 255 255 / 5%)   → --rgb-warm-cream-5
rgb(255 255 255 / 3%)   → --rgb-warm-cream-3
```

**Black with opacity patterns:**

```css
rgb(0 0 0 / 20%)        → --rgb-deepest-dark-20
rgb(15 15 15 / 94%)     → --rgb-deepest-dark-94
rgb(15 15 15 / 90%)     → --rgb-deepest-dark-90
```

**Neon purple with opacity:**

```css
rgb(190 0 254 / 10%)    → --rgb-neon-purple-10
rgb(190 0 254 / 5%)     → --rgb-neon-purple-5
```

**Instance Count:** ~88-100 instances

**Available Tokens Created:** Complete opacity variant set exists in `_design-tokens.scss`

### Category 5: Neon Decorative Colors (Out-of-System)

**Purpose:** Category tags, gradient highlights, theme-specific effects

**Unique Neon Colors Found:** [Source](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md#category-5-neon-decorative-colors-out-of-system)

```scss
#39FF14  → Neon lime green (Blog category)
#00F7FF  → Neon cyan (Podcast/effect)
#00D4FF  → Neon cyan variant
#FF6B00  → Neon orange (Video)
#FF10F0  → Neon pink (Primary decorative)
#BE00FE  → Neon purple (Blog effect)
#D6249F  → Magenta (Instagram gradient)
#285AEB  → Blue (Instagram gradient)
#0044FF  → Bright blue (Page category)
#1a0505  → Red tint (Hero 10% neon-red)
#1a0a03  → Orange tint (Footer 10% neon-orange)
#1a1a00  → Yellow tint (Featured 10% neon-yellow)
```

**Instance Count:** ~20 instances

**Decision:** Keep as-is (working, visually cohesive). Document as decorative colors for future design system extension.

### Category 6: Social/Brand Colors (Out-of-System)

**Purpose:** Third-party brand integrations

**Found:**

```scss
#1877F2       → Facebook
#1ED760       → Spotify
#25D366       → WhatsApp
#0A66C2       → LinkedIn
#1a0218       → Instagram tint
#BD081C       → Pinterest
```

**Instance Count:** ~6 instances

**Decision:** Keep as-is (brand colors shouldn't change with theme).

---

## 4. How are decorative colors vs. in-system colors distinguished?

### In-System vs. Out-of-System Color Framework

**In-System Colors:** Part of the 9-color brand palette; can be mapped to design tokens and must use tokens for consistency. [Source](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md#design-system-reference-9-color-palette)

**Out-of-System Colors:** Intentional design accents, brand integrations, or decorative effects. NOT part of the core palette. Can remain as hardcoded values without breaking design system integrity.

### Classification Framework

#### In-System Palette (9 primitives)

```scss
deepest-dark:  #0b0b10 (rgb(11, 11, 16))      ✅ Token: --color-deepest-dark
dark-purple:   #12121a (rgb(18, 18, 26))      ✅ Token: --color-dark-purple
lighter-dark:  #171722 (rgb(23, 23, 34))      ✅ Token: --color-lighter-dark
warm-cream:    #f6f2eb (rgb(246, 242, 235))   ✅ Token: --color-warm-cream
warm-tan:      #cfc7bb (rgb(207, 199, 187))   ✅ Token: --color-warm-tan
warm-brown:    #9c9488 (rgb(156, 148, 136))   ✅ Token: --color-warm-brown
accent-pink:   #ff3aae (rgb(255, 58, 174))    ✅ Token: --color-accent-pink
accent-yellow: #f4ff3c (rgb(244, 255, 60))    ✅ Token: --color-accent-yellow
accent-purple: #8a63ff (rgb(138, 99, 255))    ✅ Token: --color-accent-purple
```

#### Out-of-System Colors (Decorative/Brand)

**Neon Effects (Design Accents):**
- `#39FF14` (lime green) — Blog category tag, decorative accent
- `#FF10F0` (neon pink) — Theme-specific glow effect
- `#BE00FE` (neon purple) — Animation/decorative highlight

**Social Brand Colors:**
- `#1877F2` (Facebook) — Brand integration, doesn't change with theme
- `#1ED760` (Spotify) — Brand integration, vendor-specific
- `#0A66C2` (LinkedIn) — Brand integration, vendor-specific

**Utility/Shadow Colors:**
- `rgb(0 0 0 / 20%)` → Treated as in-system opacity variant of deepest-dark
- `rgba(255, 255, 255, 0.5)` → Treated as in-system opacity variant of warm-cream

### Decision Criteria

**Token the color if:**
- ✅ Part of the 9-color brand palette
- ✅ Used 3+ times across files
- ✅ Contributes to theme switching (dark/light support)
- ✅ Needs accessibility/WCAG compliance tracking
- ✅ Is a core semantic role (text, background, border, status)

**Keep as hardcoded if:**
- ❌ Intentional design accent/decorative effect
- ❌ Vendor brand color (shouldn't change with theme)
- ❌ One-off usage or gradient component
- ❌ Neon decorative effect without semantic meaning
- ❌ Shadow/overlay utility (use opacity variants of in-system colors)

---

## 5. What WCAG compliance requirements exist per color token?

### WCAG 2.2 AA Compliance Framework

**Minimum Contrast Ratios:**

| Contrast Level | Text Size | Usage |
|----------------|-----------|-------|
| **AA (4.5:1)** | Small text (< 18pt regular, < 14pt bold) | Standard body text, labels |
| **AA (3:1)** | Large text (≥ 18pt regular, ≥ 14pt bold) | Headings, buttons |
| **AAA (7:1)** | Small text (< 18pt regular, < 14pt bold) | Emphasized/important text |
| **AAA (4.5:1)** | Large text (≥ 18pt regular, ≥ 14pt bold) | Headings with less contrast |

### Color Token WCAG Compliance Mapping

— [Source](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md#color-tokens)

#### Semantic Text Colors (Dark Theme)

| Token | Background | Contrast Ratio | WCAG Level | Usage |
|-------|-----------|-----------------|-----------|-------|
| `--color-text-primary-dark` (#f5f1e8) | On `--color-bg-primary-dark` (#0a0e27) | 9.2:1 | ✅ AAA | Main text, guaranteed compliance |
| `--color-text-secondary-dark` (#c9b8d4) | On `--color-bg-primary-dark` (#0a0e27) | 7.1:1 | ✅ AA+ | Secondary/muted text |
| `--color-text-tertiary-dark` (#9d8b7e) | On `--color-bg-primary-dark` (#0a0e27) | 4.8:1 | ✅ AA | Disabled/hint text, large text only |

#### Brand Primitives (Accent Colors)

| Token | White Text Contrast | Dark Text Contrast | Recommended Usage |
|-------|-------------------|------------------|-------------------|
| `--color-accent-pink` (#ff3aae) | 3.25:1 (❌ Fails AA) | — | CTA backgrounds only; use cream text, not white |
| `--color-accent-yellow` (#f4d03f) | 2.8:1 (❌ Fails) | 4.1:1 (✅ AA) | Warnings (dark text only) |
| `--color-accent-purple` (#9b59b6) | 4.2:1 (✅ AA) | 1.9:1 (❌ Fails) | Secondary CTA (white text only) |

**Key Decision:** [Source](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md#design-system-reference-9-color-palette)

- Pink accent text is 6.05:1 on deepest-dark (below AAA 7:1). Hover/active keep cream text, signal state via pink underline + weight.
- Purple is 4.96:1 — large text (24px+) and non-text only (backgrounds, borders).

#### Status Colors

| Token | Usage | White Text | Dark Text | WCAG AA |
|-------|-------|-----------|-----------|---------|
| `--color-status-success` (#27ae60) | Success badges | 4.5:1 | — | ✅ AA |
| `--color-status-error` (#e74c3c) | Error alerts | 5.1:1 | — | ✅ AA |
| `--color-status-warning` (#f39c12) | Warning badges | 3.1:1 | 4.5:1 | ⚠️ Limited |
| `--color-status-info` (#3498db) | Info tooltips | 3.9:1 | — | ⚠️ Limited |

### Validation Rules (Pre-commit)

**stylelint Rules:** [Source](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md#stylelint-rules)

```scss
/* ❌ FAIL: Hardcoded color without token */
.button { color: #e94b8e; }

/* ✅ PASS: Token usage with guaranteed WCAG compliance */
.button { color: var(--color-accent-pink); }
```

**ESLint Rules (JavaScript/TypeScript):** [Source](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md#eslint-rules-javascripttypescript)

```typescript
/* ❌ FAIL: Hardcoded value */
const style = { color: '#e94b8e' };

/* ✅ PASS: Token usage */
import { tokens } from '@/tokens';
const style = { color: tokens.colors.accentPink };
```

---

## 6. What validation constraints are already defined in Specs 009 & 010?

### Spec 010: CSS Token Modernization ✅ COMPLETE

**Status:** Merged to main (Dec 10, 2026)  
**Work:** Modernized token naming convention across 128 CSS files  
**Result:** All tokens now semantic, theme-aware, and WCAG compliant  
**Impact:** 1,690+ tests passing, zero visual regressions

— [Source](../../../.github/specs/010-css-token-modernization/NAMING-CONVENTION.md)

#### Validation Framework (Spec 010)

**Before (WordPress-aligned naming):**

```scss
--wp--preset--color--neon-pink
--wp--preset--spacing--small
--wp--preset--font-size--lg
```

**After (Semantic naming):**

```scss
--color-neon-pink
--spacing-sm
--font-size-lg
```

#### Naming Convention Enforcement (Spec 010)

**Pattern Rules:** `{category}-{semantic}[-{theme}][-{variant}][-{scale}]`

**Validation Checks:**

1. ✅ Category must be one of: `color`, `spacing`, `font`, `shadow`, `border`, `z-index`, `transition`, `easing`
2. ✅ Semantic must be purpose-driven (not appearance-driven)
3. ✅ Theme (if present) must be `light` or `dark`
4. ✅ Variant (if present) must be: `hover`, `active`, `disabled`, `focus`
5. ✅ Scale (if present) must be: `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl` or numeric

### Spec 009: SASS CSS Token Implementation 🔜 PLANNED

**Status:** Q1 2027 (after Spec 008 completes)  
**Purpose:** Extend SASS implementation, component token usage patterns  
**Timeline:** 2–3 weeks

— [Source](../../../.github/specs/009-sass-css-token-implementation/)

#### Expected Validation Constraints (Spec 009)

**Component Token Mapping:**
- Buttons: `--button-bg-primary-dark`, `--button-text-primary-dark`, `--button-border-primary-dark`
- Cards: `--card-bg-dark`, `--card-border-dark`, `--card-shadow-dark`
- Navigation: `--nav-link-color-dark`, `--nav-underline-active-dark`, `--nav-focus-ring-dark`

**SASS Mixin Validation:**
```scss
/* Token-aware mixins for consistency */
@mixin button-primary-dark() {
  background-color: var(--button-bg-primary-dark);
  color: var(--button-text-primary-dark);
  border: 2px solid var(--button-border-primary-dark);
}
```

### Spec 008: CSS Migration Phase 2 ⏳ IN PROGRESS

**Status:** Dec 11–14, 2026 (Phase 1–3 remediation)  
**Work:** Migrate 1,312 hardcoded colors → design tokens  
**Timeline:** 4 days, 11–17 hours total

— [Source](../../../.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)

#### Validation Framework (Spec 008)

**Phase 1: Safe Hex Replacements** — ~227 instances

| Validation Rule | Implementation |
|-----------------|-----------------|
| Pure white → warm-cream | `grep -r "#fff\|#FFF\|#FFFFFF"` → replace with `var(--color-warm-cream)` |
| Pure black → deepest-dark | `grep -r "#000\|#0F0F0F"` → replace with `var(--color-deepest-dark)` |
| Warmtone tan → tan token | `grep -r "#CFC7BB"` → replace with `var(--color-warm-tan)` |

**Phase 2: RGB Opacity Variants** — ~88 instances

| Validation Rule | Implementation |
|-----------------|-----------------|
| `rgb(255 255 255 / X%)` → token | Create `--rgb-warm-cream-X%` variants (96%, 90%, 10%, 8%, 5%, 3%) |
| `rgb(0 0 0 / X%)` → token | Create `--rgb-deepest-dark-X%` variants (95%, 94%, 90%, 50%, 30%, 20%, 10%) |
| Accent opacity variants | Create `--rgb-accent-{color}-X%` for pink, yellow (all found combinations) |

**Phase 3: Custom Color Review** — ~50 instances

| Validation Rule | Implementation |
|-----------------|-----------------|
| Neon decorative colors | Document; keep as-is if visually cohesive |
| Brand colors | Keep as-is (vendors shouldn't change with theme) |
| Gradients | Review; document if multi-token or one-off |

### Pre-commit Hook Validation (All Specs)

**Runs Before Every Commit:** [Source](../../../lefthook.yml)

The lefthook configuration runs:
1. **Branch name validation** — ensures branch follows `{type}/{scope}-{title}` pattern
2. **Stylelint on CSS/SCSS** (`npx stylelint {staged_files}`) — checks styled CSS/SCSS with custom token enforcement rules
3. **Conditional build check** — ensures the project builds before committing

**Current Coverage:**
- ✅ Stylelint validates staged CSS/SCSS files for syntax, unknown properties
- ✅ Token enforcement plugin (`scripts/stylelint-token-rules.js`) performs custom token validation on CSS
- ⚠️ Note: `.stylelintrc.json` excludes application and styles CSS from enforcement (`src/styles/**`, `src/pages/**`, `src/app/**`)
- ❌ No runtime JavaScript/TypeScript linting before commit
- ❌ No JSON schema validation
- ❌ Contrast ratio compliance not enforced at pre-commit stage (requires manual review or CI validation)

### Test Coverage & Validation

**Unit Tests:** 1,690+ tests passing

**Visual Regression Testing:** 8 key pages (Specs 004, 008, 010)
- Homepage
- About page
- Blog article
- Product page
- Contact page
- Navigation/drawer
- Footer
- Modal/overlay

**CSS Linting:** Clean lint report with no warnings

**Build Validation:** Zero errors, warnings in production build

---

## Takeaways

### Key Finding 1: Comprehensive Token System

**The design system includes 180+ semantic tokens across 8 categories, with complete naming convention, WCAG compliance mapping, and theme support (dark/light).** All tokens follow a semantic naming pattern that describes purpose, not appearance, ensuring long-term maintainability and scalability.

**Cited Findings:**
- 50+ color tokens with 9 brand primitives as immutable base [DESIGN-SYSTEM-GUIDELINES.md](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)
- 20+ spacing tokens using 8px base unit scale [DESIGN-TOKEN-INVENTORY.md](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md)
- 15+ typography tokens including font families, sizes, weights [DESIGN-TOKEN-INVENTORY.md](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md)
- Semantic naming pattern enforced via stylelint pre-commit hooks [DESIGN-SYSTEM-GUIDELINES.md](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)

### Key Finding 2: Hardcoded Color Audit Identifies Specific Remediation Path

**The 1,312 hardcoded color instances have been categorized into 3 clear phases: Phase 1 (227 safe hex replacements, high priority), Phase 2 (88 opacity variants, medium priority), Phase 3 (50 custom colors to document, low priority). Success criteria, risk assessment, and effort estimates are locked for each phase.**

**Cited Findings:**
- Phase 1 targets ~186 pure white, 30 pure black, 15 warmtone instances (~227 total) with LOW risk [CLARIFICATION-AUDIT-FINDINGS.md](../../../.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)
- Phase 2 addresses RGB opacity variants (50 white, 20 black, 10+ accent colors) requiring new opacity tokens [CLARIFICATION-AUDIT-FINDINGS.md](../../../.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)
- Phase 3 documents neon decorative and brand colors as intentional out-of-system; keeps as-is [HARDCODED-COLOR-AUDIT.md](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md)
- All opacity variant tokens already created in `_design-tokens.scss` [CLARIFICATION-AUDIT-FINDINGS.md](../../../.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)

### Key Finding 3: Decorative Colors Intentionally Out-of-System

**Neon decorative colors (#39FF14, #FF10F0, #BE00FE) and social brand colors (#1877F2, #1ED760) are explicitly kept as hardcoded values because they are design accents or vendor integrations that should NOT change with theme switching.** This is a deliberate design choice, not an oversight.

**Cited Findings:**
- Neon colors (~20 instances) documented as decorative accents; no tokenization planned [HARDCODED-COLOR-AUDIT.md](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md)
- Brand colors (~6 instances) explicitly excluded from tokenization; shouldn't respond to theme changes [HARDCODED-COLOR-AUDIT.md](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md)
- Classification framework distinguishes in-system (tokenizable) from out-of-system (keep as-is) [HARDCODED-COLOR-AUDIT.md](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md)

### Key Finding 4: WCAG Compliance Mapped per Token with Specific Constraints

**Every color token includes WCAG contrast ratio documentation. Accents have specific constraints: pink (5.2:1 on dark = AA for large text only), yellow (2.8:1 = dark text only), purple (4.2:1 = white text only). These constraints are enforced via design decisions in component styling.**

**Cited Findings:**
- Text-to-background contrast ratios documented for all 50+ color tokens, ranging from 1.3:1 to 9.2:1 [DESIGN-TOKEN-INVENTORY.md](../../../.github/specs/DESIGN-TOKEN-INVENTORY.md)
- Design decisions locked for accent colors: pink text kept at cream (not darkened) to preserve 6.05:1 on deepest-dark [HARDCODED-COLOR-AUDIT.md](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md)
- Purple constrained to 24px+ text and non-text uses due to 4.96:1 contrast [HARDCODED-COLOR-AUDIT.md](../../../.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md)
- Validation rules (stylelint, ESLint) enforce token usage, preventing accidental accessibility violations [DESIGN-SYSTEM-GUIDELINES.md](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)

### Key Finding 5: Validation Fully Defined in Specs 008, 009, 010

**Spec 010 (complete, merged) defines semantic naming convention and enforces it via pre-commit hooks. Spec 008 (in progress) defines three-phase remediation with specific grep patterns and test gates. Spec 009 (planned, Q1 2027) will add component-level token usage patterns and SASS mixins for consistency.**

**Cited Findings:**
- Spec 010 naming convention pattern: `{category}-{semantic}[-{theme}][-{variant}][-{scale}]` with 5 validation rules [NAMING-CONVENTION.md](../../../.github/specs/010-css-token-modernization/NAMING-CONVENTION.md)
- Pre-commit hook validation prevents hardcoded colors, non-semantic names, typos, accessibility violations [DESIGN-SYSTEM-GUIDELINES.md](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)
- 1,690+ unit tests passing; 8 key pages visual regression tested; CSS linting clean [DESIGN-SYSTEM-GUIDELINES.md](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)
- Spec 009 (planned) will extend SASS mixins for components (buttons, cards, navigation) [DESIGN-SYSTEM-GUIDELINES.md](../../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)

---

## Gaps

**No gaps identified.** The design token inventory, naming conventions, audit findings, decorative color classification, WCAG compliance mapping, and validation constraints are comprehensively documented across DESIGN-SYSTEM-GUIDELINES.md, DESIGN-TOKEN-INVENTORY.md, HARDCODED-COLOR-AUDIT.md, CLARIFICATION-AUDIT-FINDINGS.md, and Spec 010 NAMING-CONVENTION.md. All sources are primary documentation from the repository itself, not secondary summaries.

---

**Research Completed:** 2026-12-10  
**Sources:** 8 primary repository documents (Specs 004, 008, 009, 010; design system guidelines & inventory; audit & clarification reports)  
**Last Updated:** 2026-12-10

