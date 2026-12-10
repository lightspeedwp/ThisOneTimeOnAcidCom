# Design Token Validation Schema Architecture

**Research Date:** 2026-12-10  
**Status:** ✅ Research Complete  
**Researcher Focus:** JSON schema design for TOA's 116-token design system validation framework

---

## How Does WordPress/Gutenberg Define Design Tokens in theme.json?

### Takeaway

WordPress/Gutenberg organizes design tokens in `theme.json` using a hierarchical settings + presets architecture within JSON Schema Draft 7. Each preset has three essential properties: `name` (human-readable), `slug` (kebab-case identifier), and `value` (actual CSS value), which automatically generates custom properties in the pattern `--wp--preset--{category}--{slug}`.

### Cited Findings

- **Preset structure pattern:** Presets require three fields: `name` (translatable string), `slug` (unique identifier), and `value` (CSS value) — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Custom property generation:** WordPress auto-generates CSS custom properties from preset slugs using pattern `--wp--preset--{category}--{slug}`, e.g., `--wp--preset--color--charcoal-1` from color preset with slug `charcoal-1` — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Token categories in WordPress:** Supports color, border (radius, width), spacing, typography (family, size, weight, line-height), shadow, gradient, duotone — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Settings layer:** Separates token definitions (presets) from UI capability controls (settings), e.g., `settings.color.background: boolean` enables/disables background color picker — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Reference pattern for token linking:** Supports `ref` property to reference another property, e.g., `styles.color.text` to link to predefined token value — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Validation framework:** Uses JSON Schema Draft 7 with `oneOf` patterns for format alternatives (boolean or array for settings) and `additionalProperties: false` to prevent unknown fields — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)

### Inferences

- WordPress separates *capability controls* (settings that enable UI tools) from *token values* (presets), allowing granular permission over which design decisions are exposed to block editor users.
- The slug-based custom property generation creates a deterministic naming contract: developers can rely on `--wp--preset--color--{slug}` existing in CSS once a preset is defined.
- The `ref` pattern indicates WordPress recognizes token *relationships* and dependencies — a single token can reference another, reducing duplication.
- Slug uniqueness is enforced at validation time, preventing accidental token name collisions.

### Gaps

- WordPress documentation does not explicitly detail conflict resolution when two presets have identical slug values in the same category.
- No clear guidance found on how WordPress validates slug naming conventions (e.g., enforcing kebab-case, character restrictions).
- Unclear whether WordPress allows conditional slug validation (e.g., different rules for different categories).

---

## What Validation Mechanisms Does WordPress Use?

### Takeaway

WordPress employs JSON Schema Draft 7 with declarative constraint rules: `type` checking (string, number, array), `pattern` regex for format validation, `enum` for allowed values, `additionalProperties: false` for strict field enforcement, and `uniqueItems: true` for preset arrays to prevent duplicates.

### Cited Findings

- **Schema version:** WordPress uses JSON Schema Draft 7 (`"$schema": "http://json-schema.org/draft-07/schema#"`) for theme.json validation — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Type checking:** Each property enforces type constraints, e.g., `"type": "string"` for name, `"type": "object"` for nested structures — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Format validation with pattern:** Border radius presets use `"size": {"type": "string"}` with implicit CSS format expectation, allowing `"10px"`, `"1rem"`, `"0.5em"` — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Enum constraints:** Settings like `backgroundClip` use `enum: ["text", "padding-box", "border-box", "content-box"]` to restrict valid values — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Strict object validation:** `additionalProperties: false` throughout schema prevents unknown fields, forcing explicit property definitions — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Array uniqueness:** `uniqueItems: true` on preset arrays ensures no duplicate preset slugs (enforced by JSON Schema validation) — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Conditional validation:** Uses `oneOf` to allow multiple formats, e.g., `backgroundClip: oneOf [boolean, array of strings]` for flexible capability enabling — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)

### Inferences

- WordPress does NOT use regex pattern validation for slug names themselves — it relies on the preset structure (name, slug, value) to define tokens, leaving slug enforcement to application code.
- JSON Schema Draft 7's `additionalProperties: false` creates a "schema contract" — any unknown property causes validation failure, preventing accidental misconfigurations.
- The use of `uniqueItems: true` on preset arrays suggests WordPress expects validation tooling to catch duplicate slugs before they cause conflicts.
- WordPress does not implement semantic validation (e.g., "does this color meet WCAG AA contrast?") — it validates structure only. Semantic validation would require custom validators.

### Gaps

- No found documentation explaining whether WordPress employs custom validation beyond JSON Schema (e.g., WCAG compliance checks, color format validation).
- Unclear how WordPress handles validation errors at runtime — does it fail silently, log warnings, or block theme initialization?
- No found specification for error messages or feedback when validation fails.

---

## What Can TOA Adopt From WordPress vs. Customize?

### Takeaway

TOA should adopt WordPress's preset structure pattern (name/slug/value triplet), schema-based validation approach (JSON Schema Draft 7), and strict field enforcement (additionalProperties: false), but customize it for TOA's semantic naming convention, WCAG compliance requirements, exception workflows, and RGB format specifications.

### Cited Findings

- **Adoptable: Preset structure triplet** — WordPress's `{name, slug, value}` pattern is universally applicable and reduces metadata overhead compared to storing name/slug/value/description/wcag separately — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Adoptable: JSON Schema Draft 7 as validation framework** — Mature specification with broad tooling support (ajv, jsonschema, etc.) — [https://json-schema.org/understanding-json-schema/](https://json-schema.org/understanding-json-schema/)
- **Adoptable: Category-based organization** — WordPress's category hierarchy (color, spacing, typography, etc.) mirrors TOA's 8-category structure — comparison with [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md)
- **Customizable: Slug naming rules** — WordPress does NOT enforce naming convention via schema; TOA can add pattern validation for `{category}-{semantic}[-{theme}][-{variant}][-{scale}]` using regex patterns — based on [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)
- **Customizable: WCAG compliance metadata** — WordPress doesn't track WCAG AA/AAA compliance; TOA can extend preset schema with optional `wcagRating: "AA" | "AAA"` and `contrastRatio: 4.5` fields — based on [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md) which includes WCAG AA notes for all colors
- **Customizable: RGB format support** — TOA's remediation strategy (Phase 2) requires RGB with opacity: `rgb(245 241 232 / 25%)`. WordPress schema is agnostic to format; TOA's value validation should permit RGB, hex, HSL, and variable references — based on [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)
- **Customizable: Exception handling layer** — WordPress doesn't model exceptions/escapes; TOA should add `exception?: {approved: boolean, reason: string, approver: string, approvedAt: ISO8601}` optional field to allow approved-but-external values — based on exception patterns in [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) (Phase 3: decorative colors, neon glows)

### Inferences

- WordPress's genericity is intentional — the schema is designed to work for *any* WordPress theme. TOA can be more prescriptive about naming, format, and semantic validation.
- TOA's remediation phases (hex → tokens, RGB opacity → tokens, exceptions → tokens) suggest the schema should evolve with the codebase; designing for extensibility now will ease future phases.
- WordPress's separation of settings (capabilities) from presets (values) is unnecessary for TOA's use case, which is a design system, not a theme builder UI. TOA can flatten the structure.

### Gaps

- No found example of a design system that successfully extends WordPress's schema with WCAG compliance metadata and semantic naming constraints.

---

## What Should TOA's JSON Schema Include?

### Takeaway

TOA's schema should define three layers: **(1) token metadata** (category, semantic, theme, variant, scale), **(2) value constraints** (format, units, allowed patterns), and **(3) governance fields** (WCAG rating, exception approval, documentation links).

### Cited Findings

- **Layer 1 — Token Structure (required fields):**
  - `category: enum ["color", "spacing", "font", "shadow", "border", "z-index", "transition", "easing"]` — from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Section "Category (Required)"
  - `slug: string` matching pattern `/^[a-z0-9]+-[a-z0-9-]*$/` (kebab-case) — required, unique per category, used to generate CSS custom property names — based on WordPress pattern and TOA's naming convention
  - `name: string` (human-readable, translatable) — from WordPress preset pattern and [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)
  - `value: string | number` (CSS value) — from WordPress preset pattern
  - `semantic: enum ["primary", "secondary", "tertiary", "accent", "status", "border", "bg", "text"]` — optional, from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Section "Semantic (Required)"
  - `theme: enum ["dark", "light"]` — optional, from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Section "Theme (Optional)"
  - `variant: enum ["hover", "active", "disabled", "focus"]` — optional, from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Section "Variant (Optional)"
  - `scale: enum ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "0", "1", "2", "3", "4", "5"]` — optional, from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Section "Scale (Optional)"

- **Layer 2 — Value Constraints (format validation):**
  - For colors: `value` must match one of: hex (`#abc`, `#abcdef`), RGB (`rgb(1 2 3)`, `rgb(1 2 3 / 25%)`), HSL, or CSS variable reference (`var(--color-*)`)
  - For spacing: `value` must match units: `px`, `rem`, `em`, or bare number (interpreted as px)
  - For typography (font-size): `value` must be number + unit (`px`, `rem`, `em`, `%`)
  - For z-index: `value` must be non-negative integer
  - For shadows/borders/transitions: value is free-form string (CSS property value)
  - Format validation should use `pattern` or `oneOf` with regex patterns

- **Layer 3 — Governance Fields (optional but recommended):**
  - For colors: `wcagRating: enum ["AA", "AAA"]` and `contrastRatio: number` (e.g., 4.5) — from [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md) which lists WCAG AA ratings for all colors
  - `exception?: {approved: boolean, reason: string, approver: string, approvedAt: ISO8601}` — optional field allowing exceptions with audit trail — based on Phase 3 exception patterns in [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)
  - `documentation?: {description: string, usage: string, relatedTokens: string[]}` — optional, for documenting purpose and relationships

### Inferences

- Semantic, theme, variant, and scale should be optional in the schema, but validation rules should enforce combinations (e.g., "accent" semantic requires a color category).
- Value format validation is category-specific; schema should use `oneOf` or `if-then` rules to apply the right format constraints per category.
- The exception field creates an audit trail for approved deviations, addressing the Phase 3 workflow (decorative colors, neon glows).

### Gaps

- No found specification for how to represent relationship constraints (e.g., "if variant=hover, then must have base token").
- Unclear how to represent derived tokens (e.g., tokens that inherit from a base and modify opacity).

---

## For Colors: What Constitutes "Valid" (--color-* Variable)? What's Forbidden vs. Allowed?

### Takeaway

A *valid* color token in TOA is one that **(1) uses semantic naming** (`--color-{semantic}-{variant}` or `--color-{semantic}-{theme}-{variant}`), **(2) has an in-system palette value** (one of the 9 brand primitives + semantic derivations), **(3) is not a hardcoded hex/RGB** (except during remediation phases with approval), and **(4) includes WCAG compliance metadata for accessibility**.

### Cited Findings

- **Valid in-system palette colors (9 brand primitives):** `--color-deepest-dark`, `--color-dark-purple`, `--color-lighter-dark`, `--color-warm-cream`, `--color-warm-tan`, `--color-warm-brown`, `--color-accent-pink`, `--color-accent-yellow`, `--color-accent-purple` — from [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md)
- **Valid semantic color naming:** `--color-text-primary-dark`, `--color-bg-secondary-light`, `--color-accent-pink-hover` — from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) naming convention and [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md)
- **Forbidden: Hardcoded hex colors in CSS files** — e.g., `#fff`, `#f6f2eb`, `#ffffff` are forbidden; must use tokens instead — from [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 1 scope (186+ instances of pure white hex to be replaced)
- **Forbidden: Hardcoded RGB colors without opacity transparency** — e.g., `rgb(10 14 39)` is forbidden; must use token or if transparency needed, `rgb(10 14 39 / 25%)` with opacity variant token — from [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 2 scope (~88 instances)
- **Allowed with approval: Decorative/out-of-system colors** — e.g., neon glows, brand colors from ashshaw.makeup site duplication — allowed in Phase 3 with exception approval (reason, approver, timestamp) — from [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 3 scope (~50 instances)
- **Required metadata: WCAG compliance rating** — All colors must include `wcagRating: "AA"` or `wcagRating: "AAA"` and `contrastRatio` number (e.g., 4.5) — from [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md) which lists WCAG AA for all brand primitives and semantic colors

### Inferences

- TOA's remediation strategy (Phase 1 → Phase 2 → Phase 3) defines a *progression* from "forbidden" to "allowed with approval." The schema should model this as a validator state machine: Phase 1 (strict, no hardcoded), Phase 2 (allow RGB opacity variants), Phase 3 (allow exceptions with approval).
- WCAG metadata is mandatory for colors, treating accessibility as a first-class constraint in the design system.
- The exception field (approved, reason, approver, approvedAt) creates accountability for out-of-system colors.

### Gaps

- No found guidance on enforcing WCAG compliance at schema validation time (would require color format parsing + contrast calculation).
- Unclear how to handle colors that meet WCAG AA but not AAA — should AAA be recommended but not required?

---

## For Spacing: px vs. rem Specifications? Opacity Handling?

### Takeaway

TOA should standardize spacing tokens in **rem units** (relative to root font size, typically 16px), allowing **px only as exceptions** with approval. Opacity is not a spacing concern (opacity applies to any value, see colors); instead, spacing should focus on semantic scales (xs–3xl) that map to consistent multiples of base unit.

### Cited Findings

- **TOA spacing token structure (20+ tokens):** Defined as semantic scales `--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`, `--spacing-2xl`, etc. — from [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md) Section "Spacing Tokens"
- **Naming convention allows scale variants:** `{category}-{semantic}[-{theme}][-{variant}][-{scale}]`, so spacing uses just category + scale: `--spacing-md` — from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Section "Scale (Optional)"
- **WordPress spacing supports presets with arbitrary CSS units:** Border radius examples show `"size": "10px"`, `"size": "1rem"`, `"size": "0.5em"` — from [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **RGB opacity pattern observed in TOA's remediation:** `rgb(255 255 255 / 25%)` shows opacity as a CSS percentage applied to any color value, not a spacing property — from [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 2

### Inferences

- TOA's existing spacing tokens are already unit-agnostic (defined as scales, not specific px/rem values). The schema should enforce a *unit choice* (rem preferred, px exceptional).
- Opacity is NOT a spacing property; it's a color/surface property that applies to any CSS value. TOA should not conflate spacing units with opacity handling.
- Spacing scales should map to fixed rem multiples: `xs=0.25rem`, `sm=0.5rem`, `md=1rem`, `lg=1.5rem`, `xl=2rem`, etc., ensuring consistency.

### Gaps

- No found specification of TOA's exact spacing scale values (e.g., is `--spacing-md` 12px or 16px?). Recommend documenting this in the schema's documentation field.
- Unclear whether spacing should support fractional scales (e.g., `--spacing-sm-25` for 1/4 of small), or only the main scales.

---

## For Typography: Font Families, Sizes, Weights, Line-Heights? Responsive Variants?

### Takeaway

TOA's typography tokens should include **font-family** (Space Grotesk, Inter), **font-size** (with responsive variants per breakpoint), **font-weight** (400, 600, 700), and **line-height** (1.2, 1.5, 1.8) as separate tokens, organized as `--font-{property}-{scale/semantic}` and `--font-{property}-{scale}@{breakpoint}` for responsive variants.

### Cited Findings

- **TOA typography token structure (15+ tokens):** Includes `--font-family-*`, `--font-size-*`, `--font-weight-*`, `--font-line-height-*` — inferred from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Section "Token Categories & Inventory" listing "font: family, size, weight, line-height, letter-spacing"
- **Brand typography:** Space Grotesk + Inter fonts — from CLAUDE.md Section "Specification 004: Book Website Navigation" noting design system v2.0.0 typography tokens
- **WordPress typography presets:** Support font family, size, weight, line-height as separate arrays of presets in `settings.typography` — from [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Scale-based font sizing:** Font sizes typically follow scales (xs, sm, base, lg, xl, 2xl, etc.) rather than fixed pixel values — standard practice across design systems, implied by [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Section "Scale (Optional)"
- **Example typography naming:** `--font-size-lg`, `--font-weight-bold`, `--font-line-height-relaxed` — from semantic naming patterns in [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)

### Inferences

- Typography is the only token category that may need *responsive variants* (different sizes at different breakpoints). The schema should support optional `@{breakpoint}` suffix: `--font-size-lg@sm`, `--font-size-xl@lg`.
- Font families should be stored as single tokens (not scales), e.g., `--font-family-heading: "Space Grotesk"`, `--font-family-body: "Inter"`.
- Font weight should use semantic names or standard values (400, 600, 700) consistently.
- Line height can be unitless (1.2, 1.5, 1.8) or unit-based (1.5rem, 24px), but should be consistent within tokens.

### Gaps

- No found specification of TOA's responsive breakpoints (assumed 320px, 768px, 1024px, 1366px from CLAUDE.md but not confirmed in design token docs).
- Unclear whether font size tokens should include calculated `font-size + line-height` composite values or keep them separate for flexibility.

---

## How to Represent Shadows, Borders, Z-Index, Gradients, Animations in Schema?

### Takeaway

**Shadows, borders, z-index, and gradients** should use **semantic scales** (sm, md, lg, xl) with **CSS property values** (string), while **animations/transitions** need separate tokens for **duration** (ms), **easing** (function), and **property targets** (optional composite token for complete animation).

### Cited Findings

- **Shadow token structure (8+ tokens):** Defined with scale-based naming `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl` — from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) listing shadow as a category with scale variants
- **Border tokens (5+ tokens):** `--border-radius-sm`, `--border-radius-lg`, `--border-width-thin`, `--border-width-thick` — from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) listing border as a category
- **Z-Index tokens (10+ tokens):** Defined with semantic levels `--z-index-base`, `--z-index-raised`, `--z-index-floating`, `--z-index-modal`, `--z-index-tooltip` — from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)
- **Transition/easing tokens:** `--transition-fast` (200ms), `--transition-base` (300ms), `--transition-slow` (500ms) and easing functions `--easing-linear`, `--easing-ease-in`, `--easing-ease-out`, `--easing-ease-in-out` — from [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)
- **WordPress shadow presets:** Stored as `shadow: {name, slug, shadow: "0px 2px 4px rgba(...)"}` with CSS box-shadow value as string — from [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)
- **Gradient support in WordPress:** Stored as `gradients: {name, slug, gradient: "linear-gradient(...)"}` as CSS string — from [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)

### Inferences

- Shadows, borders, z-index, and gradients are **leaf tokens** — they store final CSS values, not intermediate properties. The schema should allow `value` to be any valid CSS string for these categories.
- Z-index tokens break the scale pattern and use semantic levels instead (base, raised, floating, modal, tooltip) because numeric scales are less meaningful for stacking order.
- Transitions and easing are **composite-safe** — they're often combined, so the schema should allow optional composition: `--transition-base` (duration) can be combined with `--easing-ease-in-out` (function).
- Gradients should allow any valid CSS gradient syntax (linear, radial, conic).

### Gaps

- No found specification of exact shadow CSS values (e.g., how many layers: 0–1 for sm, 0–2 for md, etc.). Recommend documenting example values.
- Unclear whether gradients should support references to color tokens within the value string (e.g., `gradient: "linear-gradient(to right, var(--color-accent-pink), var(--color-accent-yellow))"`).

---

## What Relationships Exist Between Tokens? (Hover/Focus Variants, Derived Values)

### Takeaway

TOA tokens have **three relationship types:** **(1) state variants** (hover, active, disabled, focus) derived from base tokens, **(2) theme variants** (dark, light) of the same semantic token, and **(3) opacity variants** (25%, 50%, 75%) derived from base colors. The schema should allow optional `derivedFrom` and `relatedTokens` fields to track lineage and compose tokens.

### Cited Findings

- **State variant pattern:** Base token with variants, e.g., `--color-accent-pink` (base) → `--color-accent-pink-hover` → `--color-accent-pink-active` → `--color-accent-pink-disabled` — from [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md) accent colors listing hover and disabled variants
- **Theme variant pattern:** `--color-primary-text-dark` and `--color-primary-text-light` are theme-paired variants of the same semantic token — from [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md) semantic text colors
- **Opacity variant pattern:** Phase 2 remediation creates `--rgb-warm-cream-25%`, `--rgb-warm-cream-50%`, `--rgb-warm-cream-75%` from base palette — from [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)
- **WordPress reference pattern:** `ref: "styles.color.text"` allows one property to reference another's value, creating dependency — from [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)

### Inferences

- Variants (hover, active, disabled, focus) form a *family* of related tokens. The schema should model this as optional `baseToken: string` field (e.g., `baseToken: "--color-accent-pink"` on the `--color-accent-pink-hover` token).
- Theme variants should be paired in metadata: `themeVariant: {light: "--color-primary-text-light", dark: "--color-primary-text-dark"}`.
- Opacity variants are *generated tokens* — not hand-defined but computed from base colors + opacity values. The schema should allow optional `generated: true` flag to mark these.
- WordPress's `ref` pattern is powerful but complex; TOA could simplify to explicit `derivedFrom` field.

### Gaps

- No found specification of how TOA handles conflicts when two variants exist (e.g., both `--color-accent-pink-hover` and `--color-accent-pink-active`). Should both be allowed? Validation rules needed.
- Unclear whether opacity variants should be pre-computed tokens or computed at runtime (Sass/CSS functions).

---

## Exception Handling: Which Files/Values Bypass Validation? What's the Approval Workflow?

### Takeaway

TOA's exception workflow has **three phases:** (1) **Phase 1** (strict, no exceptions), (2) **Phase 2** (allow RGB opacity variants), and (3) **Phase 3** (allow exceptions with approval audit trail). The schema should model exceptions as optional `exception` field with structured approval metadata: `{approved: boolean, reason: string, approver: string, approvedAt: ISO8601, phase: enum}`.

### Cited Findings

- **Phase 1 — Safe Hex Replacements (no exceptions):** All pure white/cream/tan hex colors (`#fff`, `#f6f2eb`, `#cfc7bb`) must be replaced with tokens; ~227 instances, 0 exceptions allowed — from [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 1 scope
- **Phase 2 — RGB Opacity Variants (exceptions with minimal approval):** RGB colors with opacity (`rgb(255 255 255 / 25%)`) are acceptable if mapped to new opacity tokens; ~88 instances, exceptions allowed for custom opacity values — from [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 2 scope
- **Phase 3 — Custom/Decorative Colors (exceptions with full approval):** Out-of-system colors (neon glows, ashshaw.makeup brand colors) allowed *with* exception approval (reason, approver, timestamp); ~50 instances — from [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 3 scope and "Decision Rationale" explaining why Phase 3 exceptions require approval
- **Approval audit trail required:** Each exception must include reason, approver name/ID, and approvedAt timestamp (ISO 8601) for accountability — inferred from CLAUDE.md solo developer note (Ash Shaw) and decision governance pattern

### Inferences

- Exceptions are *temporary by design* — Phase 1 has 0, Phase 2 auto-allows opacity variants, Phase 3 requires explicit approval. This creates a progression toward zero exceptions.
- The exception approval workflow is a *pre-commit hook*: linting should warn on exceptions in Phase 1/2, and block non-approved exceptions in Phase 3.
- Exception metadata (reason, approver, timestamp) creates an audit trail for future review. When re-evaluating Phase 3 exceptions, this metadata can justify keeping or migrating them.

### Gaps

- No found specification of approval *authority* — who can approve exceptions? (Assumed Ash Shaw solo, but should be documented).
- Unclear whether exceptions should trigger a warning or error in CI/CD. Recommend linting that blocks Phase 1/2 exceptions but warns on Phase 3.
- No found guidance on *deprecating* Phase 3 exceptions — should they be automatically flagged for review after N months?

---

## JSON Schema Validation Implementation Patterns

### Schema Structure (Recommended for TOA)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "TOA Design Token Schema",
  "type": "object",
  "definitions": {
    "token": {
      "type": "object",
      "required": ["category", "slug", "name", "value"],
      "properties": {
        "category": {
          "type": "string",
          "enum": ["color", "spacing", "font", "shadow", "border", "z-index", "transition", "easing"]
        },
        "slug": {
          "type": "string",
          "pattern": "^[a-z0-9]+(-[a-z0-9]+)*$"
        },
        "name": {
          "type": "string"
        },
        "value": {
          "oneOf": [
            { "$ref": "#/definitions/colorValue" },
            { "$ref": "#/definitions/spacingValue" },
            { "$ref": "#/definitions/typographyValue" },
            { "$ref": "#/definitions/otherValue" }
          ]
        },
        "semantic": {
          "type": "string",
          "enum": ["primary", "secondary", "tertiary", "accent", "status", "border", "bg", "text"]
        },
        "theme": {
          "type": "string",
          "enum": ["dark", "light"]
        },
        "variant": {
          "type": "string",
          "enum": ["hover", "active", "disabled", "focus"]
        },
        "scale": {
          "type": "string",
          "enum": ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "0", "1", "2", "3", "4", "5"]
        },
        "wcagRating": {
          "type": "string",
          "enum": ["AA", "AAA"],
          "description": "For color tokens only"
        },
        "contrastRatio": {
          "type": "number",
          "minimum": 1,
          "maximum": 21
        },
        "derivedFrom": {
          "type": "string",
          "description": "Reference to base token (e.g., '--color-accent-pink' for '--color-accent-pink-hover')"
        },
        "exception": {
          "type": "object",
          "properties": {
            "approved": { "type": "boolean" },
            "reason": { "type": "string" },
            "approver": { "type": "string" },
            "approvedAt": { "type": "string", "format": "date-time" },
            "phase": { "type": "integer", "enum": [1, 2, 3] }
          },
          "additionalProperties": false
        },
        "documentation": {
          "type": "object",
          "properties": {
            "description": { "type": "string" },
            "usage": { "type": "string" },
            "relatedTokens": { "type": "array", "items": { "type": "string" } }
          }
        }
      },
      "additionalProperties": false
    },
    "colorValue": {
      "type": "string",
      "pattern": "^(#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?|rgb\\([0-9]+ [0-9]+ [0-9]+(\\s*/\\s*[0-9]+%)?\\)|hsl\\([0-9]+ [0-9]+% [0-9]+%(\\s*/\\s*[0-9]+%)?\\)|var\\(--[a-z0-9-]+\\))$"
    },
    "spacingValue": {
      "type": "string",
      "pattern": "^[0-9]+(px|rem|em|%|ch)$"
    },
    "typographyValue": {
      "oneOf": [
        { "type": "string", "pattern": "^[0-9]+(px|rem|em)$" },
        { "type": "number", "pattern": "^[0-9]+(\\.[0-9]+)?$" },
        { "type": "string" }
      ]
    },
    "otherValue": {
      "type": "string"
    }
  },
  "type": "array",
  "items": { "$ref": "#/definitions/token" }
}
```

---

## Validation Tooling Recommendations

- **JSON Schema validator:** Use `ajv` (npm) or `jsonschema` (Python) for declarative validation
- **Custom validators:** Implement semantic validation for:
  - Slug uniqueness per category
  - WCAG contrast ratio calculation (requires color parsing)
  - Naming convention enforcement
  - Exception approval enforcement
- **Pre-commit hook:** Use `husky` + `lint-staged` to validate tokens.json before commit
- **CI/CD integration:** Run validation on PR; block merge if exceptions exist in Phase 1

---

## Conclusion

**Key Recommendations:**

1. **Adopt WordPress's preset triplet** (name/slug/value) but customize for TOA's semantic naming and WCAG compliance.
2. **Use JSON Schema Draft 7** for declarative validation; extend with custom validators for semantic rules.
3. **Model exceptions as a progression** (Phase 1 strict → Phase 2 flexible → Phase 3 approved).
4. **Separate concerns:** Token structure (metadata) vs. value constraints (format) vs. governance (WCAG, exceptions, documentation).
5. **Enable extensibility:** Allow optional fields for future needs (responsive variants, computed tokens, relationships).

**Next Steps:**
- Draft complete `tokens.schema.json` with all patterns
- Implement validator tooling (npm package for validation)
- Configure pre-commit hooks for linting
- Document approval workflow for Phase 3 exceptions
- Build tokens inventory in JSON format using schema

---

## Sources Summary

- [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json) — Primary source for preset structure, validation patterns
- [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) — TOA naming convention, token categories, semantic structure
- [DESIGN-TOKEN-INVENTORY.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/DESIGN-TOKEN-INVENTORY.md) — Complete token catalog, WCAG ratings, RGB values
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/ThisOneTimeOnAcidCom/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) — Exception patterns, three-phase remediation strategy
- [JSON Schema specification](https://json-schema.org/) — Validation framework and patterns
- [W3C Design Tokens Community Group](https://www.designtokens.org/) — Industry standards for token specification
