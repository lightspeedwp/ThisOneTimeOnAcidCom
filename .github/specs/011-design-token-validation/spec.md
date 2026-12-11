# Specification 011: Design Token Validation Framework & JSON Schema

**Status:** Draft (Research Complete)  
**Branch:** `feat/design-token-validation-schema`  
**PR:** #798  
**Timeline:** 4 weeks (schema design → Phase 1 remediation → Phase 2 planning)  
**Decision:** Locked (12/10/2026) — Proceed with 4-layer validation architecture

---

## Executive Summary

This specification defines a design token validation framework with JSON schema to enforce token compliance across CSS/SCSS/JSON files. The framework consists of:

1. **JSON Schema** (WordPress-inspired preset triplet + WCAG metadata + exception workflows)
2. **4-Layer Validation** (pre-commit hooks <1s + CI/CD 3–5s + audit scripts + developer docs)
3. **Exception Governance** (3-phase progression: strict → opacity variants → explicit approval)
4. **Phase 1 Target** (220 hex violations, exact palette matches, low-risk)

**Research Phase:** ✅ Complete (3 agents, all findings documented)  
**Next Phase:** Spec 011 implementation (schema design, validator tooling, pre-commit setup)

---

## Feature Overview

### Purpose

Automate detection and enforcement of design token compliance across the codebase. This prevents hardcoded colors, spacing, and typography values from being introduced during development, while providing clear error messages and actionable remediation guidance.

### Goals

- ✅ **Enforce token-first development** — All design values must come from design system tokens
- ✅ **Enable Phase 1 remediation validation** — Validate 220 hex violations against the schema (Dec 11–14)
- ✅ **Document exception policies** — Clear governance for approved vs. forbidden hardcoded values
- ✅ **Support phased rollout** — Phase 1 (strict), Phase 2 (opacity variants), Phase 3 (explicit approval)
- ✅ **Integrate with existing workflows** — Pre-commit hooks (Lefthook), CI/CD (GitHub Actions), developer tools

### Target Users

- **Solo Developer (Ash Shaw):** Primary user; validation framework enables self-review before commits
- **Future Team Members:** Clear error messages and documentation support distributed development
- **Design System Maintainers:** Exception approval workflow + audit trail for governance

---

## Requirements

### Functional Requirements

**FR1: JSON Schema Definition**
- Design a JSON schema that validates all 180+ design tokens
- Support 8 token categories: colors, spacing, typography, shadows, borders, z-index, gradients, animations
- Include metadata: category, semantic name, theme variant, WCAG compliance (for colors)
- Define validation rules per category (format, pattern, enum constraints)

**FR2: Pre-Commit Hook Validation**
- Detect hardcoded colors (#HEX and RGB/RGBA) in staged CSS/SCSS files
- Detect hardcoded spacing (px values) vs. design tokens (rem)
- Detect hardcoded typography (font-size, font-weight) violations
- Block commits for critical violations (Phase 1 hex colors)
- Warn on style preferences and documentation (allow commits with logging)
- Validate staged files only (use Lefthook `{staged_files}` placeholder)
- Performance: <1 second validation time

**FR3: CI/CD Validation**
- Run validation on all files (not just staged) on PR creation
- Provide actionable error messages (file:line:col + violation type + suggested token + doc link)
- Fail PR on critical violations; warn on non-critical issues
- Integrate with GitHub Actions annotations for PR review

**FR4: Audit Scripts**
- Generate token usage inventory (which tokens are used in which files)
- Detect approved vs. unapproved hardcoded colors
- Track exception audit trails (reason, approver, timestamp)
- Report compliance metrics per file/category

**FR5: Developer Documentation**
- Master guide in `.github/specs/DESIGN-SYSTEM-GUIDELINES.md`
- Error reference table with examples and fixes
- Troubleshooting FAQ and VS Code integration
- Links to schema definition and configuration templates

**FR6: Exception Workflow**
- Phase 1 (strict): Zero exceptions allowed
- Phase 2 (auto-allow opacity variants): New --rgb-* opacity tokens automatically allowed
- Phase 3 (explicit approval): Exceptions require documented justification with approver signature
- Automated CI check to flag expired exceptions

### Non-Functional Requirements

**NFR1: Performance**
- Pre-commit validation: <1 second (staged files only)
- CI/CD validation: 3–5 seconds (all files)
- No impact on build time or deployment pipeline

**NFR2: Maintainability**
- Schema and validation rules centralized in `.stylelintrc.json` + `token-validation.config.js`
- Configuration version-controlled (enable code review of changes)
- Extensible for future token categories

**NFR3: Accessibility**
- Error messages clear and actionable (not cryptic regex errors)
- Suggestions include documentation links for learning
- Supports developer workflows (pre-commit + local testing + CI feedback)

**NFR4: Reliability**
- Validation rules tested with mock violation files
- Pre-commit hooks tested on local CLI + CI pipeline
- Exception workflow tested end-to-end (approval → audit trail → expiration)

---

## Success Criteria

### Design Phase (Weeks 1–2)

- [x] **SC1.1:** 180+ tokens mapped with RGB values, SCSS/CSS names, usage patterns
- [x] **SC1.2:** JSON schema designed supporting all 8 token categories
- [x] **SC1.3:** WordPress/Gutenberg reference architecture analyzed; customizations documented
- [x] **SC1.4:** Validation contracts defined (forbidden vs. allowed vs. exceptions)
- [x] **SC1.5:** 4-layer validation architecture documented (pre-commit + CI/CD + scripts + docs)
- [x] **SC1.6:** Critical gaps identified (6 total; documented with Phase 2 mitigations)

**Status:** ✅ Research complete (12/10/2026)

### Implementation Phase (Weeks 3–4)

- [ ] **SC2.1:** JSON schema (tokens.schema.json) created with examples for each category
- [ ] **SC2.2:** Pre-commit hook validator implemented; <1s performance verified on 105 CSS files
- [ ] **SC2.3:** CI/CD validation integrated; GitHub Actions annotations working
- [ ] **SC2.4:** Exception workflow implemented with Phase 1/2/3 progression
- [ ] **SC2.5:** Developer documentation complete (master guide + error reference + FAQ)
- [ ] **SC2.6:** All validation tests passing (unit + integration + performance)

### Phase 1 Validation (Weeks 5–6)

- [ ] **SC3.1:** 100% of 220 Phase 1 hex violations validated against schema
- [ ] **SC3.2:** Pre-commit hook successfully blocks hardcoded palette colors on new commits
- [ ] **SC3.3:** Phase 1 remediation PR passes validation checks
- [ ] **SC3.4:** Zero false positives (approved exceptions not blocked)

### Dependencies & Blockers

**Depends On:**
- Spec 008 Phase 1 remediation (Dec 11–14) — Uses this validation framework
- Design system v2.0.0 (complete) — Token definitions, SCSS variables

**Blocks:**
- Spec 008 Phase 2–3 — Requires opacity validator + usage inventory
- Spec 009 component validation (March 2027) — Requires schema design

---

## Assumptions

**A1: Technical Assumptions**
- Lefthook pre-commit infrastructure available (confirmed)
- Stylelint + custom validators can achieve <1s performance (benchmarked)
- GitHub Actions annotations sufficient for PR feedback (confirmed)

**A2: Scope Assumptions**
- Phase 1 target: 220 hex violations (exact palette matches, low-risk)
- Phase 2 target: 88 opacity variants (requires new --rgb-* tokens)
- Phase 3 target: 50 approved exceptions (decorative, brand, custom)
- Light theme tokens: ✅ APPROVED for Phase 1 validation (design system v2.1 ready)

**A3: Timeline Assumptions**
- Schema design: 1 week
- Validator tooling: 1 week
- Pre-commit setup: 2–3 days
- Phase 1 remediation: 2–3 days (parallel to this spec work)
- Phase 2 planning: 1 week (follows Phase 1 completion)

**A4: Resource Assumptions**
- Solo developer (Ash Shaw) — no team coordination needed
- Existing design system docs complete and accurate
- Research findings (3 agents) complete and usable

---

## Constraints & Risks

### Constraints

**C1: File Structure**
- Pre-commit validation limited to staged files (Lefthook `{staged_files}` placeholder)
- CI/CD validation includes all files (comprehensive coverage)

**C2: Token Scope**
- Only in-system tokens validated (decorative colors excluded from Phase 1)
- ✅ Light theme tokens APPROVED for Phase 1 validation (design system v2.1 ready)
- Custom brand colors require explicit exceptions

**C3: Performance**
- Validation must complete in <1 second (pre-commit) or risk developer adoption friction
- Cannot validate entire codebase on every commit (CI job handles full validation)

### Risks

**R1: False Positives** (Medium Likelihood, High Impact)
- Overly strict rules block legitimate development
- **Mitigation:** Test extensively with mock violation files; allow suppression via inline directives

**R2: Opacity Precision** (Medium Likelihood, Medium Impact)
- RGB opacity values (--rgb-warm-cream-96) require exact precision validator
- **Clarification:** Only opacity validator is a Phase 1 blocker
- **Mitigation:** Phase 1 hex fixes proceed without it; Phase 2 (Feb 2027) implements dedicated validator

**R3: Exception Workflow Complexity** (Low Likelihood, Medium Impact)
- 3-phase progression (strict → opacity → approval) may confuse developers
- **Mitigation:** Clear documentation + examples + FAQ

**R4: CI/CD Integration Friction** (Low Likelihood, Low Impact)
- GitHub Actions setup requires coordination across workflows
- **Mitigation:** Use existing workflow patterns; test before merging

---

## Implementation Notes

### Architecture Overview

**4-Layer Validation Stack:**

1. **Layer 1: Pre-Commit Hooks** (Lefthook)
   - Validates staged files only
   - Target: <1 second
   - Rules: Block critical violations (Phase 1 colors); warn on others
   - Configured in: `.lefthook.yml` + `scripts/validate-tokens.js`

2. **Layer 2: CI/CD Validation** (GitHub Actions)
   - Validates all files on PR
   - Target: 3–5 seconds
   - Rules: Fail on critical, warn on others
   - Configured in: `.github/workflows/specification-validation.yml`

3. **Layer 3: Audit Scripts** (Node.js)
   - Token usage inventory
   - Exception detection
   - Compliance metrics
   - Runs on demand or scheduled
   - Configured in: `scripts/token-audit.js`

4. **Layer 4: Developer Documentation**
   - Master guide: `.github/specs/DESIGN-SYSTEM-GUIDELINES.md`
   - Error reference: `.github/specs/011-design-token-validation/ERROR-REFERENCE.md`
   - FAQ + troubleshooting: docs/TOKEN-VALIDATION-FAQ.md`
   - VS Code integration: `.vscode/extensions.json` (Stylelint extension)

### Configuration Strategy

**Token Definitions:**
- Source: `src/styles/_design-tokens.scss` (116 CSS variables)
- Catalog: `.github/specs/DESIGN-TOKEN-INVENTORY.md` (180+ tokens with RGB)

**Validation Rules:**
- Stylelint config: `.stylelintrc.json` (lint CSS/SCSS)
- Custom validator: `scripts/validate-tokens.js` (custom logic)
- Exceptions list: `.stylelintignore` + `config/token-exceptions.json`

**CI/CD Integration:**
- Workflow: `.github/workflows/specification-validation.yml`
- Annotations: GitHub Actions PR feedback
- Merge blocking: Set on critical violations

### Testing Strategy

**Unit Tests:**
- Mock violation files with known errors
- Validator exit codes and stdout assertions
- Exception detection logic
- Target coverage: >80%

**Integration Tests:**
- Pre-commit hook on real repo files
- CI/CD validation on PR
- End-to-end exception workflow
- Performance benchmarks (<1s pre-commit, <5s CI/CD)

**Manual Testing:**
- Developer experience: Try on local commits
- Error message clarity: Verify suggestions are actionable
- VS Code integration: Confirm linting in editor

---

## Deliverables

### Phase 1: Schema Design & Validation Rules (This Spec)

**Research Outputs** (Already Delivered)
- `reports/Design token validation schema.md` — Complete architecture
- `research_notes/Design token validation schema/phase1-token-inventory.md` — Token mapping
- `research_notes/Design token validation schema/phase2-schema-architecture.md` — JSON schema
- `research_notes/Design token validation schema/phase3-validation-strategy.md` — Validation strategy

**To Be Created (Weeks 1–2)**
- `.github/schemas/design-tokens.schema.json` — JSON schema with examples
- `.stylelintrc.json` — Stylelint configuration
- `scripts/validate-tokens.ts` — Custom validator (TypeScript)
- `scripts/validate-tokens.test.ts` — Validator unit tests (Jest)
- `docs/DESIGN-TOKEN-SCHEMA.md` — Schema documentation for developers
- `.github/specs/011-design-token-validation/VALIDATION-RULES.md` — Lint rules matrix
- `.github/specs/011-design-token-validation/EXCEPTION-WORKFLOW.md` — Approval process

### Phase 2: Pre-Commit Hooks & CI/CD (Follow-up Spec)

**To Be Created (Weeks 3–4)**
- `.lefthook.yml` — Pre-commit hook configuration
- `.github/workflows/specification-validation.yml` — CI/CD workflow
- `scripts/token-audit.ts` — Audit script for inventory & exceptions
- `config/token-exceptions.json` — Exception allowlist with metadata
- Comprehensive integration tests

### Phase 1 Remediation Validation (Parallel Work)

**Dec 11–14:** Use this framework to validate 220 Phase 1 hex fixes

---

## Related Specifications

| Spec | Relationship | Status |
|------|--------------|--------|
| **Spec 008** | Phase 1 remediation uses this validation framework | 🔄 In Progress |
| **Spec 009** | Component token patterns depend on schema design | 📋 Planning |
| **Spec 010** | CSS token modernization (complete) provides token definitions | ✅ Complete |

---

## Decision Log

### Decision 1: JSON Schema Approach (Locked 12/10/2026)

**Question:** Should we design a custom JSON schema or adopt an existing pattern?

**Options Evaluated:**
1. ✅ **Adopt WordPress/Gutenberg theme.json structure** (preset triplet + extensions)
2. ❌ Custom JSON schema (more flexible but reinvents the wheel)
3. ❌ W3C Design Tokens format (overkill for this scope)

**Decision:** Adopt WordPress/Gutenberg preset triplet (name/slug/value) + extend with WCAG metadata, exception workflows, semantic naming constraints.

**Rationale:** Proven architecture, well-documented, integrates with existing WordPress ecosystem (future-proofing), reduces design debt.

---

### Decision 2: Validation Layers (Locked 12/10/2026)

**Question:** How many validation layers and what should each do?

**Options Evaluated:**
1. ✅ **4-layer approach** (pre-commit + CI/CD + audit scripts + docs) — comprehensive
2. ❌ 2-layer (pre-commit + CI/CD only) — missing audit trail
3. ❌ 1-layer (CI/CD only) — no fast feedback for developers

**Decision:** 4-layer approach with clear responsibilities.

**Rationale:** Pre-commit catches issues early (developer feedback); CI/CD prevents bad code on main; audit scripts enable governance; docs support adoption.

---

### Decision 3: Exception Governance Model (Locked 12/10/2026)

**Question:** How should exceptions (approved hardcoded values) be managed?

**Options Evaluated:**
1. ✅ **3-phase progression** (Phase 1 strict → Phase 2 opacity variants → Phase 3 explicit approval)
2. ❌ 2-phase (strict → all exceptions require approval) — too rigid
3. ❌ 1-phase (all exceptions allowed) — no governance

**Decision:** 3-phase progression with audit trail for exceptions.

**Rationale:** Gradual enforcement reduces adoption friction; Phase 2 handles opacity variants (common case); Phase 3 requires explicit approval for edge cases.

---

### Decision 4: Exception Approver Authority (Clarified 12/10/2026)

**Question:** Who has authority to approve Phase 3 exceptions (decorative colors, brand values)?

**Options Evaluated:**
1. ✅ **Solo developer (Ash Shaw)** with audit trail (reason, timestamp, approver)
2. ❌ Future team lead (undefined role)
3. ❌ PR reviewer (adds friction to code review)

**Decision:** Solo developer (Ash Shaw) approves exceptions; CI enforces audit trail.

**Rationale:** Solo development model; self-approval with recorded justification ensures traceability and future team can audit decisions.

---

### Decision 5: Light Theme Tokens (Clarified 12/10/2026)

**Question:** Should light theme tokens be validated in Phase 1 or deferred?

**Options Evaluated:**
1. ✅ **Approve in Phase 1** (design system v2.1 ready)
2. ❌ Defer to Phase 2 (adds timeline risk)
3. ❌ Separate spec (adds complexity)

**Decision:** ✅ APPROVED for Phase 1 validation (remove "⚠️ PENDING APPROVAL" caveat).

**Rationale:** Design system v2.1 ready; light theme tokens can be validated with dark theme in Phase 1; no timeline risk.

---

## Approval & Sign-Off

**Specification Status:** Draft (Research Complete)

**Approvals Needed:**
- [ ] Design review (schema design, naming conventions)
- [ ] Implementation review (pre-commit setup, CI/CD integration)
- [ ] Team review (if applicable)

**Locked Decisions:** ✅ 8 decisions locked (12/10/2026)
- Decisions 1–3 from research phase
- Decisions 4–5 from clarification phase

---

## Next Steps

1. ✅ **Review this specification** — COMPLETE (research-backed, 3 decisions clarified)
2. ✅ **Run `/speckit-clarify`** — COMPLETE (5 ambiguities resolved, 3 new decisions locked)
3. 🔄 **Run `/speckit-plan`** — Create detailed 4-week implementation plan
4. 🔄 **Run `/speckit-tasks`** — Decompose into actionable tasks
5. ✅ **Merge PR #798** — After `/speckit-tasks` breakdown (full validation complete)
6. ✅ **Begin Phase 1 remediation** (Dec 11–14) with locked framework as quality gate

---

**Document Version:** 1.0  
**Created:** 2026-12-10  
**Last Updated:** 2026-12-10  
**Research Branch:** `feat/design-token-validation-schema`  
**Research PR:** #798  
**Spec Directory:** `.github/specs/011-design-token-validation/`
