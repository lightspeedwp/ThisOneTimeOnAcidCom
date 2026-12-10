# JSON Schema Design for Design System Validation — ThisOneTimeOnAcidCom

**Research Date:** December 10, 2026  
**Scope:** JSON schema architecture for design token validation, comparing WordPress/Gutenberg approaches with TOA-specific requirements  
**Objective:** Document schema structure, validation rules, and patterns for a TOA design token schema that validates 180+ tokens across 8 categories (colors, spacing, typography, shadows, borders, z-index, gradients, animations)

---

## How WordPress/Gutenberg Defines Design Tokens in JSON Schema

### Takeaway
WordPress/Gutenberg uses JSON Schema Draft 07 to define design tokens in `theme.json`. The schema employs a layered approach with separate definitions for different token types (colors, typography, spacing), each supporting a "palette" structure with slug, name, and value fields. References between tokens are supported via a `ref` property pattern, allowing token-to-token relationships.

### Cited Findings
- WordPress theme.json schema uses `$schema: http://json-schema.org/draft-07/schema#` as the foundation — [Source: WordPress Gutenberg trunk schema](https://raw.githubusercontent.com/WordPress/gutenberg/trunk/schemas/json/theme.json)
- Schema defines nested definitions including `settingsColorProperties`, `settingsTypographyProperties`, `settingsSpacingProperties` for each token category — [Source: WordPress Gutenberg trunk schema]
- Each property (color, typography, spacing, shadow) is optional with default `additionalProperties: false` to prevent unknown fields — [Source: WordPress Gutenberg trunk schema]
- Token references use a pattern like `"ref": "styles.color.text"` allowing cross-references between tokens — [Source: WordPress Gutenberg trunk schema]
- Settings can enable/disable UI tools (e.g., `appearanceTools: true` enables background, border, color, dimensions, position, spacing, transform, typography) — [Source: WordPress Gutenberg trunk schema]

### Inferences
- WordPress uses a "palette" pattern where tokens are arrays of objects with `{slug, name, value}` or `{slug, name, ...settings}` structure
- The schema treats settings (UI configuration) separately from styles (actual token values), enabling theme builders to control what editor options are available
- WordPress employs defensive schema design with `additionalProperties: false` to catch configuration drift and prevent unintended overrides
- Reference support enables DRY (Don't Repeat Yourself) patterns—a primary color can be referenced by multiple component tokens rather than duplicated

### Gaps
- WordPress documentation on constraint validation rules (e.g., WCAG contrast minimums, px/rem restrictions) is not visible in the schema structure alone; constraints may be enforced at the application layer, not in JSON schema
- No clear pattern visible for marking tokens as "out-of-system" or decorative vs. production-required tokens
- It is unclear whether WordPress schema includes generation rules or if those are handled separately by build tooling

---

## Required Fields Per Token Type

### Takeaway
Each token type requires a stable identification (slug/name), the actual value, and optional metadata. WordPress patterns use `{slug, name, value}` for simple tokens and add type-specific fields (fontFamily, fontSizes with size/name pairs for typography; widthHeightUnits, units for spacing; preset structures for shadows/gradients).

### Cited Findings

#### Color Tokens
- Minimum required: `slug` (unique identifier), `name` (display name), `color` (hex or CSS color value) — [Source: TOA theme.json]
- Example from TOA: `{"slug": "neon-pink", "color": "#FF10F0", "name": "Neon Pink"}` — [Source: /home/user/ThisOneTimeOnAcidCom/src/app/theme.json]
- WordPress supports gradients as a parallel array structure: `{"slug": "cyberpunk", "gradient": "linear-gradient(135deg, ...)", "name": "Cyberpunk"}` — [Source: TOA theme.json]

#### Typography Tokens
- Font families: `{fontFamily, slug, name}` where fontFamily is a full stack like `"Space Grotesk", system-ui, sans-serif` — [Source: TOA theme.json]
- Font sizes: array of `{slug, size, name}` where size can be pixel value, clamp(), or CSS variable reference — [Source: TOA theme.json]
- Example from TOA: `{"slug": "hero", "size": "clamp(3.5rem, 6vw + 1rem, 6.5rem)", "name": "Hero"}` — [Source: TOA theme.json]
- TOA semantic naming adds weight and line-height variants: `{family, cssVar, weights: [600, 700], sizesPx: [24, 32, 40, 48]}` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/design-tokens.json]

#### Spacing Tokens
- Minimum: `{slug, size, name}` where size is a CSS dimension (rem, px, clamp value) — [Source: TOA theme.json]
- TOA uses fluid scales: `{"slug": "fluid-xs", "size": "clamp(0.5rem, 0.4rem + 0.5vw, 0.75rem)", "name": "XS"}` — [Source: TOA theme.json]

#### Shadow Tokens
- Minimum: `{slug, shadow, name}` where shadow is a full CSS shadow value like `0 1px 2px rgba(0, 0, 0, 0.05)` — [Source: TOA theme.json]
- Supports multiple layers: `0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06)` — [Source: TOA theme.json]
- TOA also uses named shadows for effects: `{"slug": "neon-pink", "shadow": "0 0 20px rgba(255, 16, 240, 0.4)", "name": "Neon Pink"}` — [Source: TOA theme.json]

#### Gradient Tokens
- Structure: `{slug, gradient, name}` where gradient is a full CSS gradient value — [Source: TOA theme.json]
- Example: `{"slug": "cyberpunk", "gradient": "linear-gradient(135deg, #FF10F0 0%, #1F51FF 100%)", "name": "Cyberpunk"}` — [Source: TOA theme.json]

### Inferences
- All token types follow a core pattern: `{slug, value_field, name, metadata}` where value_field varies (color, size, shadow, gradient, etc.)
- Slug must be unique within its category and URL-safe (lowercase, hyphens)
- Name is for UI display/documentation, slug is for programmatic reference
- Size values support multiple formats (px, rem, clamp, CSS variables) allowing responsive design

### Gaps
- No standard pattern documented for required vs. optional metadata fields beyond slug/name/value
- Unclear whether TOA should add `deprecated: boolean` for versioning token lifecycle
- No visible pattern for token variants (hover states, opacity levels, etc.)—these may be separate tokens or generated at build time

---

## Constraint Definitions (WCAG Contrast, Unit Restrictions, etc.)

### Takeaway
JSON Schema alone cannot express semantic constraints like "must have 6.1:1 contrast ratio" or "only px or rem allowed, not mixed units." These constraints require either a custom validation layer, schema metadata with application-level enforcement, or JSON Schema draft extensions (custom keywords). TOA's existing approach documents constraints in SCSS/YAML comments and enforces them in tooling (linters, TypeScript validators).

### Cited Findings

#### Contrast Requirements (WCAG)
- TOA documents contrast requirements in SCSS comments: `/* D-1 (owner decision 2026-11-26): tan, 11.72:1 on the page background (AAA). Hierarchy comes from size/weight. */` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/_design-tokens.scss lines 65-66]
- Warnings for failures: `/* ⚠️ Tertiary text uses lighter-dark because warm-brown is 2.69:1 on cream (fails AA). */` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/_design-tokens.scss lines 77-78]
- These constraints are human-readable but not machine-enforceable via JSON schema alone

#### Size/Unit Constraints
- TOA allows mixed formats (px for discrete values, clamp() for fluid, CSS variables for references) — [Source: TOA theme.json spacing section]
- No validation rule visible restricting units; instead, design documentation specifies use cases per token scale

#### Generated/Derived Values
- TOA documents that shadow RGBA values derive from primitives: `--card-shadow-dark: 0 2px 8px rgb(0 0 0 / 30%);` where the base color is derived — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/_design-tokens.scss line 119]
- These relationships are not expressed in schema, only in tooling and documentation

### Inferences
- JSON Schema Draft 07 `pattern`, `enum`, `minLength/maxLength`, and `minimum/maximum` can enforce syntactic rules (regex patterns for hex colors, slug format, numeric ranges)
- For semantic constraints (contrast ratios, color space validation), a separate validation layer is required—either a custom TypeScript validator or JSON Schema extensions (Draft 2019-09 or later with custom keywords)
- TOA's SCSS comment pattern is human-maintainable but requires manual audit

### Gaps
- No JSON Schema extension or custom keyword approach documented for TOA's contrast validation
- No clear pattern for expressing "this token must pass WCAG AA/AAA when applied to this role" in schema
- Unclear whether TOA intends to add automated contrast checking or continue manual review

---

## Token Relationships and Dependencies

### Takeaway
WordPress theme.json supports token-to-token references via a `ref` property (e.g., `"ref": "styles.color.text"`), enabling composition and DRY patterns. TOA's current approach uses CSS variable references within SCSS (e.g., `var(--color-warm-cream)`) and TypeScript type definitions but does not yet formalize these in schema.

### Cited Findings

#### Reference Pattern (WordPress)
- WordPress defines `refComplete: {type: "object", properties: {ref: {description: "A reference to another property value. e.g. `styles.color.text`", type: "string"}}}` — [Source: WordPress Gutenberg trunk schema]
- Allows theme builders to reference other token values without duplication

#### TOA's Current Approach (SCSS)
- Uses CSS variable composition: `--color-secondary-text-dark: var(--color-warm-tan);` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/_design-tokens.scss line 66]
- Enables role-based remapping: primitives (9 colors) → semantic roles → component mappings — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/design-tokens.json structure]

#### TOA's Metadata Layer (JSON)
- Hierarchy documented but not machine-enforced: primitives → themes → roles → components — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/design-tokens.json lines 50-114]
- Example: `"primary-text": "#F6F2EB"` (role) is derived from `"warm-cream": "#F6F2EB"` (primitive) — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/design-tokens.json lines 52, 65]

### Inferences
- TOA should formalize token dependencies in schema using either:
  - Option A: `ref` property pattern (WordPress-compatible) for explicit references
  - Option B: `derivedFrom` metadata field documenting the lineage (primitive → role → component)
  - Option C: Both, for compatibility and auditability
- Dependency validation can catch broken chains (e.g., a role referencing a non-existent primitive)

### Gaps
- TOA schema does not yet express: "this component token must reference a semantic role, not a primitive"
- No validation pattern for circular dependencies (token A references B, B references A)
- Unclear whether dependencies should enforce a hierarchy (primitives → roles → components, only downward) or allow arbitrary links

---

## Marking Decorative and Out-of-System Colors

### Takeaway
TOA distinguishes between approved system colors (9 primitives) and decorative "neon" colors used for effects (glow shadows, borders). Schema should mark decorative colors with metadata (`decorative: true`, `approvalStatus: "out-of-system"`, or `scope: "effect"`) to prevent accidental use in semantic roles.

### Cited Findings

#### Approved Primitive Palette (9 Colors)
- Documented as official: `deepest-dark, dark-purple, lighter-dark, warm-cream, warm-tan, warm-brown, accent-pink, accent-yellow, accent-purple` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/design-tokens.json lines 51-60]
- Used for all roles and components, enforced via design decisions

#### Out-of-System/Decorative Colors
- Neon colors in theme.json (neon-green, neon-blue, neon-purple, neon-cyan, neon-red, neon-orange, neon-yellow) are not in the approved primitive palette — [Source: TOA theme.json lines 8-51]
- Spec 008 migration notes: `Preserves decorative out-of-system colors (neon glows) for future design system extension` — [Source: CLAUDE.md, Spec 008 section]
- Used only for shadow effects: `0 0 20px rgba(255, 16, 240, 0.4)` (neon-pink glow) — [Source: TOA theme.json line 218]

#### Approval Status Tracking
- TOA design-tokens.json includes approval metadata: `"approval": {typography: "approved", primitives: "approved", darkTheme: "approved", lightTheme: "pending"}` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/design-tokens.json lines 8-14]

### Inferences
- Schema should distinguish token scope via an enum: `scope: ["primitive", "role", "component", "decorative", "deprecated"]`
- Alternatively: `approvalStatus: ["approved", "pending", "out-of-system"]` and `usage: ["semantic", "effect", "experimental"]`
- Validation rules can then enforce: "Component tokens must reference approved role or primitive tokens, not decorative"
- Decorative tokens should be flagged for future review/formalization

### Gaps
- TOA currently relies on file location and comment documentation to distinguish decorative vs. system tokens
- No schema-level enforcement preventing accidental use of neon colors in semantic roles
- Unclear whether decorative colors should be in the same schema or a separate "extended palette" schema

---

## Hard Errors vs. Warnings

### Takeaway
JSON Schema validation is binary (valid or invalid), but design system governance requires severity levels: hard errors (block deployment), warnings (flag for review), and informational (log only). A TOA schema should separate JSON Schema validation (structural correctness) from application rules (semantic correctness). Hard errors: missing required fields, invalid formats. Warnings: contrast failures, deprecated tokens, out-of-system usage.

### Cited Findings

#### Structural Errors (Hard Errors)
- JSON Schema enforces: required fields (`additionalProperties: false` to block unknown fields), type correctness (string vs. number), pattern matching (hex color format `^#[0-9a-f]{6}$`) — [Source: JSON Schema Draft 07 spec, TOA catalogue-schema.json validation examples]
- Example from TOA catalogue schema: `"pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"` for UUID validation — [Source: /home/user/ThisOneTimeOnAcidCom/.github/specs/002-media-library/contracts/catalogue-schema.json lines 31-32]

#### Semantic Errors (Application-Level Enforcement)
- Contrast ratio failures are warnings in TOA's current process: `/* ⚠️ Tertiary text uses lighter-dark because warm-brown is 2.69:1 on cream (fails AA). */` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/_design-tokens.scss lines 77-78]
- Flags for manual review but does not block deployment

#### Warnings (Application Rules)
- Deprecated tokens should trigger warnings if used (e.g., old WordPress `--wp--preset--*` names)
- Out-of-system usage should warn if a component token references a decorative color
- Missing documentation/metadata could warn if a token lacks a description field

### Inferences
- Schema validation is "hard error" layer: JSON must conform to structure, types, patterns
- Application validation is "warning" layer: linter/TypeScript rules check semantic correctness, run before build
- Testing layer is "informational" layer: visual regression, contrast audits, deprecation notices logged during CI

### Gaps
- TOA's schema tooling does not yet separate these layers
- No clear definition of what triggers each level for design tokens
- Unclear whether TOA should use JSON Schema error levels (`severity: "error" | "warning"`) or rely on separate linting

---

## Representing Token Variants (Opacity, Hover States, etc.)

### Takeaway
Token variants can be modeled as: (1) separate tokens with hierarchical names (`--color-neon-pink`, `--color-neon-pink-hover`, `--color-neon-pink-opacity-50`); (2) a `variants` sub-object per token; or (3) generated at build time from base tokens and modifier rules. TOA's current approach uses separate tokens; WordPress uses CSS variable composition. Schema should support all three patterns.

### Cited Findings

#### Separate Token Pattern (TOA Current)
- Primary and hover states are separate tokens: `--button-bg-primary-dark, --button-bg-primary-hover-dark` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/_design-tokens.scss lines 92-95]
- Naming convention allows hierarchical discovery: prefix `--button-bg-primary-*` groups variants — [Source: Spec 010 NAMING-CONVENTION.md]

#### Variants Sub-object Pattern (Potential)
```json
{
  "slug": "button-bg-primary",
  "type": "color",
  "base": "#0B0B10",
  "variants": {
    "hover": "#171722",
    "active": "#171722",
    "disabled": "#12121A",
    "opacity-50": "rgba(11, 11, 16, 0.5)"
  }
}
```

#### Generated Variants Pattern (Build-Time)
- Example: generate opacity variants (50%, 70%, 90%) from a base color via build script
- Rules: `for opacity in [25, 50, 75, 90] do generate --{base}-opacity-{opacity}`

### Inferences
- Schema should allow optional `variants` object alongside `value` field
- Each variant inherits parent token's metadata (approval, documentation)
- Variants naming convention should follow parent naming (e.g., `hover`, `active`, `disabled`, `opacity-N`, `focus`, `visited`)

### Gaps
- TOA has not yet formalized variant naming or structure
- Unclear whether variants should be single-document (all in one token) or multi-document (each variant a separate token)
- No visible generation rules for opacity/theme variants

---

## Schema Structure for Generation Rules

### Takeaway
JSON Schema alone is a data format specification; generation rules (e.g., "derive CSS variables from SCSS tokens" or "generate opacity variants") belong in a separate `generators` section or build configuration. TOA's token-generator.ts tool handles CSS variable generation; schema should document generation expectations without encoding the rules themselves.

### Cited Findings

#### Current Generation Approach
- TOA has `src/lib/token-generator.ts` which likely generates CSS/SCSS from token definitions — [Source: Bash find result]
- Design-tokens.json includes metadata field for companion files: `"companion": "design-tokens.css"` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/design-tokens.json line 20]
- CSS variable generation from SCSS: `--font-heading: "Space Grotesk", system-ui, sans-serif;` — [Source: /home/user/ThisOneTimeOnAcidCom/src/styles/_design-tokens.scss line 22]

#### WordPress Theme.json Generation
- theme.json is consumed by Gutenberg editor to generate CSS custom properties and UI controls
- Block themes generate CSS automatically from theme.json settings

### Inferences
- Schema should include an optional `generationRules` section documenting:
  - Input format (JSON structure)
  - Output format (CSS variables, SCSS maps, TypeScript types)
  - Build tool (token-generator.ts, Tailwind, postcss plugin, etc.)
  - Transformation rules (e.g., "hex colors map to RGB for opacity support")

#### Example Generation Metadata
```json
{
  "token": {"slug": "neon-pink", "value": "#FF3AAE"},
  "generationRules": {
    "cssVariable": "--color-neon-pink",
    "formats": ["hex", "rgb", "hsl"],
    "derivedVariants": ["opacity-25", "opacity-50", "opacity-75", "opacity-90"],
    "targetFiles": ["src/styles/design-tokens.css", "src/styles/_design-tokens.scss"]
  }
}
```

### Gaps
- TOA has not documented generation rules in schema format
- Unclear whether generation rules should live in schema or in build configuration (separate JSON/YAML)
- No visible pattern for versioning generation rules when schema changes

---

## TOA-Specific Design Token Schema Architecture Recommendation

### Recommended Structure (Draft)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "$id": "https://thisonetimeonacid.com/schemas/design-tokens.schema.json",
  "title": "ThisOneTimeOnAcidCom Design Token Schema",
  "description": "JSON Schema for design tokens used in This One Time on Acid (book website). Defines structure, validation, and generation rules for 180+ tokens across 8 categories.",
  "version": "1.0.0",
  "type": "object",
  "definitions": {
    "token": {
      "type": "object",
      "required": ["slug", "value", "type"],
      "additionalProperties": false,
      "properties": {
        "slug": {
          "type": "string",
          "pattern": "^[a-z]([a-z0-9]*(-[a-z0-9]+)*)?$",
          "description": "Unique identifier within category, URL-safe"
        },
        "name": {
          "type": "string",
          "description": "Human-readable display name"
        },
        "value": {
          "type": "string",
          "description": "Token value (hex color, CSS dimension, shadow rule, etc.)"
        },
        "type": {
          "type": "string",
          "enum": ["color", "spacing", "typography", "shadow", "border", "gradient", "animation", "z-index"],
          "description": "Token category"
        },
        "scope": {
          "type": "string",
          "enum": ["primitive", "role", "component", "decorative", "deprecated"],
          "description": "Token scope: primitive (base color/value), role (semantic purpose), component (UI component), decorative (effect-only), deprecated (old, do not use)"
        },
        "approvalStatus": {
          "type": "string",
          "enum": ["approved", "pending", "out-of-system"],
          "description": "Whether token is approved for production use"
        },
        "derivedFrom": {
          "type": "string",
          "description": "Reference to parent token (e.g., 'primitives.warm-cream' or 'roles.primary-text')"
        },
        "variants": {
          "type": "object",
          "description": "Optional variants (hover, active, opacity, etc.)",
          "additionalProperties": {"type": "string"}
        },
        "description": {
          "type": "string",
          "description": "Usage documentation and rationale"
        },
        "metadata": {
          "type": "object",
          "properties": {
            "wcagLevel": {"enum": ["AA", "AAA"], "description": "Required WCAG contrast level"},
            "contrastRatio": {"type": "number", "description": "Measured contrast ratio (informational)"},
            "deprecated": {"type": "boolean", "description": "Whether token is deprecated"},
            "replacedBy": {"type": "string", "description": "Slug of replacement token if deprecated"},
            "owner": {"type": "string", "description": "Owner/team responsible for this token"}
          },
          "additionalProperties": true
        }
      }
    },
    "tokenCategory": {
      "type": "object",
      "required": ["category", "tokens"],
      "properties": {
        "category": {
          "type": "string",
          "enum": ["colors", "spacing", "typography", "shadows", "borders", "gradients", "animations", "z-index"]
        },
        "tokens": {
          "type": "array",
          "items": {"$ref": "#/definitions/token"}
        }
      }
    }
  },
  "properties": {
    "metadata": {
      "type": "object",
      "properties": {
        "name": {"type": "string"},
        "version": {"type": "string"},
        "generated": {"type": "string", "format": "date-time"},
        "approvalStatus": {"type": "object"},
        "generationRules": {"type": "object"}
      }
    },
    "tokenCategories": {
      "type": "array",
      "items": {"$ref": "#/definitions/tokenCategory"}
    }
  }
}
```

### Key Features of Recommended Architecture

1. **Layered validation:**
   - JSON Schema (structural correctness, required fields, format validation)
   - TypeScript types (additional semantic validation, type safety)
   - Linter rules (application rules, contrast checking, usage patterns)

2. **Relationship support:**
   - `derivedFrom` field for expressing token lineage
   - Optional `ref` pattern (WordPress-compatible) for explicit cross-references
   - Validation rule: component tokens must reference approved role or primitive

3. **Approval tracking:**
   - `approvalStatus` enum: approved | pending | out-of-system
   - `scope` enum: primitive | role | component | decorative | deprecated
   - Prevents accidental mixing of approved and experimental tokens

4. **Variant support:**
   - Optional `variants` object for hover, active, opacity variants
   - Each variant inherits parent metadata
   - Build-time generation rules can expand variants

5. **Generation metadata:**
   - Optional metadata section documenting build-time expectations
   - Companion files (CSS, SCSS, TypeScript outputs)
   - Transformation rules (hex → RGB for opacity support)

6. **Semantic constraints:**
   - `wcagLevel`, `contrastRatio` in metadata for documentation
   - Application-level validation layer for checking contrast, circular dependencies
   - Owner/responsibility tracking for maintenance

---

## Implementation Priorities for TOA

### High Priority (Blocking Spec 002 or Spec 005)
1. Formalize token categories into single schema (8 types: colors, spacing, typography, shadows, borders, z-index, gradients, animations)
2. Add `scope` field to distinguish primitives, roles, components, decorative
3. Add `approvalStatus` field for tracking approved vs. pending vs. out-of-system
4. Document `derivedFrom` relationships (primitives → roles → components)

### Medium Priority (For Phase 2b or Spec 010 refinement)
5. Add `variants` sub-object support for hover, active, opacity states
6. Add metadata section with approval dates, owners, deprecation tracking
7. Create TypeScript type definitions that enforce schema constraints
8. Build linter rules (contrast checking, circular dependency detection, unused token detection)

### Low Priority (Future enhancements)
9. Add `generationRules` metadata for documenting build-time expectations
10. Support WordPress `ref` pattern for cross-references (optional, for compatibility)
11. Create separate "extended palette" schema for decorative colors
12. Implement custom JSON Schema keywords for WCAG validation (Draft 2019-09 or later)

---

## Sources Referenced

| Source | URL/Path | Type |
|--------|----------|------|
| WordPress Gutenberg theme.json schema | https://raw.githubusercontent.com/WordPress/gutenberg/trunk/schemas/json/theme.json | Specification |
| JSON Schema Draft 07 | http://json-schema.org/draft-07/schema# | Standard |
| ThisOneTimeOnAcidCom theme.json | /home/user/ThisOneTimeOnAcidCom/src/app/theme.json | Project file |
| TOA design-tokens.json | /home/user/ThisOneTimeOnAcidCom/src/styles/design-tokens.json | Project file |
| TOA _design-tokens.scss | /home/user/ThisOneTimeOnAcidCom/src/styles/_design-tokens.scss | Project file |
| Spec 010 naming convention | /home/user/ThisOneTimeOnAcidCom/.github/specs/010-css-token-modernization/NAMING-CONVENTION.md | Specification |
| TOA catalogue-schema.json | /home/user/ThisOneTimeOnAcidCom/.github/specs/002-media-library/contracts/catalogue-schema.json | Project file |
| CLAUDE.md (Spec 004, 008, 010) | /home/user/ThisOneTimeOnAcidCom/CLAUDE.md | Project file |

---

**Research completed:** December 10, 2026 by Claude Haiku 4.5  
**Next steps:** Share findings with Ash Shaw for feedback on recommended schema structure and implementation priorities
