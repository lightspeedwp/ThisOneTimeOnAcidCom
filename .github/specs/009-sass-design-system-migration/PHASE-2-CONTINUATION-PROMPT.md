# Spec 008 Phase 2 Continuation Prompt

## Context: Phase 1 Complete ✅

**Phase 1 (M1.1–M2.2) is merged to main** (commit `69675fa`).

**What was delivered:**
- ✅ SCSS foundation with Dart Sass + Vite integration
- ✅ 180+ design tokens extracted and organized
- ✅ 40+ reusable SCSS mixins
- ✅ 7 legacy CSS files renamed to .scss for proper inlining
- ✅ Custom token enforcement rules (colors, spacing, font sizes)
- ✅ Full documentation (TOKEN_ENFORCEMENT.md, TOKEN_NAMING_CONVENTION.md)
- ✅ All quality gates passing (build, tests, linting, visual regression)

**Current state:**
- Main branch has complete SCSS foundation with zero visual regressions
- stylelint configured with custom `token/enforce-tokens` rules
- npm scripts ready: `npm run lint:css`, `npm run lint:css:check`
- Linter successfully detects hardcoded values (colors, spacing, font sizes)

---

## Phase 2: Governance & Validation (M2.3–M2.4)

### M2.3: CI/CD Integration

**Goal:** Enforce token compliance at build time via GitHub Actions

**Deliverables:**
1. ✅ Add `npm run lint:css:check` to GitHub Actions workflows
2. ✅ Fail CI if CSS violates token constraints
3. ✅ Add pre-commit hook (Lefthook) enforcement
4. ✅ Document CI/CD integration in CONTRIBUTING.md

**Files to modify:**
- `.github/workflows/` — Add linting step to relevant workflows
- `.lefthook.yaml` — Add pre-commit lint rule
- `CONTRIBUTING.md` — Document token enforcement process

**Success Criteria:**
- CI rejects hardcoded color values
- CI rejects hardcoded spacing values
- CI rejects hardcoded font sizes
- Pre-commit hook blocks non-compliant commits
- Developers get clear error messages

---

### M2.4: Validation Testing

**Goal:** Verify token enforcement rules work end-to-end

**Test Plan:**

1. **Color Token Validation**
   - Add intentional hardcoded color: `color: #000;`
   - Verify linting detects: "Color value must reference a $color-* token"
   - Verify CI fails
   - Remove hardcoded value, verify CI passes

2. **Spacing Token Validation**
   - Add intentional hardcoded spacing: `margin: 1rem;`
   - Verify linting detects: "Spacing value must reference a $spacing-* token"
   - Verify CI fails
   - Remove hardcoded value, verify CI passes

3. **Font Size Token Validation**
   - Add intentional hardcoded font size: `font-size: 16px;`
   - Verify linting detects: "Font size must reference a $font-size-* token"
   - Verify CI fails
   - Remove hardcoded value, verify CI passes

4. **Pre-commit Hook Validation**
   - Attempt to commit file with hardcoded color
   - Verify pre-commit hook blocks commit
   - Fix the file, verify commit succeeds

**Documentation:**
- Create `VALIDATION-TEST-RESULTS.md` with test outcomes
- Update TOKEN_ENFORCEMENT.md with CI/CD integration details

**Success Criteria:**
- All 3 token types caught by linting
- CI workflow properly integrates linting
- Pre-commit hook blocks violations
- Developers receive clear error messages
- No false positives or false negatives

---

## Branch & PR Guidance

### Branch Naming
```text
feat/spec-008-phase2-governance
```text

**Pattern:** `{type}/{scope}-{title}`
- Type: `feat` (new feature/phase)
- Scope: `spec-008` (specification ID)
- Title: `phase2-governance` (descriptive)

**Validation:** `npm run validate:branch-name -- --branch feat/spec-008-phase2-governance`

### PR Strategy

**Create Draft PR immediately after first commit:**
```bash
git push -u origin feat/spec-008-phase2-governance
gh pr create --title "Spec 008 Phase 2: CI/CD Integration & Validation" \
  --body "$(cat <<'EOF'
## Summary
Implement CI/CD integration for token enforcement and comprehensive validation testing.

## Milestones
- M2.3: Add stylelint to GitHub Actions workflows
- M2.4: Validate token rules catch hardcoded values

## Test plan
- Hardcoded colors → CI fails ✓
- Hardcoded spacing → CI fails ✓
- Hardcoded font sizes → CI fails ✓
- Pre-commit hook blocks violations ✓

## Deliverables
- Updated workflows in .github/workflows/
- Lefthook pre-commit rule
- Validation test results
- Updated documentation
EOF
)" --draft
```text

**Base branch:** `main` (Phase 1 merged)

**Expected files changed:** 10–15 files
- `.github/workflows/*.yml` (3–4 files)
- `.lefthook.yaml` (1 file)
- `CONTRIBUTING.md` (1 file)
- Test files/results (3–5 files)
- Documentation updates (2–3 files)

### Pre-push Validation
All commits will validate:
- ✅ Branch name follows pattern
- ✅ Build succeeds (`npm run build`)
- ✅ Tests pass (`npm test`)
- ✅ Linting passes (`npm run lint:css:check`)

---

## Implementation Checklist

### M2.3: CI/CD Integration
- [ ] Add lint step to `labeling-unified.yml` (or appropriate workflow)
- [ ] Add lint step to any PR validation workflows
- [ ] Ensure linting fails CI on violations
- [ ] Update `.lefthook.yaml` with pre-commit lint rule
- [ ] Test: `git commit` with hardcoded color → should fail
- [ ] Update CONTRIBUTING.md with token enforcement section

### M2.4: Validation Testing
- [ ] Create test branch from main
- [ ] Add hardcoded color to test file
- [ ] Run `npm run lint:css:check` → verify error
- [ ] Run CI workflow → verify failure
- [ ] Remove violation, verify both pass
- [ ] Repeat for spacing and font sizes
- [ ] Document all test results in VALIDATION-TEST-RESULTS.md

### Quality Gates
- [ ] Build passes (`npm run build`)
- [ ] All tests pass (`npm test` — 1169+ tests)
- [ ] Linting passes (`npm run lint:css:check`)
- [ ] No new visual regressions (optional screenshot comparison)
- [ ] CI workflow properly configured
- [ ] Pre-commit hook working
- [ ] Documentation complete

---

## Key Files & References

### Configuration Files
- **stylelint:** `.stylelintrc.json` (already configured)
- **Custom rules:** `scripts/stylelint-token-rules.js` (already implemented)
- **Pre-commit:** `.lefthook.yaml` (needs update)
- **npm scripts:** `package.json` (lint scripts ready)

### Documentation
- `src/styles/TOKEN_ENFORCEMENT.md` — Token rule documentation
- `src/styles/TOKEN_NAMING_CONVENTION.md` — Token taxonomy
- `.github/specs/008-sass-design-system-migration/PHASE-1-COMPLETION.md` — Phase 1 summary
- `.github/specs/008-sass-design-system-migration/plan.md` — Full implementation plan

### Workflows to Update
- `.github/workflows/labeling-unified.yml` (or similar PR validation workflow)
- Check other workflows that might need lint integration

### Token Files Reference
- `src/styles/_colors.scss` — 50+ color tokens
- `src/styles/_spacing.scss` — 20+ spacing tokens
- `src/styles/_typography.scss` — 15+ typography tokens
- `src/main.tsx` — Imports `./styles/index.scss`

---

## Commit Strategy

**Commit as you go (not squashed):**

```text
1. M2.3-CI-integration: Add stylelint to GitHub Actions workflows
2. M2.3-lefthook: Add pre-commit hook for token enforcement
3. M2.3-docs: Update CONTRIBUTING.md with token enforcement section
4. M2.4-validation: Test token enforcement with hardcoded values
5. M2.4-results: Document validation test results
```text

**All commits will be squashed on PR merge to main.**

---

## Success Definition

**Phase 2 is complete when:**
1. ✅ Stylelint runs in CI/CD pipeline
2. ✅ CI fails when hardcoded colors detected
3. ✅ CI fails when hardcoded spacing detected
4. ✅ CI fails when hardcoded font sizes detected
5. ✅ Pre-commit hook blocks violations
6. ✅ All validation tests pass
7. ✅ Documentation updated
8. ✅ No new visual regressions
9. ✅ All quality gates passing

---

## Next: Phase 3

After Phase 2 merges:
- **M3.1–M3.4:** Documentation & Developer Guidelines
  - Token taxonomy documentation
  - Developer workflow examples
  - IDE snippets and autocomplete
  - Deprecation and migration guide

---

## Quick Start

```bash
# 1. Create feature branch
git checkout main
git pull origin main
git checkout -b feat/spec-008-phase2-governance

# 2. Run validation on current code
npm run lint:css:check  # Should pass (no hardcoded values yet)
npm test                # Should pass (1169+ tests)
npm run build          # Should pass

# 3. Update workflows and hooks
# (Edit .github/workflows/ and .lefthook.yaml)

# 4. Commit changes
git add .
git commit -m "M2.3: CI/CD integration for token enforcement"

# 5. Test validation
npm run lint:css:check
npm test
npm run build

# 6. Push and create PR
git push -u origin feat/spec-008-phase2-governance
gh pr create --draft --title "Spec 008 Phase 2: CI/CD Integration & Validation"

# 7. Run validation tests (M2.4)
# (Add hardcoded values, verify CI fails, then remove)

# 8. Final commit
git commit -m "M2.4: Validation testing complete"
git push
```text

---

## Questions Before Starting?

- Any questions about the scope?
- Any questions about branch/PR strategy?
- Ready to begin Phase 2 implementation?

**Estimated effort:** 6–8 hours for M2.3–M2.4

---

**Reference:** Spec 008 Phase 2 Continuation  
**Spec:** 008 — SASS Design System Migration  
**Status:** Ready to begin  
**Last Updated:** 2026-12-03
