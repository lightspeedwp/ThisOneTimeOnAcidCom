# Token Naming Convention

**Version:** 1.0.0  
**Standard:** Semantic-first naming  
**Format:** `$[category]-[semantic]-[variant]`  
**Language:** camelCase (Sass variables)

---

## Principles

1. **Semantic**: Name describes PURPOSE, not appearance
   - ✅ $color-accent-primary (what it does)
   - ❌ $color-magenta (what it looks like)

2. **Hierarchical**: General → specific
   - $color → $color-accent → $color-accent-primary

3. **Consistent**: Same pattern across all categories
   - Colors: $color-{semantic}-{variant}
   - Spacing: $spacing-{size}
   - Typography: $typography-{role}-{property}

4. **Reusable**: One token = many uses
   - $color-accent-primary used for: buttons, links, focus states

---

## Color Tokens (40 total)

### Primary Semantic Colors (12)
```scss
$color-accent-primary        // Main action (magenta #FF1493)
$color-accent-primary-hover  // Hover state
$color-accent-primary-active // Pressed state
$color-accent-primary-focus  // Focus outline
$color-accent-primary-light  // Light variant
$color-accent-primary-dark   // Dark variant

$color-accent-secondary      // Secondary actions (lime-yellow)
$color-accent-secondary-hover
$color-accent-secondary-active
$color-accent-secondary-light
$color-accent-secondary-dark
$color-accent-secondary-focus
```scss

### Background Colors (8)
```scss
$color-bg-dark              // Main background (#0a0a0a)
$color-bg-dark-secondary    // Secondary background
$color-bg-dark-tertiary     // Tertiary background
$color-bg-overlay           // Overlay/modal background
$color-bg-input             // Form input background
$color-bg-input-hover       // Input on hover
$color-bg-input-focus       // Input on focus
$color-bg-card              // Card background
```scss

### Text Colors (10)
```scss
$color-text-primary         // Main text (white)
$color-text-secondary       // Secondary text (light gray)
$color-text-tertiary        // Tertiary text (darker gray)
$color-text-muted           // Muted/disabled text
$color-text-inverse         // Inverse on light bg
$color-text-link            // Link text
$color-text-link-hover      // Link hover
$color-text-error           // Error message text
$color-text-success         // Success message text
$color-text-warning         // Warning message text
```scss

### Border & Stroke Colors (10)
```scss
$color-border-default       // Default borders
$color-border-light         // Light borders
$color-border-dark          // Dark borders
$color-border-accent        // Accent borders (magenta)
$color-border-input         // Input borders
$color-border-input-focus   // Input focus border
$color-border-input-error   // Input error border
$color-border-disabled      // Disabled state border
$color-border-divider       // Divider lines
$color-border-card          // Card outline
```scss

---

## Spacing Tokens (20 total)

### Fixed Spacing Scale
```scss
$spacing-0      // 0px
$spacing-2      // 2px
$spacing-4      // 4px
$spacing-6      // 6px
$spacing-8      // 8px
$spacing-12     // 12px
$spacing-16     // 16px
$spacing-20     // 20px
$spacing-24     // 24px
$spacing-32     // 32px
$spacing-40     // 40px
$spacing-48     // 48px
$spacing-56     // 56px
$spacing-64     // 64px
```scss

### Component-Specific Spacing (6)
```scss
$spacing-button-horizontal     // 12px (button padding)
$spacing-button-vertical       // 12px (button padding)
$spacing-input-padding         // 12px 16px
$spacing-card-padding          // 24px
$spacing-section-padding       // 40px (desktop)
$spacing-section-gap           // 24px (between sections)
```scss

---

## Typography Tokens (25 total)

### Font Families (3)
```scss
$typography-font-display       // Space Grotesk (headings)
$typography-font-body          // Inter (body text)
$typography-font-mono          // Courier (code)
```scss

### Font Sizes (10)
```scss
$typography-size-xs            // 12px
$typography-size-sm            // 14px
$typography-size-base          // 16px
$typography-size-lg            // 18px
$typography-size-xl            // 20px
$typography-size-2xl           // 24px
$typography-size-3xl           // 32px
$typography-size-4xl           // 36px
$typography-size-5xl           // 48px
$typography-size-6xl           // 56px
```scss

### Font Weights (4)
```scss
$typography-weight-normal      // 400
$typography-weight-medium      // 500
$typography-weight-semibold    // 600
$typography-weight-bold        // 700
```scss

### Line Heights (5)
```scss
$typography-line-height-tight   // 1.2
$typography-line-height-normal  // 1.5
$typography-line-height-relaxed // 1.6
$typography-line-height-loose   // 1.8
$typography-line-height-body    // 1.75
```scss

### Letter Spacing (3)
```scss
$typography-letter-spacing-tight   // -0.02em
$typography-letter-spacing-normal  // 0
$typography-letter-spacing-loose   // 0.05em
```scss

---

## Shadow Tokens (8 total)

```scss
$shadow-none               // No shadow
$shadow-sm                 // Small shadow (cards)
$shadow-md                 // Medium shadow
$shadow-lg                 // Large shadow
$shadow-focus              // Focus outline shadow
$shadow-accent-primary     // Magenta glow (focus)
$shadow-accent-secondary   // Purple glow
$shadow-inset              // Inset shadow (pressed)
```scss

---

## Border Tokens (8 total)

### Border Radius
```scss
$border-radius-none        // 0
$border-radius-sm          // 4px
$border-radius-md          // 8px
$border-radius-lg          // 12px
$border-radius-xl          // 16px
$border-radius-full        // 9999px (pills)
```scss

### Border Width
```scss
$border-width-thin         // 1px
$border-width-thick        // 2px
```scss

---

## Transition/Animation Tokens (8 total)

### Durations
```scss
$transition-duration-fast     // 150ms
$transition-duration-normal   // 200ms
$transition-duration-slow     // 300ms
$transition-duration-slower   // 500ms
```scss

### Easing Functions
```scss
$transition-easing-in       // ease-in
$transition-easing-out      // ease-out
$transition-easing-in-out   // ease-in-out
$transition-easing-linear   // linear
```scss

---

## Z-Index Tokens (8 total)

### Layering Stack
```scss
$z-index-dropdown           // 1000
$z-index-modal              // 2000
$z-index-modal-overlay      // 1999
$z-index-popover            // 3000
$z-index-tooltip            // 4000
$z-index-fixed-nav          // 1050
$z-index-drawer             // 1040
$z-index-sticky             // 100
```scss

---

## Responsive Variants

**Mobile-first approach:**
```scss
// No suffix = mobile (default)
$spacing-24                 // 24px mobile

// Tablet and up
$spacing-24-tablet          // 32px at 768px+

// Desktop and up
$spacing-24-desktop         // 40px at 1024px+
```scss

---

## Usage Examples

### In SCSS/CSS
```scss
// Button styling
.button {
  background-color: $color-accent-primary;
  color: $color-text-primary;
  padding: $spacing-button-vertical $spacing-button-horizontal;
  border-radius: $border-radius-full;
  font-size: $typography-size-base;
  font-weight: $typography-weight-semibold;
  transition: background-color $transition-duration-normal $transition-easing-in-out;
  
  &:hover {
    background-color: $color-accent-primary-hover;
  }
  
  &:focus {
    outline: 2px solid $color-accent-primary-focus;
    outline-offset: 2px;
  }
}

// Form input styling
.input {
  background-color: $color-bg-input;
  border: $border-width-thin solid $color-border-input;
  color: $color-text-primary;
  padding: $spacing-input-padding;
  font-size: $typography-size-base;
  
  &:focus {
    border-color: $color-border-input-focus;
    box-shadow: 0 0 0 2px $color-accent-primary-focus;
  }
}
```scss

---

## Token Count Summary

| Category | Count | Status |
|---|---|---|
| Colors | 40 | ✅ Defined |
| Spacing | 20 | ✅ Defined |
| Typography | 25 | ✅ Defined |
| Shadows | 8 | ✅ Defined |
| Borders | 8 | ✅ Defined |
| Transitions | 8 | ✅ Defined |
| Z-Index | 8 | ✅ Defined |
| **TOTAL** | **116** | ✅ |

---

## Migration Path

**Phase 1C:** Create _tokens.scss with values  
**Phase 2:** Migrate CSS → SCSS, replace hardcoded values with tokens  
**Phase 3:** Add stylelint rules to enforce token usage

---
