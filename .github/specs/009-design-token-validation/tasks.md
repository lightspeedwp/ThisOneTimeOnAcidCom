# Specification 009 Actionable Tasks

**Design Token Validation & CSS Token Implementation Strategy**

**Status:** 📋 TASK BREAKDOWN  
**Total Tasks:** 41 actionable items  
**Timeline:** 4 weeks (Dec 10 – Jan 31, 2027)  
**Developer:** Ash Shaw (Solo)

---

## Task Organization

Tasks are organized by phase with clear effort estimates, dependencies, and acceptance criteria. Use this list to track weekly progress and prioritize work.

---

## PHASE 0: Foundation & Schema (Dec 10–31, 2026)

### Schema & Validation Rules

#### T0.1: Design JSON Schema Document
- **Description:** Create design-tokens.schema.json with complete token metadata structure
- **Files to Create:** `.github/specs/009-design-token-validation/design-tokens.schema.json`
- **Files to Reference:** `DESIGN-SYSTEM-GUIDELINES.md`, `DESIGN-TOKEN-INVENTORY.md`
- **Effort:** 6–8 hours
- **Acceptance Criteria:**
  - [ ] Schema supports 180+ tokens with metadata (name, value, category, type)
  - [ ] Schema validates WCAG compliance (contrast ratios, accessibility notes)
  - [ ] Schema supports relationships (color pairs, spacing scales, typography families)
  - [ ] Schema supports deprecation, aliases, and approval workflows
  - [ ] Example JSON file validates against schema
  - [ ] JSON schema is W3C valid (Draft 7)
- **Dependencies:** None
- **Priority:** 🔴 CRITICAL

#### T0.2: Configure Stylelint Rules
- **Description:** Update `.stylelintrc.json` to forbid hardcoded colors in CSS/SCSS
- **Files to Modify:** `.stylelintrc.json`
- **Rules to Add:**
  - `color-no-hex: true` — Forbid hex colors (exceptions: comments)
  - `color-no-invalid-hex: true` — Validate hex format
  - `no-invalid-double-slash-comments: true` — Valid CSS comments
- **Effort:** 3–4 hours
- **Acceptance Criteria:**
  - [ ] Stylelint forbids hardcoded hex colors
  - [ ] Stylelint allows CSS variables (`var(--color-*)`)
  - [ ] Stylelint allows comments explaining exceptions
  - [ ] Test on 5 sample CSS files (including one with exceptions)
  - [ ] Pre-commit hook runs Stylelint <5 seconds
- **Dependencies:** T0.1 (schema reference)
- **Priority:** 🔴 CRITICAL

#### T0.3: Configure ESLint Rules for JS/TS
- **Description:** Add ESLint rules to forbid hardcoded color values in JavaScript/TypeScript
- **Files to Modify:** `.eslintrc.json` (or project config)
- **Rules to Add:**
  - `no-restricted-syntax` — Forbid string literals matching color patterns
  - Custom rule for hardcoded RGB/hex in CSS-in-JS
- **Effort:** 4–5 hours
- **Acceptance Criteria:**
  - [ ] ESLint forbids hardcoded colors in string literals
  - [ ] ESLint allows variables (`const color = useToken('color-primary')`)
  - [ ] Test on 3 sample TypeScript component files
  - [ ] No false positives on comments or documentation
- **Dependencies:** T0.1 (schema reference)
- **Priority:** 🟡 HIGH

#### T0.4: Set Up Pre-Commit Hooks
- **Description:** Optimize `.lefthook.yml` to validate tokens <10s
- **Files to Modify:** `lefthook.yml`
- **Hooks to Add/Update:**
  - `stylelint` on CSS/SCSS files (changed only)
  - `eslint` on JS/TS files (changed only)
  - Branch name validation (existing)
  - Build verification (existing)
- **Effort:** 3–4 hours
- **Acceptance Criteria:**
  - [ ] Pre-commit hook runs <10 seconds total
  - [ ] Stylelint + ESLint + branch validation + build <10s
  - [ ] Only checks changed files (not full codebase)
  - [ ] Clear error messages on failure
  - [ ] Test on 5 commits with varying changes
- **Dependencies:** T0.2, T0.3
- **Priority:** 🔴 CRITICAL

#### T0.5: Create CI/CD Validation Workflow
- **Description:** Build GitHub Actions workflow for token validation on PR
- **Files to Create:** `.github/workflows/token-validation.yml`
- **Steps:**
  - Checkout code
  - Install dependencies
  - Run Stylelint on all CSS/SCSS
  - Run ESLint on all JS/TS
  - Run JSON schema validation
  - Run drift detection
  - Report results
- **Effort:** 5–6 hours
- **Acceptance Criteria:**
  - [ ] Workflow triggers on PR creation/update
  - [ ] Runs Stylelint + ESLint + schema validation <60s
  - [ ] Provides actionable feedback (file:line:column:message)
  - [ ] Non-blocking (doesn't fail PR, only warns)
  - [ ] Test on sample branch with violations
- **Dependencies:** T0.2, T0.3, T0.1
- **Priority:** 🔴 CRITICAL

#### T0.6: Document Validation Framework
- **Description:** Create implementation guide for validation rules, usage, and troubleshooting
- **Files to Create:** `.github/specs/009-design-token-validation/VALIDATION-GUIDE.md`
- **Sections:**
  - Overview of validation tiers (pre-commit, CI, manual)
  - Stylelint rules & exceptions
  - ESLint rules & configuration
  - JSON schema reference
  - Troubleshooting common errors
  - Performance targets & benchmarks
- **Effort:** 4–5 hours
- **Acceptance Criteria:**
  - [ ] Guide covers all validation rules
  - [ ] Includes examples of valid/invalid code
  - [ ] Clear troubleshooting section
  - [ ] Performance benchmarks documented
  - [ ] Developer can follow guide to add new tokens
- **Dependencies:** T0.1–T0.5
- **Priority:** 🟡 HIGH

---

## PHASE 1: Hex Remediation (Jan 1–15, 2027)

### Hex Color Migration (220 instances)

#### T1.1: Create Hex→Token Mapping Table
- **Description:** Audit CSS files and map 220 hardcoded hex colors to tokens
- **Files to Create:** `.github/specs/009-design-token-validation/HEX-TOKEN-MAPPING.csv`
- **Columns:** `old_hex | token_name | token_value | file_count | rationale`
- **Effort:** 8–10 hours
- **Acceptance Criteria:**
  - [ ] All 220 hex instances cataloged
  - [ ] Each mapped to correct token (semantic-first priority)
  - [ ] File count per hex value
  - [ ] Rationale for each mapping
  - [ ] Mapping reviewed against token definitions
  - [ ] No conflicts (hex value mapped to multiple tokens incorrectly)
- **Dependencies:** T0.1 (token definitions)
- **Priority:** 🔴 CRITICAL

#### T1.2: Build Automated Remediation Script
- **Description:** Create Node.js script to batch find-replace hex colors with tokens
- **Files to Create:** `scripts/remediate-hex-colors.js`
- **Features:**
  - Read mapping CSV (T1.1)
  - Find hex in CSS files
  - Replace with `var(--token-name)`
  - Preserve formatting/indentation
  - Report changes
- **Effort:** 6–8 hours
- **Acceptance Criteria:**
  - [ ] Script reads mapping CSV correctly
  - [ ] Finds all hex instances (case-insensitive)
  - [ ] Replaces with correct token variable
  - [ ] Preserves file formatting/indentation
  - [ ] Generates report (files modified, instances replaced)
  - [ ] Test on 3 sample CSS files before running full batch
- **Dependencies:** T1.1
- **Priority:** 🔴 CRITICAL

#### T1.3: Test Remediation Script on Sample Files
- **Description:** Validate script on 3–5 sample CSS files before full batch
- **Files to Test:** `src/styles/pages/*.css` (pick 3–5 high-risk files)
- **Effort:** 3–4 hours
- **Acceptance Criteria:**
  - [ ] Script runs without errors
  - [ ] Hex values correctly replaced
  - [ ] File structure preserved
  - [ ] Generated report accurate
  - [ ] Can roll back changes if needed (git diff)
  - [ ] No new Stylelint errors introduced
- **Dependencies:** T1.2
- **Priority:** 🔴 CRITICAL

#### T1.4: Run Full Hex Remediation (220 instances)
- **Description:** Execute remediation script on all 105 CSS files
- **Files to Modify:** All 105 CSS files in codebase
- **Effort:** 2–3 hours
- **Acceptance Criteria:**
  - [ ] All 220 hex instances replaced
  - [ ] All files run Stylelint cleanly
  - [ ] No new syntax errors
  - [ ] git diff shows only hex→token changes
  - [ ] Can verify via grep (search for remaining hex values)
- **Dependencies:** T1.3
- **Priority:** 🔴 CRITICAL

#### T1.5: Visual Regression Testing (Phase 1)
- **Description:** Test visual appearance of 15–20 key pages after hex remediation
- **Pages to Test:**
  - Homepage
  - About page
  - Contact page
  - Blog listing
  - Single blog post
  - Journal pages (5–10)
  - E-book page
  - Galleries
  - Theme toggle (light/dark)
- **Effort:** 8–10 hours
- **Acceptance Criteria:**
  - [ ] All 15–20 pages render correctly
  - [ ] Colors match design system (no visual changes)
  - [ ] Dark mode works correctly
  - [ ] No layout shifts or spacing issues
  - [ ] Hover/focus states work
  - [ ] Screenshots captured (before/after comparison)
- **Dependencies:** T1.4
- **Priority:** 🔴 CRITICAL

#### T1.6: Update Unit Tests
- **Description:** Update Jest snapshots and color assertions after hex remediation
- **Files to Modify:** `**/*.spec.ts`, `**/*.test.ts`
- **Effort:** 5–6 hours
- **Acceptance Criteria:**
  - [ ] All snapshot tests updated
  - [ ] Color assertions pass
  - [ ] No snapshot mismatches
  - [ ] All 1,690+ tests passing
  - [ ] Code coverage maintained (>80%)
- **Dependencies:** T1.4
- **Priority:** 🔴 CRITICAL

#### T1.7: Create Phase 1 Completion PR
- **Description:** Create PR for Phase 1 remediation, merge to main
- **Files:** All changed in T1.4–T1.6
- **PR Details:**
  - Title: "feat: Phase 1 hex remediation (220 instances → tokens)"
  - Summary: What changed, why, test results
  - Labels: `lang:css`, `area:design-tokens`, `phase:1-hex`
- **Effort:** 3–4 hours
- **Acceptance Criteria:**
  - [ ] PR created with clear summary
  - [ ] All CI checks passing
  - [ ] CodeRabbit review completed
  - [ ] PR merged to main
  - [ ] v1.1.0-alpha.1 tagged
- **Dependencies:** T1.6
- **Priority:** 🔴 CRITICAL

---

## PHASE 2: RGB Opacity Remediation (Jan 16–23, 2027)

### RGB Opacity Token Migration (100 instances)

#### T2.1: Design RGB Opacity Token Variants
- **Description:** Add 20–30 new RGB opacity tokens to design system
- **Files to Modify:** `src/styles/_design-tokens.scss`
- **Tokens to Add:**
  - `--color-{name}-{opacity}` (e.g., `--color-black-10`, `--color-white-50`)
  - Support 10%, 25%, 50%, 75%, 90% opacity levels
  - For each in-system color
- **Effort:** 4–5 hours
- **Acceptance Criteria:**
  - [ ] 20–30 new opacity tokens added
  - [ ] Tokens follow naming convention
  - [ ] All tokens documented in DESIGN-SYSTEM-GUIDELINES.md
  - [ ] Tokens tested in design system components
  - [ ] No conflicts with existing tokens
- **Dependencies:** T0.1 (schema)
- **Priority:** 🔴 CRITICAL

#### T2.2: Create RGB→Token Mapping Table
- **Description:** Catalog 100 RGB opacity instances and map to tokens
- **Files to Create:** `.github/specs/009-design-token-validation/RGB-OPACITY-MAPPING.csv`
- **Columns:** `old_rgb | token_name | file_count | rationale`
- **Effort:** 6–8 hours
- **Acceptance Criteria:**
  - [ ] All 100 RGB instances cataloged
  - [ ] Each mapped to new opacity token
  - [ ] File count per RGB value
  - [ ] Mapping validated against T2.1 tokens
  - [ ] No conflicts or overlaps
- **Dependencies:** T2.1
- **Priority:** 🔴 CRITICAL

#### T2.3: Update Remediation Script v2
- **Description:** Enhance script to handle RGB opacity values
- **Files to Modify:** `scripts/remediate-hex-colors.js` → `scripts/remediate-colors.js`
- **Features:**
  - Read both hex and RGB mappings
  - Find `rgb(X Y Z / N%)` patterns
  - Replace with token variables
  - Support existing hex logic
- **Effort:** 5–6 hours
- **Acceptance Criteria:**
  - [ ] Script handles hex AND RGB
  - [ ] Correctly identifies `rgb()` function calls
  - [ ] Replaces with correct opacity tokens
  - [ ] Preserves formatting
  - [ ] Test on sample files before full run
- **Dependencies:** T2.2
- **Priority:** 🔴 CRITICAL

#### T2.4: Run RGB Opacity Remediation
- **Description:** Execute updated script to migrate 100 RGB instances
- **Files to Modify:** CSS files with RGB opacity values
- **Effort:** 2–3 hours
- **Acceptance Criteria:**
  - [ ] All 100 RGB instances replaced
  - [ ] All files run Stylelint cleanly
  - [ ] No new syntax errors
  - [ ] Opacity values preserved
- **Dependencies:** T2.3
- **Priority:** 🔴 CRITICAL

#### T2.5: Visual Regression Testing (Phase 2)
- **Description:** Test 5–8 opacity-heavy pages
- **Pages to Test:**
  - Pages with modal overlays
  - Pages with transparency effects
  - Dark mode transitions
  - Animation/fade effects
- **Effort:** 5–6 hours
- **Acceptance Criteria:**
  - [ ] All 5–8 pages render correctly
  - [ ] Opacity values look identical to before
  - [ ] No visual shift or banding
  - [ ] Hover states work
- **Dependencies:** T2.4
- **Priority:** 🔴 CRITICAL

#### T2.6: Update Unit Tests (Phase 2)
- **Description:** Update tests for opacity-related changes
- **Files to Modify:** `**/*.spec.ts` (opacity-related tests)
- **Effort:** 3–4 hours
- **Acceptance Criteria:**
  - [ ] Opacity-related tests passing
  - [ ] All 1,690+ tests still passing
- **Dependencies:** T2.4
- **Priority:** 🔴 CRITICAL

#### T2.7: Create Phase 2 Completion PR
- **Description:** Create PR for Phase 2, merge to main
- **PR Details:**
  - Title: "feat: Phase 2 RGB opacity remediation (100 instances → tokens)"
  - Summary: New tokens, what changed, test results
- **Effort:** 2–3 hours
- **Acceptance Criteria:**
  - [ ] PR created with clear summary
  - [ ] All CI checks passing
  - [ ] PR merged to main
- **Dependencies:** T2.6
- **Priority:** 🔴 CRITICAL

---

## PHASE 3: Decorative Color Review (Jan 24–31, 2027)

### Decorative & Exception Color Review (50 instances)

#### T3.1: Categorize Remaining 50 Color Instances
- **Description:** Review 50 non-migrated colors and categorize them
- **Categories:**
  - Decorative (neon glows, effects)
  - Brand colors (Facebook, Spotify)
  - Custom implementations
- **Files to Create:** `.github/specs/009-design-token-validation/INSTANCE-CATEGORIZATION.csv`
- **Columns:** `color_value | location | category | rationale | action`
- **Effort:** 6–8 hours
- **Acceptance Criteria:**
  - [ ] All 50 instances reviewed
  - [ ] Each assigned to category
  - [ ] Rationale documented
  - [ ] Clear action (keep hardcoded vs. tokenize)
  - [ ] No duplicates or misses
- **Dependencies:** T1.4, T2.4 (post-remediation)
- **Priority:** 🟡 HIGH

#### T3.2: Populate Exception Registry
- **Description:** Document all exceptions in EXCEPTIONS.md
- **Files to Modify:** `EXCEPTIONS.md`
- **Sections:**
  - Decorative colors (with examples)
  - Brand colors (with rationale)
  - Custom implementations (review notes)
  - Approval dates and owner
- **Effort:** 3–4 hours
- **Acceptance Criteria:**
  - [ ] All 50 items documented
  - [ ] Rationale clear for each
  - [ ] Approval dates recorded
  - [ ] Easy to reference for future work
- **Dependencies:** T3.1
- **Priority:** 🟡 HIGH

#### T3.3: Add Inline Comments to CSS
- **Description:** Add inline documentation for hardcoded exception colors
- **Files to Modify:** CSS files with exception colors
- **Format:** `/* @exception: color-name — reason */`
- **Effort:** 4–5 hours
- **Acceptance Criteria:**
  - [ ] All 50 exceptions have inline comments
  - [ ] Comments explain why color is hardcoded
  - [ ] Comments link to EXCEPTIONS.md
  - [ ] No Stylelint warnings for commented exceptions
- **Dependencies:** T3.2
- **Priority:** 🟡 HIGH

#### T3.4: WCAG Compliance Audit
- **Description:** Verify all token values meet WCAG AA contrast requirements
- **Files to Reference:** `DESIGN-TOKEN-INVENTORY.md`
- **Effort:** 4–5 hours
- **Acceptance Criteria:**
  - [ ] All UI color tokens meet WCAG AA (4.5:1 for normal text)
  - [ ] Contrast ratios documented
  - [ ] Decorative colors flagged (exempt from requirement)
  - [ ] Any failures identified and logged
  - [ ] Report generated
- **Dependencies:** T0.1, T1.4, T2.4
- **Priority:** 🔴 CRITICAL

#### T3.5: Create Phase 3 Completion PR
- **Description:** Create PR for Phase 3, merge to main
- **PR Details:**
  - Title: "feat: Phase 3 decorative color review (50 instances reviewed)"
  - Summary: Exception policy, documentation, audit results
- **Effort:** 2–3 hours
- **Acceptance Criteria:**
  - [ ] PR created with clear summary
  - [ ] All CI checks passing
  - [ ] Exception registry complete
  - [ ] PR merged to main
- **Dependencies:** T3.3, T3.4
- **Priority:** 🟡 HIGH

---

## RELEASE & DOCUMENTATION

#### T4.1: Prepare Release Notes
- **Description:** Document v1.1.0 release with all changes
- **Files to Modify:** `CHANGELOG.md`
- **Sections:**
  - Design Token Validation Framework
  - 1,312 hardcoded colors → tokens (Phases 1–3)
  - New validation rules (Stylelint, ESLint)
  - Performance metrics (<10s pre-commit, <60s CI)
  - Breaking changes (none expected)
  - Migration guide for developers
- **Effort:** 3–4 hours
- **Acceptance Criteria:**
  - [ ] Release notes clear and complete
  - [ ] All phases documented
  - [ ] Metrics included
  - [ ] Migration guide for developers
- **Dependencies:** T3.5
- **Priority:** 🟡 HIGH

#### T4.2: Tag v1.1.0 Release
- **Description:** Tag main branch with v1.1.0
- **Command:** `git tag -a v1.1.0 -m "Release v1.1.0: Design Token Validation Framework"`
- **Effort:** 0.5 hour
- **Acceptance Criteria:**
  - [ ] Tag created on main
  - [ ] GitHub release created
  - [ ] Release notes published
- **Dependencies:** T4.1
- **Priority:** 🟡 HIGH

#### T4.3: Update Developer Documentation
- **Description:** Update DESIGN-SYSTEM-GUIDELINES.md with validation framework
- **Files to Modify:** `DESIGN-SYSTEM-GUIDELINES.md`
- **Sections to Add:**
  - Token validation requirements
  - Pre-commit hook setup
  - ESLint/Stylelint configuration
  - Exception process
  - Troubleshooting
- **Effort:** 3–4 hours
- **Acceptance Criteria:**
  - [ ] Guidelines updated with validation rules
  - [ ] Examples included for valid/invalid code
  - [ ] Process for adding exceptions documented
  - [ ] Developer can follow guide to contribute
- **Dependencies:** T0.6
- **Priority:** 🟡 HIGH

---

## Task Summary by Phase

| Phase | Tasks | Effort | Priority | Timeline |
|-------|-------|--------|----------|----------|
| **Phase 0** | T0.1–T0.6 | 25–32h | 🔴 CRITICAL | Dec 10–31 |
| **Phase 1** | T1.1–T1.7 | 35–45h | 🔴 CRITICAL | Jan 1–15 |
| **Phase 2** | T2.1–T2.7 | 27–35h | 🔴 CRITICAL | Jan 16–23 |
| **Phase 3** | T3.1–T3.5 | 19–25h | 🟡 HIGH | Jan 24–31 |
| **Release** | T4.1–T4.3 | 6–8h | 🟡 HIGH | Jan 29–31 |
| **TOTAL** | 41 tasks | 112–145h | — | 4 weeks |

---

## Weekly Tracking Template

### Week 1 (Dec 10–17)
- [ ] T0.1: JSON Schema — PROGRESS: ___%
- [ ] T0.2: Stylelint Rules — PROGRESS: ___%
- [ ] T0.3: ESLint Rules — PROGRESS: ___%
- **Status:** __________

### Week 2 (Dec 18–24)
- [ ] T0.4: Pre-Commit Hooks — PROGRESS: ___%
- [ ] T0.5: CI/CD Workflow — PROGRESS: ___%
- [ ] T0.6: Validation Guide — PROGRESS: ___%
- **Status:** __________

### Week 3 (Dec 25–31)
- [ ] T1.1: Hex Mapping — PROGRESS: ___%
- [ ] T1.2: Remediation Script — PROGRESS: ___%
- [ ] T1.3: Script Testing — PROGRESS: ___%
- **Status:** __________

### Week 4 (Jan 1–7)
- [ ] T1.4: Run Hex Remediation — PROGRESS: ___%
- [ ] T1.5: Visual Regression Testing — PROGRESS: ___%
- [ ] T1.6: Unit Test Updates — PROGRESS: ___%
- **Status:** __________

### Week 5 (Jan 8–14)
- [ ] T1.7: Phase 1 PR — PROGRESS: ___%
- [ ] T2.1: RGB Token Design — PROGRESS: ___%
- [ ] T2.2: RGB Mapping — PROGRESS: ___%
- **Status:** __________

### Week 6 (Jan 15–21)
- [ ] T2.3: Script v2 — PROGRESS: ___%
- [ ] T2.4: RGB Remediation — PROGRESS: ___%
- [ ] T2.5: Visual Testing Phase 2 — PROGRESS: ___%
- **Status:** __________

### Week 7 (Jan 22–28)
- [ ] T2.6: Unit Tests Phase 2 — PROGRESS: ___%
- [ ] T2.7: Phase 2 PR — PROGRESS: ___%
- [ ] T3.1: Instance Categorization — PROGRESS: ___%
- **Status:** __________

### Week 8 (Jan 29–31)
- [ ] T3.2: Exception Registry — PROGRESS: ___%
- [ ] T3.3: Inline Comments — PROGRESS: ___%
- [ ] T3.4: WCAG Audit — PROGRESS: ___%
- [ ] T3.5: Phase 3 PR — PROGRESS: ___%
- [ ] T4.1–T4.3: Release — PROGRESS: ___%
- **Status:** __________

---

## Task Dependencies Graph

```text
Phase 0 Foundation
├─ T0.1: JSON Schema
├─ T0.2: Stylelint Rules → T0.4
├─ T0.3: ESLint Rules → T0.4
├─ T0.4: Pre-Commit Hooks → T1.x (all phases)
├─ T0.5: CI/CD Workflow
└─ T0.6: Validation Guide

Phase 1 Hex Remediation
├─ T1.1: Mapping → T1.2
├─ T1.2: Script → T1.3
├─ T1.3: Testing → T1.4
├─ T1.4: Remediation → T1.5, T1.6
├─ T1.5: Visual Testing → T1.7
├─ T1.6: Unit Tests → T1.7
└─ T1.7: PR (merge to main)

Phase 2 RGB Remediation
├─ T2.1: Opacity Tokens → T2.2
├─ T2.2: Mapping → T2.3
├─ T2.3: Script v2 → T2.4
├─ T2.4: Remediation → T2.5, T2.6
├─ T2.5: Visual Testing → T2.7
├─ T2.6: Unit Tests → T2.7
└─ T2.7: PR (merge to main)

Phase 3 Decorative Review
├─ T3.1: Categorization → T3.2
├─ T3.2: Exception Registry → T3.3
├─ T3.3: Inline Comments → T3.5
├─ T3.4: WCAG Audit
└─ T3.5: PR (merge to main)

Release
├─ T4.1: Release Notes → T4.2
├─ T4.2: Tag v1.1.0
└─ T4.3: Dev Docs
```

---

**Task Status:** 📋 COMPLETE  
**Next Step:** Push branch to remote & create PR for Spec 009 review

---

*Tasks locked Dec 10, 2026 by Claude Haiku 4.5*
