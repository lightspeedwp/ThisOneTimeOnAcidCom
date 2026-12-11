# A1.2: Token Category Definitions
**Phase A, Schema Design — 1 hour (Complete field specifications for all 8 categories)**

---

## Overview

This document specifies the exact fields required for each of the 8 token categories in TOA's design system. These definitions will populate the JSON schema skeleton and ensure consistency across all tokens.

**Key Principle:** Each token category has required fields (must have) and optional fields (nice-to-have). All tokens must include required fields before validation passes.

---

## 1. Color Tokens (50+ tokens)

### Purpose
Define all 180+ color values across the design system, including brand primitives, semantic roles, state variants, and theme-specific overrides.

### Required Fields

| Field | Type | Description | Example | Notes |

|-------|------|-------------|---------|-------|

| **name** | string | Human-readable token name | "Primary Accent Pink" | Use title case, describe purpose not appearance |

| **slug** | string | Machine-readable identifier | "color-accent-pink" | Lowercase, kebab-case, must match CSS variable name |

| **value** | string | Hex/RGB/HSL color value | "#e94b8e" or "rgb(233, 75, 142)" | Support all CSS color formats |

| **rgb** | string | RGB representation (always required) | "233, 75, 142" | For WCAG contrast calculation |

| **category** | enum | Token group | "palette", "semantic", "state" | Primitive vs. semantic vs. state |

| **usage** | string | Intended usage context | "primary CTA color" | Describe what it's used for |

| **wcag_level** | enum | Compliance level | "AA" or "AAA" | Measured against white/black backgrounds |

### Optional Fields

| Field | Type | Description | Example |

|-------|------|-------------|---------|

| **light_theme_equivalent** | string | Link to light theme variant | "color-accent-pink-light" |

| **contrast_white** | number | Contrast ratio against white | 5.2 |

| **contrast_black** | number | Contrast ratio against black | 3.1 |

| **accessibility_notes** | string | A11y considerations | "Avoid using alone for status indication" |

| **deprecated** | boolean | Is this token deprecated? | false |

| **replaced_by** | string | If deprecated, what replaces it? | "color-accent-pink-v2" |

### Category Enum Values
- **palette** (Immutable brand primitives): deepest-dark, dark-purple, lighter-dark, warm-cream, warm-tan, warm-brown, accent-pink, accent-yellow, accent-purple
- **semantic** (Purpose-driven roles): text-primary, text-secondary, bg-primary, border-primary, status-success, etc.
- **state** (Interactive variants): hover, active, disabled, focus
- **custom** (Phase 3 exceptions): neon-glow, legacy-brand, third-party

### Validation Rules
```json
{
  "required": ["name", "slug", "value", "rgb", "category", "usage", "wcag_level"],
  "constraints": {
    "slug": { "pattern": "^color-[a-z0-9-]+$" },
    "wcag_level": { "enum": ["AA", "AAA", "none"] },
    "rgb": { "pattern": "^[0-9]{1,3}, [0-9]{1,3}, [0-9]{1,3}$" }
  }
}
```text

### Example Color Token (Complete)
```json
{
  "name": "Accent Pink",
  "slug": "color-accent-pink",
  "value": "#e94b8e",
  "rgb": "233, 75, 142",
  "category": "palette",
  "usage": "primary CTA color, alert highlights",
  "wcag_level": "AA",
  "contrast_white": 5.2,
  "contrast_black": 3.1,
  "light_theme_equivalent": "color-accent-pink-light",
  "accessibility_notes": "High saturation; use with text alternatives for color-only meaning"
}
```text

---

## 2. Spacing Tokens (20+ tokens)

### Purpose
Define consistent padding, margin, gap, and inset values across the design system using an 8px base unit scale.

### Required Fields

| Field | Type | Description | Example | Notes |

|-------|------|-------------|---------|-------|

| **name** | string | Human-readable name | "Medium Spacing" | Describe size relative (small, medium, large) |

| **slug** | string | Machine identifier | "spacing-md" | Must be lowercase, kebab-case |

| **value** | string | CSS value | "12px" or "0.75rem" | Support px or rem units (px primary) |

| **scale** | enum | Scale level | "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl" | Standard scale (multiples of 8px) |

| **px_value** | number | Pixel equivalent | 12 | For calculations and reference |

| **rem_value** | number | REM equivalent | 0.75 | Assuming 16px = 1rem |

| **usage** | string | Intended use case | "default padding, standard gap" | Describe typical usage |

### Optional Fields

| Field | Type | Description | Example |

|-------|------|-------------|---------|

| **min_use_cases** | array | Minimal use contexts | ["icon gap", "tight spacing"] |

| **common_use_cases** | array | Common use contexts | ["button padding", "card gap"] |

| **max_use_cases** | array | Maximum use contexts | ["page margin", "section gap"] |

| **deprecated** | boolean | Deprecated? | false |

### Validation Rules
```json
{
  "required": ["name", "slug", "value", "scale", "px_value", "usage"],
  "constraints": {
    "slug": { "pattern": "^spacing-[a-z0-9-]+$" },
    "scale": { "enum": ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"] },
    "value": { "pattern": "^[0-9]+(px|rem)$" },
    "px_value": { "multipleOf": 4 }  // 4px or 8px grid
  }
}
```text

### Example Spacing Token (Complete)
```json
{
  "name": "Medium Spacing",
  "slug": "spacing-md",
  "value": "12px",
  "scale": "md",
  "px_value": 12,
  "rem_value": 0.75,
  "usage": "default padding, standard gap between elements",
  "common_use_cases": ["button padding", "card internal spacing", "grid gap"],
  "deprecated": false
}
```text

---

## 3. Typography Tokens (15+ tokens)

### Purpose
Define font families, sizes, weights, line-height, and letter-spacing for consistent text rendering.

### Required Fields

| Field | Type | Description | Example | Notes |

|-------|------|-------------|---------|-------|

| **name** | string | Human-readable name | "Large Heading" | Describe the semantic use |

| **slug** | string | Machine identifier | "font-size-lg" | Category specific: font-size, font-weight, font-family, line-height |

| **category** | enum | Typography category | "size", "weight", "family", "line-height" | Separates different typography aspects |

| **value** | string | CSS value | "24px" or "700" | Appropriate to category |

| **px_value** | number | Pixel size (for size tokens) | 24 | For calculations |

| **rem_value** | number | REM size (for size tokens) | 1.5 | Assuming 16px = 1rem |

| **usage** | string | Typical use case | "subheadings, emphasis text" | Describe semantic role |

| **scale** | enum | Size scale (size tokens only) | "xs", "sm", "base", "lg", "xl", "2xl", "3xl" | Standard scale |

### Optional Fields (By Category)

**For Font-Size Tokens:**

| Field | Description | Example |

|-------|-------------|---------|

| **recommended_line_height** | Suggested line-height | 1.4 |

| **recommended_letter_spacing** | Suggested letter-spacing | 0 |

**For Font-Weight Tokens:**

| Field | Description | Example |

|-------|-------------|---------|

| **font_name** | Full CSS name | "Light", "Bold", etc. |

| **numeric_value** | Numeric weight | 700 |

**For Font-Family Tokens:**

| Field | Description | Example |

|-------|-------------|---------|

| **fallback_stack** | CSS font-stack | "Space Grotesk, sans-serif" |

| **google_font_url** | Google Font import | "https://fonts.google.com/specimen/Space+Grotesk" |

| **use_cases** | When to use this family | ["headings", "body"] |

### Validation Rules
```json
{
  "required": ["name", "slug", "category", "value", "usage"],
  "constraints": {
    "slug": { "pattern": "^font-[a-z-]+-[a-z0-9-]+$" },
    "category": { "enum": ["size", "weight", "family", "line-height"] }
  },
  "conditionalRequired": {
    "size_tokens": ["px_value", "rem_value", "scale"],
    "weight_tokens": ["numeric_value"],
    "family_tokens": ["fallback_stack"]
  }
}
```text

### Example Typography Tokens (Complete)

**Font Size:**
```json
{
  "name": "Large Heading",
  "slug": "font-size-lg",
  "category": "size",
  "value": "24px",
  "px_value": 24,
  "rem_value": 1.5,
  "scale": "lg",
  "usage": "subheadings, section titles",
  "recommended_line_height": 1.4,
  "recommended_letter_spacing": 0
}
```text

**Font Weight:**
```json
{
  "name": "Bold",
  "slug": "font-weight-bold",
  "category": "weight",
  "value": "700",
  "numeric_value": 700,
  "usage": "emphasis, strong text, headings"
}
```text

**Font Family:**
```json
{
  "name": "Heading Font",
  "slug": "font-family-heading",
  "category": "family",
  "value": "Space Grotesk",
  "fallback_stack": "Space Grotesk, sans-serif",
  "google_font_url": "https://fonts.google.com/specimen/Space+Grotesk",
  "usage": "headings, display text",
  "use_cases": ["h1", "h2", "h3", "h4", "section-title"]
}
```text

---

## 4. Shadow Tokens (8+ tokens)

### Purpose
Define elevation levels and shadow effects for depth and hierarchy.

### Required Fields

| Field | Type | Description | Example | Notes |

|-------|------|-------------|---------|-------|

| **name** | string | Human-readable name | "Medium Shadow" | Describe elevation |

| **slug** | string | Machine identifier | "shadow-md" | Lowercase, kebab-case |

| **value** | string | CSS box-shadow value | "0 4px 8px rgba(0,0,0,0.15)" | Full CSS box-shadow syntax |

| **elevation_level** | number | Elevation 0-5 | 2 | For hierarchy (0=no shadow, 5=max) |

| **usage** | string | Typical use case | "card shadows, raised containers" | Describe when to use |

| **light_theme_equivalent** | string | Light theme variant | "shadow-md-light" | May differ from dark |

### Optional Fields

| Field | Type | Description | Example |

|-------|------|-------------|---------|

| **blur_radius** | number | Blur distance in px | 8 |

| **spread_radius** | number | Spread distance in px | 0 |

| **opacity** | number | Shadow opacity (0-1) | 0.15 |

| **use_cases** | array | Common applications | ["card", "dropdown", "tooltip"] |

### Validation Rules
```json
{
  "required": ["name", "slug", "value", "elevation_level", "usage"],
  "constraints": {
    "slug": { "pattern": "^shadow-[a-z0-9-]+$" },
    "elevation_level": { "minimum": 0, "maximum": 5 }
  }
}
```text

### Example Shadow Token (Complete)
```json
{
  "name": "Medium Shadow",
  "slug": "shadow-md",
  "value": "0 4px 8px rgba(0,0,0,0.15)",
  "elevation_level": 2,
  "blur_radius": 8,
  "spread_radius": 0,
  "opacity": 0.15,
  "usage": "card shadows, raised containers",
  "use_cases": ["card", "modal-backdrop", "floating-action"],
  "light_theme_equivalent": "shadow-md-light"
}
```text

---

## 5. Border Tokens (5+ tokens)

### Purpose
Define border-radius and border-width values for consistency.

### Required Fields

| Field | Type | Description | Example | Notes |

|-------|------|-------------|---------|-------|

| **name** | string | Human-readable name | "Medium Border Radius" | Describe the size/style |

| **slug** | string | Machine identifier | "border-radius-md" | Type-specific: radius or width |

| **type** | enum | Border aspect | "radius" or "width" | Categorizes the border token |

| **value** | string | CSS value | "8px" or "2px" | Support px units |

| **px_value** | number | Pixel value | 8 or 2 | For calculations |

| **usage** | string | Typical use case | "card corners, button radius" | Describe when to use |

### Optional Fields (By Type)

**For Radius Tokens:**

| Field | Description | Example |

|-------|-------------|---------|

| **roundness** | Enum for roundness | "subtle", "moderate", "rounded", "full-circle" |

**For Width Tokens:**

| Field | Description | Example |

|-------|-------------|---------|

| **stroke_weight** | Enum for weight | "thin", "base", "thick" |

| **use_cases** | Common applications | ["focus-ring", "divider", "input-border"] |

### Validation Rules
```json
{
  "required": ["name", "slug", "type", "value", "usage"],
  "constraints": {
    "slug": { "pattern": "^border-(radius|width)-[a-z0-9-]+$" },
    "type": { "enum": ["radius", "width"] }
  }
}
```text

### Example Border Tokens (Complete)

**Border Radius:**
```json
{
  "name": "Medium Border Radius",
  "slug": "border-radius-md",
  "type": "radius",
  "value": "8px",
  "px_value": 8,
  "roundness": "moderate",
  "usage": "card corners, button radius, container corners"
}
```text

**Border Width:**
```json
{
  "name": "Base Border Width",
  "slug": "border-width-base",
  "type": "width",
  "value": "2px",
  "px_value": 2,
  "stroke_weight": "base",
  "usage": "standard borders, dividers, input borders",
  "use_cases": ["focus-ring", "divider", "input-border", "card-border"]
}
```text

---

## 6. Z-Index Tokens (10+ tokens)

### Purpose
Define stacking layers for consistent element layering and DOM hierarchy.

### Required Fields

| Field | Type | Description | Example | Notes |

|-------|------|-------------|---------|-------|

| **name** | string | Human-readable name | "Modal Layer" | Describe the stacking context |

| **slug** | string | Machine identifier | "z-index-modal" | Lowercase, kebab-case |

| **value** | number | Stacking value | 1000 | Integer, increasing with hierarchy |

| **layer** | enum | Stacking layer | "base", "raised", "floating", "modal", "tooltip", "notification" | Standard layer categories |

| **usage** | string | Typical use case | "modal dialogs, full-screen overlays" | Describe when to use |

| **context** | string | DOM context | "modal overlay, full-screen dialog" | Explain stacking behavior |

### Optional Fields

| Field | Type | Description | Example |

|-------|------|-------------|---------|

| **blocks_interaction_below** | boolean | Blocks interaction below? | true |

| **blocks_scroll** | boolean | Blocks scrolling? | true |

| **needs_backdrop** | boolean | Needs semi-transparent backdrop? | true |

### Validation Rules
```json
{
  "required": ["name", "slug", "value", "layer", "usage"],
  "constraints": {
    "slug": { "pattern": "^z-index-[a-z0-9-]+$" },
    "value": { "type": "integer", "minimum": 1 },
    "layer": { "enum": ["base", "raised", "floating", "modal", "tooltip", "notification"] }
  },
  "ordering": "Values must be strictly increasing (1 < 10 < 100 < 1000 < 1100 < 1200)"
}
```text

### Example Z-Index Token (Complete)
```json
{
  "name": "Modal Layer",
  "slug": "z-index-modal",
  "value": 1000,
  "layer": "modal",
  "usage": "modal dialogs, full-screen overlays, blocking interactions",
  "context": "modal overlay covering entire viewport",
  "blocks_interaction_below": true,
  "blocks_scroll": true,
  "needs_backdrop": true
}
```text

---

## 7. Transition/Animation Tokens (5+ tokens)

### Purpose
Define animation durations for consistent motion and interaction timing.

### Required Fields

| Field | Type | Description | Example | Notes |

|-------|------|-------------|---------|-------|

| **name** | string | Human-readable name | "Fast Transition" | Describe speed |

| **slug** | string | Machine identifier | "transition-fast" | Lowercase, kebab-case |

| **value** | string | CSS duration | "200ms" | Milliseconds |

| **ms_value** | number | Milliseconds | 200 | For calculations |

| **speed** | enum | Speed category | "fast", "base", "slow", "slower" | Standard speed scale |

| **usage** | string | Typical use case | "hover effects, quick feedback" | Describe when to use |

| **acceptable_uses** | array | Recommended use cases | ["hover-state", "opacity-change", "small-movement"] | What this duration works for |

### Optional Fields

| Field | Type | Description | Example |

|-------|------|-------------|---------|

| **recommended_easing** | string | Suggested easing function | "ease-out" |

| **wcag_prefers_reduced_motion** | boolean | Respect prefers-reduced-motion? | true |

### Validation Rules
```json
{
  "required": ["name", "slug", "value", "ms_value", "speed", "usage"],
  "constraints": {
    "slug": { "pattern": "^transition-[a-z0-9-]+$" },
    "value": { "pattern": "^[0-9]+(ms|s)$" },
    "ms_value": { "minimum": 100, "maximum": 2000 },
    "speed": { "enum": ["fast", "base", "slow", "slower"] }
  }
}
```text

### Example Transition Token (Complete)
```json
{
  "name": "Fast Transition",
  "slug": "transition-fast",
  "value": "200ms",
  "ms_value": 200,
  "speed": "fast",
  "usage": "quick hover effects, immediate feedback animations",
  "acceptable_uses": ["hover-state-change", "opacity-fade", "small-property-change"],
  "recommended_easing": "ease-out",
  "wcag_prefers_reduced_motion": true
}
```text

---

## 8. Easing Tokens (4+ tokens)

### Purpose
Define timing functions for consistent animation feel across the design system.

### Required Fields

| Field | Type | Description | Example | Notes |

|-------|------|-------------|---------|-------|

| **name** | string | Human-readable name | "Ease Out" | Describe the motion curve |

| **slug** | string | Machine identifier | "easing-ease-out" | Lowercase, kebab-case |

| **value** | string | CSS timing function | "cubic-bezier(0, 0, 0.58, 1)" | Valid CSS function |

| **category** | enum | Easing category | "linear", "ease-in", "ease-out", "ease-in-out" | Standard easing types |

| **usage** | string | Typical use case | "exit animations, fade outs" | Describe when to use |

| **motion_feel** | string | Motion characteristics | "fast start, slow finish" | How the animation feels |

### Optional Fields

| Field | Type | Description | Example |

|-------|------|-------------|---------|

| **recommended_duration** | string | Suggested duration | "transition-base" |

| **motion_principle** | string | Animation principle | "material-design" or "web-standard" |

### Validation Rules
```json
{
  "required": ["name", "slug", "value", "category", "usage"],
  "constraints": {
    "slug": { "pattern": "^easing-[a-z0-9-]+$" },
    "value": { "pattern": "^(linear|ease-(in|out)|cubic-bezier\\([^)]+\\))$" },
    "category": { "enum": ["linear", "ease-in", "ease-out", "ease-in-out"] }
  }
}
```text

### Example Easing Token (Complete)
```json
{
  "name": "Ease Out",
  "slug": "easing-ease-out",
  "value": "cubic-bezier(0, 0, 0.58, 1)",
  "category": "ease-out",
  "usage": "exit animations, fade outs, elements leaving viewport",
  "motion_feel": "fast start, slow finish - appears to decelerate",
  "recommended_duration": "transition-base",
  "motion_principle": "web-standard"
}
```text

---

## Implementation Checklist (A1.2)

### For Each Category:
- [ ] **Define all required fields** in JSON schema (colorToken, spacingToken, etc.)
- [ ] **Add validation rules** (regex patterns, enums, constraints)
- [ ] **Create 2-3 complete examples** per category
- [ ] **Document optional fields** (nice-to-have, used for context)
- [ ] **Specify field constraints** (min/max, pattern matching, enum values)
- [ ] **Add conditional requirements** (e.g., size tokens require px_value)
- [ ] **Link to actual tokens** from DESIGN-TOKEN-INVENTORY.md

### Schema Updates:
- [ ] Update `src/schemas/design-tokens.schema.json` with all category definitions
- [ ] Add conditional validation (colorToken, spacingToken, typographyToken, etc.)
- [ ] Validate schema against 180+ actual tokens

### Documentation Updates:
- [ ] Add field specification tables to this document
- [ ] Add validation rules (JSON schema format)
- [ ] Add 1-2 complete token examples per category
- [ ] Document exceptions and edge cases

---

## Success Criteria (A1.2 Complete)

- ✅ All 8 categories have complete field specifications
- ✅ Every required field documented with type, description, example
- ✅ Validation rules clearly specified for each category
- ✅ At least 2 complete token examples per category
- ✅ Schema skeleton updated with all category definitions
- ✅ 180+ actual tokens can validate against schema
- ✅ Ready for A1.3: Derived Values & Relationships

---

## Next: A1.3 Derived Values & Relationships

Once token categories are locked, next phase will cover:
- Hover/focus variant linking
- Opacity variant relationships (Phase 2)
- Light/dark theme token pairs
- Token inheritance and reference rules

**This document is WORK IN PROGRESS. Complete fields above, validate against DESIGN-TOKEN-INVENTORY.md, then move to A1.3.**
