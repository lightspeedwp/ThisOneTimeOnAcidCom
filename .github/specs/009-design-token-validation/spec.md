# Specification 009: Design Token Validation & CSS Token Implementation Strategy

**Status:** 📋 Specification Phase  
**Branch:** `feat/spec-009-design-token-validation`  
**Timeline:** January 2027 (3 months)  
**Owner:** Ash Shaw (Solo Development)

---

## 1. Overview

Implement a comprehensive design token validation infrastructure for ThisOneTimeOnAcidCom's design system, enabling automated enforcement of CSS/SCSS/JSON token usage, elimination of hardcoded color values across 105 CSS files, and JSON schema validation for token definitions.

**Goal:** 100% token compliance across the codebase with <10s pre-commit validation and <60s CI feedback.

---

## 2. Feature Scope

### What This Spec Covers
- **Design Token Validation Framework:** Pre-commit hooks, CI/CD pipeline integration, linting rules
- **JSON Schema for Token Definitions:** Structured validation of token metadata, relationships, and approval workflows
- **Hardcoded Color Remediation:** 3-phase migration strategy for 1,312 hardcoded color instances (416 hex + 896 RGB/RGBA)
- **File Type Coverage:** CSS/SCSS, JSON, JavaScript/TypeScript, HTML/Markdown
- **Exception Handling:** Policy for decorative colors, brand colors, third-party integrations

### What This Spec Does NOT Cover
- Design system v3.0 expansion (future Q2 2027)
- Component library refactoring (separate spec)
- Figma sync integration (defer to Spec 006)
- Performance optimization beyond validation (<10s target)

---

## 3. Requirements

### 3.1 Functional Requirements

#### F1: Token Inventory & Mapping
- Catalog all 180+ design tokens across 8 categories (colors, spacing, typography, shadows, borders, z-index, gradients, transitions)
- Map hardcoded values to token equivalents (1,312 instances)
- Document in-system (safe to migrate) vs. out-of-system (keep as-is) colors
- Create migration lookup table (hex/RGB → token name)

#### F2: JSON Schema Validation
- Design JSON schema for token definitions (inspired by WordPress Gutenberg theme.json)
- Support token metadata: name, value, category, WCAG compliance, deprecation status, aliases
- Validate token relationships: color contrast pairs, spacing scales, typography families
- Track approval workflows: proposed → approved → released

#### F3: Pre-Commit Validation (Tier 1)
- Stylelint rules: forbid hardcoded colors in CSS/SCSS, enforce variable usage
- Branch name validation: enforce `feat/spec-009-*` naming
- Build verification: fast build check (<5s)
- Performance target: <10s total pre-commit hook execution

#### F4: CI/CD Validation (Tier 2)
- GitHub Actions workflow: run full linting suite on PR
- Coverage across file types: CSS/SCSS, JSON, JavaScript/TypeScript, HTML
- Actionable feedback: line numbers, suggested fixes, token aliases
- Performance target: <60s CI feedback (allow failures to surface without blocking)
- Drift detection: configuration consistency check

#### F5: Hardcoded Color Remediation
- **Phase 1 (220 hex instances):** Pure white, black, warm tones → Safe token migration
- **Phase 2 (100 RGB opacity):** `rgb(X Y Z / N%)` variants → New RGB tokens with opacity support
- **Phase 3 (50 decorative):** Neon glows, brand colors, gradients → Mark as exceptions or extend tokens
- Provide remediation scripts & guidance for each phase

#### F6: Exception Handling Policy
- **In-system colors:** `#fff`, `#000`, warm palette → Migrate to tokens
- **Decorative colors:** `#FF10F0` (neon), `#39FF14` (lime) → Keep hardcoded with justification
- **Brand colors:** Facebook blue, Spotify green → Keep hardcoded (third-party brands)
- **Custom implementations:** `rgb(15 15 15 / X%)` → Review and potentially tokenize
- Document exception rationale in comments and central registry

#### F7: Validation Troubleshooting
- Common error patterns and fixes
- Performance targets for each stage
- Fallback strategies if validation fails
- Logging & debugging output

### 3.2 Non-Functional Requirements

#### NF1: Performance
- Pre-commit hooks: <10 seconds total
- CI/CD linting: <60 seconds for feedback
- Build verification: <5 seconds
- No regression in dev server startup time

#### NF2: Maintainability
- Validation rules versioned in codebase (.stylelintrc.json, etc.)
- Schema definition centralized and reusable
- Clear documentation for adding new tokens
- Automatic linting on save (IDE integration optional)

#### NF3: Accessibility (WCAG 2.2 AA)
- All token values must meet WCAG contrast requirements
- Color pairs documented with contrast ratios
- Large-text definitions: 18pt regular or 14pt bold
- Validation includes contrast checking in CI

#### NF4: Scalability
- Support up to 300+ tokens (current 180+)
- Handle CSS files up to 10MB without slowdown
- Support future file type additions (Vue, Svelte, etc.)

---

## 4. Success Criteria

### Primary Criteria (Must Have)
- ✅ All 180+ tokens documented with WCAG compliance
- ✅ JSON schema designed and validated
- ✅ Pre-commit hooks installed and <10s execution
- ✅ CI/CD validation passing on 25+ test files
- ✅ Phase 1 hex remediation complete (220 instances → tokens)
- ✅ Exception policy documented with 50+ examples
- ✅ Zero hardcoded colors in migrated files (Phase 1-2)
- ✅ All tests passing (1,690+ suite)
- ✅ No configuration drift detected

### Secondary Criteria (Nice to Have)
- ✅ Phase 2 RGB opacity remediation (100 instances)
- ✅ Phase 3 decorative color review (50 instances)
- ✅ Validation script generated (npm run validate:tokens)
- ✅ IDE integration guide (VS Code, etc.)
- ✅ Performance benchmarks documented

### Quality Gates
- Build succeeds: `npm run build` completes in <3s
- Tests pass: `npm test` passes all 1,690+ tests
- Linting clean: No Stylelint or ESLint errors
- Drift detection: No configuration drift
- WCAG 2.2 AA compliance: All token values pass contrast checks

---

## 5. Assumptions

### Technical Assumptions
- Design system v2.0 (116 CSS variables) is stable and in use
- 105 CSS files are the primary styling surface (no Tailwind or CSS-in-JS framework)
- Git pre-commit hooks are enforced via Lefthook (existing)
- GitHub Actions CI/CD is available for validation
- JSON schema validation libraries (ajv, etc.) can be installed

### Resource Assumptions
- Solo developer (Ash Shaw) owns this work
- No external design or QA team required
- Existing design token documentation (DESIGN-SYSTEM-GUIDELINES.md) is authoritative
- Figma Make is NOT required for this spec (separate from Spec 006)

### Timeline Assumptions
- Specification complete by Dec 31, 2026
- Phase 1 remediation: Jan 1–15, 2027
- Phase 2–3 remediation: Jan 16–31, 2027
- Full completion by Jan 31, 2027

### Dependency Assumptions
- Spec 008 Phase 1 (hex remediation audit) completed successfully ✅
- Spec 004 (Navigation) is live in production ✅
- Design system v2.0 tokens are stable ✅
- No breaking changes to token definitions during implementation

---

## 6. Constraints & Dependencies

### Constraints
- **File count:** 105 CSS files must be validated without timeout
- **Performance:** Pre-commit <10s, CI <60s (non-blocking)
- **Compatibility:** Must work with existing Lefthook configuration
- **Backward compatibility:** No breaking changes to token names or values

### Dependencies
- **Spec 008 Phase 1:** Hardcoded color audit (prerequisite) ✅ COMPLETE
- **Design System Guidelines:** `.github/specs/DESIGN-SYSTEM-GUIDELINES.md` (reference)
- **Token Inventory:** `.github/specs/DESIGN-TOKEN-INVENTORY.md` (reference)
- **CI/CD Access:** GitHub Actions workflows (available)
- **Linting Tools:** Stylelint (installed), ESLint (installed), JSON schema validation (to install)

---

## 7. Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Pre-commit hooks timeout (>10s) | Dev friction, skipped validation | Profile performance, optimize rules, consider parallel execution |
| Phase 1 remediation breaks styles | Visual regressions | Comprehensive visual regression testing, careful hex↔token mapping |
| JSON schema too strict | Validation failures block releases | Iterative schema refinement, exception handling layer |
| Token naming conflicts | Migration confusion | Centralized lookup table, automation scripts |
| Exception policy misunderstood | Incorrect remediation | Clear documentation, examples, inline comments |

---

## 8. Implementation Notes

### Phase Breakdown

#### Phase 0: Specification & Schema (Complete by Dec 31, 2026)
- ✅ Spec 009 finalized
- JSON schema finalized
- Validation rules drafted
- Pre-commit hook strategy locked

#### Phase 1: Hex Remediation (Jan 1–15, 2027)
- Migrate 220 hex instances (#fff, #000, warm tones)
- Safe mappings (no visual impact)
- Testing: visual regression + unit tests

#### Phase 2: RGB Opacity (Jan 16–23, 2027)
- Migrate 100 `rgb(X Y Z / N%)` instances
- Add opacity-aware tokens to design system
- Testing: visual regression + unit tests

#### Phase 3: Decorative Review (Jan 24–31, 2027)
- Review 50 decorative/brand colors
- Document exceptions
- Final validation

### Technology Stack
- **Linting:** Stylelint (CSS/SCSS), ESLint (JS/TS), JSON schema validation
- **CI/CD:** GitHub Actions (validation workflow)
- **Pre-commit:** Lefthook (existing)
- **Testing:** Jest (1,690+ tests)
- **Documentation:** Markdown (specs), HTML (style guide)

---

## 9. Success Metrics

| Metric | Target | Verification |
|--------|--------|--------------|
| Token validation coverage | 100% of CSS/SCSS files | Linting report, CI check |
| Hardcoded color remediation | 100% of 1,312 instances (Phases 1-3) | File audit, grep results |
| Pre-commit performance | <10 seconds | Lefthook timing logs |
| CI feedback time | <60 seconds | GitHub Actions workflow metrics |
| Test pass rate | 100% (1,690+ tests) | Jest report |
| WCAG compliance | 100% (AA minimum) | Contrast ratio validation |
| Configuration drift | 0 detected | Drift detection workflow |

---

## 10. Deliverables

| Deliverable | Location | Status |
|-------------|----------|--------|
| Spec 009 (this document) | `.github/specs/009-design-token-validation/spec.md` | In Progress |
| Implementation Guide | `.github/specs/009-design-token-validation/IMPLEMENTATION-GUIDE.md` | ✅ DONE |
| JSON Schema Document | `.github/specs/009-design-token-validation/design-tokens.schema.json` | Planned |
| Remediation Scripts | `.github/specs/009-design-token-validation/scripts/` | Planned |
| Validation Rules | `.stylelintrc.json`, `.eslintrc.json` | Planned |
| Exception Registry | `.github/specs/009-design-token-validation/EXCEPTIONS.md` | Planned |
| Phase 1-3 Tasks | `.github/specs/009-design-token-validation/tasks.md` | Planned |

---

## 11. References

- **Implementation Guide:** `.github/specs/009-design-token-validation/IMPLEMENTATION-GUIDE.md`
- **Design System Guidelines:** `.github/specs/DESIGN-SYSTEM-GUIDELINES.md`
- **Token Inventory:** `.github/specs/DESIGN-TOKEN-INVENTORY.md`
- **Spec 008 (Phase 1 Audit):** `.github/specs/008-css-migration-phase2/`
- **WordPress Gutenberg Schema:** https://github.com/WordPress/gutenberg/tree/trunk/schemas/json

---

**Specification Status:** 📋 DRAFT  
**Next Step:** `/speckit-clarify` to resolve ambiguities and lock requirements

---

*Generated by Claude Haiku 4.5*  
*Date: 2026-12-10*  
*Branch: feat/spec-009-design-token-validation*
