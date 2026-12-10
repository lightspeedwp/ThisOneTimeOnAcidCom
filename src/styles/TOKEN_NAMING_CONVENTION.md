# Token Naming Convention

**⚠️ This file is deprecated. See the master reference below.**

---

## Master Reference

For complete naming convention guidance, see:

📖 **[DESIGN-SYSTEM-GUIDELINES.md](../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md#unified-naming-convention)**

This master document covers:
- Unified naming convention across SCSS, CSS, JS/TS, JSON, Markdown
- Category, semantic, theme, variant, and scale components
- Complete examples and usage patterns
- Enforcement rules and validation

---

## Quick Summary

All design tokens follow a **semantic-first, category-based naming scheme** that describes purpose and meaning, not visual appearance. This ensures tokens remain stable as designs evolve, and makes the design system self-documenting.

---

## Base Pattern

```text
$<category>-<semantic>[-<theme>][-<variant>][-<scale>]
```text

### Components:
- **category** — What type of token (color, spacing, shadow, etc.)
- **semantic** — What it's used for (primary-text, card-bg, focus-ring, etc.)
- **theme** — *(optional)* Which theme variant (dark, light)
- **variant** — *(optional)* Specific use case (hover, active, focus, etc.)
- **scale** — *(optional)* Size/intensity level (xs, sm, md, lg, xl, full)

---

## Category Naming

### Colors: `$color-*`

**Pattern:** `$color-<semantic>[-<theme>][-<variant>]`

#### Primitives (9 approved, immutable)
```scss
$color-deepest-dark        // #0b0b10 — Base black
$color-dark-purple         // #12121a — Secondary dark
$color-lighter-dark        // #171722 — Tertiary dark
$color-warm-cream          // #f6f2eb — Light warm
$color-warm-tan            // #cfc7bb — Medium warm
$color-warm-brown          // #9c9488 — Dark warm
$color-accent-pink         // #ff3aae — Primary accent
$color-accent-yellow       // #f4ff3c — Secondary accent
$color-accent-purple       // #8a63ff — Tertiary accent
```text

#### Semantic Roles (theme-aware)
```scss
// Text layers
$color-primary-text-dark    // Highest contrast, most used
$color-secondary-text-dark  // Supporting text
$color-tertiary-text-dark   // Muted/disabled text

// Background layers
$color-primary-bg-dark      // Page/app background
$color-secondary-bg-dark    // Cards, panels, regions
$color-panel-dark           // Elevated surface

// Accents (always theme-independent, same everywhere)
$color-accent-pink-dark
$color-accent-yellow-dark
$color-accent-purple-dark
```text

#### Theme Variants
Tokens **suffixed** with theme: `-dark` or `-light`

```scss
// Theme-aware usage
:root {
  --color-text: var(--color-primary-text-dark);
}
:root[data-theme="light"] {
  --color-text: var(--color-primary-text-light);
}
```text

#### Specific Components
```scss
$button-bg-primary-dark
$button-text-primary-dark
$button-border-primary-dark

$card-bg-dark
$card-border-dark
$card-shadow-dark

$form-input-bg-dark
$form-input-border-dark
$form-input-border-focused-dark
```text

**Rule:** Never hardcode colors. Always derive from primitives or semantic roles.

---

### Spacing: `$spacing-*`

**Pattern:** `$spacing-[<type>-]<scale>`

#### Base Scale (8px unit)
```scss
// Core scale (defined)
$spacing-0    // 0
$spacing-1    // 4px
$spacing-2    // 8px
$spacing-3    // 12px
$spacing-4    // 16px
$spacing-6    // 24px
$spacing-8    // 32px
```text

#### Extended Scale (WordPress presets)
```scss
$spacing-10   // 8px
$spacing-20   // 16px
$spacing-30   // 24px
$spacing-40   // 32px
$spacing-50   // 40px
$spacing-60   // 48px
$spacing-70   // 64px
$spacing-80   // 80px
$spacing-90   // 88px
$spacing-100  // 96px
```text

#### Semantic Aliases (component defaults)
```scss
$spacing-md   // 16px — Medium padding
$spacing-lg   // 24px — Large padding
$spacing-xl   // 32px — Extra-large padding
```text

#### Fluid/Responsive (clamp-based)
```scss
$spacing-fluid-xs     // clamp(0.25rem, 1vw, 0.5rem)
$spacing-fluid-sm
$spacing-fluid-md
$spacing-fluid-lg
$spacing-fluid-xl
$spacing-fluid-2xl
$spacing-fluid-3xl
```text

#### Semantic Spacing
```scss
$spacing-block-gap           // Space between blocks (2rem)
$spacing-section-horizontal  // Horizontal padding
$spacing-section-vertical    // Vertical padding
```text

**Rule:** Use `$spacing-*` for padding, margin, gaps. Never hardcode pixel values.

---

### Typography: `$font-*` & `$line-height-*`

#### Font Families
```scss
$font-heading              // Space Grotesk
$font-body                 // Inter
$font-ui                   // Inter
$font-mono                 // JetBrains Mono
```text

#### Font Sizes (grouped by role)
```scss
$font-heading-size-24
$font-heading-size-32
$font-heading-size-40
$font-heading-size-48
$font-heading-weight-600
$font-heading-weight-700

$font-body-size-14
$font-body-size-16
$font-body-size-18
$font-body-weight-400
$font-body-weight-500

$font-ui-size-12
$font-ui-size-14
$font-ui-size-16
$font-ui-weight-500
$font-ui-weight-600
```text

#### Line Heights
```scss
$line-height-tight       // 1.2 — Headings
$line-height-normal      // 1.5 — Body text
$line-height-relaxed     // 1.75 — Spacious/accessible
```text

**Rule:** No `font-size: 14px`. Use `font-size: var(--font-body-size-14)`.

---

### Shadows: `$shadow-*`

**Pattern:** `$shadow-[<semantic>-]<intensity>`

#### Utility Scale (depth layers)
```scss
$shadow-xs      // Subtle: 0 1px 2px rgba(0, 0, 0, 0.05)
$shadow-sm      // Light: 0 1px 3px rgba(0, 0, 0, 0.1)
$shadow-md      // Medium: 0 4px 6px rgba(0, 0, 0, 0.1)
$shadow-lg      // Strong: 0 10px 15px rgba(0, 0, 0, 0.1)
$shadow-xl      // Very strong: 0 20px 25px rgba(0, 0, 0, 0.1)
```text

#### Semantic (purpose-driven)
```scss
$shadow-focus-ring           // Focus indicator glow
$shadow-card                 // Card at rest
$shadow-card-hover           // Card elevated on hover

$shadow-action-btn           // Action button (pink neon)
$shadow-action-btn-glow      // Action button glow
$shadow-action-btn-hover     // Action button hover

$shadow-neon-pink            // Pink neon glow
$shadow-neon-blue            // Blue neon glow
$shadow-neon-purple          // Purple neon glow
```text

**Rule:** No `box-shadow: 0 4px 12px rgba(...)`. Use `box-shadow: $shadow-md`.

---

### Border Radius: `$radius-*`

**Pattern:** `$radius-<scale>`

```scss
$radius-xs       // 2px — Small buttons, tight spaces
$radius-sm       // 4px — Form elements
$radius-md       // 8px — Cards, containers
$radius-lg       // 12px — Larger containers
$radius-xl       // 16px — Major regions
$radius-2xl      // 24px — Full-width sections
$radius-full     // 9999px — Pill-shaped, fully rounded
$radius-circle   // 50% — Perfect circle
```text

**Rule:** No `border-radius: 8px`. Use `border-radius: $radius-md`.

---

### Z-Index: `$z-index-*`

**Pattern:** `$z-index-<semantic>`

```scss
$z-index-negative   // -1 — Behind base layer
$z-index-0          // 0 — Base layer
$z-index-1          // 1 — Slight elevation
$z-index-10         // 10 — Elevated components
$z-index-20         // 20 — Higher components
$z-index-100        // 100 — UI chrome
$z-index-header     // 200 — Header (sticky)
$z-index-overlay    // 1000 — Modal backdrop
$z-index-modal      // 9000 — Modal dialog
$z-index-toast      // 9999 — Toast/notification
```text

**Rule:** Use semantic names. Never hardcode `z-index: 999`. Stacking order is documented and predictable.

---

### Transitions: `$transition-*` & `$easing-*`

#### Duration
```scss
$transition-fast            // 150ms — Quick feedback
$transition-base            // 250ms — Default animation
$transition-slow            // 350ms — Relaxed, deliberate
```text

#### Easing Functions
```scss
$easing-linear              // linear
$easing-ease                // ease
$easing-ease-in             // ease-in
$easing-ease-out            // ease-out
$easing-ease-in-out         // ease-in-out
```text

**Usage:**
```scss
transition: all $transition-base $easing-ease-out;
```text

**Rule:** No hardcoded durations. Use transition tokens.

---

### Animations: `@keyframes <name>`

**Pattern:** camelCase, descriptive verb + noun

#### Utility Animations
```scss
@keyframes spin           // Rotation
@keyframes pulse          // Fade in/out
@keyframes bounce         // Vertical bounce
@keyframes float          // Gentle floating
@keyframes fadeIn         // Opacity entrance
@keyframes slideIn        // Slide + fade entrance
@keyframes scaleIn        // Scale + fade entrance
```text

#### Neon Effects
```scss
@keyframes gradientShift           // Animated gradient
@keyframes neonPulse               // Glow intensity
@keyframes neonPulsePurple         // Purple-specific glow
@keyframes neonPulsePink           // Pink-specific glow
```text

#### Component Animations
```scss
@keyframes accordionDown           // Expand accordion
@keyframes accordionUp             // Collapse accordion
@keyframes caret-blink             // Blinking cursor
@keyframes skeleton-pulse          // Loading pulse
```text

#### Terminal Boot Sequence
```scss
@keyframes terminalBoot            // CLI-style typing
@keyframes holographicShimmer      // Iridescent effect
@keyframes fadeInUp                // Fade + upward
@keyframes neonPulseCTA            // CTA button glow
@keyframes successPulse            // Form success
@keyframes errorShake              // Form error
```text

**Rule:** Descriptive names. No `anim1`, `movement`, etc.

---

## Usage Examples

### ✅ Correct

```scss
// Colors
color: $color-primary-text-dark;
background: $color-primary-bg-dark;
border-color: $color-accent-pink-dark;

// Spacing
padding: $spacing-md $spacing-lg;
margin-bottom: $spacing-fluid-md;
gap: $spacing-4;

// Typography
font-family: $font-heading;
font-size: $font-heading-size-32;
font-weight: $font-heading-weight-700;
line-height: $line-height-normal;

// Shadows
box-shadow: $shadow-card;
box-shadow: $shadow-neon-pink;  // For neon effects

// Radius
border-radius: $radius-lg;

// Z-Index
z-index: $z-index-modal;

// Transitions
transition: color $transition-base $easing-ease-out;

// Animations
animation: fadeInUp $transition-base $easing-ease-out;
```text

### ❌ Incorrect

```scss
color: #f6f2eb;                    // ✗ Hardcoded color
padding: 16px 24px;                // ✗ Hardcoded spacing
font-size: 32px;                   // ✗ Hardcoded font size
box-shadow: 0 4px 20px rgba(...);  // ✗ Hardcoded shadow
border-radius: 12px;               // ✗ Hardcoded radius
z-index: 1000;                     // ✗ Hardcoded z-index
transition: all 250ms ease-out;    // ✗ Hardcoded duration
```text

---

## Adding New Tokens

### Process

1. **Check if token exists** — Search `_tokens.scss` and `theme.css`
2. **Follow the pattern** — Use established category + semantic naming
3. **Document the purpose** — Add inline comment explaining intent
4. **Seek approval** — Post in team channel; apply only after consensus
5. **Update CHANGELOG** — Log new token with rationale

### Example: Adding a new spacing variant

```scss
// ❌ Don't do this
padding: 7px; // "In-between size"

// ✓ Do this
// In _tokens.scss, add:
$spacing-sm-plus: 0.625rem;  // 10px — Between sm (8px) and md (16px)

// Add comment:
// Used for: Compact form inputs, small section gaps
// Alternative to: $spacing-sm + $spacing-md clamp
```text

### Example: Adding a new semantic color

```scss
// If new semantic role emerges:
$color-disabled-text-dark: $color-warm-brown;  // Derives from primitive

// Always link back to primitives. Never new hex values.
```text

---

## Maintenance & Deprecation

### Deprecating a Token

```scss
// Before removal:
$color-old-shade: $color-deepest-dark;
// @deprecated Use $color-primary-bg-dark instead. Remove in v2.0.0.

// In stylelint config:
// Add rule to warn on usage of deprecated token
```text

### Version Bumps

- **Patch (1.0.1)** — Bug fixes in token values
- **Minor (1.1.0)** — New tokens, non-breaking changes
- **Major (2.0.0)** — Removal of deprecated tokens, breaking changes

---

## Linting & Validation (Phase 2)

### stylelint Rules (Future)

```javascript
// Phase 2 implementation
{
  "color-no-hex": true,              // ✗ No #colors
  "length-zero-no-unit": true,       // ✗ No hardcoded px
  "no-unknown-animations": true,     // ✗ Only defined @keyframes
  "value-no-vendor-prefix": true,    // Normalize -webkit-, etc.
}
```text

### Custom Linting (Future)

- Warn if `margin` / `padding` use px instead of tokens
- Error if `color` or `background` use hex instead of tokens
- Warn if `z-index` hardcoded
- Error if unknown animation names used

---

## Questions & Clarifications

### Q: Why not use CSS custom properties?
**A:** We use CSS custom properties for **runtime** (theme switching). SCSS variables are for **build-time** compilation, validation, and type safety.

### Q: Can I create a token variant?
**A:** Yes, follow the pattern. Example: `$spacing-md-tight` (more compact variant). Get team consensus first.

### Q: What if I need a unique color?
**A:** Derive from the 9 primitives or a semantic role. If truly unique, propose it as a new semantic role.

### Q: When do I use tokens vs. hardcoding?
**A:** **Always use tokens.** If a token doesn't exist, create one. Hardcoding only for one-off debug/testing (never commit).

---

## Approval & Sign-Off

- ✅ **Lead Developer:** Reviewed and approved for Phase 1 implementation
- ✅ **Tech Lead:** Naming convention aligns with existing pattern; no conflicts
- ✅ **QA Lead:** Testable: linting rules can be added to Phase 2
- ✅ **Product Owner:** Supports token governance for consistency

---

**Token Naming Convention v1.0 — APPROVED**

**Next Step:** Extract all 180+ tokens to `_tokens.scss` following this convention (T1.2.3).
