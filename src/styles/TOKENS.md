# Design System v2.0.0 — Token Reference

**Version:** 2.0.0 (Spec 004 Release)  
**Status:** Complete (Phase 1, Spec 009 M1.5)  
**Last Updated:** 2026-12-04  
**Location:** `src/styles/_tokens.scss`

---

## Overview

This reference documents all **116+ design tokens** organized by category. Use these tokens in all CSS/SCSS to maintain design system compliance.

**Key Principles:**
- ✅ **Never hardcode colors, spacing, or font sizes** — use tokens
- ✅ **Token values are immutable** — changes go through design review
- ✅ **New tokens require team approval** — see [Adding New Tokens](#adding-new-tokens)
- ✅ **Theme-aware tokens** — `-dark` and `-light` suffixes for theme switching

**Naming Pattern:** `$prefix-category-name`  
See [Token Naming Conventions](TOKEN_NAMING_CONVENTION.md) for full details.

---

## 🎨 Color Tokens (40+)

### Primitives — Immutable Palette (9)

The foundation. These 9 colors are approved by design and locked. All other colors reference these.

| Token | Value | Usage |
|-------|-------|-------|
| `$color-deepest-dark` | `#0b0b10` | Primary dark background |
| `$color-dark-purple` | `#12121a` | Secondary dark surface |
| `$color-lighter-dark` | `#171722` | Tertiary surface / panels |
| `$color-warm-cream` | `#f6f2eb` | Primary light text / background |
| `$color-warm-tan` | `#cfc7bb` | Secondary light text |
| `$color-warm-brown` | `#9c9488` | Tertiary text / borders |
| `$color-accent-pink` | `#ff3aae` | Primary accent (interactive) |
| `$color-accent-yellow` | `#f4ff3c` | Secondary accent (alerts) |
| `$color-accent-purple` | `#8a63ff` | Tertiary accent (special) |

### Semantic Roles — Dark Theme (9)

Theme-aware colors for dark mode (default). Reference these instead of primitives for semantic meaning.

| Token | Primitive | Usage |
|-------|-----------|-------|
| `$color-primary-text-dark` | cream | Main body text, highest contrast |
| `$color-primary-bg-dark` | deepest-dark | Page/app background |
| `$color-secondary-text-dark` | tan | Supporting text, metadata |
| `$color-secondary-bg-dark` | dark-purple | Cards, elevated surfaces |
| `$color-tertiary-text-dark` | tan | Muted text, disabled states |
| `$color-panel-dark` | lighter-dark | Nested panels, sidebars |
| `$color-accent-pink-dark` | accent-pink | Interactive elements, hover |
| `$color-accent-yellow-dark` | accent-yellow | Warnings, alerts |
| `$color-accent-purple-dark` | accent-purple | Special states, focus |

### Semantic Roles — Light Theme (9)

Theme-aware colors for light mode. Used when `[data-theme="light"]` is set.

| Token | Primitive | Usage |
|-------|-----------|-------|
| `$color-primary-text-light` | deepest-dark | Main body text |
| `$color-primary-bg-light` | warm-cream | Page background |
| `$color-secondary-text-light` | dark-purple | Supporting text |
| `$color-secondary-bg-light` | warm-tan | Cards, surfaces |
| `$color-tertiary-text-light` | lighter-dark | Muted text |
| `$color-panel-light` | warm-cream | Nested panels |
| `$color-accent-pink-light` | accent-pink | Interactive elements |
| `$color-accent-yellow-light` | accent-yellow | Warnings |
| `$color-accent-purple-light` | accent-purple | Special states |

### Component-Specific Colors

#### Buttons — Dark (6)

| Token | Value | Usage |
|-------|-------|-------|
| `$button-bg-primary-dark` | deepest-dark | Primary button background |
| `$button-bg-primary-hover-dark` | lighter-dark | Primary button hover state |
| `$button-text-primary-dark` | cream | Primary button text |
| `$button-border-primary-dark` | accent-pink | Primary button border (decorative) |
| `$button-bg-secondary-dark` | lighter-dark | Secondary button background |
| `$button-text-secondary-dark` | cream | Secondary button text |

#### Buttons — Light (6)

| Token | Value | Usage |
|-------|-------|-------|
| `$button-bg-primary-light` | deepest-dark | Primary button on light bg |
| `$button-bg-primary-hover-light` | lighter-dark | Primary button hover |
| `$button-text-primary-light` | cream | Primary button text |
| `$button-border-primary-light` | accent-pink | Primary button border |
| `$button-bg-secondary-light` | warm-tan | Secondary button background |
| `$button-text-secondary-light` | deepest-dark | Secondary button text |

#### Cards — Dark (5)

| Token | Value | Usage |
|-------|-------|-------|
| `$card-bg-dark` | dark-purple | Card background |
| `$card-border-dark` | lighter-dark | Card border (default) |
| `$card-border-hover-dark` | accent-pink | Card border on hover |
| `$card-shadow-dark` | `0 2px 8px rgb(0 0 0 / 30%)` | Elevation shadow |
| `$card-shadow-hover-dark` | `0 4px 12px rgb(255 58 174 / 15%)` | Hover shadow (lifted) |

#### Cards — Light (5)

| Token | Value | Usage |
|-------|-------|-------|
| `$card-bg-light` | warm-cream | Card background |
| `$card-border-light` | warm-tan | Card border |
| `$card-border-hover-light` | lighter-dark | Card border on hover |
| `$card-shadow-light` | `0 2px 8px rgb(11 11 16 / 10%)` | Elevation shadow |
| `$card-shadow-hover-light` | `0 4px 12px rgb(11 11 16 / 18%)` | Hover shadow |

#### Form Inputs — Dark (7)

| Token | Value | Usage |
|-------|-------|-------|
| `$form-input-bg-dark` | lighter-dark | Input background |
| `$form-input-border-dark` | warm-brown | Input border (default) |
| `$form-input-border-focused-dark` | accent-pink | Input border (focused) |
| `$form-input-text-dark` | cream | Input text color |
| `$form-input-error-border-dark` | accent-pink | Input border (error state) |
| `$form-input-error-text-dark` | cream | Error message text |
| `$form-input-placeholder-dark` | warm-tan | Placeholder text |

#### Form Inputs — Light (7)

| Token | Value | Usage |
|-------|-------|-------|
| `$form-input-bg-light` | warm-cream | Input background |
| `$form-input-border-light` | lighter-dark | Input border |
| `$form-input-border-focused-light` | accent-purple | Input border (focused) |
| `$form-input-text-light` | deepest-dark | Input text |
| `$form-input-error-border-light` | accent-pink | Input border (error) |
| `$form-input-error-text-light` | deepest-dark | Error text |
| `$form-input-placeholder-light` | lighter-dark | Placeholder text |

#### Navigation — Dark (7)

| Token | Value | Usage |
|-------|-------|-------|
| `$nav-link-color-dark` | cream | Navigation link text |
| `$nav-link-color-hover-dark` | cream | Navigation link hover (keep text) |
| `$nav-link-color-active-dark` | cream | Navigation link active (keep text) |
| `$nav-underline-active-dark` | accent-pink | Underline for active/hover link |
| `$nav-focus-ring-dark` | accent-pink | Focus ring on nav links |
| `$nav-surface-dark` | deepest-dark | Navigation background |
| `$nav-overlay-bg-dark` | `rgb(11 11 16 / 70%)` | Modal overlay (dark theme) |

#### Navigation — Light (7)

| Token | Value | Usage |
|-------|-------|-------|
| `$nav-link-color-light` | deepest-dark | Navigation link text |
| `$nav-link-color-hover-light` | deepest-dark | Navigation link hover |
| `$nav-link-color-active-light` | deepest-dark | Navigation link active |
| `$nav-underline-active-light` | accent-pink | Underline for active state |
| `$nav-focus-ring-light` | deepest-dark | Focus ring |
| `$nav-surface-light` | warm-cream | Navigation background |
| `$nav-overlay-bg-light` | `rgb(11 11 16 / 50%)` | Modal overlay (light theme) |

#### Chart Colors (5)

| Token | Value | Usage |
|-------|-------|-------|
| `$color-chart-1` | `oklch(64.6% 0.222 41.116deg)` | Chart series 1 |
| `$color-chart-2` | `oklch(60% 0.118 184.704deg)` | Chart series 2 |
| `$color-chart-3` | `oklch(39.8% 0.07 227.392deg)` | Chart series 3 |
| `$color-chart-4` | `oklch(82.8% 0.189 84.429deg)` | Chart series 4 |
| `$color-chart-5` | `oklch(76.9% 0.188 70.08deg)` | Chart series 5 |

---

## 📏 Spacing Tokens (20+)

### Base Unit & Scale

**Base:** `8px` (1 unit = 8px for consistency)

| Factor | Token | Value | Usage |
|--------|-------|-------|-------|
| 0.25x | `$spacing-1` | 2px | Tight borders, hairlines |
| 0.5x | `$spacing-2` | 4px | Small gaps, borders |
| 0.75x | `$spacing-3` | 6px | Extra-small padding |
| 1x | `$spacing-4` | 8px | Standard padding, margins |
| 1.5x | `$spacing-6` | 12px | Medium padding |
| 2x | `$spacing-8` | 16px | Standard gap, padding |
| 3x | `$spacing-12` | 24px | Large padding, section gaps |
| 4x | `$spacing-16` | 32px | Extra-large padding |
| 5x | `$spacing-20` | 40px | Major section spacing |
| 6x | `$spacing-24` | 48px | Very large spacing |

### Responsive/Fluid Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `$spacing-fluid-xs` | `clamp(4px, 1vw, 8px)` | Scales with viewport (extra-small) |
| `$spacing-fluid-sm` | `clamp(8px, 1.5vw, 16px)` | Scales with viewport (small) |
| `$spacing-fluid-md` | `clamp(16px, 3vw, 32px)` | Scales with viewport (medium) |
| `$spacing-fluid-lg` | `clamp(32px, 5vw, 64px)` | Scales with viewport (large) |
| `$spacing-fluid-xl` | `clamp(48px, 7vw, 96px)` | Scales with viewport (extra-large) |

### Section Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `$spacing-section-horizontal` | `clamp(24px, 6vw, 64px)` | Horizontal padding for sections |
| `$spacing-section-vertical` | `clamp(48px, 8vw, 96px)` | Vertical padding for sections |
| `$spacing-block-gap` | 32px | Gap between major blocks |

---

## 🔤 Typography Tokens (25+)

### Font Families

| Token | Value | Usage |
|-------|-------|-------|
| `$font-family-heading` | `"Space Grotesk", system-ui, sans-serif` | Headings, display |
| `$font-family-body` | `"Inter", system-ui, sans-serif` | Body text, paragraphs |
| `$font-family-ui` | `"Inter", system-ui, sans-serif` | UI text, buttons |

### Heading Sizes (Space Grotesk)

| Token | Value | Usage |
|-------|-------|-------|
| `$font-heading-size-24` | 24px | Small heading, h4 |
| `$font-heading-size-32` | 32px | Medium heading, h3 |
| `$font-heading-size-40` | 40px | Large heading, h2 |
| `$font-heading-size-48` | 48px | Extra-large heading, h1 |

### Heading Weights

| Token | Value | Usage |
|-------|-------|-------|
| `$font-heading-weight-600` | 600 | Semi-bold headings |
| `$font-heading-weight-700` | 700 | Bold headings |

### Body Text Sizes (Inter)

| Token | Value | Usage |
|-------|-------|-------|
| `$font-body-size-14` | 14px | Small body text, footnotes |
| `$font-body-size-16` | 16px | Standard body text |
| `$font-body-size-18` | 18px | Large body text, emphasis |

### Body Text Weights

| Token | Value | Usage |
|-------|-------|-------|
| `$font-body-weight-400` | 400 | Regular text |
| `$font-body-weight-500` | 500 | Semi-bold text |

### UI Text Sizes (Inter)

| Token | Value | Usage |
|-------|-------|-------|
| `$font-ui-size-12` | 12px | Small labels, metadata |
| `$font-ui-size-14` | 14px | Standard UI text |
| `$font-ui-size-16` | 16px | Large UI text |

### UI Text Weights

| Token | Value | Usage |
|-------|-------|-------|
| `$font-ui-weight-500` | 500 | Medium UI text |
| `$font-ui-weight-600` | 600 | Bold UI text, labels |

### Line Heights

| Token | Value | Usage |
|-------|-------|-------|
| `$line-height-tight` | 1.2 | Headings, display |
| `$line-height-normal` | 1.5 | Body text |
| `$line-height-relaxed` | 1.75 | Long-form content |

---

## 🌙 Shadow Tokens (8)

| Token | Value | Usage |
|-------|-------|-------|
| `$shadow-depth-1` | `0 2px 4px rgb(0 0 0 / 10%)` | Subtle elevation |
| `$shadow-depth-2` | `0 4px 8px rgb(0 0 0 / 15%)` | Medium elevation |
| `$shadow-depth-3` | `0 8px 16px rgb(0 0 0 / 20%)` | Strong elevation |
| `$shadow-depth-4` | `0 12px 24px rgb(0 0 0 / 25%)` | Maximum elevation |
| `$shadow-inset-1` | `inset 0 2px 4px rgb(0 0 0 / 10%)` | Inset subtle |
| `$shadow-inset-2` | `inset 0 4px 8px rgb(0 0 0 / 15%)` | Inset medium |
| `$shadow-inset-3` | `inset 0 8px 16px rgb(0 0 0 / 20%)` | Inset strong |
| `$shadow-focus` | `0 0 0 3px rgba(255, 58, 174, 0.3)` | Focus ring shadow |

---

## 🎯 Border & Radius Tokens (8)

| Token | Value | Usage |
|-------|-------|-------|
| `$border-radius-small` | 4px | Small elements, buttons |
| `$border-radius-medium` | 8px | Cards, inputs, components |
| `$border-radius-large` | 12px | Modals, large cards |
| `$border-radius-full` | 9999px | Pills, fully rounded |
| `$border-width-thin` | 1px | Subtle borders |
| `$border-width-normal` | 2px | Standard borders |
| `$border-width-thick` | 3px | Bold borders, focus rings |
| `$border-width-heavy` | 4px | Heavy borders, emphasis |

---

## 📚 Z-Index Tokens (8)

| Token | Value | Usage |
|-------|-------|-------|
| `$z-index-base` | 0 | Default stacking |
| `$z-index-dropdown` | 100 | Dropdowns, popovers |
| `$z-index-sticky` | 200 | Sticky headers, footers |
| `$z-index-tooltip` | 500 | Tooltips, hints |
| `$z-index-modal` | 1000 | Modal dialogs |
| `$z-index-modal-backdrop` | 999 | Modal backdrop |
| `$z-index-notification` | 1100 | Toast notifications |
| `$z-index-overlay` | 2000 | Full-screen overlays |

---

## ⏱️ Transition Tokens (8)

| Token | Value | Usage |
|-------|-------|-------|
| `$transition-duration-fast` | 150ms | Snappy transitions (hover) |
| `$transition-duration-normal` | 250ms | Standard transitions |
| `$transition-duration-slow` | 400ms | Deliberate transitions |
| `$transition-easing-ease-in` | ease-in | Accelerating motion |
| `$transition-easing-ease-out` | ease-out | Decelerating motion |
| `$transition-easing-ease-in-out` | ease-in-out | Smooth symmetric motion |
| `$transition-easing-linear` | linear | Constant speed |
| `$nav-transition` | `200ms ease` | Navigation transitions |

---

## 📖 Usage Examples

### ✅ Correct Token Usage

```scss
// Colors
.hero-section {
  background-color: $color-primary-bg-dark;
  color: $color-primary-text-dark;
}

// Spacing
.card {
  padding: $spacing-6 $spacing-8;
  margin-bottom: $spacing-12;
  gap: $spacing-4;
}

// Typography
h1 {
  font-family: $font-family-heading;
  font-size: $font-heading-size-48;
  font-weight: $font-heading-weight-700;
  line-height: $line-height-tight;
}

// Buttons
.button-primary {
  background-color: $button-bg-primary-dark;
  color: $button-text-primary-dark;
  border: 2px solid $button-border-primary-dark;
  border-radius: $border-radius-medium;
  padding: $spacing-6 $spacing-8;
  transition: background-color $transition-duration-fast $transition-easing-ease-out;
  
  &:hover {
    background-color: $button-bg-primary-hover-dark;
    box-shadow: $shadow-depth-2;
  }
}

// Shadows & Elevation
.card {
  background-color: $card-bg-dark;
  border: 1px solid $card-border-dark;
  border-radius: $border-radius-large;
  box-shadow: $card-shadow-dark;
  
  &:hover {
    border-color: $card-border-hover-dark;
    box-shadow: $card-shadow-hover-dark;
  }
}

// Theme-aware styling
:root[data-theme="light"] {
  .button {
    background-color: $button-bg-primary-light;
    color: $button-text-primary-light;
  }
}
```

### ❌ Incorrect (Hardcoded Values)

```scss
// ❌ NEVER do this:

.hero {
  background-color: #0b0b10;      // Hardcoded color
  padding: 16px 24px;             // Hardcoded spacing
  color: #f6f2eb;                 // Hardcoded color
}

h1 {
  font-family: 'Space Grotesk';    // Hardcoded font
  font-size: 48px;                // Hardcoded size
  font-weight: 700;               // Hardcoded weight
}

.button {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);  // Hardcoded shadow
  border-radius: 8px;             // Hardcoded radius
  transition: 150ms ease-out;     // Hardcoded timing
}
```

---

## 🔄 Migration Guide

When you encounter hardcoded values in CSS/SCSS:

### Step 1: Identify the Category
- **Colors:** Hex values, `rgb()`, `rgba()` → Use `$color-*` tokens
- **Spacing:** `px`, `rem`, `em` values → Use `$spacing-*` tokens
- **Font sizes:** `px` values in font-size → Use `$font-size-*` tokens
- **Shadows:** Box-shadow properties → Use `$shadow-*` tokens
- **Radius:** `border-radius` values → Use `$border-radius-*` tokens

### Step 2: Find the Appropriate Token
Consult this reference to find the semantic token:
- For **colors**, find the usage in the category tables
- For **spacing**, match the size to the scale
- For **typography**, match the size/weight/family
- For **shadows**, match the depth or component type

### Step 3: Replace
```scss
// Before
.button {
  background-color: #0b0b10;
  padding: 12px 16px;
  border-radius: 8px;
}

// After
.button {
  background-color: $button-bg-primary-dark;
  padding: $spacing-6 $spacing-8;
  border-radius: $border-radius-medium;
}
```

### Step 4: Test
- Verify visual appearance matches
- Check both dark and light themes if applicable
- Run `npm run lint:css:check` to confirm compliance

---

## 🆕 Adding New Tokens

When a design requires a new token not in this list:

1. **Document the need:** Why is an existing token insufficient?
2. **Propose the name:** Follow the [naming convention](TOKEN_NAMING_CONVENTION.md)
3. **Get approval:** Discuss with the design lead
4. **Add to tokens.scss:** Update the appropriate partial file
5. **Update this reference:** Add to the relevant section with documentation

**Example:**

```scss
// Before proposing, ask: Can we use an existing token?
// $color-accent-pink (exists, good for highlights)
// $spacing-8 (exists, good for padding)

// Only if truly unique:
$animation-delay-stagger: 100ms;  // New token for staggered animations
```

---

## 🎨 IDE Setup — Token Autocomplete

### VSCode

Add to `.vscode/settings.json`:

```json
{
  "scss.lint.compatibleVendorPrefixes": "warning",
  "[scss]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
      "source.fixAll.stylelint": "explicit"
    }
  },
  "search.exclude": {
    "**/node_modules": true,
    "**/dist": true
  }
}
```

### JetBrains (WebStorm, IntelliJ)

1. **Settings → Languages & Frameworks → Style Sheets → SCSS**
2. Enable SCSS support
3. Add `src/styles/_tokens.scss` to file path for autocomplete
4. Restart IDE

### Token Autocomplete

After IDE restart, typing `$color-`, `$spacing-`, `$font-`, etc. will show token suggestions.

---

## 📋 Checklist — Token Compliance

Before committing CSS/SCSS:

- [ ] All colors use `$color-*` tokens (no hardcoded hex/rgb)
- [ ] All spacing uses `$spacing-*` or `$spacing-fluid-*` tokens
- [ ] All font sizes use `$font-*-size-*` tokens
- [ ] All shadows use `$shadow-*` tokens
- [ ] All border-radius uses `$border-radius-*` tokens
- [ ] All transitions use `$transition-*` tokens
- [ ] All z-index uses `$z-index-*` tokens
- [ ] Theme-aware styles use `-dark` and `-light` variants
- [ ] Runs `npm run lint:css:check` with no errors

---

## 📚 Related Documentation

- [Token Naming Conventions](TOKEN_NAMING_CONVENTION.md) — How to name tokens
- [Token Enforcement](TOKEN_ENFORCEMENT.md) — Linting rules
- [Specification 004: Design System](../.github/specs/004-book-website-navigation/) — Design decisions
- [Specification 008: SASS Migration](../.github/specs/008-sass-design-system-migration/) — Architecture
- [Specification 009: Token Implementation](../.github/specs/009-sass-css-token-implementation/) — This work

---

**Last Maintained:** Spec 009 Phase 1 M1.5 (Dec 4, 2026)  
**Next Phase:** Phase 2 — Violation Audit & Triage
