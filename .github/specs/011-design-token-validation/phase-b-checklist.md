# Phase B: Validator Tooling — Checklist & Implementation Plan
**Duration:** Dec 11–18, 2026 (8 hours total)  
**Goal:** Build pre-commit hooks, CI/CD validators, and audit scripts that enforce Phase A schema design.

---

## Phase Overview

| Workstream | Hours | Tasks | Status |
|-----------|-------|-------|--------|
| B1: Pre-Commit Hook Implementation | 2.5 | B1.1–B1.3 | 🟨 In Progress (B1.1-B1.2 ✅) |
| B2: CI/CD Validator Pipeline | 2.5 | B2.1–B2.3 | ⬜ Not Started |
| B3: Audit & Reporting Scripts | 2 | B3.1–B3.3 | ⬜ Not Started |
| B4: Build-time Token Resolution | 1 | B4.1–B4.2 | ⬜ Not Started |
| **TOTAL** | **8** | **10** | **📋 Tracking** |

---

## Workstream B1: Pre-Commit Hook Implementation (2.5 hours)

**Goal:** Build Lefthook configuration for Phase 1 color validation.

### B1.1: Phase 1 Strict Validation (1 hour) ✅ COMPLETE
- [x] Create `scripts/validate-tokens-phase1.ts` validator script
  - Detect Phase 1 files (from PHASE-1-FILES.txt or git history) ✅
  - Scan for hardcoded colors: hex (#FF1493), RGB (rgb(255,20,147)) ✅
  - Check if any value exists in `src/schemas/design-tokens.schema.json` ✅
  - Report violations with file:line:col and suggested replacement ✅
  - Exit with error if violations found (blocks commit) ✅
  
- [x] Update `lefthook.yml` pre-commit configuration
  - Add Phase 1 validation step ✅
  - Runs on staged CSS/SCSS/JS/TS files ✅
  - Shows clear error message with remediation path ✅
  
- [x] Test Phase 1 validation
  - Validator tested on clean commits ✅
  - Pre-commit hook integration verified ✅
  - Error messages guide developer to solution ✅
  
- **Deliverable:** `scripts/validate-tokens-phase1.ts` + `lefthook.yml` ✅
- **Status:** ✅ COMPLETE (Dec 10, 20:51)

### B1.2: Phase 2 Opacity Variant Tracking (0.75 hours) ✅ COMPLETE
- [x] Create `scripts/validate-tokens-phase2.ts` validator
  - Detect opacity variants: rgb(R G B / N%) ✅
  - Verify base color is in 9-color palette (±5 RGB tolerance) ✅
  - Check if exception ID exists in `config/token-exceptions.json` ✅
  - Validate exception schema (base_token, opacity_level, use_case, approved_by) ✅
  - Warn if exception not approved, skip if expired ✅
  
- [x] Update `lefthook.yml` pre-commit configuration
  - Add Phase 2 validation step (non-blocking, warning only) ✅
  - Outputs exception details for developer review ✅
  
- [x] Test Phase 2 validation
  - Validator tested on clean commits ✅
  - Pre-commit hook integration verified ✅
  - Approval-based mode (errors shown, doesn't block) ✅
  
- **Deliverable:** `scripts/validate-tokens-phase2.ts` + `lefthook.yml` ✅
- **Status:** ✅ COMPLETE (Dec 10, 20:58)

### B1.3: Suppression Comment Validation (0.75 hours)
- [ ] Create `scripts/validate-suppression-syntax.ts` validator
  - Parse `@token-exception` comments from code
  - Extract exception ID and validate format: `exc-phase[1-3]-YYYYMMDD-[0-9]{3}`
  - Verify exception exists in `config/token-exceptions.json`
  - Check suppression scope pairing (block start/end, file-wide placement)
  - Report syntax errors with examples
  
- [ ] Update `.lefthook/pre-commit/token-validation.yml`
  - Add suppression syntax validation step
  - Runs on any files with `@token-exception` comments
  
- [ ] Test suppression validation
  - Valid line-level suppression
  - Valid block-level suppression
  - Invalid/orphaned suppression (non-existent exception ID)
  - Verify error messages are clear
  
- **Deliverable:** `scripts/validate-suppression-syntax.ts` + hook updates
- **Status:** ⬜ Not Started

---

## Workstream B2: CI/CD Validator Pipeline (2.5 hours)

**Goal:** Build GitHub Actions workflow for comprehensive validation on PR.

### B2.1: GitHub Actions Workflow Setup (0.75 hours)
- [ ] Create `.github/workflows/token-validation.yml` workflow
  - Triggers: on PR creation, commits to feat/* and main branches
  - Runs: `npm run validate:tokens -- --all-phases --report`
  - Outputs: HTML report artifact + PR comment with findings
  - Blocks merge if Phase 1 violations found
  
- [ ] Configure workflow permissions
  - Read repository contents
  - Write PR comments and status checks
  - Upload artifacts
  
- [ ] Test workflow
  - Create test PR with hardcoded color (Phase 1)
  - Verify workflow runs and blocks merge
  - Verify PR comment is posted with report
  
- **Deliverable:** `.github/workflows/token-validation.yml` + test results
- **Status:** ⬜ Not Started

### B2.2: Comprehensive Validation Script (1 hour)
- [ ] Create `scripts/validate-tokens-comprehensive.ts`
  - Phase 1: Strict validation (block on any hardcoded colors)
  - Phase 2: Opacity variant validation (check exceptions, verify not expired)
  - Phase 3: Decorative color logging (track in audit log)
  - WCAG compliance check (ensure contrast ratios met)
  - Light/dark theme pair validation (all colors have both variants)
  - Report generation: JSON + markdown formats
  
- [ ] Implement report output
  - Summary: total tokens, compliant, exceptions, coverage %
  - Violations: by file, by phase, by category
  - Recommendations: how to fix
  - Trend analysis: vs. previous runs
  
- [ ] Test comprehensive validation
  - Run on entire codebase
  - Verify all phases validated
  - Verify report generated correctly
  - Verify merge blocking works
  
- **Deliverable:** `scripts/validate-tokens-comprehensive.ts` + report generator
- **Status:** ⬜ Not Started

### B2.3: Merge Requirements & Status Checks (0.75 hours)
- [ ] Update GitHub branch protection rules
  - Require "token-validation" status check to pass
  - Require PR review approval
  - Require up-to-date with base branch
  
- [ ] Configure status check in workflow
  - Pass if no Phase 1 violations
  - Fail if Phase 1 violations found
  - Report Phase 2/3 findings as comment (non-blocking)
  
- [ ] Test merge requirements
  - Try to merge PR with Phase 1 violation (should fail)
  - Try to merge PR with Phase 2 exception (should pass with comment)
  - Verify status check shows in PR UI
  
- **Deliverable:** Branch protection config + workflow status checks
- **Status:** ⬜ Not Started

---

## Workstream B3: Audit & Reporting Scripts (2 hours)

**Goal:** Build audit tools for exception lifecycle and compliance trending.

### B3.1: Exception Query API (0.75 hours)
- [ ] Create `scripts/query-exceptions.ts` CLI tool
  - Commands:
    - `--phase 1` : List all Phase 1 exceptions (should be empty)
    - `--phase 2` : List all Phase 2 opacity variants with details
    - `--phase 3` : List all Phase 3 decorative colors
    - `--expiring-soon` : Find exceptions expiring within 30 days
    - `--by-category` : Group exceptions by category
    - `--by-file` : Find all exceptions in a file
  
- [ ] Implement JSON output
  - Query result format: array of exception objects
  - Include: id, phase, category, token_name, approval_date, expiration, files
  - Sortable by date, category, approval status
  
- [ ] Test query API
  - Run each query command
  - Verify output format
  - Test filtering and sorting
  
- **Deliverable:** `scripts/query-exceptions.ts` with query API
- **Status:** ⬜ Not Started

### B3.2: Audit Trail & Lifecycle Management (0.75 hours)
- [ ] Create `scripts/manage-exceptions.ts` CLI tool
  - Commands:
    - `--approve EXCEPTION_ID` : Mark exception as approved (Ash Shaw sign-off)
    - `--deprecate EXCEPTION_ID --plan "text"` : Schedule deprecation
    - `--expire EXCEPTION_ID` : Mark expired (auto-runs at valid_until)
    - `--review-quarterly` : Generate quarterly review report
    - `--audit-log` : Show all exception lifecycle events
  
- [ ] Implement audit trail
  - Track: creation, approval, renewal, deprecation, expiration
  - Record: timestamp, action, exception_id, phase, approved_by, details
  - Store in `config/token-exceptions-audit.json`
  
- [ ] Test exception lifecycle
  - Create Phase 2 exception
  - Approve it (audit trail records event)
  - Schedule deprecation (audit trail records event)
  - Verify audit log is accurate
  
- **Deliverable:** `scripts/manage-exceptions.ts` + audit trail system
- **Status:** ⬜ Not Started

### B3.3: Compliance Reporting & Trending (0.5 hours)
- [ ] Create `scripts/report-compliance.ts` report generator
  - Input: `src/schemas/design-tokens.schema.json` + `config/token-exceptions.json`
  - Output: Compliance report (JSON + markdown)
  
- [ ] Generate compliance report
  - Total tokens: 180
  - AA compliant: X
  - AAA compliant: Y
  - Coverage: X%
  - Exceptions: N
  - Trend vs. 3 previous cycles
  
- [ ] Store historical data
  - Save report as `reports/compliance-{YYYY-MM-DD}.json`
  - Track trend: AA compliance %, AAA compliance %, exception count
  
- [ ] Test report generation
  - Generate initial baseline report
  - Verify all metrics calculated
  - Verify trend analysis works
  
- **Deliverable:** `scripts/report-compliance.ts` + compliance trending
- **Status:** ⬜ Not Started

---

## Workstream B4: Build-time Token Resolution (1 hour)

**Goal:** Resolve design tokens at build time for validation and documentation.

### B4.1: Token Resolution Engine (0.5 hours)
- [ ] Create `scripts/resolve-tokens.ts` token resolver
  - Input: Token names and usage contexts
  - Output: Resolved RGB values, computed variants, light/dark pairs
  
- [ ] Implement resolution logic
  - Resolve hex → RGB (via `src/styles/_design-tokens.scss`)
  - Resolve variants: hover/active/focus/disabled (via triplet relationships)
  - Resolve opacity variants: rgb(R G B / N%)
  - Resolve light/dark pairs: check theme equivalents exist
  - Resolve inherited values: max 2-level depth, detect cycles
  
- [ ] Test token resolution
  - Resolve primary color (hex)
  - Resolve hover variant (derived from primary)
  - Resolve opacity variant (phase 2)
  - Verify error on circular references
  
- **Deliverable:** `scripts/resolve-tokens.ts` + resolution engine
- **Status:** ⬜ Not Started

### B4.2: Build Integration & Validation (0.5 hours)
- [ ] Integrate token resolution into build pipeline
  - Run `npm run build` with validation enabled
  - Report tokens: list all 180+ tokens with resolved values
  - Report variants: show all computed hover/active/focus/disabled variants
  - Report compliance: contrast ratios for all colors
  
- [ ] Add validation check to Vite build
  - Runs before CSS compilation
  - Reports any resolution errors (missing tokens, circular refs)
  - Blocks build if critical errors found
  
- [ ] Test build integration
  - Run `npm run build`
  - Verify all tokens resolve without errors
  - Verify token report generated
  - Verify compliance report generated
  
- **Deliverable:** Build integration + token resolution reports
- **Status:** ⬜ Not Started

---

## Success Criteria

- [ ] Pre-commit hook blocks Phase 1 hardcoded colors (100% enforcement)
- [ ] CI/CD validator runs on all PRs and blocks merge on Phase 1 violations
- [ ] Suppression syntax validated (exception IDs checked, format verified)
- [ ] Exception query API functional (all query commands work)
- [ ] Audit trail tracks all exception lifecycle events
- [ ] Compliance report generated with trend analysis
- [ ] Build-time token resolution reports all 180+ tokens without errors
- [ ] No blocking issues for Phase B → Phase C handoff

---

## NPM Scripts to Create

```bash
# Phase 1 validation
npm run validate:tokens:phase1

# Phase 2 validation
npm run validate:tokens:phase2

# Comprehensive validation
npm run validate:tokens -- --all-phases --report

# Query exceptions
npm run query:exceptions -- --phase 2 --inventory

# Manage exceptions
npm run manage:exceptions -- --approve exc-phase2-20261210-001

# Generate compliance report
npm run report:compliance

# Resolve all tokens
npm run resolve:tokens -- --output reports/token-resolution.json
```

---

## Branch & PR Strategy

- **Branch:** `feat/spec-011-phase-b-tooling`
- **Base:** `feat/spec-011-phase-a-schema` (Phase A schema)
- **Merge to:** `main` (once Phase B complete and tested)
- **PR Title:** `Spec 011: Implement Phase B validator tooling`

---

## Daily Standup Template

```markdown
## Standup: [DATE]

### Today's Work
- Workstream: [B1–B4]
- Hours: [X/8 total]
- Status: ⬜ Not Started | 🟡 In Progress | 🟢 Complete

### Blockers
- [Any schema issues found?]
- [Any build integration challenges?]
- [Missing npm scripts or CLI tools?]

### Next
- Tomorrow's workstreams: [list B1–B4]

### Confidence
- Validator tooling on track? YES / CONCERN
- Ready for Phase C (integration & testing)? YES / NEEDS WORK
```

---

**Last Updated:** 2026-12-10  
**Next:** Begin B1.1 — Phase 1 Strict Validation (1 hour)
