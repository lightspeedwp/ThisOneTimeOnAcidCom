# Task Breakdown: Spec 011 - Design Token Validation Framework

**Status:** Ready for Implementation  
**Timeline:** Dec 11, 2026 – Jan 10, 2027  
**Owner:** Ash Shaw (Solo Developer)  
**Total Tasks:** 26  
**Total Effort:** 62 hours

---

## Task Tracking

| Task ID | Title | Phase | Priority | Effort | Status |
|---------|-------|-------|----------|--------|--------|
| A1.1 | Read WordPress/Gutenberg schema reference | A | 🔴 High | 1h | ⬜ Ready |
| A1.2 | Design token metadata structure | A | 🔴 High | 2h | ⬜ Ready |
| A1.3 | Create JSON schema skeleton | A | 🔴 High | 1h | ⬜ Ready |
| A1.4 | Document naming convention rules | A | 🟡 Medium | 1h | ⬜ Ready |
| A2.1 | Color validation rules | A | 🔴 High | 2h | ⬜ Ready |
| A2.2 | Spacing validation rules | A | 🔴 High | 1.5h | ⬜ Ready |
| A2.3 | Typography validation rules | A | 🔴 High | 1.5h | ⬜ Ready |
| A2.4 | Complex types validation (shadows, borders, etc.) | A | 🟡 Medium | 1.5h | ⬜ Ready |
| A2.5 | Create validation rules matrix | A | 🟡 Medium | 1h | ⬜ Ready |
| A3.1 | Document exception workflow (3-phase progression) | A | 🔴 High | 1h | ⬜ Ready |
| A3.2 | Create exception metadata template | A | 🟡 Medium | 1h | ⬜ Ready |
| A3.3 | Define decorative color boundaries | A | 🟡 Medium | 1h | ⬜ Ready |
| A3.4 | Custom black decision (design input) | A | 🟡 Medium | 1h | ⬜ Ready |
| A3.5 | Light theme token validation scope | A | 🟡 Medium | 0.5h | ⬜ Ready |
| A4.1 | Create tokens.schema.json file | A | 🔴 High | 2h | ⬜ Ready |
| A4.2 | Add schema examples | A | 🟡 Medium | 1h | ⬜ Ready |
| A4.3 | Validate schema using JSON Schema validator | A | 🟡 Medium | 0.5h | ⬜ Ready |
| A4.4 | Create SCHEMA-DESIGN.md documentation | A | 🟡 Medium | 1h | ⬜ Ready |
| B1.1 | Design validator architecture | B | 🔴 High | 1h | ⬜ Ready |
| B1.2 | Create validate-tokens.ts skeleton | B | 🔴 High | 1h | ⬜ Ready |
| B1.3 | Implement color validation logic | B | 🔴 High | 2h | ⬜ Ready |
| B1.4 | Implement spacing validation logic | B | 🔴 High | 1.5h | ⬜ Ready |
| B1.5 | Implement typography validation logic | B | 🔴 High | 1.5h | ⬜ Ready |
| B1.6 | Error message formatting | B | 🟡 Medium | 1h | ⬜ Ready |
| B1.7 | Performance optimization & benchmarking | B | 🔴 High | 1h | ⬜ Ready |
| B2.1 | Create .stylelintrc.json template | B | 🔴 High | 1h | ⬜ Ready |
| B2.2 | Integrate custom validator with Stylelint | B | 🔴 High | 1h | ⬜ Ready |
| B2.3 | Configure severity levels (error/warning) | B | 🟡 Medium | 1h | ⬜ Ready |
| B2.4 | Create .stylelintignore with Phase 1 exceptions | B | 🟡 Medium | 1h | ⬜ Ready |
| B2.5 | Test Stylelint on sample CSS files | B | 🟡 Medium | 1h | ⬜ Ready |
| B3.1 | Create test fixtures (mock violation files) | B | 🟡 Medium | 1h | ⬜ Ready |
| B3.2 | Write unit tests for color validation | B | 🔴 High | 1.5h | ⬜ Ready |
| B3.3 | Write unit tests for spacing validation | B | 🔴 High | 1h | ⬜ Ready |
| B3.4 | Write unit tests for typography validation | B | 🔴 High | 1h | ⬜ Ready |
| B3.5 | Write performance benchmark tests | B | 🔴 High | 1h | ⬜ Ready |
| B3.6 | Run coverage report and validate >80% | B | 🟡 Medium | 0.5h | ⬜ Ready |
| B4.1 | Run validator on all 105 CSS files | B | 🔴 High | 0.5h | ⬜ Ready |
| B4.2 | Review and categorize violations | B | 🟡 Medium | 1h | ⬜ Ready |
| B4.3 | Verify no false positives/negatives | B | 🔴 High | 1h | ⬜ Ready |
| B4.4 | Performance benchmark on full codebase | B | 🔴 High | 0.5h | ⬜ Ready |
| B4.5 | Document integration test results | B | 🟡 Medium | 1h | ⬜ Ready |
| C1.1 | Review existing .lefthook.yml structure | C | 🟡 Medium | 0.5h | ⬜ Ready |
| C1.2 | Create token-validation hook configuration | C | 🔴 High | 1h | ⬜ Ready |
| C1.3 | Implement {staged_files} filtering | C | 🔴 High | 1h | ⬜ Ready |
| C1.4 | Configure severity levels (error/warn) | C | 🟡 Medium | 0.5h | ⬜ Ready |
| C1.5 | Add logging and performance metrics | C | 🟡 Medium | 1h | ⬜ Ready |
| C2.1 | Create test violation files | C | 🟡 Medium | 1h | ⬜ Ready |
| C2.2 | Test hook blocks color violations | C | 🔴 High | 1h | ⬜ Ready |
| C2.3 | Test hook warns on style violations | C | 🟡 Medium | 0.5h | ⬜ Ready |
| C2.4 | Test exception handling (allow approved colors) | C | 🔴 High | 1h | ⬜ Ready |
| C2.5 | Performance testing on various file sizes | C | 🔴 High | 1h | ⬜ Ready |
| C2.6 | Document test results | C | 🟡 Medium | 1h | ⬜ Ready |
| C3.1 | Create PRE-COMMIT-GUIDE.md | C | 🟡 Medium | 1h | ⬜ Ready |
| C3.2 | Create ERROR-REFERENCE.md | C | 🟡 Medium | 1.5h | ⬜ Ready |
| C3.3 | Create TROUBLESHOOTING-FAQ.md | C | 🟡 Medium | 1h | ⬜ Ready |
| C3.4 | Add VS Code extension recommendations | C | 🟢 Low | 0.5h | ⬜ Ready |
| D1.1 | Review existing GitHub Actions workflows | D | 🟡 Medium | 1h | ⬜ Ready |
| D1.2 | Create specification-validation.yml workflow | D | 🔴 High | 1.5h | ⬜ Ready |
| D1.3 | Implement GitHub Actions annotations | D | 🔴 High | 1h | ⬜ Ready |
| D1.4 | Test workflow on PR | D | 🔴 High | 1h | ⬜ Ready |
| D1.5 | Performance optimization | D | 🔴 High | 1h | ⬜ Ready |
| D1.6 | Document CI/CD workflow | D | 🟡 Medium | 1h | ⬜ Ready |
| D2.1 | Design audit script architecture | D | 🔴 High | 1h | ⬜ Ready |
| D2.2 | Implement token usage inventory script | D | 🔴 High | 2h | ⬜ Ready |
| D2.3 | Implement exception detection logic | D | 🔴 High | 1.5h | ⬜ Ready |
| D2.4 | Create exception allowlist template | D | 🟡 Medium | 1h | ⬜ Ready |
| D2.5 | Implement expiration tracking | D | 🟡 Medium | 1h | ⬜ Ready |
| D2.6 | Test audit scripts | D | 🔴 High | 1h | ⬜ Ready |
| D3.1 | Create DESIGN-TOKEN-SCHEMA.md | D | 🟡 Medium | 1.5h | ⬜ Ready |
| D3.2 | Create ERROR-REFERENCE.md | D | 🟡 Medium | 1.5h | ⬜ Ready |
| D3.3 | Create TROUBLESHOOTING-FAQ.md | D | 🟡 Medium | 1h | ⬜ Ready |
| D3.4 | Create VALIDATION-RULES.md matrix | D | 🟡 Medium | 1h | ⬜ Ready |
| D3.5 | Create EXCEPTION-WORKFLOW.md | D | 🟡 Medium | 1h | ⬜ Ready |
| D3.6 | Link all docs from master guidelines | D | 🟢 Low | 0.5h | ⬜ Ready |
| D4.1 | Full codebase validation test | D | 🔴 High | 1h | ⬜ Ready |
| D4.2 | Cross-layer integration testing | D | 🔴 High | 1.5h | ⬜ Ready |
| D4.3 | Phase 1 remediation validation test | D | 🔴 High | 1h | ⬜ Ready |
| D4.4 | Performance final check | D | 🟡 Medium | 0.5h | ⬜ Ready |
| D4.5 | Documentation review | D | 🟡 Medium | 1h | ⬜ Ready |
| D4.6 | Phase 2 planning handoff | D | 🟡 Medium | 1h | ⬜ Ready |

---

## Phase A: Schema Design (Week 1: Dec 11–15)

### A1: Token Schema Structure (Dec 11)

**A1.1: Read WordPress/Gutenberg Schema Reference**
- **Description:** Review WordPress theme.json schema documentation to understand preset triplet (name/slug/value) pattern and validation approach
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** None (start immediately)
- **Success Criteria:**
  - Understand preset triplet structure
  - Identify patterns to adopt vs. customize
  - Document key WordPress patterns
- **Output:** Notes on WordPress schema design

**A1.2: Design Token Metadata Structure**
- **Description:** Define metadata fields for all tokens (category, semantic name, theme variant, WCAG compliance, used-in, exceptions)
- **Effort:** 2 hours
- **Owner:** Ash Shaw
- **Dependencies:** A1.1 (after reading WordPress patterns)
- **Success Criteria:**
  - Metadata fields support all 8 categories
  - WCAG compliance fields defined for colors
  - Exception metadata structure designed
  - Example token metadata written
- **Output:** Metadata structure document with examples

**A1.3: Create JSON Schema Skeleton**
- **Description:** Create initial tokens.schema.json with all 8 categories, basic structure, and comments
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A1.2 (after metadata design)
- **Success Criteria:**
  - Schema file created (.github/schemas/design-tokens.schema.json)
  - All 8 categories present
  - Schema syntax valid (no JSON errors)
  - Comments explain structure
- **Output:** tokens.schema.json skeleton file

**A1.4: Document Naming Convention Rules**
- **Description:** Document semantic naming rules (--category-name-variant) with examples for each category
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A1.2 (after metadata design)
- **Success Criteria:**
  - Naming rules documented
  - Examples for all 8 categories
  - Variants documented (e.g., --color-pink-900 for 900 opacity)
- **Output:** NAMING-CONVENTION.md document

---

### A2: Validation Rules per Category (Dec 12–13)

**A2.1: Color Validation Rules**
- **Description:** Define validation rules for colors (hex/RGB format, WCAG AA/AAA ratios, palette membership)
- **Effort:** 2 hours
- **Owner:** Ash Shaw
- **Dependencies:** A1.2 (metadata structure defined)
- **Success Criteria:**
  - Format validation rules: hex, RGB, HSL
  - WCAG ratio definitions (AA, AAA)
  - Palette membership validation
  - Pattern examples for each rule
- **Output:** COLOR-VALIDATION.md with rules + examples

**A2.2: Spacing Validation Rules**
- **Description:** Define validation rules for spacing (rem units, 4px–64px scale, opacity percentages)
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** A1.2 (metadata structure defined)
- **Success Criteria:**
  - Unit validation: rem only
  - Scale validation: 4px–64px range
  - Opacity percentage rules
- **Output:** SPACING-VALIDATION.md with rules + examples

**A2.3: Typography Validation Rules**
- **Description:** Define validation rules for typography (font families, sizes, weights, line heights, responsive variants)
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** A1.2 (metadata structure defined)
- **Success Criteria:**
  - Font family validation (Space Grotesk, Inter)
  - Size validation (rem scale)
  - Weight validation (enum: 400, 500, 600, 700)
  - Line height validation
- **Output:** TYPOGRAPHY-VALIDATION.md with rules + examples

**A2.4: Complex Types Validation (Shadows, Borders, Z-index, Gradients, Animations)**
- **Description:** Define validation rules for complex types as CSS string values with naming constraints
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** A1.2 (metadata structure defined)
- **Success Criteria:**
  - Shadow CSS string validation
  - Border CSS string validation
  - Z-index numeric range (1–1000)
  - Gradient CSS string validation
  - Animation string format validation
- **Output:** COMPLEX-TYPES-VALIDATION.md with rules + examples

**A2.5: Create Validation Rules Matrix**
- **Description:** Compile all validation rules into a matrix showing category, constraint type, pattern, and examples
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A2.1–A2.4 (all validation rules completed)
- **Success Criteria:**
  - Matrix covers all 8 categories
  - Shows format, pattern, enum, range, min/max constraints
  - Examples for each rule
  - Used as reference in schema
- **Output:** VALIDATION-RULES-MATRIX.md

---

### A3: Exception Workflow & Special Cases (Dec 14–15)

**A3.1: Document Exception Workflow (3-Phase Progression)**
- **Description:** Document 3-phase exception approval workflow (Phase 1 strict, Phase 2 opacity-allow, Phase 3 explicit approval)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** Spec 011 clarification (decisions 4–5 locked)
- **Success Criteria:**
  - Phase 1: Zero exceptions allowed (describe what happens if hardcoded found)
  - Phase 2: Auto-allow opacity variants (describe conditions)
  - Phase 3: Explicit approval required (describe approval process)
  - Approver: Solo developer (Ash Shaw) with audit trail
- **Output:** EXCEPTION-WORKFLOW.md document

**A3.2: Create Exception Metadata Template**
- **Description:** Create JSON template for exception metadata (reason, approver, timestamp, expiration)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A3.1 (exception workflow defined)
- **Success Criteria:**
  - Metadata fields: reason (string), approver (name), timestamp (ISO-8601), expiration (date or null)
  - Validation rules (required vs. optional)
  - JSON schema for exception
- **Output:** exception.schema.json and EXCEPTION-METADATA.md

**A3.3: Define Decorative Color Boundaries**
- **Description:** Define which colors are "decorative" (neon glows, brand accents) vs. "in-system" (design palette)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** Spec 011 research (Phase 1 findings)
- **Success Criteria:**
  - Neon colors defined as decorative (e.g., neon-pink, neon-yellow for glows)
  - Brand colors defined (e.g., brand-black, brand-gold)
  - Custom blacks defined (distinguish brand-black from deepest-dark)
  - Allowlist created with RGB values
- **Output:** DECORATIVE-COLORS.md with allowlist + RGB values

**A3.4: Custom Black Decision (Design Input)**
- **Description:** Get design decision on custom black (brand black vs. deepest-dark RGB definition)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** Spec 011 research (custom black gap identified)
- **Success Criteria:**
  - Design decision documented (e.g., brand-black = #1a1a1a, deepest-dark = RGB 15 14 11)
  - Used in color validation rules
  - Exceptions policy clarified
- **Output:** CUSTOM-BLACK-DECISION.md

**A3.5: Light Theme Token Validation Scope**
- **Description:** Confirm light theme tokens approved for Phase 1 validation; define scope (which tokens apply)
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** Spec 011 clarification (light theme approved)
- **Success Criteria:**
  - Light theme tokens listed in Phase 1 scope
  - Validation rules applied to light theme
  - Design system v2.1 reference confirmed
- **Output:** LIGHT-THEME-SCOPE.md

---

### A4: Schema Finalization (Dec 15)

**A4.1: Create tokens.schema.json File**
- **Description:** Combine all schema elements (skeleton + validation rules + metadata + exceptions) into single tokens.schema.json
- **Effort:** 2 hours
- **Owner:** Ash Shaw
- **Dependencies:** A1.3, A2.5, A3.2 (all components ready)
- **Success Criteria:**
  - File created: .github/schemas/design-tokens.schema.json
  - All 8 categories with rules
  - Metadata and exception structures embedded
  - Naming patterns documented
  - JSON syntax valid
- **Output:** tokens.schema.json file (ready for Phase B)

**A4.2: Add Schema Examples**
- **Description:** Add concrete examples for each category (color, spacing, typography, etc.) to aid understanding
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A4.1 (schema structure complete)
- **Success Criteria:**
  - Examples for all 8 categories
  - Examples include valid + invalid cases
  - Examples reference naming conventions
- **Output:** Updated tokens.schema.json with examples

**A4.3: Validate Schema Using JSON Schema Validator**
- **Description:** Validate tokens.schema.json against JSON Schema meta-schema to ensure correctness
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** A4.1 (schema file complete)
- **Success Criteria:**
  - Schema passes JSON Schema validator
  - No syntax errors
  - Schema usable by other tools
- **Output:** Validation report (success or error list)

**A4.4: Create SCHEMA-DESIGN.md Documentation**
- **Description:** Document schema design decisions, structure, and usage for developers
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A4.1–A4.3 (schema finalized)
- **Success Criteria:**
  - Design rationale documented
  - Schema structure explained
  - Usage examples provided
  - Extension points documented
- **Output:** SCHEMA-DESIGN.md

**Phase A Success Criteria:**
- ✅ tokens.schema.json created and validated
- ✅ All 180+ tokens can be represented
- ✅ Validation rules per category defined
- ✅ Exception workflow documented
- ✅ Ready to hand off to Phase B

---

## Phase B: Validator Tooling (Week 2: Dec 18–22)

### B1: Custom Validator Script (Dec 18–19)

**B1.1: Design Validator Architecture**
- **Description:** Design TypeScript validator architecture (input, processing, output)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A4.1 (schema available)
- **Success Criteria:**
  - Input: CSS/SCSS file paths or content
  - Processing: Load schema, validate tokens, detect violations
  - Output: JSON violations (file, line, col, type, suggestion)
- **Output:** VALIDATOR-DESIGN.md architecture document

**B1.2: Create validate-tokens.ts Skeleton**
- **Description:** Create TypeScript file with function signatures, error types, and CLI interface
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B1.1 (architecture designed)
- **Success Criteria:**
  - File created: scripts/validate-tokens.ts
  - Function signatures defined (validateColors, validateSpacing, validateTypography)
  - Error types defined
  - CLI interface sketched
- **Output:** scripts/validate-tokens.ts skeleton

**B1.3: Implement Color Validation Logic**
- **Description:** Implement color validation (detect #HEX, RGB/RGBA, verify against palette + WCAG)
- **Effort:** 2 hours
- **Owner:** Ash Shaw
- **Dependencies:** B1.2 (skeleton ready), A2.1 (color rules)
- **Success Criteria:**
  - Detects hardcoded #HEX colors
  - Detects hardcoded RGB/RGBA colors
  - Checks WCAG compliance (AA/AAA)
  - Suggests correct token (--color-*)
  - Reports file:line:col
- **Output:** Color validation implementation in validate-tokens.ts

**B1.4: Implement Spacing Validation Logic**
- **Description:** Implement spacing validation (detect px values, suggest rem tokens)
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B1.2 (skeleton ready), A2.2 (spacing rules)
- **Success Criteria:**
  - Detects hardcoded px values in CSS
  - Checks against spacing scale (4px–64px)
  - Suggests correct --spacing-* token
  - Reports violations with line numbers
- **Output:** Spacing validation implementation

**B1.5: Implement Typography Validation Logic**
- **Description:** Implement typography validation (detect hardcoded font-size, font-weight, etc.)
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B1.2 (skeleton ready), A2.3 (typography rules)
- **Success Criteria:**
  - Detects hardcoded font-size, font-weight, line-height
  - Checks against allowed values
  - Suggests correct --font-* tokens
  - Reports violations
- **Output:** Typography validation implementation

**B1.6: Error Message Formatting**
- **Description:** Implement error message formatting (file:line:col + violation type + suggestion + doc link)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B1.3–B1.5 (validation logic complete)
- **Success Criteria:**
  - Messages include file path, line number, column
  - Violation type clearly stated
  - Suggested token provided
  - Link to documentation included
  - Messages are actionable (developer can fix immediately)
- **Output:** Error formatting implementation

**B1.7: Performance Optimization & Benchmarking**
- **Description:** Profile validator, optimize for <1s performance on 105 CSS files
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B1.3–B1.6 (validator complete)
- **Success Criteria:**
  - Validator runs in <1 second on 105 CSS files
  - Profiling data captured
  - Bottlenecks identified and optimized
  - Benchmark report generated
- **Output:** Performance benchmark report (<1s confirmed)

---

### B2: Stylelint Configuration (Dec 19–20)

**B2.1: Create .stylelintrc.json Template**
- **Description:** Create Stylelint configuration file with custom rules and plugin setup
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B1.3–B1.5 (validator logic complete)
- **Success Criteria:**
  - File created: .stylelintrc.json
  - Custom rule plugins configured
  - Severity levels set (error/warning)
  - Examples documented
- **Output:** .stylelintrc.json file

**B2.2: Integrate Custom Validator with Stylelint**
- **Description:** Configure Stylelint to use custom validator script as a plugin
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B1.1–B1.7 (validator script complete), B2.1 (config template)
- **Success Criteria:**
  - Stylelint loads validate-tokens.ts script
  - Violations reported through Stylelint output
  - Severity levels honored (critical blocks, warnings allow)
- **Output:** Integrated Stylelint configuration

**B2.3: Configure Severity Levels (Error/Warning)**
- **Description:** Set which violations are errors (block) vs. warnings (allow with logging)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B2.1 (config template)
- **Success Criteria:**
  - Phase 1 hex colors = ERROR (block commit)
  - Spacing/typography = WARNING (allow with logging)
  - Decorative colors = ALLOW (approved exceptions)
- **Output:** Severity configuration in .stylelintrc.json

**B2.4: Create .stylelintignore with Phase 1 Exceptions**
- **Description:** Create .stylelintignore file excluding approved decorative colors and exceptions
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A3.3 (decorative colors defined)
- **Success Criteria:**
  - File created: .stylelintignore
  - Neon colors excluded
  - Brand colors excluded
  - Custom blacks handled
- **Output:** .stylelintignore file

**B2.5: Test Stylelint on Sample CSS Files**
- **Description:** Test Stylelint + validator on sample CSS files with known violations
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B2.1–B2.4 (Stylelint configured)
- **Success Criteria:**
  - Stylelint runs successfully
  - Violations detected and reported
  - Severity levels honored
  - Exit codes correct (0 = pass, 1 = error, 2 = warning)
- **Output:** Test results report

---

### B3: Unit Tests (Dec 20–21)

**B3.1: Create Test Fixtures (Mock Violation Files)**
- **Description:** Create CSS/SCSS test files with known violations (colors, spacing, typography)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B1.3–B1.5 (validation logic defined)
- **Success Criteria:**
  - Test files created for all 3 violation categories
  - Known violations documented (file, line, expected error)
  - Approved exceptions included (should not be flagged)
- **Output:** test/fixtures/ directory with mock files

**B3.2: Write Unit Tests for Color Validation**
- **Description:** Write Jest tests for color validation logic (hex detection, RGB detection, WCAG checking)
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B3.1 (test fixtures ready), B1.3 (color validation logic)
- **Success Criteria:**
  - Tests cover all color violation types
  - Tests verify error messages
  - Tests verify suggestions
  - >80% coverage for color validation
- **Output:** test/validate-tokens.colors.test.ts

**B3.3: Write Unit Tests for Spacing Validation**
- **Description:** Write Jest tests for spacing validation logic (px detection, rem suggestions)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B3.1 (test fixtures ready), B1.4 (spacing validation logic)
- **Success Criteria:**
  - Tests cover spacing violation types
  - Tests verify rem suggestions
  - >80% coverage for spacing validation
- **Output:** test/validate-tokens.spacing.test.ts

**B3.4: Write Unit Tests for Typography Validation**
- **Description:** Write Jest tests for typography validation logic (font-size, font-weight, etc.)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B3.1 (test fixtures ready), B1.5 (typography validation logic)
- **Success Criteria:**
  - Tests cover typography violation types
  - Tests verify allowed values
  - >80% coverage for typography validation
- **Output:** test/validate-tokens.typography.test.ts

**B3.5: Write Performance Benchmark Tests**
- **Description:** Write tests to benchmark validator performance on varying file sizes
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B1.7 (performance optimization complete)
- **Success Criteria:**
  - Benchmarks run on 10, 50, 105+ CSS files
  - <1s threshold verified for all sizes
  - Performance regression detected if threshold exceeded
- **Output:** test/validate-tokens.performance.test.ts

**B3.6: Run Coverage Report & Validate >80%**
- **Description:** Run Jest coverage report and ensure >80% (statements, branches, functions, lines)
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B3.2–B3.5 (all tests written)
- **Success Criteria:**
  - Coverage report generated
  - Statements: >80%
  - Branches: >80%
  - Functions: >80%
  - Lines: >80%
  - Report documented
- **Output:** Coverage report (HTML or JSON)

---

### B4: Integration Testing (Dec 21–22)

**B4.1: Run Validator on All 105 CSS Files**
- **Description:** Execute validator on all 105 CSS files migrated in Spec 008
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B1.7 (validator complete & optimized)
- **Success Criteria:**
  - Validator completes in <1 second
  - All files processed without crashes
  - Violations list generated
- **Output:** Violations JSON file (all 105 CSS files)

**B4.2: Review & Categorize Violations**
- **Description:** Review all violations and categorize by type (color, spacing, typography) and severity
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B4.1 (violations generated)
- **Success Criteria:**
  - Violations categorized by type
  - Severity assessed (critical, warning, info)
  - False positives identified
  - Report documented
- **Output:** Violation categorization report

**B4.3: Verify No False Positives/Negatives**
- **Description:** Spot-check violations to ensure accuracy (no false positives, no missed violations)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B4.2 (violations categorized)
- **Success Criteria:**
  - Spot-check 10–20 violations
  - All flagged violations are legitimate
  - No missed hardcoded values in spot-check
  - Confidence in validator established
- **Output:** False positive/negative verification report

**B4.4: Performance Benchmark on Full Codebase**
- **Description:** Final performance test on 105 CSS files (verify <1s threshold)
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B4.1 (validator run on full codebase)
- **Success Criteria:**
  - Validator runs <1 second on 105 CSS files
  - Performance data captured
  - Any slowdowns identified and noted
- **Output:** Performance benchmark report (<1s confirmed)

**B4.5: Document Integration Test Results**
- **Description:** Summarize integration test results (violations found, false positives, performance)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** B4.1–B4.4 (all integration tests complete)
- **Success Criteria:**
  - Violations summary (counts by category)
  - False positive assessment
  - Performance verified
  - Ready for Phase C
- **Output:** INTEGRATION-TEST-RESULTS.md

**Phase B Success Criteria:**
- ✅ Validator script complete and <1s performance verified
- ✅ Stylelint configured and integrated
- ✅ 15+ unit tests passing (>80% coverage)
- ✅ Integration tests pass on 105 CSS files
- ✅ Ready for Phase C (pre-commit setup)

---

## Phase C: Pre-Commit Integration (Week 3: Dec 25–29)

### C1: Lefthook Hook Configuration (Dec 25–26)

**C1.1: Review Existing .lefthook.yml Structure**
- **Description:** Review current .lefthook.yml to understand existing hooks and patterns
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** None (reference only)
- **Success Criteria:**
  - Existing hooks understood (branch-name, build-check, css-tokens, etc.)
  - Hook structure and configuration syntax familiar
  - Integration points identified
- **Output:** Notes on Lefthook structure

**C1.2: Create Token-Validation Hook Configuration**
- **Description:** Add token-validation hook to .lefthook.yml with command, staged_files filtering, and severity
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C1.1 (Lefthook structure understood)
- **Success Criteria:**
  - Hook added to .lefthook.yml
  - Command runs validator on staged files
  - Configuration documented
- **Output:** Updated .lefthook.yml with token-validation hook

**C1.3: Implement {staged_files} Filtering**
- **Description:** Configure hook to run validator only on staged CSS/SCSS files (use Lefthook {staged_files} placeholder)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C1.2 (hook configuration started)
- **Success Criteria:**
  - {staged_files} placeholder used in hook command
  - Only changed CSS/SCSS files validated
  - Unmodified files skipped
- **Output:** Hook configuration with staged_files filtering

**C1.4: Configure Severity Levels (Error/Warn)**
- **Description:** Set Lefthook hook behavior (block on error, warn on warning)
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** C1.2 (hook configuration)
- **Success Criteria:**
  - Hook exit codes configured (0 = pass, 1 = error block, 2 = warning allow)
  - Severity levels honored
- **Output:** Lefthook severity configuration

**C1.5: Add Logging & Performance Metrics**
- **Description:** Add logging to hook (violations found, performance timing)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C1.2–C1.4 (hook configuration complete)
- **Success Criteria:**
  - Hook logs violations found
  - Performance metrics captured (ms to run)
  - Developer sees useful output
- **Output:** Enhanced hook with logging

---

### C2: Local Testing & Validation (Dec 26–28)

**C2.1: Create Test Violation Files**
- **Description:** Create small CSS files with known violations for pre-commit hook testing
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A2.1–A2.5 (validation rules known)
- **Success Criteria:**
  - Test files have hardcoded colors, spacing, typography
  - Files ready for commit testing
- **Output:** test/pre-commit-fixtures/ directory

**C2.2: Test Hook Blocks Color Violations**
- **Description:** Test that pre-commit hook blocks commits with hardcoded colors
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C1.5 (hook configured), C2.1 (test files ready)
- **Success Criteria:**
  - Commit with color violation is blocked
  - Error message shown to developer
  - Hook exit code = 1
- **Output:** Test result (hook successfully blocks)

**C2.3: Test Hook Warns on Style Violations**
- **Description:** Test that hook warns (but allows) commits with spacing/typography violations
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** C1.5 (hook configured), C2.1 (test files ready)
- **Success Criteria:**
  - Commit with spacing violation is allowed
  - Warning message shown
  - Hook exit code = 0 (or 2 for warning)
- **Output:** Test result (hook successfully warns)

**C2.4: Test Exception Handling (Allow Approved Colors)**
- **Description:** Test that hook allows commits with approved decorative colors (neon, brand, custom black)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C1.5 (hook configured), A3.3 (decorative colors defined)
- **Success Criteria:**
  - Commit with neon color is allowed
  - Commit with brand color is allowed
  - Commit with custom black is allowed
  - Hook exit code = 0
- **Output:** Test result (hook correctly allows exceptions)

**C2.5: Performance Testing on Various File Sizes**
- **Description:** Test hook performance on different numbers of changed files (1, 10, 50+ files)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C1.5 (hook configured)
- **Success Criteria:**
  - <1s for 1 file
  - <1s for 10 files
  - <1s for 50+ files
  - Performance data captured
- **Output:** Performance test results (<1s confirmed for all sizes)

**C2.6: Document Test Results**
- **Description:** Summarize pre-commit hook testing (what was tested, results, performance)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C2.2–C2.5 (all tests complete)
- **Success Criteria:**
  - Test summary documented
  - All tests passed
  - Performance verified
  - Ready for Phase D
- **Output:** PRE-COMMIT-TEST-RESULTS.md

---

### C3: Documentation & Troubleshooting (Dec 28–29)

**C3.1: Create PRE-COMMIT-GUIDE.md**
- **Description:** Write developer guide for running pre-commit hooks locally
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C1.5 (hook configured and tested)
- **Success Criteria:**
  - Explains pre-commit workflow
  - Shows how to run hook manually
  - Explains exit codes (0, 1, 2)
  - Provides troubleshooting tips
- **Output:** PRE-COMMIT-GUIDE.md

**C3.2: Create ERROR-REFERENCE.md**
- **Description:** Document all error types with examples and solutions
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B1.6 (error messages formatted)
- **Success Criteria:**
  - Each error type documented
  - Example violation shown
  - Solution provided (how to fix)
  - Link to documentation
- **Output:** ERROR-REFERENCE.md (all 3 categories covered)

**C3.3: Create TROUBLESHOOTING-FAQ.md**
- **Description:** Document common issues and solutions (hook doesn't run, false positives, performance issues, etc.)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C2.2–C2.5 (testing revealed common issues)
- **Success Criteria:**
  - 5–10 common issues documented
  - Solutions provided for each
  - Links to relevant documentation
- **Output:** TROUBLESHOOTING-FAQ.md

**C3.4: Add VS Code Stylelint Extension Recommendations**
- **Description:** Document VS Code Stylelint extension setup for real-time linting
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B2.1 (Stylelint configured)
- **Success Criteria:**
  - Extension recommended (vs-code-stylelint)
  - Installation steps provided
  - Configuration for this project documented
- **Output:** VS-CODE-SETUP.md

**Phase C Success Criteria:**
- ✅ Pre-commit hook integrated into Lefthook
- ✅ Hook blocks critical violations
- ✅ Hook warns on non-critical issues
- ✅ <1s performance verified on staged files
- ✅ Documentation complete (4 files)
- ✅ Ready for Phase D (CI/CD setup)

---

## Phase D: CI/CD & Documentation (Week 4: Jan 1–10)

### D1: GitHub Actions Workflow (Jan 1–3)

**D1.1: Review Existing GitHub Actions Workflows**
- **Description:** Review current .github/workflows/ to understand existing patterns and integration points
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** None (reference only)
- **Success Criteria:**
  - Workflow structure understood
  - Existing validation jobs identified
  - Integration points identified
- **Output:** Notes on workflow structure

**D1.2: Create specification-validation.yml Workflow**
- **Description:** Create GitHub Actions workflow that runs validator on all files for PR validation
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** D1.1 (workflow structure understood), B1.7 (validator complete)
- **Success Criteria:**
  - Workflow file created: .github/workflows/specification-validation.yml
  - Runs on PR creation/update
  - Validates all CSS/SCSS files (not just staged)
  - Performance target: 3–5 seconds
- **Output:** specification-validation.yml workflow

**D1.3: Implement GitHub Actions Annotations**
- **Description:** Configure workflow to output violations as PR annotations (checkrun-like UI)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D1.2 (workflow structure)
- **Success Criteria:**
  - Violations appear in PR UI as annotations
  - File:line:col shown
  - Violation type and suggestion included
- **Output:** Workflow configuration with annotations

**D1.4: Test Workflow on PR**
- **Description:** Create test PR to verify workflow runs and produces correct output
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D1.3 (workflow complete)
- **Success Criteria:**
  - Test PR created with known violations
  - Workflow runs successfully
  - Violations appear in PR UI
  - Annotations correctly formatted
- **Output:** Test PR results (workflow verified)

**D1.5: Performance Optimization**
- **Description:** Profile workflow, optimize for 3–5 second runtime on all CSS files
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D1.4 (workflow tested)
- **Success Criteria:**
  - Workflow runs in 3–5 seconds
  - Performance profiled
  - Bottlenecks identified and optimized
- **Output:** Performance optimization report (3–5s confirmed)

**D1.6: Document CI/CD Workflow**
- **Description:** Document GitHub Actions workflow setup and integration
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D1.5 (workflow optimized)
- **Success Criteria:**
  - Workflow purpose documented
  - Configuration explained
  - Troubleshooting guide provided
- **Output:** GITHUB-ACTIONS-SETUP.md

---

### D2: Audit Scripts & Exception Management (Jan 3–5)

**D2.1: Design Audit Script Architecture**
- **Description:** Design token-audit.ts architecture (token usage inventory, exception detection, compliance metrics)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A4.1 (schema available)
- **Success Criteria:**
  - Architecture documented
  - Input/output format defined
  - Integration points identified
- **Output:** AUDIT-SCRIPT-DESIGN.md

**D2.2: Implement Token Usage Inventory Script**
- **Description:** Create script to map which tokens are used in which files (token usage matrix)
- **Effort:** 2 hours
- **Owner:** Ash Shaw
- **Dependencies:** D2.1 (architecture designed), B1.3–B1.5 (validation logic)
- **Success Criteria:**
  - Script reads all 105 CSS files
  - Identifies all used tokens
  - Generates usage matrix (token → files using it)
  - Identifies unused tokens
- **Output:** scripts/token-audit.ts with usage inventory function

**D2.3: Implement Exception Detection Logic**
- **Description:** Implement logic to identify approved vs. unapproved hardcoded values
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** D2.2 (audit script started), A3.2 (exception metadata)
- **Success Criteria:**
  - Loads approved exceptions from config/token-exceptions.json
  - Detects unapproved hardcoded values
  - Flags violations for review
- **Output:** Exception detection implementation in token-audit.ts

**D2.4: Create Exception Allowlist Template**
- **Description:** Create config/token-exceptions.json template with example exceptions
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A3.2 (exception metadata designed)
- **Success Criteria:**
  - File created: config/token-exceptions.json
  - Example exceptions provided (neon, brand, custom black)
  - Metadata fields included (reason, approver, timestamp, expiration)
- **Output:** config/token-exceptions.json template

**D2.5: Implement Expiration Tracking**
- **Description:** Implement logic to track exception expirations and flag expired exceptions
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D2.4 (exception allowlist template)
- **Success Criteria:**
  - Exceptions can have optional expiration date
  - Expired exceptions detected on audit run
  - Report generated (expiring soon, expired)
- **Output:** Expiration tracking implementation

**D2.6: Test Audit Scripts**
- **Description:** Test token audit script on full codebase (usage inventory, exception detection, expiration)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D2.2–D2.5 (audit script complete)
- **Success Criteria:**
  - Script runs without errors on 105 CSS files
  - Usage inventory accurate
  - Exception detection working
  - Expiration tracking working
- **Output:** Audit script test report

---

### D3: Comprehensive Documentation (Jan 5–8)

**D3.1: Create DESIGN-TOKEN-SCHEMA.md**
- **Description:** Document tokens.schema.json structure, fields, and usage
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** A4.1 (schema complete)
- **Success Criteria:**
  - Schema structure explained
  - Examples for each category
  - Extension points documented
  - References to validation rules
- **Output:** DESIGN-TOKEN-SCHEMA.md

**D3.2: Create ERROR-REFERENCE.md** (if not already in Phase C)
- **Description:** Comprehensive error reference with all violation types, examples, and solutions
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** B1.6 (error messages formatted)
- **Success Criteria:**
  - All error types documented (colors, spacing, typography, etc.)
  - Examples for each error
  - Solutions (how to fix)
  - Links to relevant docs
- **Output:** ERROR-REFERENCE.md (comprehensive)

**D3.3: Create TROUBLESHOOTING-FAQ.md** (if not already in Phase C)
- **Description:** Comprehensive FAQ for common issues
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C2.2–C2.5 (testing revealed common issues)
- **Success Criteria:**
  - 10+ common issues documented
  - Solutions provided for each
  - Links to relevant documentation
- **Output:** TROUBLESHOOTING-FAQ.md (comprehensive)

**D3.4: Create VALIDATION-RULES.md Matrix**
- **Description:** Document validation rules as a matrix (category → constraints → examples)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A2.5 (validation rules matrix exists)
- **Success Criteria:**
  - Validation rules matrix documented
  - All 8 categories covered
  - Examples for each rule
  - Linked from master guidelines
- **Output:** VALIDATION-RULES.md

**D3.5: Create EXCEPTION-WORKFLOW.md**
- **Description:** Document exception approval workflow (3-phase progression, approval process, audit trail)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** A3.1 (exception workflow defined), D2.3 (exception detection implemented)
- **Success Criteria:**
  - Workflow documented (Phase 1, 2, 3)
  - Approval process explained
  - Audit trail requirements documented
  - Examples provided
- **Output:** EXCEPTION-WORKFLOW.md

**D3.6: Link All Docs from Master Guidelines**
- **Description:** Update .github/specs/DESIGN-SYSTEM-GUIDELINES.md to link all Spec 011 docs
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** D3.1–D3.5 (all docs created)
- **Success Criteria:**
  - Master guidelines link to Spec 011 docs
  - Navigation clear (developer knows where to go)
- **Output:** Updated DESIGN-SYSTEM-GUIDELINES.md with links

---

### D4: Final Testing & Validation (Jan 8–10)

**D4.1: Full Codebase Validation Test**
- **Description:** Run complete validation (pre-commit + CI/CD + audit) on all 105 CSS files
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** C1.5 (pre-commit ready), D1.5 (CI/CD ready), D2.6 (audit ready)
- **Success Criteria:**
  - All 4 layers run without errors
  - Violations consistent across layers
  - Performance <1s pre-commit, 3–5s CI/CD
  - Audit produces useful inventory
- **Output:** Full validation test report

**D4.2: Cross-Layer Integration Testing**
- **Description:** Test all 4 layers working together (pre-commit blocks, CI/CD reports, audit tracks, docs help)
- **Effort:** 1.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** D4.1 (all layers tested individually)
- **Success Criteria:**
  - Create test commit with violation → hook blocks → developer sees error → reads docs → fixes → commits succeeds
  - Full workflow tested end-to-end
  - All layers communicate correctly
- **Output:** Integration test results (end-to-end flow verified)

**D4.3: Phase 1 Remediation Validation Test**
- **Description:** Validate 220 Phase 1 hex fixes against finalized schema (pre-commit + CI/CD)
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D4.1 (all validation ready), A4.1 (schema finalized)
- **Success Criteria:**
  - Phase 1 fixes run through pre-commit validation
  - Phase 1 fixes run through CI/CD validation
  - All 220 hex fixes pass (no false positives)
  - Framework ready for Phase 1 remediation PR
- **Output:** Phase 1 remediation validation report (ready to merge)

**D4.4: Performance Final Check**
- **Description:** Final performance verification (<1s pre-commit, 3–5s CI/CD)
- **Effort:** 0.5 hours
- **Owner:** Ash Shaw
- **Dependencies:** D4.3 (Phase 1 validation complete)
- **Success Criteria:**
  - <1s pre-commit confirmed on staged files
  - 3–5s CI/CD confirmed on all files
  - Performance data archived
- **Output:** Final performance report

**D4.5: Documentation Review**
- **Description:** Final review of all documentation (5 files) for completeness and clarity
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D3.1–D3.6 (all docs created)
- **Success Criteria:**
  - All docs reviewed for accuracy
  - Examples clear and correct
  - Links working
  - Ready for developer adoption
- **Output:** Documentation review checklist (approved)

**D4.6: Phase 2 Planning Handoff**
- **Description:** Prepare handoff to Phase 2 (Feb 2027) with findings and recommendations
- **Effort:** 1 hour
- **Owner:** Ash Shaw
- **Dependencies:** D4.1–D4.5 (Phase D complete)
- **Success Criteria:**
  - Phase 2 priorities documented (opacity validator, usage inventory, component tokens)
  - Blockers from Phase 1 addressed (or deferred to Phase 2)
  - Timeline for Phase 2 drafted
- **Output:** PHASE-2-HANDOFF.md

**Phase D Success Criteria:**
- ✅ GitHub Actions workflow integrated and working (3–5s performance)
- ✅ Audit scripts complete (usage inventory, exception detection)
- ✅ Documentation complete (5 comprehensive files)
- ✅ All 4 validation layers working together (pre-commit + CI/CD + audit + docs)
- ✅ Phase 1 remediation validated (ready to merge PR)
- ✅ Handoff to Phase 2 prepared

---

## Overall Success Criteria

**All 26 Tasks Complete:**
- [ ] All tasks assigned and estimated
- [ ] No task blockers remaining
- [ ] Performance targets met (<1s pre-commit, 3–5s CI/CD)
- [ ] 4-layer validation framework live
- [ ] Phase 1 remediation ready to merge
- [ ] PR #798 ready for merge to main
- [ ] Phase 2 planning ready to begin (Feb 2027)

---

## Handoff to Phase 2

Upon completion of Phase D (Jan 10), Spec 011 is ready for:
1. **Phase 1 Remediation Merge** (Jan 15–20) — 220 hex fixes validated and merged
2. **Phase 2 Planning** (Feb 1–28, 2027) — Opacity variants, Phase 2b issues
3. **Spec 009** (March 2027) — Component token validation

---

**Document Version:** 1.0  
**Created:** 2026-12-10  
**Task Count:** 26 tasks (Phase A: 18, Phase B: 21, Phase C: 14, Phase D: 15)  
**Total Effort:** 62 hours  
**Timeline:** Dec 11, 2026 – Jan 10, 2027  
**Next Review:** After Phase A completion (Dec 15, 2026)
