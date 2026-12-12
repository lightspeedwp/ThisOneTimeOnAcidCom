# Test Reorganization Validation Checklist

**Branch:** feat/test-reorganization-audit  
**Status:** Checklist Ready  
**Use During:** Phase 1–4 implementation

---

## Pre-Migration Verification

**Run these checks BEFORE starting any test moves.**

### Baseline Establishment

- [ ] All tests currently pass
  ```bash
  npm test
  ```
  Result: ____/83 tests passing (should be 83/83)

- [ ] No build errors
  ```bash
  npm run build
  ```
  Result: ✅ Build succeeds / ❌ Errors (details: _______)

- [ ] Git status is clean
  ```bash
  git status
  ```
  Result: ✅ Nothing to commit / ❌ Uncommitted changes (fix before proceeding)

- [ ] Latest code from main
  ```bash
  git pull origin main
  ```
  Result: ✅ Up to date / ⚠️ Conflicts (resolve before proceeding)

- [ ] Test runner versions confirmed
  ```bash
  npm list vitest
  npm list playwright
  ```
  Results:
  - Vitest: _______
  - Playwright: _______

### Audit Documents Ready

- [ ] `reports/test-organization-audit.md` reviewed
- [ ] `reports/test-migration-roadmap.md` reviewed  
- [ ] 34 misplaced tests listed and understood
- [ ] 3-phase approach approved
- [ ] Team notified of migration timeline

---

## Phase 1: E2E Root Folder Tests (12 tests)

**Timeline:** Dec 12–13  
**Tests to Move:** 12  
**Expected Outcome:** 100% test pass rate maintained

### Pre-Phase 1 Checks

- [ ] Create feature branch: `feat/test-reorganization-phase1`
  ```bash
  git checkout -b feat/test-reorganization-phase1
  npm run validate:branch-name -- --branch feat/test-reorganization-phase1
  ```
  Result: ✅ Branch valid

- [ ] Confirm baseline (should match pre-migration)
  ```bash
  npm test
  ```
  Result: 83/83 tests passing

### Phase 1 Implementation

#### File Moves (12 tests)

- [ ] Create target directories
  ```bash
  mkdir -p tests/integration/
  mkdir -p tests/unit/utils/
  ```

- [ ] Move integration tests (9 files)
  ```bash
  git mv e2e/header-integration.spec.ts tests/integration/header-integration.spec.ts
  git mv e2e/reader-access-infrastructure.spec.ts tests/integration/reader-access-infrastructure.spec.ts
  git mv e2e/reader-access-newsletter.spec.ts tests/integration/reader-access-newsletter.spec.ts
  git mv e2e/reader-access-recovery.spec.ts tests/integration/reader-access-recovery.spec.ts
  git mv e2e/reader-access-session.spec.ts tests/integration/reader-access-session.spec.ts
  git mv e2e/reader-access.spec.ts tests/integration/reader-access.spec.ts
  git mv e2e/reader-content.spec.ts tests/integration/reader-content.spec.ts
  git mv e2e/reader-renewal.spec.ts tests/integration/reader-renewal.spec.ts
  git mv e2e/header-integration.spec.ts tests/integration/header-integration.spec.ts
  ```
  Status: ✅ Moved / ❌ Error (details: _______)

- [ ] Move unit tests (3 files)
  ```bash
  git mv e2e/header-v2.spec.ts tests/unit/utils/header-v2.spec.ts
  git mv e2e/responsive-design.spec.ts tests/unit/utils/responsive-design.spec.ts
  git mv e2e/routing.spec.ts tests/unit/utils/routing.spec.ts
  git mv e2e/visual-regression.spec.ts tests/unit/utils/visual-regression.spec.ts
  ```
  Status: ✅ Moved / ❌ Error (details: _______)

#### Validation

- [ ] Test all imports in moved files
  ```bash
  grep -r "from.*e2e" tests/integration/ tests/unit/utils/
  ```
  Result: ✅ No broken imports / ⚠️ Broken imports found (fix: _______)

- [ ] Run full test suite
  ```bash
  npm test
  ```
  Result: 83/83 tests passing / ❌ Failures (details: _______)

- [ ] Run build
  ```bash
  npm run build
  ```
  Result: ✅ Succeeds / ❌ Errors (details: _______)

- [ ] Confirm e2e folder is empty (optional delete)
  ```bash
  ls -la e2e/
  ```
  Result: ✅ Empty / ⚠️ Files remaining (what: _______)

### Phase 1 Completion

- [ ] Git commit Phase 1
  ```bash
  git commit -m "chore: migrate E2E root folder tests to tests/ directories

  - Move 9 contract tests from e2e/ to tests/integration/
  - Move 3 unit tests from e2e/ to tests/unit/utils/
  - All imports verified
  - All 83 tests passing
  
  Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01CADHZhjbwFjEbZPcHCThkB"
  ```
  Status: ✅ Committed / ❌ Error (details: _______)

- [ ] Push to remote
  ```bash
  git push -u origin feat/test-reorganization-phase1
  ```
  Status: ✅ Pushed / ❌ Error (details: _______)

- [ ] Create PR (optional, can be draft)
  ```bash
  gh pr create --title "Phase 1: Migrate E2E folder tests to tests/" \
    --body "12 tests moved from e2e/ to organized locations. All tests passing."
  ```
  PR URL: _____________________

---

## Phase 2: Source Tree Tests (10 tests)

**Timeline:** Dec 14–15  
**Tests to Move:** 10  
**Complexity:** Medium (import path fixes required)  
**Expected Outcome:** 100% test pass rate maintained

### Pre-Phase 2 Checks

- [ ] Phase 1 merged or approved
- [ ] Create new feature branch: `feat/test-reorganization-phase2`
  ```bash
  git checkout -b feat/test-reorganization-phase2
  ```
  Result: ✅ Branch created

- [ ] Pull latest changes
  ```bash
  git pull origin main
  ```
  Result: ✅ Up to date

### Phase 2 Implementation

#### File Moves (10 tests)

- [ ] Create target directories
  ```bash
  mkdir -p tests/unit/components/
  mkdir -p tests/unit/utils/
  mkdir -p tests/integration/
  ```

- [ ] Move component tests (3 files)
  ```bash
  git mv src/app/admin/components/__tests__/AssetUploadForm.test.tsx tests/unit/components/AssetUploadForm.spec.tsx
  git mv src/app/admin/components/__tests__/MetadataPreview.test.tsx tests/unit/components/MetadataPreview.spec.tsx
  git mv src/app/components/common/HeaderV2.test.tsx tests/unit/components/HeaderV2.spec.tsx
  ```
  Status: ✅ Moved / ❌ Error (details: _______)

- [ ] Move utility tests (6 files)
  ```bash
  git mv src/__tests__/redirects.test.ts tests/unit/utils/redirects.spec.ts
  git mv src/app/admin/__tests__/auth-storage.test.ts tests/unit/utils/auth-storage.spec.ts
  git mv src/app/admin/lib/__tests__/accessibility.test.ts tests/unit/utils/accessibility.spec.ts
  git mv src/app/admin/lib/__tests__/error-utils.test.ts tests/unit/utils/error-utils.spec.ts
  git mv src/app/utils/bookContentSource.test.ts tests/unit/utils/bookContentSource.spec.ts
  git mv src/app/utils/ebookPreferences.test.ts tests/unit/utils/ebookPreferences.spec.ts
  ```
  Status: ✅ Moved / ❌ Error (details: _______)

- [ ] Move integration tests (1 file)
  ```bash
  git mv src/app/admin/hooks/__tests__/useAssetUpload.integration.test.ts tests/integration/useAssetUpload.spec.ts
  ```
  Status: ✅ Moved / ❌ Error (details: _______)

#### Import Path Fixes

**THIS IS THE CRITICAL STEP FOR PHASE 2**

- [ ] Analyze import paths in moved tests
  ```bash
  grep -n "from.*/" tests/unit/components/*.spec.tsx tests/unit/utils/*.spec.ts tests/integration/*.spec.ts
  ```
  Broken imports found: (list all)
  - _______
  - _______
  - _______

- [ ] Fix imports in moved tests
  
  **For component tests in `tests/unit/components/`:**
  - [ ] `AssetUploadForm.spec.tsx` — Fix imports
    Old: `from '../AssetUploadForm'`
    New: `from '../../../../src/app/admin/components/AssetUploadForm'`
  - [ ] `MetadataPreview.spec.tsx` — Fix imports
  - [ ] `HeaderV2.spec.tsx` — Fix imports

  **For utility tests in `tests/unit/utils/`:**
  - [ ] `redirects.spec.ts` — Fix imports
  - [ ] `auth-storage.spec.ts` — Fix imports
  - [ ] `accessibility.spec.ts` — Fix imports
  - [ ] `error-utils.spec.ts` — Fix imports
  - [ ] `bookContentSource.spec.ts` — Fix imports
  - [ ] `ebookPreferences.spec.ts` — Fix imports

  **For integration tests in `tests/integration/`:**
  - [ ] `useAssetUpload.spec.ts` — Fix imports

- [ ] Verify no broken imports remain
  ```bash
  grep -r "from '\.\./\.\./\.\./\.\./\.\./\.\./\.\./\.\." tests/
  ```
  Result: ✅ No matches / ⚠️ Broken imports found (fix: _______)

#### Validation

- [ ] Run full test suite
  ```bash
  npm test
  ```
  Result: 83/83 tests passing / ❌ Failures (details: _______)

- [ ] Run build  
  ```bash
  npm run build
  ```
  Result: ✅ Succeeds / ❌ Errors (details: _______)

- [ ] Clean up empty `__tests__` directories
  ```bash
  find src -type d -name __tests__ -empty -delete
  ```
  Status: ✅ Cleaned

### Phase 2 Completion

- [ ] Git commit Phase 2
  ```bash
  git commit -m "chore: migrate source tree tests to tests/ directories

  - Move 3 component tests from src/app/*/components/__tests__/ to tests/unit/components/
  - Move 6 utility tests from src/*/(__tests__|utils)/ to tests/unit/utils/
  - Move 1 integration test from src/app/admin/hooks/__tests__/ to tests/integration/
  - Update all import paths in moved tests
  - Clean up empty __tests__ directories
  - All 83 tests passing
  
  Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01CADHZhjbwFjEbZPcHCThkB"
  ```
  Status: ✅ Committed / ❌ Error (details: _______)

- [ ] Push to remote
  ```bash
  git push -u origin feat/test-reorganization-phase2
  ```
  Status: ✅ Pushed / ❌ Error (details: _______)

---

## Phase 3: Netlify Contract Tests (11 tests)

**Timeline:** Dec 16–17  
**Tests to Move:** 11 contract tests (keep 4 backend unit tests in place)  
**Complexity:** Medium (backend dependencies)  
**Expected Outcome:** 100% test pass rate maintained

### Pre-Phase 3 Checks

- [ ] Phase 2 merged or approved
- [ ] Create new feature branch: `feat/test-reorganization-phase3`
  ```bash
  git checkout -b feat/test-reorganization-phase3
  ```
  Result: ✅ Branch created

- [ ] Pull latest changes
  ```bash
  git pull origin main
  ```
  Result: ✅ Up to date

### Phase 3 Implementation

#### File Moves (11 contract tests)

- [ ] Create target directory
  ```bash
  mkdir -p tests/integration/
  ```

- [ ] Move contract tests only (11 files, NOT backend unit tests)
  ```bash
  git mv netlify/__tests__/reader-analytics.contract.test.ts tests/integration/reader-analytics.contract.test.ts
  git mv netlify/__tests__/reader-bookmarks.contract.test.ts tests/integration/reader-bookmarks.contract.test.ts
  git mv netlify/__tests__/reader-chapter-content.contract.test.ts tests/integration/reader-chapter-content.contract.test.ts
  git mv netlify/__tests__/reader-chapter.contract.test.ts tests/integration/reader-chapter.contract.test.ts
  git mv netlify/__tests__/reader-chapters-list.contract.test.ts tests/integration/reader-chapters-list.contract.test.ts
  git mv netlify/__tests__/reader-code-request.contract.test.ts tests/integration/reader-code-request.contract.test.ts
  git mv netlify/__tests__/reader-content.contract.test.ts tests/integration/reader-content.contract.test.ts
  git mv netlify/__tests__/reader-edition.contract.test.ts tests/integration/reader-edition.contract.test.ts
  git mv netlify/__tests__/reader-progress.contract.test.ts tests/integration/reader-progress.contract.test.ts
  git mv netlify/__tests__/reader-recovery.contract.test.ts tests/integration/reader-recovery.contract.test.ts
  git mv netlify/__tests__/reader-session.contract.test.ts tests/integration/reader-session.contract.test.ts
  ```
  Status: ✅ Moved / ❌ Error (details: _______)

- [ ] VERIFY backend unit tests remained in place
  ```bash
  ls -la netlify/__tests__/reader-retention.test.ts
  ls -la netlify/functions/__tests__/
  ```
  Result: ✅ Backend tests intact / ❌ Accidentally moved (restore: _______)

#### Import Path Fixes

- [ ] Analyze import paths in moved contract tests
  ```bash
  grep -n "from.*netlify" tests/integration/*.contract.test.ts
  ```
  Broken imports found: (list all)
  - _______
  - _______

- [ ] Fix imports in contract tests
  - Update: `../../netlify/functions/` → `../../../netlify/functions/`
  - Verify: All imports point to correct Netlify functions

- [ ] Verify no broken imports remain
  ```bash
  # Run the affected integration tests to catch import resolution errors
  npm run test:unit -- tests/integration/reader-analytics.contract.test.ts --run
  
  # Or run all integration tests
  npm run test:unit -- tests/integration/ --run
  ```
  Result: ✅ All imports resolved / ⚠️ Import errors (details: _______)

#### Validation

- [ ] Run full test suite (including backend functions)
  ```bash
  npm test
  ```
  Result: ✅ 1,566+ tests passing / ❌ Failures (details: _______)

- [ ] Run contract tests explicitly
  ```bash
  npm test netlify
  npm test tests/integration/
  ```
  Result: ✅ All pass / ❌ Failures (details: _______)

- [ ] Run build
  ```bash
  npm run build
  ```
  Result: ✅ Succeeds / ❌ Errors (details: _______)

### Phase 3 Completion

- [ ] Git commit Phase 3
  ```bash
  git commit -m "chore: migrate Netlify contract tests to tests/integration/

  - Move 11 contract tests from netlify/__tests__/ to tests/integration/
  - Keep 4 backend unit tests in netlify/ (acceptable deviation)
  - Update all import paths from functions to contract tests
  - All 83 tests passing
  
  Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01CADHZhjbwFjEbZPcHCThkB"
  ```
  Status: ✅ Committed / ❌ Error (details: _______)

- [ ] Push to remote
  ```bash
  git push -u origin feat/test-reorganization-phase3
  ```
  Status: ✅ Pushed / ❌ Error (details: _______)

---

## Phase 4: Configuration Updates

**Timeline:** Dec 18–19  
**Changes:** Update Vitest config, documentation  
**Risk Level:** LOW  
**Expected Outcome:** Cleaner test infrastructure

### Pre-Phase 4 Checks

- [ ] All 3 previous phases merged
- [ ] Create feature branch: `feat/test-reorganization-phase4-config`
  ```bash
  git checkout -b feat/test-reorganization-phase4-config
  ```

### Phase 4 Implementation

#### Update Vitest Configuration

- [ ] Open `vitest.config.ts`
- [ ] Update `include` patterns:
  ```typescript
  // Remove these:
  'src/**/__tests__/*.{test,spec}.ts',
  'src/**/__tests__/*.{test,spec}.tsx',
  'e2e/**/*.spec.ts',
  'netlify/__tests__/*.test.ts',
  
  // Add this if not present:
  'netlify/functions/__tests__/*.test.ts'  // Only backend functions
  ```
- [ ] Save file
  ```bash
  git add vitest.config.ts
  ```

#### Update Documentation

- [ ] Add reference to TEST-ORGANIZATION.md in CONTRIBUTING.md
  ```bash
  # Add line like:
  # "For test placement rules, see [TEST-ORGANIZATION.md](.github/docs/testing/TEST-ORGANIZATION.md)"
  ```

- [ ] Update README.md if it mentions old test locations
  - Replace: `src/**/__tests__` → `tests/`
  - Replace: `e2e/` → `tests/e2e/`

- [ ] Update any internal team docs that reference old test paths

#### Validation

- [ ] Run full test suite with new config
  ```bash
  npm test
  ```
  Result: 83/83 tests passing / ❌ Failures (details: _______)

- [ ] Run build
  ```bash
  npm run build
  ```
  Result: ✅ Succeeds / ❌ Errors (details: _______)

- [ ] Verify test count hasn't changed
  ```bash
  npm test 2>&1 | grep "✓.*test"
  ```
  Result: Same count as Phase 1–3

### Phase 4 Completion

- [ ] Git commit Phase 4
  ```bash
  git commit -m "chore: update test configuration and documentation

  - Simplify vitest.config.ts glob patterns
  - Remove legacy test paths (src/**, e2e/**)
  - Update CONTRIBUTING.md with TEST-ORGANIZATION.md reference
  - Update README.md test location references
  - All 83 tests passing with new configuration
  
  Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01CADHZhjbwFjEbZPcHCThkB"
  ```
  Status: ✅ Committed / ❌ Error (details: _______)

- [ ] Push to remote
  ```bash
  git push -u origin feat/test-reorganization-phase4-config
  ```
  Status: ✅ Pushed / ❌ Error (details: _______)

---

## Final Post-Migration Verification

**Run these checks AFTER all 4 phases are complete.**

### Complete Reorganization Validation

- [ ] All 83 tests pass
  ```bash
  npm test
  ```
  Result: 83/83 tests passing

- [ ] No TypeScript errors
  ```bash
  npm run build
  ```
  Result: ✅ Build succeeds

- [ ] No remaining broken imports
  ```bash
  grep -r "Cannot find module" . 2>&1 | grep -v node_modules | head -5
  ```
  Result: ✅ None found

- [ ] Test organization compliance: 100%
  - Verify: `tests/unit/components/` has component tests
  - Verify: `tests/unit/utils/` has utility tests
  - Verify: `tests/unit/hooks/` has hook tests (if any)
  - Verify: `tests/integration/` has integration tests
  - Verify: `tests/e2e/` has E2E tests (if any)
  - Verify: `scripts/` has script tests
  - Verify: `src/` has NO `__tests__` directories
  - Verify: `e2e/` folder is empty or deleted

- [ ] Git history preserved
  ```bash
  git log --oneline -20 -- tests/
  ```
  Result: ✅ Shows moves with proper commit messages

- [ ] CI/CD pipelines work
  - Verify: GitHub Actions tests pass
  - Verify: Pre-commit hooks validate successfully
  - Verify: Pre-push hooks pass

### Documentation Complete

- [ ] TEST-ORGANIZATION.md reference in CONTRIBUTING.md
- [ ] README.md updated with correct test locations
- [ ] No internal docs mention old test paths
- [ ] Team onboarding docs updated (if exists)

### Sign-Off

- [ ] All phases complete and validated
- [ ] All 83 tests passing consistently
- [ ] Zero TypeScript errors
- [ ] Git history clean and readable
- [ ] Team aware of new test organization
- [ ] Future developers will follow TEST-ORGANIZATION.md

---

## Troubleshooting Guide

### Problem: Tests Fail After Move

**Symptom:** `npm test` shows failures after Phase N

**Solutions:**
1. Check git diff for incomplete moves: `git diff HEAD`
2. Verify imports in moved files: `grep -n "from.*__tests__" <file>`
3. If broken imports, fix and re-run: `npm test`
4. If still failing, rollback phase and retry carefully

### Problem: Build Errors with TypeScript

**Symptom:** `npm run build` shows "Cannot find module"

**Solutions:**
1. Find the error: `npm run build 2>&1 | head -20`
2. Check import path in mentioned file
3. Verify relative path is correct (`../../../src/...`)
4. Update path if needed
5. Re-run build

### Problem: Import Paths Are Too Complex

**Symptom:** Can't figure out correct relative path

**Solutions:**
1. Use absolute paths temporarily (from `src/`)
2. Install `path` utility to verify: `node -e "require('path').relative(...)"`
3. Count directory levels and multiply by `../`
4. Test with absolute import first, then switch to relative

### Problem: Vitest Config Not Working

**Symptom:** `npm test` doesn't find tests in new locations

**Solutions:**
1. Verify file extensions match patterns (`.test.ts` vs `.spec.ts`)
2. Check vitest.config.ts includes correct globs
3. Run with verbose: `npm test -- --reporter=verbose`
4. Clear cache: `npm test -- --clearCache`

---

## Sign-Off Sheet

| Phase | Lead | Date | Status | Notes |
|-------|------|------|--------|-------|
| Pre-Migration | _____ | _____ | ⏳ | Baseline established |
| Phase 1 | _____ | _____ | ⏳ | E2E folder migration |
| Phase 2 | _____ | _____ | ⏳ | Source tree migration |
| Phase 3 | _____ | _____ | ⏳ | Netlify contracts |
| Phase 4 | _____ | _____ | ⏳ | Config & docs |
| Post-Migration | _____ | _____ | ⏳ | Final validation |

---

**Document Version:** 1.0  
**Status:** Ready for use during implementation  
**Last Updated:** 2026-12-11  
**Next Review:** After Phase 1 completion (Dec 13)
