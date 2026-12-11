# Implementation Plan: Spec 011 - Design Token Validation Framework

**Status:** Draft (Ready for Review)  
**Timeline:** 4 weeks (Dec 11, 2026 – Jan 10, 2027)  
**Developer:** Ash Shaw (Solo)  
**Parallel Work:** Spec 008 Phase 1 remediation (Dec 11–14)

---

## Executive Summary

This plan breaks down Spec 011 into 4 phases spanning 4 weeks:

1. **Phase A (Week 1):** JSON Schema Design — Design tokens.schema.json, validation rules
2. **Phase B (Week 2):** Validator Tooling — TypeScript validator, unit tests, Stylelint config
3. **Phase C (Week 3):** Pre-Commit Integration — Lefthook setup, local validation testing
4. **Phase D (Week 4):** CI/CD & Documentation — GitHub Actions, error reference, FAQ

**Parallel Work:** Phase 1 remediation (Dec 11–14) validates 220 hex fixes against schema-in-progress

**Critical Path:** Schema design → Validator → Pre-commit hooks → CI/CD (each blocks next phase)

---

## Phase Overview & Dependencies

```text
┌─────────────────────────────────────────────────────────────┐
│ Phase A: Schema Design (Week 1) [DEC 11-15]                │
│ - tokens.schema.json                                        │
│ - Validation rules matrix                                   │
│ - Exception workflow template                               │
│ Output: JSON schema + configuration templates               │
│ Blocks: Phase B, Phase 1 remediation validation starts     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ Phase B: Validator Tooling (Week 2) [DEC 18-22]            │
│ - validate-tokens.ts (TypeScript)                           │
│ - Stylelint configuration                                   │
│ - Unit tests (Jest)                                         │
│ Output: Working validator, <1s performance verified         │
│ Blocks: Phase C, pre-commit setup                           │
│ Depends: Phase A schema                                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ Phase C: Pre-Commit Setup (Week 3) [DEC 25-29]             │
│ - Lefthook configuration                                    │
│ - Hook scripts                                              │
│ - Local testing + validation                                │
│ Output: Pre-commit hooks working (<1s, staged files)        │
│ Blocks: Phase D, merge to main                              │
│ Depends: Phase B validator                                  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ Phase D: CI/CD & Documentation (Week 4) [JAN 1-10]         │
│ - GitHub Actions workflow                                   │
│ - Error reference documentation                             │
│ - FAQ + troubleshooting                                     │
│ Output: Full validation framework live                      │
│ Blocks: Phase 2 planning                                    │
│ Depends: Phase C pre-commit                                 │
└─────────────────────────────────────────────────────────────┘
                            ↓
              ✅ READY FOR PHASE 2 (FEB 2027)
```

---

## Detailed Phase Breakdown

### Phase A: JSON Schema Design (Week 1: Dec 11–15)

**Objective:** Design comprehensive JSON schema that validates all 180+ tokens and defines validation contracts.

**Milestones:**

**A1: Token Schema Structure (Dec 11)**
- Review WordPress/Gutenberg preset triplet (name/slug/value)
- Design token metadata fields (category, semantic name, theme variant, WCAG compliance)
- Create schema skeleton with 8 categories (colors, spacing, typography, shadows, borders, z-index, gradients, animations)
- Document naming conventions (--category-name-variant)

**Tasks:**
- [ ] A1.1: Read WordPress theme.json schema reference (1 hr)
- [ ] A1.2: Design token metadata structure (2 hrs)
- [ ] A1.3: Create JSON schema skeleton (1 hr)
- [ ] A1.4: Document naming convention rules (1 hr)

**Success Criteria:**
- Schema skeleton includes all 8 categories
- Metadata fields cover: name, slug, value, category, semantic, theme, variant, wcag_ratio
- Naming rules documented with examples
- Schema compiles without syntax errors

---

**A2: Validation Rules per Category (Dec 12–13)**
- Colors: hex/RGB format validation, WCAG AA/AAA ratios, palette membership
- Spacing: rem units, scale (4px–64px), opacity percentages
- Typography: font families, sizes, weights, line heights, responsive variants
- Shadows: CSS string format validation
- Borders: CSS string format validation
- Z-index: numeric scale (1–1000)
- Gradients: CSS gradient format validation
- Animations: keyframe references, timing functions

**Tasks:**
- [ ] A2.1: Color validation rules (2 hrs)
- [ ] A2.2: Spacing validation rules (1.5 hrs)
- [ ] A2.3: Typography validation rules (1.5 hrs)
- [ ] A2.4: Complex types (shadows, borders, z-index, gradients, animations) (1.5 hrs)
- [ ] A2.5: Create validation rules matrix (1 hr)

**Success Criteria:**
- Validation rules defined per category
- Rules include format, pattern, enum, range constraints
- Validation rules matrix documented with examples
- All rules testable via JSON Schema validators

---

**A3: Exception Workflow & Tokens (Dec 14–15)**
- Exception approval workflow (Phase 1 strict, Phase 2 opacity-allow, Phase 3 explicit approval)
- Exception metadata (reason, approver, timestamp, expiration)
- Decorative color allowlist (neon glows, brand accents)
- Custom black decision (brand black vs. deepest-dark definition)
- Light theme token approval (now approved for Phase 1)

**Tasks:**
- [ ] A3.1: Document exception workflow (3-phase progression) (1 hr)
- [ ] A3.2: Create exception metadata template (1 hr)
- [ ] A3.3: Define decorative color boundaries (1 hr)
- [ ] A3.4: Custom black decision (get design input) (1 hr)
- [ ] A3.5: Light theme token validation scope (0.5 hr)

**Success Criteria:**
- Exception workflow documented with approval process
- Exception metadata template created (JSON schema)
- Decorative color allowlist defined
- Custom black decision documented
- Phase 1 scope includes light theme validation

---

**A4: tokens.schema.json Creation (Dec 15)**
- Combine all schema elements into single JSON Schema file
- Add examples for each category
- Validate schema compiles
- Add comments for maintainability

**Tasks:**
- [ ] A4.1: Create tokens.schema.json with all elements (2 hrs)
- [ ] A4.2: Add examples for each category (1 hr)
- [ ] A4.3: Validate schema using JSON Schema validator (0.5 hr)
- [ ] A4.4: Create SCHEMA-DESIGN.md documentation (1 hr)

**Success Criteria:**
- tokens.schema.json created and validated
- Examples provided for all 8 categories
- Schema documentation complete
- Ready to hand off to Phase B

**Phase A Timeline:** 11 hours over 5 days (Dec 11–15)

**Phase A Blockers/Risks:**
- R1: Custom black decision requires design input (mitigation: use deepest-dark as default)
- R2: Schema complexity may need refactoring (mitigation: start simple, extend later)

---

### Phase B: Validator Tooling (Week 2: Dec 18–22)

**Objective:** Implement TypeScript validator, Stylelint configuration, and unit tests to enforce schema compliance.

**Milestones:**

**B1: Custom Validator Script (Dec 18–19)**
- Read tokens.schema.json
- Lint CSS/SCSS for hardcoded colors (#HEX and RGB/RGBA)
- Lint CSS/SCSS for hardcoded spacing (px values)
- Lint CSS/SCSS for hardcoded typography (font-size, font-weight)
- Report violations with file:line:col + suggestion
- Performance: <1 second on 105 CSS files

**Tasks:**
- [ ] B1.1: Design validator architecture (1 hr)
- [ ] B1.2: Create validate-tokens.ts skeleton (1 hr)
- [ ] B1.3: Implement color validation logic (2 hrs)
- [ ] B1.4: Implement spacing validation logic (1.5 hrs)
- [ ] B1.5: Implement typography validation logic (1.5 hrs)
- [ ] B1.6: Error message formatting (1 hr)
- [ ] B1.7: Performance optimization + benchmarking (1 hr)

**Success Criteria:**
- Validator reads tokens.schema.json and validates CSS/SCSS
- Detects all 3 violation categories (colors, spacing, typography)
- Reports file:line:col + violation type + suggested token
- Performance: <1 second on 105 CSS files
- Exit codes: 0 (pass), 1 (fail), 2 (error)

---

**B2: Stylelint Configuration (Dec 19–20)**
- Create .stylelintrc.json with custom rules
- Integrate with custom validator
- Configure severity levels (error vs. warning)
- Add .stylelintignore for exceptions

**Tasks:**
- [ ] B2.1: Create .stylelintrc.json template (1 hr)
- [ ] B2.2: Configure custom rule integration (1 hr)
- [ ] B2.3: Set severity levels (error/warning) (1 hr)
- [ ] B2.4: Create .stylelintignore with Phase 1 exceptions (1 hr)
- [ ] B2.5: Test Stylelint on sample CSS files (1 hr)

**Success Criteria:**
- .stylelintrc.json created and working
- Custom rules configured correctly
- Exceptions properly ignored
- Stylelint runnable via npm script

---

**B3: Unit Tests (Dec 20–21)**
- Mock violation files with known errors
- Test validator exit codes and stdout
- Test exception detection logic
- Test performance benchmarks
- Target coverage: >80%

**Tasks:**
- [ ] B3.1: Create test fixtures (mock violation files) (1 hr)
- [ ] B3.2: Write unit tests for color validation (1.5 hrs)
- [ ] B3.3: Write unit tests for spacing validation (1 hr)
- [ ] B3.4: Write unit tests for typography validation (1 hr)
- [ ] B3.5: Write performance benchmark tests (1 hr)
- [ ] B3.6: Run coverage report (0.5 hr)

**Success Criteria:**
- 15+ unit tests written
- All tests passing
- Coverage >80% (statements, branches, functions, lines)
- Performance tests confirm <1s threshold
- Tests runnable via `npm test`

---

**B4: Integration Testing (Dec 21–22)**
- Test validator on real 105 CSS files
- Verify no false positives/negatives
- Benchmark performance on full codebase
- Document any edge cases

**Tasks:**
- [ ] B4.1: Run validator on all 105 CSS files (0.5 hr)
- [ ] B4.2: Review and categorize violations (1 hr)
- [ ] B4.3: Verify no false positives (1 hr)
- [ ] B4.4: Performance benchmark on full codebase (0.5 hr)
- [ ] B4.5: Document integration test results (1 hr)

**Success Criteria:**
- Validator runs successfully on full codebase
- Violations categorized and reasonable
- No false positives identified
- Performance <1s confirmed
- Integration test report documented

**Phase B Timeline:** 20 hours over 5 days (Dec 18–22)

**Phase B Blockers/Risks:**
- R1: Validator performance may exceed 1s (mitigation: profile and optimize)
- R2: False positives on approved exceptions (mitigation: refine exception detection)

---

### Phase C: Pre-Commit Integration (Week 3: Dec 25–29)

**Objective:** Integrate validator into Lefthook pre-commit hooks and test local development workflow.

**Milestones:**

**C1: Lefthook Hook Configuration (Dec 25–26)**
- Add token-validation hook to .lefthook.yml
- Run validator on staged files only (use {staged_files})
- Configure severity (block on critical, warn on others)
- Add hook logging and performance metrics

**Tasks:**
- [ ] C1.1: Review existing .lefthook.yml structure (0.5 hr)
- [ ] C1.2: Create token-validation hook configuration (1 hr)
- [ ] C1.3: Implement {staged_files} filtering (1 hr)
- [ ] C1.4: Configure severity levels (error/warn) (0.5 hr)
- [ ] C1.5: Add logging and performance metrics (1 hr)

**Success Criteria:**
- .lefthook.yml updated with token-validation hook
- Hook runs on staged files only
- Performance <1s verified
- Logging captures violations + timing
- Configuration documented

---

**C2: Local Testing & Validation (Dec 26–28)**
- Create test commits with known violations
- Verify hook blocks critical violations
- Verify hook warns on non-critical issues
- Verify hook performance on various file sizes
- Test exception handling (should allow approved values)

**Tasks:**
- [ ] C2.1: Create test violation files (colors, spacing, typography) (1 hr)
- [ ] C2.2: Test hook blocks color violations (1 hr)
- [ ] C2.3: Test hook warns on style violations (0.5 hr)
- [ ] C2.4: Test exception handling (allow approved colors) (1 hr)
- [ ] C2.5: Performance testing on various file sizes (1 hr)
- [ ] C2.6: Document test results (1 hr)

**Success Criteria:**
- All test violations caught by hook
- Critical violations block commits
- Warnings allow commits with logging
- Performance <1s on all test cases
- Exception handling verified
- Test report documented

---

**C3: Documentation & Troubleshooting (Dec 28–29)**
- Create developer guide for running pre-commit locally
- Document error messages and solutions
- Create troubleshooting FAQ
- Add VS Code Stylelint extension recommendations

**Tasks:**
- [ ] C3.1: Create PRE-COMMIT-GUIDE.md (1 hr)
- [ ] C3.2: Create ERROR-REFERENCE.md with examples (1.5 hrs)
- [ ] C3.3: Create TROUBLESHOOTING-FAQ.md (1 hr)
- [ ] C3.4: Add VS Code extension recommendations (0.5 hr)

**Success Criteria:**
- Developer guide explains pre-commit workflow
- Error reference provides solutions for each violation type
- FAQ covers common issues
- VS Code integration documented

**Phase C Timeline:** 13 hours over 5 days (Dec 25–29)

**Phase C Blockers/Risks:**
- R1: Hook performance regression during testing (mitigation: profile before/after)
- R2: Developer experience friction (mitigation: clear documentation + FAQ)

---

### Phase D: CI/CD & Documentation (Week 4: Jan 1–10)

**Objective:** Integrate validation into GitHub Actions CI/CD pipeline and complete all documentation.

**Milestones:**

**D1: GitHub Actions Workflow (Jan 1–3)**
- Create .github/workflows/specification-validation.yml
- Run validator on all files (not just staged)
- Output GitHub Actions annotations for PR feedback
- Fail on critical violations, warn on others
- Performance target: 3–5 seconds

**Tasks:**
- [ ] D1.1: Review existing GitHub Actions workflows (1 hr)
- [ ] D1.2: Create specification-validation.yml workflow (1.5 hrs)
- [ ] D1.3: Implement GitHub Actions annotations (1 hr)
- [ ] D1.4: Test workflow on PR (1 hr)
- [ ] D1.5: Performance optimization (1 hr)
- [ ] D1.6: Document CI/CD workflow (1 hr)

**Success Criteria:**
- Workflow runs on PR creation
- Violations reported as PR annotations
- Performance 3–5 seconds verified
- Critical violations block merge (via branch protection)
- Workflow documented

---

**D2: Audit Scripts & Exception Management (Jan 3–5)**
- Create scripts/token-audit.ts for token usage inventory
- Implement exception detection (approved vs. unapproved hardcoded values)
- Create exception allowlist (config/token-exceptions.json)
- Implement expiration tracking for exceptions

**Tasks:**
- [ ] D2.1: Design audit script architecture (1 hr)
- [ ] D2.2: Implement token usage inventory script (2 hrs)
- [ ] D2.3: Implement exception detection logic (1.5 hrs)
- [ ] D2.4: Create exception allowlist template (1 hr)
- [ ] D2.5: Implement expiration tracking (1 hr)
- [ ] D2.6: Test audit scripts (1 hr)

**Success Criteria:**
- Token usage inventory script works on 105 CSS files
- Exception detection identifies approved vs. unapproved values
- Exception allowlist stores reason, approver, timestamp, expiration
- Audit scripts runnable via npm script
- Results documented

---

**D3: Comprehensive Documentation (Jan 5–8)**
- Complete DESIGN-TOKEN-SCHEMA.md (schema reference)
- Complete ERROR-REFERENCE.md (all violation types + solutions)
- Complete TROUBLESHOOTING-FAQ.md (common issues + fixes)
- Create VALIDATION-RULES.md (validation matrix by category)
- Create EXCEPTION-WORKFLOW.md (approval process + examples)

**Tasks:**
- [ ] D3.1: Create DESIGN-TOKEN-SCHEMA.md with examples (1.5 hrs)
- [ ] D3.2: Create ERROR-REFERENCE.md (1.5 hrs)
- [ ] D3.3: Create TROUBLESHOOTING-FAQ.md (1 hr)
- [ ] D3.4: Create VALIDATION-RULES.md matrix (1 hr)
- [ ] D3.5: Create EXCEPTION-WORKFLOW.md (1 hr)
- [ ] D3.6: Link all docs from master DESIGN-SYSTEM-GUIDELINES.md (0.5 hr)

**Success Criteria:**
- 5 documentation files created
- All documentation linked from master guidelines
- Examples provided for each error type
- FAQ covers most common issues
- Ready for developer adoption

---

**D4: Final Testing & Validation (Jan 8–10)**
- Run full validation suite on 105 CSS files
- Test all 4 layers (pre-commit, CI/CD, audit, docs)
- Verify integration with Spec 008 Phase 1 remediation validation
- Performance benchmarks final check
- Prepare for Phase 2 (Feb 2027)

**Tasks:**
- [ ] D4.1: Full codebase validation test (1 hr)
- [ ] D4.2: Cross-layer integration testing (1.5 hrs)
- [ ] D4.3: Phase 1 remediation validation test (1 hr)
- [ ] D4.4: Performance final check (0.5 hr)
- [ ] D4.5: Documentation review (1 hr)
- [ ] D4.6: Phase 2 planning handoff (1 hr)

**Success Criteria:**
- All 105 CSS files pass validation
- Pre-commit + CI/CD + audit + docs all working
- Phase 1 remediation validated successfully
- Performance <1s pre-commit, 3–5s CI/CD confirmed
- Documentation complete and usable
- Ready for merge to main

**Phase D Timeline:** 18 hours over 10 days (Jan 1–10)

**Phase D Blockers/Risks:**
- R1: CI/CD complexity (mitigation: test workflow before merging)
- R2: Documentation completeness (mitigation: use templates + examples)

---

## Parallel Work: Phase 1 Remediation (Dec 11–14)

**While Spec 011 implementation is underway, Phase 1 remediation begins in parallel:**

- **Dec 11:** Spec 011 Phase A released; remediation team starts validating 220 hex fixes against schema-in-progress
- **Dec 12–14:** Remediation team provides feedback on schema; Spec 011 incorporates feedback in Phase A refinements
- **Dec 15:** Spec 011 Phase A complete; schema frozen for Phase B
- **Dec 15–22:** Remediation team validates against finalized schema; Spec 011 continues Phase B/C

**Integration Points:**
- Remediation team tests Phase B validator on Phase 1 fixes (Dec 18–22)
- Remediation PR blocked until Pre-commit hooks working (Phase C complete)
- Remediation merged after Phase D validation (Jan 10)

---

## Critical Path & Dependencies

**Critical Path (Blocks everything):**
```text
Phase A (5 days) → Phase B (5 days) → Phase C (5 days) → Phase D (10 days)
                 ↓                  ↓                  ↓
           Validator Ready    Pre-commit Ready    CI/CD Ready
```

**Non-Critical Path (Can wait):**
- Exception management (Phase D2) can extend into Phase 2
- Advanced documentation (Phase D3) can be refined with feedback

**Key Milestones:**
- **Dec 15:** Schema complete (unblocks Phase B, Phase 1 remediation)
- **Dec 22:** Validator complete (unblocks Phase C, pre-commit setup)
- **Dec 29:** Pre-commit hooks working (unblocks Phase C, remediation PR)
- **Jan 10:** Full framework live (ready for Phase 2, Phase 1 merged)

---

## Resource Allocation

**Developer:** Ash Shaw (Solo, 100% capacity on Spec 011)

**Effort Breakdown:**
- Phase A: 11 hours (28% of 40-hour week)
- Phase B: 20 hours (50% of 40-hour week)
- Phase C: 13 hours (32% of 40-hour week)
- Phase D: 18 hours (45% of 40-hour week — includes Jan 1 holiday week)

**Total Effort:** 62 hours over 4 weeks

**Risk Buffer:** 15% (9 hours) built in for unexpected issues

---

## Success Criteria & Validation

**Phase A Success:**
- [ ] tokens.schema.json created and validated
- [ ] All 180+ tokens mapped with metadata
- [ ] Validation rules matrix documented
- [ ] Exception workflow defined

**Phase B Success:**
- [ ] Validator script working (<1s performance)
- [ ] Stylelint configured and integrated
- [ ] 15+ unit tests passing (>80% coverage)
- [ ] Integration tests pass on 105 CSS files

**Phase C Success:**
- [ ] Pre-commit hook integrated into Lefthook
- [ ] Hook blocks critical violations
- [ ] Hook warns on non-critical issues
- [ ] <1s performance verified on staged files

**Phase D Success:**
- [ ] GitHub Actions workflow integrated
- [ ] Audit scripts working
- [ ] Documentation complete (5 files)
- [ ] All 4 layers (pre-commit + CI/CD + audit + docs) working
- [ ] Phase 1 remediation validated successfully
- [ ] Ready to merge PR #798 to main

---

## Risk Management

**High Impact Risks:**

**R1: Validator Performance Regression** (Medium Likelihood, High Impact)
- **Trigger:** Validator takes >1s on staged files
- **Mitigation:** Profile early (Phase B1.7), optimize bottlenecks
- **Contingency:** Reduce validation scope (staged files only vs. all files)

**R2: CI/CD Integration Complexity** (Medium Likelihood, Medium Impact)
- **Trigger:** GitHub Actions workflow fails or causes delays
- **Mitigation:** Test workflow thoroughly before merging (Phase D1.4)
- **Contingency:** Simplify workflow, defer advanced features to Phase 2

**R3: False Positives in Validator** (Medium Likelihood, Medium Impact)
- **Trigger:** Validator incorrectly flags approved exceptions
- **Mitigation:** Extensive testing (Phase B3, C2), exception handling refinement
- **Contingency:** Add manual override flag for exceptional cases

**Low Impact Risks:**

**R4: Documentation Complexity** (Low Likelihood, Low Impact)
- **Trigger:** Documentation hard to understand or incomplete
- **Mitigation:** Use templates, examples, diagrams (Phase D3)
- **Contingency:** Defer advanced docs to Phase 2

**R5: Schema Design Needs Revision** (Low Likelihood, Low Impact)
- **Trigger:** Schema too rigid or missing validation cases
- **Mitigation:** Design phase iterations (Phase A), flexible schema structure
- **Contingency:** Revisable schema; Phase 2 can extend categories

---

## Next Steps

1. **Review & Approve Plan** — Does this timeline and scope match your capacity?
2. **Schedule Phase A Kickoff** — Dec 11 start (5 work days)
3. **Notify Phase 1 Remediation Team** — Schema ready by Dec 15
4. **Weekly Checkpoint Meetings** — Track progress, identify blockers
5. **Run `/speckit-tasks`** — Decompose phases into actionable tasks

---

## Appendices

### A. Weekly Timeline Grid

| Week | Phase | Dates | Focus | Output |
|------|-------|-------|-------|--------|
| Week 1 | A | Dec 11–15 | Schema Design | tokens.schema.json + rules |
| Week 2 | B | Dec 18–22 | Validator Tooling | Validator + tests (100% passing) |
| Week 3 | C | Dec 25–29 | Pre-Commit Setup | Pre-commit hooks working (<1s) |
| Week 4 | D | Jan 1–10 | CI/CD + Documentation | Full framework live + docs |

**Notes:**
- Dec 16–17: Buffer (review Phase A, prepare Phase B)
- Dec 23–24: Holiday (but Phase C prep can continue)
- Dec 30–31: Holiday (Phase D prep)
- Jan 1: Holiday (Phase D starts with documentation)

### B. Definition of Done (Phase Checklist)

**Phase A Done:**
- Schema file created and validates
- All 180+ tokens in schema
- Validation rules documented
- Exception workflow defined
- Ready for Phase B

**Phase B Done:**
- Validator script passes all unit tests
- Stylelint configured and working
- Performance <1s verified
- Integration tests on 105 CSS files pass
- Ready for Phase C

**Phase C Done:**
- Pre-commit hook in .lefthook.yml
- Hook blocks/warns correctly
- Performance <1s verified
- Local testing complete
- Ready for Phase D

**Phase D Done:**
- GitHub Actions workflow live
- Audit scripts working
- Documentation complete (5 files)
- All 4 layers integrated
- Phase 1 remediation validated
- Ready to merge to main

### C. Post-Implementation Handoff (Feb 2027)

**Phase 2 Setup (Feb 1–28, 2027):**
- Use Spec 011 framework to implement Phase 2 (opacity variants)
- Implement opacity-precision validator (from critical gaps)
- Build token usage inventory (from critical gaps)
- Plan Spec 009 component validation

---

**Document Version:** 1.0  
**Created:** 2026-12-10  
**Timeline:** Dec 11, 2026 – Jan 10, 2027  
**Next Review:** After Phase A completion (Dec 15)
