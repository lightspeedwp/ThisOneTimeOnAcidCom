# Test Migration Roadmap

**Branch:** feat/test-reorganization-audit  
**Status:** Planning Phase  
**Timeline:** Dec 11–Dec 20, 2026 (estimated)

## Overview

Phased migration strategy to reorganize 34 misplaced tests into TEST-ORGANIZATION.md-compliant locations while maintaining 100% test pass rate. Three phases ordered by risk level (lowest to highest).

---

## Migration Phases

### Phase 1: E2E Root Folder Tests (12 tests) — LOWEST RISK

**Timeline:** Dec 12–13, 2026  
**Risk Level:** 🟢 LOW  
**Test Count:** 12  
**Branches:** `e2e/` → `tests/integration/` or `tests/unit/`

#### Files to Move

| Source | Target | Type | Reason |
|--------|--------|------|--------|
| `e2e/header-integration.spec.ts` | `tests/integration/header-integration.spec.ts` | Integration | Contract test |
| `e2e/header-v2.spec.ts` | `tests/unit/utils/header-v2.spec.ts` | Unit | Utility test |
| `e2e/reader-access-infrastructure.spec.ts` | `tests/integration/reader-access-infrastructure.spec.ts` | Integration | Contract test |
| `e2e/reader-access-newsletter.spec.ts` | `tests/integration/reader-access-newsletter.spec.ts` | Integration | Contract test |
| `e2e/reader-access-recovery.spec.ts` | `tests/integration/reader-access-recovery.spec.ts` | Integration | Contract test |
| `e2e/reader-access-session.spec.ts` | `tests/integration/reader-access-session.spec.ts` | Integration | Contract test |
| `e2e/reader-access.spec.ts` | `tests/integration/reader-access.spec.ts` | Integration | Contract test |
| `e2e/reader-content.spec.ts` | `tests/integration/reader-content.spec.ts` | Integration | Contract test |
| `e2e/reader-renewal.spec.ts` | `tests/integration/reader-renewal.spec.ts` | Integration | Contract test |
| `e2e/responsive-design.spec.ts` | `tests/unit/utils/responsive-design.spec.ts` | Unit | Utility test |
| `e2e/routing.spec.ts` | `tests/unit/utils/routing.spec.ts` | Unit | Utility test |
| `e2e/visual-regression.spec.ts` | `tests/unit/utils/visual-regression.spec.ts` | Unit | Utility test |

#### Implementation Steps

1. **Create target directories**
   ```bash
   mkdir -p tests/integration/
   mkdir -p tests/unit/utils/
   ```

2. **Move test files** (preserve git history)
   ```bash
   git mv e2e/header-integration.spec.ts tests/integration/header-integration.spec.ts
   git mv e2e/header-v2.spec.ts tests/unit/utils/header-v2.spec.ts
   # ... (repeat for all 12 files)
   ```

3. **Update any internal imports in moved tests**
   - Most imports will work without changes
   - Search for: `../e2e/` or `from '../` patterns
   - Fix any broken relative paths

4. **Verify tests pass**
   ```bash
   npm test
   ```

5. **Optionally delete now-empty `e2e/` folder** (if no other files remain)
   ```bash
   rmdir e2e/
   ```

#### Risk Mitigation

✅ **Low Risk Because:**
- Tests don't have deep dependencies on folder structure
- No shared imports between E2E and other test directories
- Tests are self-contained
- Can rollback by moving files back to `e2e/`

#### Validation Checklist

- [ ] All 12 tests moved successfully
- [ ] `npm test` passes (all 83 tests)
- [ ] No TypeScript errors: `npm run build`
- [ ] Git commit created with meaningful message
- [ ] E2E folder removed (if empty)

---

### Phase 2: Source Tree Tests (10 tests) — HIGHEST PRIORITY

**Timeline:** Dec 14–15, 2026  
**Risk Level:** 🟡 MEDIUM  
**Test Count:** 10  
**Branches:** `src/**/__tests__/` → `tests/unit/`

#### Files to Move

| Source | Target | Type | Reason |
|--------|--------|------|--------|
| `src/__tests__/redirects.test.ts` | `tests/unit/utils/redirects.spec.ts` | Unit | Utility |
| `src/app/admin/__tests__/auth-storage.test.ts` | `tests/unit/utils/auth-storage.spec.ts` | Unit | Utility |
| `src/app/admin/components/__tests__/AssetUploadForm.test.tsx` | `tests/unit/components/AssetUploadForm.spec.tsx` | Unit | Component |
| `src/app/admin/components/__tests__/MetadataPreview.test.tsx` | `tests/unit/components/MetadataPreview.spec.tsx` | Unit | Component |
| `src/app/admin/hooks/__tests__/useAssetUpload.integration.test.ts` | `tests/integration/useAssetUpload.spec.ts` | Integration | Hook integration |
| `src/app/admin/lib/__tests__/accessibility.test.ts` | `tests/unit/utils/accessibility.spec.ts` | Unit | Utility |
| `src/app/admin/lib/__tests__/error-utils.test.ts` | `tests/unit/utils/error-utils.spec.ts` | Unit | Utility |
| `src/app/components/common/HeaderV2.test.tsx` | `tests/unit/components/HeaderV2.spec.tsx` | Unit | Component |
| `src/app/utils/bookContentSource.test.ts` | `tests/unit/utils/bookContentSource.spec.ts` | Unit | Utility |
| `src/app/utils/ebookPreferences.test.ts` | `tests/unit/utils/ebookPreferences.spec.ts` | Unit | Utility |

#### Implementation Steps

1. **Create target directories**
   ```bash
   mkdir -p tests/unit/components/
   mkdir -p tests/unit/utils/
   mkdir -p tests/integration/
   ```

2. **Move test files and analyze imports**
   ```bash
   # Move files
   git mv src/__tests__/redirects.test.ts tests/unit/utils/redirects.spec.ts
   git mv src/app/admin/components/__tests__/AssetUploadForm.test.tsx tests/unit/components/AssetUploadForm.spec.tsx
   # ... (repeat for all 10 files)
   ```

3. **Fix import paths in moved tests** ⚠️ CRITICAL STEP
   - Each test file will have broken imports pointing back to `src/`
   - Pattern: `import { something } from '../../app/...'`
   - Need to update to: `import { something } from '../../../../src/app/...'`
   
   **Search & Replace Strategy:**
   ```bash
   # In tests/unit/components/AssetUploadForm.spec.tsx:
   # OLD: import { AssetUploadForm } from '../components/AssetUploadForm'
   # NEW: import { AssetUploadForm } from '../../../../src/app/admin/components/AssetUploadForm'
   ```

4. **Fix imports in source files that reference moved tests** (if any)
   - Search source code for: `import.*from.*__tests__`
   - Should be rare (usually tests import source, not vice versa)

5. **Verify tests pass**
   ```bash
   npm test
   ```

6. **Clean up empty `__tests__` directories**
   ```bash
   find src -type d -name __tests__ -empty -delete
   ```

#### Risk Mitigation

🟡 **Medium Risk Because:**
- Many import paths will break and need fixing
- Need to carefully update relative paths from `../../../` patterns
- Mistakes in import updates will cause test failures
- May miss some internal test dependencies

**Mitigation:**
- Create a checklist of import patterns to search/replace
- Run `npm test` immediately after each file move
- Use IDE "Find in Files" to verify no broken imports remain

#### Import Path Mapping Template

For each moved file, document the old and new import patterns:

**Example: `AssetUploadForm.test.tsx`**
```
Old location: src/app/admin/components/__tests__/AssetUploadForm.test.tsx
New location: tests/unit/components/AssetUploadForm.spec.tsx
Depth change: 7 levels up → 4 levels up

Old imports:
  import { AssetUploadForm } from '../AssetUploadForm'  (3 levels up)
  
New imports:
  import { AssetUploadForm } from '../../../../src/app/admin/components/AssetUploadForm'
```

#### Validation Checklist

- [ ] All 10 tests moved to `tests/unit/`
- [ ] All import paths updated in moved tests
- [ ] All `__tests__` directories in `src/` are empty and can be removed
- [ ] `npm test` passes (all 83 tests)
- [ ] No TypeScript errors: `npm run build`
- [ ] Git commit created with detailed message
- [ ] Empty `__tests__` directories removed

---

### Phase 3: Netlify Contract Tests (11 tests) — DEPENDENCIES PHASE

**Timeline:** Dec 16–17, 2026  
**Risk Level:** 🟡 MEDIUM  
**Test Count:** 11  
**Branches:** `netlify/__tests__/*.contract.test.ts` → `tests/integration/`

#### Files to Move

| Source | Target |
|--------|--------|
| `netlify/__tests__/reader-analytics.contract.test.ts` | `tests/integration/reader-analytics.contract.test.ts` |
| `netlify/__tests__/reader-bookmarks.contract.test.ts` | `tests/integration/reader-bookmarks.contract.test.ts` |
| `netlify/__tests__/reader-chapter-content.contract.test.ts` | `tests/integration/reader-chapter-content.contract.test.ts` |
| `netlify/__tests__/reader-chapter.contract.test.ts` | `tests/integration/reader-chapter.contract.test.ts` |
| `netlify/__tests__/reader-chapters-list.contract.test.ts` | `tests/integration/reader-chapters-list.contract.test.ts` |
| `netlify/__tests__/reader-code-request.contract.test.ts` | `tests/integration/reader-code-request.contract.test.ts` |
| `netlify/__tests__/reader-content.contract.test.ts` | `tests/integration/reader-content.contract.test.ts` |
| `netlify/__tests__/reader-edition.contract.test.ts` | `tests/integration/reader-edition.contract.test.ts` |
| `netlify/__tests__/reader-progress.contract.test.ts` | `tests/integration/reader-progress.contract.test.ts` |
| `netlify/__tests__/reader-recovery.contract.test.ts` | `tests/integration/reader-recovery.contract.test.ts` |
| `netlify/__tests__/reader-session.contract.test.ts` | `tests/integration/reader-session.contract.test.ts` |

#### Keep In-Place (Backend Unit Tests)

```
netlify/__tests__/reader-retention.test.ts              (KEEP)
netlify/functions/__tests__/blobs-verification.test.ts (KEEP)
netlify/functions/__tests__/spec-008-p1-storage.test.ts (KEEP)
netlify/functions/__tests__/spec-008-p2-email-delivery.test.ts (KEEP)
```

**Reason:** Backend-specific unit tests in function directories are acceptable per TEST-ORGANIZATION.md deviation rules.

#### Implementation Steps

1. **Create target directory**
   ```bash
   mkdir -p tests/integration/
   ```

2. **Move only contract tests**
   ```bash
   git mv netlify/__tests__/reader-analytics.contract.test.ts tests/integration/reader-analytics.contract.test.ts
   # ... (repeat for all 11 contract files, NOT other tests)
   ```

3. **Fix import paths in moved contract tests**
   - Most contract tests import from `netlify/functions/`
   - Update relative paths: `../../netlify/functions/` → `../../../netlify/functions/`

4. **Update any source code that imports these tests** (if any)
   - Search for imports of contract tests
   - Should be rare (usually tests run standalone)

5. **Verify tests pass**
   ```bash
   npm test
   ```

6. **Clean up `netlify/__tests__/` if empty**
   ```bash
   # Only if all contract tests moved; leave if other tests remain
   # (reader-retention.test.ts might still be there)
   ```

#### Special Considerations

**Contract Tests vs Backend Tests:**
- Contract tests: `*.contract.test.ts` — MOVE to `tests/integration/`
- Backend unit tests: `netlify/functions/__tests__/*.test.ts` — KEEP in place
- Mixed folder: `netlify/__tests__/` will have mixed content after migration

**Acceptable Deviation:** Backend function tests staying in `netlify/` aligns with TEST-ORGANIZATION.md's "Special Cases" section for domain-specific test organization.

#### Risk Mitigation

🟡 **Medium Risk Because:**
- Contract tests may have complex setup/fixtures
- Dependencies between tests and Netlify functions need careful import handling
- Tests run less frequently; may catch issues later

**Mitigation:**
- Run contract tests explicitly: `npm test netlify` or `npm test tests/integration/`
- Verify Netlify function deployments work after moving tests
- Keep git history (use `git mv` not copy/delete)

#### Validation Checklist

- [ ] All 11 contract tests moved to `tests/integration/`
- [ ] Backend unit tests remain in `netlify/__tests__/`
- [ ] All import paths updated in moved tests
- [ ] Contract test imports from functions updated
- [ ] `npm test` passes (all 83 tests)
- [ ] No TypeScript errors: `npm run build`
- [ ] Git commit created with detailed message
- [ ] Empty `netlify/__tests__/` removed (if no other tests)

---

## Post-Migration Steps

### Phase 4: Configuration Updates (After all 3 phases)

**Timeline:** Dec 18–19, 2026  
**Risk Level:** 🟢 LOW

#### Update Vitest Configuration

**File:** `vitest.config.ts`

**Before Migration:**
```typescript
include: [
  'tests/**/*.{test,spec}.ts',
  'tests/**/*.{test,spec}.tsx',
  'src/**/__tests__/*.{test,spec}.ts',
  'src/**/__tests__/*.{test,spec}.tsx',
  'scripts/**/*.test.ts',
  'netlify/**/__tests__/*.test.ts',
  'e2e/**/*.spec.ts'
]
```

**After Migration:**
```typescript
// Node environment: Vitest contract tests & backend tests
include: [
  '**/scripts/**/*.test.{ts,js}',
  '**/tests/unit/**/*.test.{ts,js}',
  '**/tests/integration/**/*.contract.test.ts',  // Netlify backend tests
  '**/tests/integration/**/useAssetUpload.spec.ts'  // Integration test
]
exclude: [
  'node_modules/**',
  '**/tests/e2e/**',           // Playwright E2E tests
  '**/tests/integration/**',   // Exclude all integration, then whitelist above
]

// JSDOM environment: Component & browser tests
include: [
  'src/**/*.test.tsx',
  'tests/unit/**/*.test.tsx',
  'tests/integration/**/useAssetUpload.spec.ts'  // Vitest integration tests only
]
exclude: [
  'node_modules/**',
  '**/tests/e2e/**',           // Playwright E2E tests
]
```

**Benefit:** Separates Vitest unit/integration tests from Playwright E2E specs; cleanly excludes all browser tests from unit runners.

#### Update CI/CD Pipelines (if needed)

Check `.github/workflows/` for hardcoded test paths:
- Search for: `src/**/__tests__`, `e2e/`, `netlify/__tests__`
- Update to: `tests/`
- Verify: Test runs complete successfully

#### Documentation Updates

1. **CONTRIBUTING.md** — Add link to TEST-ORGANIZATION.md
2. **README.md** — Update test section if it mentions old locations
3. **Internal docs** — Update any team onboarding guides

---

## Validation Strategy

### Per-Phase Validation

**After each phase completes:**

```bash
# 1. Run all tests
npm test

# 2. Check for TypeScript errors
npm run build

# 3. Search for remaining broken imports
grep -r "from.*__tests__" tests/
grep -r "from.*e2e/" tests/
grep -r "netlify/__tests__" src/

# 4. Verify test count didn't change
npm test --reporter=json | jq '.testResults | length'
```

### Post-Migration Validation

```bash
# 1. Full test suite passes
npm test

# 2. No TypeScript errors
npm run build

# 3. Vitest configuration is clean
npm test -- --run --reporter=verbose

# 4. Git history preserved
git log --oneline -- tests/unit/components/ | head -5
```

---

## Rollback Strategy

### If Phase Fails Mid-Way

**Step 1: Identify Phase Commits**
```bash
# View recent commits to find the phase's commits
git log --oneline -20

# Find the commit before this phase started (e.g., "Phase X complete" or specific migration commit)
# Note the commit SHA that marks the start of this phase
```

**Option 1: Rollback Entire Phase (Preserving Prior Work)**
```bash
# Revert only the phase's commits (does not discard uncommitted work)
git revert <start-commit>..<end-commit>

# Example: If Phase 2 commits are abc1234..def5678
git revert abc1234..def5678
```

**Option 2: Selective Rollback**
```bash
# Undo individual migrated files (preserves unrelated changes)
git mv tests/integration/reader-analytics.contract.test.ts netlify/__tests__/reader-analytics.contract.test.ts
# (reverse individual moves as needed)
```

**Option 3: If Uncommitted Work Exists**
```bash
# Save uncommitted changes first
git stash

# Then apply rollback option above
# Then restore uncommitted work
git stash pop
```

### Why Rollback Is Safe

✅ **Low Rollback Risk Because:**
- Using `git mv` preserves history
- Tests don't run differently in new location
- Imports will be caught immediately by tests
- Full test suite validates each phase

---

## Critical Path & Dependencies

### Sequential Phases (Why This Order)

```
Phase 1: E2E Root          (Lowest risk, unblocks others)
    ↓
Phase 2: Source Tree       (Medium risk, highest value cleanup)
    ↓
Phase 3: Netlify Contract  (Medium risk, backend dependencies)
    ↓
Phase 4: Config Updates    (Post-migration housekeeping)
```

**Why Sequential?**
- Phase 1 builds confidence (safest)
- Phase 2 enables cleanest `src/` tree
- Phase 3 completes the reorganization
- Each phase validates test infrastructure before next

**Why Not Parallel?**
- Merge conflicts if multiple phases running
- Hard to debug issues spanning phases
- Rollback more complex if multiple phases fail

---

## Success Metrics

| Metric | Target | Status |
|--------|--------|--------|
| All 34 misplaced tests moved | 34/34 | ⏳ Pending |
| Test pass rate (all 83 tests) | 100% | ✅ Baseline established |
| Zero TypeScript errors | 0 errors | ✅ Baseline established |
| Vitest config simplified | 2 fewer patterns | ⏳ Pending |
| Compliance with TEST-ORGANIZATION.md | 100% (83/83) | ⏳ Pending |
| Git history preserved | 100% | ✅ Using `git mv` |

---

## Risk Summary

| Phase | Risk Level | Mitigations | Effort |
|-------|-----------|------------|--------|
| 1: E2E Root | 🟢 LOW | Tests are self-contained | 1 hour |
| 2: Source Tree | 🟡 MEDIUM | Careful import path fixing | 2 hours |
| 3: Netlify | 🟡 MEDIUM | Preserve backend tests, run suite | 1.5 hours |
| 4: Config | 🟢 LOW | Simplify, verify works | 30 min |
| **TOTAL** | — | — | **~5 hours** |

---

## Timeline Estimates

| Phase | Start | End | Days | Tasks |
|-------|-------|-----|------|-------|
| **Phase 1** | Dec 12 | Dec 13 | 2 | Move 12 tests, validate |
| **Phase 2** | Dec 14 | Dec 15 | 2 | Move 10 tests, fix imports, validate |
| **Phase 3** | Dec 16 | Dec 17 | 2 | Move 11 tests, fix imports, validate |
| **Phase 4** | Dec 18 | Dec 19 | 2 | Update config, docs, final validation |
| **Buffer** | Dec 20 | — | 1 | Contingency for issues |

**Total Timeline:** Dec 12–20, 2026 (~9 days)

---

## Document Metadata

**Version:** 1.0  
**Status:** Ready for Approval  
**Next Step:** Get approval from team lead, then proceed with Phase 1  
**Review Date:** After Phase 1 completion (Dec 13)  
**Last Updated:** 2026-12-11
