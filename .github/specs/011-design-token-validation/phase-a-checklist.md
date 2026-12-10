# Phase A: Schema Design — Checklist & Daily Standup
**Duration:** Dec 11–15, 2026 (11 hours total)  
**Goal:** Define the JSON schema architecture that underpins all token validation, exception handling, and WCAG compliance enforcement.

---

## Phase Overview

| Workstream | Hours | Tasks | Status |
|-----------|-------|-------|--------|
| A1: JSON Schema Architecture | 3 | A1.1–A1.3 | ⬜ Not Started |
| A2: Validation Contracts | 2 | A2.1–A2.3 | ⬜ Not Started |
| A3: WCAG Compliance Framework | 3 | A3.1–A3.3 | ⬜ Not Started |
| A4: Exception Governance Model | 3 | A4.1–A4.4 | ⬜ Not Started |
| **TOTAL** | **11** | **13** | **📋 Tracking** |

---

## Workstream A1: JSON Schema Architecture (3 hours)

**Goal:** Design schema structure, token categories, and field specifications.

### A1.1: Preset Triplet Structure (1 hour)
- [ ] Review WordPress/Gutenberg `theme.json` reference schema
- [ ] Map TOA's naming convention to preset triplet (name, slug, value)
- [ ] Create base JSON schema skeleton with TOA token categories
- [ ] Document schema version and evolution strategy
- [ ] **Deliverable:** `src/schemas/design-tokens.schema.json` (skeleton)
- **Status:** ⬜ Not Started

### A1.2: Token Category Definitions (1 hour)
- [ ] Define all 8 categories: colors, spacing, typography, shadows, borders, z-index, gradients, animations
- [ ] Specify required fields for each category:
  - **Colors:** name, slug, value (hex/rgb/hsl), wcag_level, light_theme_equivalent, exceptions
  - **Spacing:** name, slug, value (px/rem), usage_notes
  - **Typography:** name, slug, font_family, font_size, font_weight, line_height
  - **Shadows:** name, slug, value (shadow definition), light_theme_equivalent
  - **Borders:** name, slug, value (border-radius/width), usage_notes
  - **Z-Index:** name, slug, value (integer), usage_context
  - **Gradients:** name, slug, value (gradient definition), wcag_compliant
  - **Animations:** name, slug, value (duration/easing), accessibility_notes
- [ ] Document category-specific constraints and validation rules
- [ ] **Deliverable:** Complete field specifications in schema
- **Status:** ⬜ Not Started

### A1.3: Derived Values & Relationships (1 hour)
- [ ] Design hover/focus variant handling (linked to base token)
- [ ] Specify opacity variant relationships (Phase 2)
- [ ] Document token inheritance and reference rules
- [ ] Handle light/dark theme token pairs
- [ ] **Deliverable:** Relationship documentation + schema examples
- **Status:** ⬜ Not Started

---

## Workstream A2: Validation Contracts (2 hours)

**Goal:** Define what constitutes "valid" token usage and enforcement rules.

### A2.1: Valid Token Usage Rules (1 hour)
- [ ] Define: "Must use `--color-*` variable, not hex"
- [ ] Define: "Must use `--spacing-*` variable, not `px` literals"
- [ ] Define: "Must use `--font-*` variable, not direct font-family"
- [ ] Specify forbidden values per category:
  - Pure black (#000000) → use --color-deepest-dark
  - Pure white (#ffffff) → use --color-warm-cream
  - Hardcoded px units → use spacing variables
  - Unnamed colors → use design token
- [ ] Document exceptions to these rules (Phase 1 strict, Phase 2/3 explicit approval)
- [ ] **Deliverable:** `docs/TOKEN-VALIDATION-RULES.md`
- **Status:** ⬜ Not Started

### A2.2: Exception Approval Workflow (0.5 hours)
- [ ] Design Phase 1 exception handling: **NONE** (strict enforcement, 220 hex fixes only)
- [ ] Design Phase 2 exception handling: Opacity variants (88 cases) with explicit approval
- [ ] Design Phase 3 exception handling: Decorative colors (50 cases) with audit trail
- [ ] Specify approval authority: Solo developer (Ash Shaw) + audit trail
- [ ] Document exception object schema:
  ```json
  {
    "phase": 1 | 2 | 3,
    "tokens_affected": ["token-name"],
    "reason": "string (why this exception exists)",
    "approved_by": "Ash Shaw",
    "approved_at": "ISO-8601 timestamp",
    "valid_until": "ISO-8601 timestamp or null (indefinite)"
  }
  ```
- [ ] **Deliverable:** Exception schema + workflow documentation
- **Status:** ⬜ Not Started

### A2.3: Suppression Syntax (0.5 hours)
- [ ] Design exception suppression comment syntax (e.g., `/* @token-exception: reason */`)
- [ ] Specify suppression scopes: file-wide, block, line-level
- [ ] Document validation of suppression comments (must reference approved exception)
- [ ] Handle audit trail integration with suppression
- [ ] **Deliverable:** Suppression syntax guide + examples
- **Status:** ⬜ Not Started

---

## Workstream A3: WCAG Compliance Framework (3 hours)

**Goal:** Define color contrast validation and compliance reporting.

### A3.1: Contrast Validation Rules (1 hour)
- [ ] Map all 180+ color tokens to WCAG AA/AAA compliance levels
- [ ] Define minimum contrast ratios:
  - **Normal Text:** 4.5:1 (AA), 7:1 (AAA)
  - **Large Text:** 3:1 (AA), 4.5:1 (AAA)
  - **UI Components:** 3:1 (AA)
- [ ] Specify validation matrix: color token → minimum background → minimum contrast ratio
- [ ] Handle light/dark theme pairs (must specify for both themes)
- [ ] Document exceptions (decorative colors, logos, etc.)
- [ ] **Deliverable:** Contrast validation rules + matrix
- **Status:** ⬜ Not Started

### A3.2: Light/Dark Theme Coverage (1 hour)
- [ ] Identify all tokens that MUST have light theme equivalents
- [ ] Define mapping: dark token → light token (must have same usage context)
- [ ] Specify validation: if dark token exists, light token MUST exist
- [ ] Handle tokens that work in both themes (e.g., spacing, typography)
- [ ] Document theme-specific constraints (e.g., "this color only in dark theme")
- [ ] **Deliverable:** Light/dark theme mapping schema
- **Status:** ⬜ Not Started

### A3.3: Compliance Reporting (1 hour)
- [ ] Design compliance report format:
  - Total tokens: X
  - Compliant tokens (AA): Y
  - Compliant tokens (AAA): Z
  - Exceptions: N
  - Coverage: X%
- [ ] Specify query API: "Get all tokens at WCAG AAA level"
- [ ] Handle compliance queries by category (e.g., "Get compliant color tokens")
- [ ] Document compliance trend tracking (baseline, improvement over time)
- [ ] **Deliverable:** Reporting schema + example reports
- **Status:** ⬜ Not Started

---

## Workstream A4: Exception Governance Model (3 hours)

**Goal:** Define 3-phase exception progression and audit trail.

### A4.1: Phase 1 Strict Enforcement (1 hour)
- [ ] Confirm: Phase 1 = NO exceptions, only 220 hex violations
- [ ] Define: Which files are Phase 1? (top-priority CSS files from Spec 008 audit)
- [ ] Specify: If exception found in Phase 1 file → immediate blocker
- [ ] Document: Transition path to Phase 2 (once Phase 1 complete)
- [ ] **Deliverable:** Phase 1 scope document + file list
- **Status:** ⬜ Not Started

### A4.2: Phase 2 Opacity Variants (1 hour)
- [ ] Specify: Phase 2 allows opacity variants (88 RGB/RGBA cases)
- [ ] Define approval rule: Explicit approval required (Ash Shaw + reason)
- [ ] Document: Valid opacity patterns (e.g., `rgb(246 242 235 / 50%)`)
- [ ] Specify: Opacity variants must map to base color token
- [ ] Handle: Opacity edge cases (gradient stops, shadow colors, etc.)
- [ ] **Deliverable:** Phase 2 exception rules + opacity pattern specs
- **Status:** ⬜ Not Started

### A4.3: Phase 3 Custom Exceptions (0.5 hours)
- [ ] Specify: Phase 3 handles 50 decorative/brand colors
- [ ] Define: Which colors qualify? (neon glows, brand-specific, third-party, etc.)
- [ ] Require: Explicit approval + documented reason + expiration date (optional)
- [ ] Specify: Audit trail must record: phase, tokens, reason, approver, timestamp
- [ ] Document: Review cadence (quarterly? annual?) for Phase 3 exceptions
- [ ] **Deliverable:** Phase 3 exception rules + audit trail spec
- **Status:** ⬜ Not Started

### A4.4: Audit Trail & Reporting (0.5 hours)
- [ ] Design exception audit log format:
  ```json
  {
    "phase": 2 | 3,
    "tokens": ["token-name"],
    "reason": "string",
    "approved_by": "Ash Shaw",
    "approved_at": "ISO-8601",
    "file": "path/to/file",
    "line_numbers": [42, 43],
    "valid_until": "ISO-8601 or null"
  }
  ```
- [ ] Specify: Where audit log lives? (config/token-exceptions.json)
- [ ] Handle: Exception expiration detection (warn if expired)
- [ ] Document: How to review exceptions (what queries to run)
- [ ] **Deliverable:** Audit trail schema + exception queries
- **Status:** ⬜ Not Started

---

## Daily Standup Template

**Use this daily (Dec 11–15) to track progress:**

```markdown
## Standup: [DATE]

### Today's Work
- Task: [A1.1–A4.4]
- Hours: [X/11 total]
- Status: ⬜ Not Started | 🟡 In Progress | 🟢 Complete

### Blockers
- [Any gaps in DESIGN-SYSTEM-GUIDELINES.md?]
- [Missing WordPress reference schemas?]
- [Unclear on token category fields?]

### Next
- Tomorrow's tasks: [list A1–A4]

### Confidence
- Schema design on track? YES / CONCERN
- Ready for Phase B handoff (Dec 18)? YES / NEEDS WORK
```

---

## Success Criteria

- [ ] All 13 tasks (A1.1–A4.4) complete
- [ ] `src/schemas/design-tokens.schema.json` validates all 180+ tokens without errors
- [ ] Exception handling supports Phase 1 (strict) → Phase 2 (opacity) → Phase 3 (custom)
- [ ] WCAG compliance rules can be queried per token
- [ ] Audit trail structure supports solo-developer approval workflow
- [ ] Schema is extensible for Phase 2+ light theme and custom validators
- [ ] All deliverables documented and in `/docs/` or `/src/schemas/`
- [ ] Zero blocking issues for Phase B kickoff

---

## Resources

- **Reference:** `.github/specs/DESIGN-SYSTEM-GUIDELINES.md` (master token reference)
- **Inventory:** `.github/specs/DESIGN-TOKEN-INVENTORY.md` (all 180+ tokens)
- **Audit:** `research_notes/Design token validation schema/phase1-token-inventory.md` (Spec 008 findings)
- **WordPress:** https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json
- **Spec 011:** `.github/specs/011-design-token-validation/spec.md` (requirements)

---

## Phase A Status Summary

**Start Date:** Dec 11, 2026  
**Target Completion:** Dec 15, 2026  
**Total Hours:** 11  
**Deliverables:** 4 (schema, rules, exception governance, audit trail)

| Milestone | Date | Status |
|-----------|------|--------|
| A1 JSON Schema Architecture | Dec 12 | ⬜ Pending |
| A2 Validation Contracts | Dec 13 | ⬜ Pending |
| A3 WCAG Compliance Framework | Dec 14 | ⬜ Pending |
| A4 Exception Governance Model | Dec 15 | ⬜ Pending |
| Phase B Handoff Ready | Dec 15 EOD | ⬜ Pending |

---

*Last Updated: 2026-12-10*  
*Next: Create feat/spec-011-phase-a-schema branch and begin A1.1*
