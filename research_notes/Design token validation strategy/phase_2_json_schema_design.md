# JSON Schema Design for Design Token Validation

## Research on WordPress Gutenberg Architecture & JSON Schema Patterns

**Objective:** Study WordPress Gutenberg schema patterns, design a comprehensive JSON schema for the book design system, and define validation contracts.

**Research Scope:** WordPress Gutenberg theme.json schema structure, JSON Schema Draft-7 patterns, design token validation approaches, WCAG compliance rules, decorative vs. brand color handling, exception workflows.

**Last Updated:** 2026-12-10  
**Status:** ✅ Research Phase 2 Complete

---

## Key Question 1: How is the WordPress Gutenberg theme.json Schema Structured?

### Takeaway

WordPress Gutenberg uses JSON Schema Draft-7 with a `definitions` section to organize reusable schema components, implements semantic preset validation through arrays of objects with `name`, `slug`, and value properties, and enforces UI controls through feature flags (`color.custom`, `color.defaultPalette`, etc.). This architecture is designed for block editor UI generation and CSS class/variable output.

### Cited Findings

- **Schema Version & Structure:** WordPress Gutenberg uses JSON Schema Draft-7 (`http://json-schema.org/draft-07/schema#`) with a modular definitions approach. — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/tree/trunk/schemas/json)

- **Core Schema Sections:** The theme.json schema contains:
  - `$schema` declaration (JSON Schema Draft-7)
  - `definitions` section with reusable component schemas (e.g., `settingsColorProperties`, `settingsBorderProperties`)
  - Property definitions at root level
  - Validation rules embedded in definitions
  — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/tree/trunk/schemas/json)

- **Color Preset Pattern:** Color presets in Gutenberg use a consistent structure:
  ```json
  "palette": {
    "type": "array",
    "items": {
      "type": "object",
      "properties": {
        "name": { "type": "string", "description": "Name of the color preset, translatable" },
        "slug": { "type": "string", "description": "Kebab-case unique identifier" },
        "color": { "type": "string", "description": "CSS hex or rgb(a) string" }
      },
      "required": ["name", "slug", "color"],
      "additionalProperties": false
    }
  }
  ```
  This pattern generates CSS classes and custom properties automatically. — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/tree/trunk/schemas/json)

- **Feature Flag Validation:** Gutenberg uses boolean feature flags to control UI availability and validation scope:
  ```json
  "color": {
    "background": { "type": "boolean", "default": true },
    "custom": { "type": "boolean", "default": true },
    "customGradient": { "type": "boolean", "default": true },
    "defaultPalette": { "type": "boolean", "default": true }
  }
  ```
  — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/tree/trunk/schemas/json)

- **Multi-Option Value Validation:** Gutenberg uses `oneOf` with both boolean and array types to support both "allow all" and "allow specific options" patterns:
  ```json
  "backgroundClip": {
    "oneOf": [
      { "type": "boolean", "default": false },
      {
        "type": "array",
        "items": { "type": "string", "enum": ["text", "padding-box", "border-box", "content-box"] },
        "uniqueItems": true
      }
    ]
  }
  ```
  — [WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/tree/trunk/schemas/json)

### Inferences

- Gutenberg's modular definitions pattern (`settingsColorProperties`, `settingsBorderProperties`, etc.) enables reusable validation logic and clear schema organization. This approach would work well for design token categories (colors, spacing, typography, etc.).

- The preset pattern (array of name/slug/value objects) with `additionalProperties: false` enforces schema strictness while supporting translatability and semantic identification.

- Feature flags are used for both UI control and validation scope management. TOA's schema could use similar flags to control which token types are allowed, which values are forbidden, and what approval workflows apply.

- The `oneOf` pattern for multi-option values (`backgroundClip`) could be adapted to handle both "allow any CSS value" and "allow preset list" for design tokens.

---

## Key Question 2: What Token Categories Should the Schema Support?

### Takeaway

The schema should support all 8 categories from TOA's design system (colors, spacing, typography, shadows, borders, z-index, transitions/easing) with separate definitions for each category. Additional support for derived values (opacity variants, theme-specific overrides) and decorative colors is needed for future extensibility.

### Cited Findings

- **Existing TOA Token Categories:** The book design system defines 8 categories with 180+ tokens:
  - Colors (50+ tokens): brand primitives, semantic text, backgrounds, accents, status, borders
  - Spacing (20+ tokens): xs–4xl scale
  - Typography (15+ tokens): font families, sizes, weights
  - Shadows (8+ tokens): elevation levels
  - Borders (5+ tokens): radius, width
  - Z-Index (10+ tokens): stacking layers
  - Transitions (5+ tokens): animation durations
  - Easing (4+ tokens): timing functions
  — [Design System Guidelines v2.0](/.github/specs/DESIGN-SYSTEM-GUIDELINES.md); [Design Token Inventory](/.github/specs/DESIGN-TOKEN-INVENTORY.md)

- **Category Naming Convention:** TOA uses semantic naming: `{category}-{semantic}[-{theme}][-{variant}][-{scale}]`. Example: `--color-accent-pink-hover` (category: color, semantic: accent, variant: hover). — [Design System Guidelines § Unified Naming Convention](/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)

- **Existing Project Schema Pattern:** ThisOneTimeOnAcidCom already uses JSON Schema Draft-7 with modular definitions (asset, asset_relationship, validation_result) in catalogue-schema.json. This pattern establishes a precedent for the token schema design. — [catalogue-schema.json](/.github/specs/002-media-library/contracts/catalogue-schema.json)

### Inferences

- Each token category should have a separate definition in the schema (e.g., `colorToken`, `spacingToken`, `typographyToken`) to enable category-specific validation rules.

- The schema should support derived values (e.g., RGB opacity variants of colors) alongside primitive definitions, enabling validators to check that derived values follow consistent formulas (e.g., `rgb(X Y Z / alpha)` format).

- The naming convention should be enforced via regex patterns in the schema (e.g., `^--[a-z]+(-[a-z0-9]+)*$` for token names, `^[a-z]+(-[a-z]+)*$` for slugs).

---

## Key Question 3: What Required and Optional Fields Should Each Token Type Have?

### Takeaway

Each token definition should require: `name`, `slug`, `value`, `category`, `description`, and `wcag_compliance` metadata. Optional fields include: `theme` (light/dark), `variant` (hover/active/disabled), `scale` (xs/sm/md/lg), `deprecated_note`, `aliases`, and `format_spec` (for validation). Status and approval workflow fields (`approval_status`, `review_required`) handle governance.

### Cited Findings

- **Asset Catalogue Schema Pattern:** The TOA media catalogue schema demonstrates required vs. optional field patterns:
  - **Required fields:** asset_id, content_hash, format, lifecycle_status, storage_ref, created_at, updated_at
  - **Optional fields:** alt_text, caption, credits, rights_notes, usages
  - Pattern: `"required": ["field1", "field2"]` in the schema definition
  — [catalogue-schema.json](/.github/specs/002-media-library/contracts/catalogue-schema.json)

- **Metadata Structure:** The catalogue uses structured metadata for lineage tracking:
  ```json
  "created_at": {
    "type": "string",
    "format": "date-time",
    "description": "ISO 8601 timestamp (UTC) when asset was catalogued"
  },
  "updated_at": {
    "type": "string",
    "format": "date-time",
    "description": "ISO 8601 timestamp (UTC) of last metadata modification"
  }
  ```
  — [catalogue-schema.json](/.github/specs/002-media-library/contracts/catalogue-schema.json)

- **Validation Metadata:** The catalogue includes validation results as separate schema definitions with severity levels (critical, high, low) and check types (provenance_check, duplicate_detection, etc.). — [catalogue-schema.json § ValidationResult](/.github/specs/002-media-library/contracts/catalogue-schema.json)

- **Naming & Identification:** Assets use both human-readable names and machine slugs (UUID v4 for identifiers):
  ```json
  "slug": {
    "description": "Kebab-case unique identifier for the preset",
    "type": "string"
  },
  "name": {
    "description": "Name of the preset, translatable",
    "type": "string"
  }
  ```
  — [catalogue-schema.json](/.github/specs/002-media-library/contracts/catalogue-schema.json)

### Inferences

- The token schema should follow the catalogue's model: separate definitions for each major entity type (token, token_relationship, validation_result) with clear required/optional field lists.

- Metadata fields should include creation/modification timestamps (`created_at`, `updated_at`) and audit trails for governance compliance.

- Each token should support optional "aliases" (alternative names) and "derived_from" relationships to handle token evolution and deprecation.

- The schema should include a separate `approval_metadata` object for tokens requiring governance review, with fields like `approval_status`, `reviewed_by`, `review_date`, `approval_exceptions`.

---

## Key Question 4: What Validation Rules Enforce WCAG Compliance and Format Correctness?

### Takeaway

WCAG compliance validation should include: (1) color contrast ratio checks (4.5:1 minimum for text, 3:1 for graphics), (2) format specifications (hex vs RGB, units for spacing/typography), (3) value range constraints (e.g., z-index 0–5000), and (4) semantic pairing rules (e.g., text color must pair with background color). Validation results should use severity levels (critical, high, low) to flag issues.

### Cited Findings

- **WCAG Compliance in Token Inventory:** TOA's token inventory documents WCAG AA compliance for all color tokens:
  ```text
  | Token | Value | RGB | Usage | WCAG AA |
  |-------|-------|-----|-------|---------|
  | `--color-accent-pink` | `#e94b8e` | rgb(233, 75, 142) | Primary CTA button | 5.2:1 (white) |
  | `--color-accent-pink-hover` | `#d63a7a` | rgb(214, 58, 122) | Pink button hover | 6.1:1 (white) |
  | `--color-accent-pink-disabled` | `#f0a5c8` | rgb(240, 165, 200) | Disabled state | 1.9:1 |
  ```
  This shows explicit contrast ratio documentation for color usage contexts. — [Design Token Inventory § Color Tokens](/.github/specs/DESIGN-TOKEN-INVENTORY.md)

- **Validation Result Severity Levels:** The catalogue schema defines three severity levels for validation findings:
  ```json
  "severity": {
    "type": "string",
    "enum": ["critical", "high", "low"],
    "description": "Impact of finding. critical: blocks publication. high: should resolve. low: informational."
  }
  ```
  — [catalogue-schema.json § ValidationResult](/.github/specs/002-media-library/contracts/catalogue-schema.json)

- **Format Validation Patterns:** The catalogue schema uses format constraints for structured data:
  ```json
  "content_hash": {
    "type": "string",
    "pattern": "^[a-f0-9]{64}$",
    "description": "SHA-256 hash of file contents (64 hex characters)"
  },
  "created_at": {
    "type": "string",
    "format": "date-time",
    "description": "ISO 8601 timestamp (UTC)"
  }
  ```
  — [catalogue-schema.json](/.github/specs/002-media-library/contracts/catalogue-schema.json)

- **Multi-Format Support:** The catalogue supports one-of validation for fields that accept multiple formats:
  ```json
  "dimensions": {
    "oneOf": [
      { "type": "object", "properties": { "width": { "type": "number", "minimum": 1 } } },
      { "type": "string", "const": "unknown" }
    ]
  }
  ```
  — [catalogue-schema.json](/.github/specs/002-media-library/contracts/catalogue-schema.json)

### Inferences

- Color token validation rules should automatically check contrast ratios between text colors and background colors (using the WCAG AA standard of 4.5:1 for normal text, 3:1 for graphics). The schema should reference a WCAG contrast validation function.

- Format constraints should be enforced via regex patterns and enum lists:
  - Color formats: `^#[0-9a-fA-F]{6}$` (hex) or `^rgb\([0-9]+\s+[0-9]+\s+[0-9]+\)$` (RGB)
  - Spacing values: `^\d+px$` or `^\d+rem$` or `^\d+%$`
  - Font sizes: must be a positive number with unit
  - Z-index: integer 0–5000 range

- Validation results should capture context-specific compliance rules (e.g., "this color passes WCAG AA for headings but fails for body text") with severity levels guiding remediation priority.

- The schema should support optional "wcag_metadata" objects documenting contrast ratios, applicable text sizes, and background pairings.

---

## Key Question 5: How Should the Schema Handle Decorative Colors and Brand Colors?

### Takeaway

The schema should distinguish between three token types: (1) **Brand Primitives** (9 core colors like `--color-deepest-dark`, `--color-accent-pink`) with WCAG compliance enforcement, (2) **Semantic Colors** (derived from primitives, with guaranteed contrast ratios), and (3) **Decorative Colors** (neon glows, gradients, special effects) with relaxed validation and an exception approval workflow. Each category has different validation strictness and governance rules.

### Cited Findings

- **Brand Primitives (Strictly Validated):** TOA's design system defines 9 brand primitives with explicit WCAG compliance documentation:
  ```text
  | Token | Value | RGB | Usage | WCAG AA |
  | `--color-deepest-dark` | `#0a0e27` | rgb(10, 14, 39) | Primary dark background | 9.2:1 (white text) |
  | `--color-accent-pink` | `#e94b8e` | rgb(233, 75, 142) | Primary CTA, alerts | 5.2:1 (white) |
  ```
  — [Design Token Inventory § Brand Primitives](/.github/specs/DESIGN-TOKEN-INVENTORY.md)

- **Semantic Colors (Derived with Validation):** TOA defines semantic color variants (text, background, accent, status) derived from primitives with guaranteed contrast ratios:
  ```text
  | Token | Value | RGB | Usage | WCAG AA |
  | `--color-text-primary-dark` | `#f5f1e8` | rgb(245, 241, 232) | Main text on dark backgrounds | 9.2:1 |
  | `--color-status-success` | `#27ae60` | rgb(39, 174, 96) | Success states | 4.5:1 (white) |
  ```
  — [Design Token Inventory § Semantic Colors](/.github/specs/DESIGN-TOKEN-INVENTORY.md)

- **Decorative Colors (Future Extension):** Spec 008 audit identified decorative "neon glows" and "gradients" as out-of-system colors needing future design system extension. The remediation strategy notes: "Preserves decorative out-of-system colors (neon glows) for future design system extension." — [Spec 008 CSS Migration Phase 2](/.github/specs/008-css-migration-phase2/)

- **Governance for Out-of-System Colors:** The audit documentation states: "Identify gaps in color variables for decorative colors" and "Create new color tokens if design system needs extension," indicating that decorative colors require a separate approval workflow. — [Spec 008 Hardcoded Color Audit](/.github/specs/008-css-migration-phase2/HARDCODED-COLOR-AUDIT.md)

### Inferences

- The schema should define three categories with different validation rules:
  1. **Brand Primitives:** Requires WCAG compliance documentation, usage context mapping, and primary review approval before addition.
  2. **Semantic Colors:** Automatically derived from primitives with mathematical relationships enforced (e.g., lighter/darker variants follow a consistent lightness delta).
  3. **Decorative Colors:** Allows relaxed validation, requires exception approval workflow, and must be documented in a "pending extension" queue.

- Each token category should include a `token_type` field (enum: `"brand_primitive"`, `"semantic"`, `"decorative"`) with corresponding validation rules.

- Decorative colors should require `exception_approved_by` and `exception_approved_date` fields, with a special "exception_workflow" approval status.

---

## Key Question 6: What Exception Handling and Approval Workflow is Needed?

### Takeaway

The schema should support exception workflows through a `governance_metadata` object with fields: `approval_status` (enum: draft, pending_review, approved, rejected, exception_approved), `reviewed_by`, `review_date`, `approval_exceptions` (array of reason objects), and `deprecation_status` (enum: active, deprecated, removed). Exceptions are locked by decision (similar to TOA's locked decisions in CLAUDE.md) with cross-reference to spec/issue/PR documentation.

### Cited Findings

- **Decision Locking Pattern in CLAUDE.md:** TOA uses explicit decision locking for specifications:
  ```text
  | Decision | Status | Timeline | Details |
  |----------|--------|----------|---------|
  | **D1: Merge Spec 004** | ✅ **LOCKED** | Dec 3–5, 2026 | PR #699 → main, tag v1.0.0 |
  | **D2: Spec 002 Evaluation** | ✅ **LOCKED** | Jan 13–27, 2027 | 15-day provider evaluation |
  | **D3: Spec 005 Planning** | ✅ **LOCKED** | Feb 1–28, 2027 | Research & spec draft |
  ```
  This shows that approvals are tied to specification decisions and PR numbers. — [CLAUDE.md § Decision Approvals](./CLAUDE.md)

- **Governance & Validation Tracking:** The catalogue schema includes separate validation_result definitions with status tracking:
  ```json
  "approval_status": {
    "type": "string",
    "enum": ["draft", "published", "rejected"],
    "description": "Lifecycle status of asset"
  },
  "lifecycle_status": {
    "type": "string",
    "enum": ["draft", "published", "retired"],
    "description": "Asset status in catalogue"
  }
  ```
  — [catalogue-schema.json](/.github/specs/002-media-library/contracts/catalogue-schema.json)

- **Validation Check Types & Severity:** The catalogue documents multiple validation types with severity levels:
  ```json
  "check_type": {
    "type": "string",
    "enum": [
      "provenance_check",
      "duplicate_detection",
      "metadata_completeness",
      "format_validation",
      "broken_reference",
      "derivative_comparison"
    ]
  },
  "severity": {
    "type": "string",
    "enum": ["critical", "high", "low"]
  }
  ```
  — [catalogue-schema.json § ValidationResult](/.github/specs/002-media-library/contracts/catalogue-schema.json)

- **Run Tracking & Audit Trail:** The catalogue includes batch run tracking for validation audits:
  ```json
  "run_id": {
    "type": ["string", "null"],
    "examples": ["pre-publish-2026-12-15", "daily-scan-001", null]
  }
  ```
  — [catalogue-schema.json § ValidationResult](/.github/specs/002-media-library/contracts/catalogue-schema.json)

### Inferences

- The token schema should include a `governance_metadata` definition (similar to `validation_result` in catalogue-schema.json) with:
  - `approval_status` (enum: draft, pending_review, approved, rejected, exception_approved)
  - `review_decision_id` (reference to decision locking, e.g., "D2a-git-lfs-primary")
  - `reviewed_by` (reviewer name/email)
  - `review_date` (ISO 8601 timestamp)
  - `approval_exceptions` (array of exception objects with reason, approved_by, approved_date)
  - `deprecation_status` (enum: active, deprecated, removed)
  - `deprecation_reason` (optional, only if deprecated/removed)

- Exception approvals should require cross-referencing to specification decisions and PR/issue URLs for audit trails.

- The schema should support batch validation runs with `run_id` tracking to audit which validation rules were applied when.

---

## Key Question 7: How Do Relationships and Derived Values Work?

### Takeaway

Relationships between tokens (alias-of, derived-from, theme-override-of) should be modeled as separate `tokenRelationship` definitions (similar to `asset_relationship` in the catalogue schema). Derived values should include formula specifications (e.g., "RGB opacity variant" = base RGB + alpha 0.5) with mathematical validation to ensure consistency across variants.

### Cited Findings

- **Asset Relationship Pattern:** The catalogue schema models relationships as separate entities with clearly defined types:
  ```json
  "relationship_type": {
    "type": "string",
    "enum": ["derived_from", "variant_of", "used_in", "replaced_by"],
    "description": "derived_from: target is reformatted version of source. variant_of: alternative rendering..."
  }
  ```
  — [catalogue-schema.json § AssetRelationship](/.github/specs/002-media-library/contracts/catalogue-schema.json)

- **Semantic Color Derivation:** TOA's design system shows that semantic colors are derived from brand primitives. For example:
  - Brand Primitive: `--color-accent-pink` (#e94b8e)
  - Hover Variant: `--color-accent-pink-hover` (#d63a7a) — darker shade
  - Disabled Variant: `--color-accent-pink-disabled` (#f0a5c8) — lighter shade
  
  These follow implicit darkening/lightening rules but lack explicit formula documentation. — [Design Token Inventory § Accents](/.github/specs/DESIGN-TOKEN-INVENTORY.md)

- **Theme Overrides:** TOA's naming convention supports theme-specific tokens:
  ```css
  --color-text-primary-dark    /_ Dark theme variant _/
  --color-text-primary-light   /_ Light theme variant _/
  ```
  These demonstrate theme-specific relationship patterns. — [Design System Guidelines § Theme](/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)

- **Naming Convention Support for Variants:** The guidelines define variant naming support:
  ```text
  | Variant | Meaning | Example |
  | `hover` | Hovered state | `--color-accent-pink-hover` |
  | `active` | Active/pressed state | `--color-accent-pink-active` |
  | `disabled` | Disabled state | `--color-accent-pink-disabled` |
  ```
  — [Design System Guidelines § Complete Examples](/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)

### Inferences

- The schema should define a `tokenRelationship` entity similar to `assetRelationship` with types: `derived_from`, `theme_override`, `alias_for`, `variant_of`, `component_mapping`.

- For derived values, the schema should support optional `derivation_formula` fields that document the mathematical relationship:
  ```json
  "derivation_formula": {
    "type": "object",
    "properties": {
      "operation": { "enum": ["darken", "lighten", "opacity", "scale"] },
      "source_token": { "type": "string", "pattern": "^--[a-z]+" },
      "parameters": {
        "type": "object",
        "properties": {
          "amount": { "type": "number", "minimum": 0, "maximum": 100 },
          "unit": { "enum": ["percent", "absolute"] }
        }
      }
    }
  }
  ```
  This allows automated validation that derived values actually follow the documented formulas.

- Theme-specific overrides should be validated to ensure that all theme variants are defined together (no missing light/dark pairs) and that semantic meaning is preserved across themes.

---

## Implementation Recommendations

### Schema Structure Overview

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "$id": "https://toa-design-system.local/schemas/design-tokens.json",
  "title": "TOA Design System Token Schema",
  "version": "1.0",
  "type": "object",
  "definitions": {
    "token": {
      "title": "Design Token",
      "description": "A single design decision (color, spacing, typography, etc.) with governance metadata",
      "type": "object",
      "required": ["token_id", "name", "slug", "category", "value", "description", "governance_metadata"],
      "properties": {
        "token_id": { "type": "string", "pattern": "^[a-z0-9-]+$" },
        "name": { "type": "string", "minLength": 1 },
        "slug": { "type": "string", "pattern": "^--[a-z]+(-[a-z0-9]+)*$" },
        "category": { "enum": ["color", "spacing", "typography", "shadow", "border", "z-index", "transition", "easing"] },
        "semantic": { "type": "string", "pattern": "^[a-z]+(-[a-z]+)*$" },
        "value": { "type": ["string", "number"] },
        "description": { "type": "string" },
        "token_type": { "enum": ["brand_primitive", "semantic", "decorative"] },
        "wcag_metadata": { "$ref": "#/definitions/wcagMetadata" },
        "governance_metadata": { "$ref": "#/definitions/governanceMetadata" },
        "format_spec": { "type": "object" },
        "created_at": { "type": "string", "format": "date-time" },
        "updated_at": { "type": "string", "format": "date-time" }
      }
    },
    "tokenRelationship": {
      "title": "Token Relationship",
      "type": "object",
      "required": ["relationship_id", "source_token_id", "target_token_id", "relationship_type"],
      "properties": {
        "relationship_id": { "type": "string" },
        "source_token_id": { "type": "string" },
        "target_token_id": { "type": "string" },
        "relationship_type": { "enum": ["derived_from", "theme_override", "alias_for", "variant_of"] },
        "derivation_formula": { "type": "object" }
      }
    },
    "validationResult": {
      "title": "Validation Result",
      "type": "object",
      "required": ["result_id", "check_type", "status", "severity", "details"],
      "properties": {
        "result_id": { "type": "string" },
        "token_id": { "type": ["string", "null"] },
        "check_type": { "enum": ["wcag_compliance", "format_validation", "naming_convention", "derivation_check", "relationship_validation"] },
        "status": { "enum": ["pass", "fail", "partial", "unverifiable"] },
        "severity": { "enum": ["critical", "high", "low"] },
        "details": { "type": "string" },
        "timestamp": { "type": "string", "format": "date-time" }
      }
    },
    "wcagMetadata": {
      "title": "WCAG Compliance Metadata",
      "type": "object",
      "properties": {
        "contrast_ratio": { "type": "number", "minimum": 1 },
        "contrast_checked_against": { "type": "array", "items": { "type": "string" } },
        "wcag_level": { "enum": ["AA", "AAA"] },
        "usage_contexts": { "type": "array", "items": { "enum": ["heading", "body_text", "graphic", "disabled_state"] } }
      }
    },
    "governanceMetadata": {
      "title": "Governance & Approval Metadata",
      "type": "object",
      "required": ["approval_status"],
      "properties": {
        "approval_status": { "enum": ["draft", "pending_review", "approved", "rejected", "exception_approved"] },
        "review_decision_id": { "type": "string" },
        "reviewed_by": { "type": ["string", "null"] },
        "review_date": { "type": ["string", "null"], "format": "date-time" },
        "approval_exceptions": { "type": "array", "items": { "type": "object" } },
        "deprecation_status": { "enum": ["active", "deprecated", "removed"] },
        "deprecation_reason": { "type": ["string", "null"] }
      }
    }
  },
  "oneOf": [
    { "$ref": "#/definitions/token" },
    { "$ref": "#/definitions/tokenRelationship" },
    { "$ref": "#/definitions/validationResult" }
  ]
}
```

### Next Steps for Phase 3

1. **Detailed Schema Definition** (Phase 3): Expand definitions with complete property specifications, including all validation rules, format constraints, and enum options.

2. **Validation Rules Document**: Create WCAG_VALIDATION_RULES.md documenting:
   - Contrast ratio validation formulas
   - Format validation regex patterns
   - Derivation formula validation logic
   - Naming convention validation rules

3. **Implementation Harness**: Build Node.js/TypeScript validators using libraries like `ajv` (JSON Schema validator) and `polished` (color manipulation) for:
   - Schema validation (apply JSON Schema Draft-7 validation)
   - WCAG contrast ratio checking
   - Derivation formula verification
   - Naming convention enforcement

4. **Exception Workflow Document**: Define approval process for decorative colors and out-of-system tokens, including required fields and cross-references to spec decisions.

---

## Gaps & Open Questions

### Gaps from Research

1. **Custom Validation Logic Integration:** JSON Schema Draft-7 is limited to format, pattern, enum, and range constraints. WCAG contrast ratio validation requires custom logic (not built into JSON Schema). No research found on integrating custom validators with JSON Schema without an extra validation layer. *(Could be addressed by wrapping JSON Schema with custom validators in Phase 3 implementation)*

2. **Derivation Formula Specification:** No standard JSON Schema pattern found for documenting color transformation formulas (darken, lighten, opacity). The research found implicit relationships in TOA's existing tokens but no formal specification. *(Could be addressed by designing a custom `derivation_formula` object structure in Phase 3)*

3. **Theme Variant Consistency:** No research found on JSON Schema patterns for validating that theme variants (light/dark) are complete and semantically consistent. This would require cross-property validation logic. *(Could be addressed by custom validators in Phase 3)*

### Open Questions for Phase 3

1. Should the schema support both declarative token definitions (JSON files) and computed tokens (generated at build time)?

2. What's the approval process for adding new token categories (e.g., a future "animation" category)?

3. How should the schema handle backward compatibility when tokens are deprecated or renamed?

4. Should the validation harness run automatically in CI/CD, or as a pre-commit hook, or both?

---

## Sources & References

- [WordPress Gutenberg theme.json Schema](https://github.com/WordPress/gutenberg/tree/trunk/schemas/json) — Primary architectural reference
- [JSON Schema Draft-7 Specification](https://json-schema.org/draft-07/schema) — Validation language reference
- [Design System Guidelines v2.0](/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) — TOA token naming convention
- [Design Token Inventory](/.github/specs/DESIGN-TOKEN-INVENTORY.md) — Existing 180+ token definitions with WCAG compliance metadata
- [catalogue-schema.json](/.github/specs/002-media-library/contracts/catalogue-schema.json) — Pattern reference for governance, validation, and relationship modeling
- [CLAUDE.md § Decision Approvals](./CLAUDE.md) — Decision locking pattern used in this repository

---

## Document Metadata

**Author:** Claude Research Agent  
**Research Phase:** 2 (Architecture & Pattern Analysis)  
**Next Phase:** 3 (Implementation Harness & Validation Rules)  
**Status:** ✅ Research Complete  
**Last Updated:** 2026-12-10

