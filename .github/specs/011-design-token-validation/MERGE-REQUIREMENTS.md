# B2.3: Merge Requirements & Status Checks

> Design Token Validation merge gates for GitHub branch protection

**Status:** ✅ Configured  
**Documentation Date:** 2026-12-10  
**Last Updated:** 2026-12-10  

---

## Overview

This document defines the merge requirements and status checks required before a pull request can be merged to `main` or `develop` branches.

## Branch Protection Rules

The following GitHub branch protection rules **must be configured** for `main` and `develop` branches:

### 1. **Require "token-validation" Status Check**

```yaml
✅ Require status checks to pass before merging
   └─ Required checks: "Design Token Validation"
```

**Purpose:** Ensures all three validation phases complete before merge

**Behavior:**
- Phase 1 violations **BLOCK** merge (failure state)
- Phase 2 warnings show in PR but **don't block** (success state)
- Suppression syntax errors **BLOCK** merge (failure state)

### 2. **Require Pull Request Reviews**

```yaml
✅ Require pull request reviews before merging
   └─ Required number of reviews: 1 (can be owner review)
   └─ Require code owner reviews: (optional)
```

**Purpose:** Ensures human review of changes before merge

### 3. **Require Up-to-Date Branches**

```yaml
✅ Require branches to be up to date before merging
```

**Purpose:** Ensures branch is rebased on latest main

### 4. **Restrict who can Push**

```yaml
✅ Restrict who can push to matching branches
   └─ Administrators only (or specific team)
```

**Purpose:** Prevents accidental force-pushes to protected branches

## Status Check Configuration

The GitHub Actions workflow sets the following status check:

| Check Name | Status Context | Blocks Merge | Details |
|------------|-----------------|--------------|---------|
| **Design Token Validation** | `Design Token Validation` | ✅ Yes (Phase 1 only) | Runs all 3 phases; blocks if Phase 1 violations or suppression errors |

### How Status Checks Work

**When workflow runs:**
1. ✅ PR creation → workflow triggers
2. ✅ Commits to PR → workflow re-runs
3. ✅ Commits to main/develop → workflow triggers

**Workflow sets status based on:**

```yaml
phase1 = PASS  → ✅ Green (can merge)
phase1 = FAIL  → ❌ Red (blocks merge)

phase2 = PASS  → ✅ (included in green)
phase2 = WARN  → ✅ (doesn't block, shows in PR comment)

suppression = FAIL → ❌ Red (blocks merge)
```

## PR Comment with Results

Workflow posts a detailed comment on each PR showing:

- Phase 1 status (✅ PASS or ❌ FAIL)
- Phase 2 status (✅ PASS or ⚠️ WARN)
- Suppression syntax status (✅ PASS or ❌ FAIL)
- Summary table with violation counts
- Actionable next steps

**Example:**

```text
## 🎨 Design Token Validation

| Validator | Status |
|-----------|--------|
| Phase 1 (Strict) | ✅ |
| Phase 2 (Opacity) | ✅ |
| Suppression Syntax | ✅ |

✅ All validations passed!
```

## Merge Workflow

### ✅ Green PR (Ready to Merge)

```text
Phase 1: ✅ PASS (no hardcoded colors)
Phase 2: ✅ PASS (no opacity variants, or all have exceptions)
Suppression: ✅ PASS (all syntax valid)
Status Check: ✅ GREEN
├─ All reviews approved
├─ Branch up-to-date
└─ ✅ READY TO MERGE
```

### 🟡 Yellow PR (Phase 2 Warnings Only)

```text
Phase 1: ✅ PASS
Phase 2: ⚠️ WARN (opacity variants found)
Suppression: ✅ PASS
Status Check: ✅ GREEN (doesn't block)
├─ PR comment shows warnings
├─ Merge is allowed
└─ ⚠️ Consider addressing warnings
```

### 🔴 Red PR (Cannot Merge)

```text
Phase 1: ❌ FAIL (hardcoded colors detected)
OR
Suppression: ❌ FAIL (invalid syntax)
Status Check: ❌ RED
└─ ❌ BLOCKS MERGE
```

**To fix:**
1. Run `npm run validate:tokens:phase1:file <path>` to see violations
2. **Replace hardcoded colors with design tokens** (exceptions cannot suppress Phase 1 violations)
3. Push changes → workflow re-runs → status updates

**For Phase 2 and Phase 3:**
- Opacity variants and decorative colors can be registered as exceptions in `config/token-exceptions.json`
- Phase 2 warnings don't block merge but should be addressed

## Configuration Steps

### In GitHub (UI)

1. Go to **Settings** → **Branches**
2. Click **Add Rule** or edit **main** branch protection
3. Configure required status check:
   ```yaml
   ✅ Require status checks to pass
      └─ Search for "Design Token Validation"
      └─ Ensure it's checked
   ```
4. Configure other requirements:
   ```yaml
   ✅ Require a pull request review before merging (1 required)
   ✅ Require branches to be up to date before merging
   ✅ Include administrators (optional, for forcing merges)
   ```
5. Click **Create** or **Save changes**

### In Code (This Repository)

Workflow file: `.github/workflows/token-validation.yml`

Key components:
- Triggers: `pull_request`, `push` to feat/\* and main
- Steps: Phase 1, Phase 2, Suppression validation
- Status: `github.rest.repos.createCommitStatus()` sets final status
- Exit codes: 1 on Phase 1 fail, 0 on success

## Testing Merge Requirements

### Test 1: Phase 1 Violation (Should Block)

```bash
# Create test file with hardcoded color
echo "color: #FF1493;" > src/test.css
git add src/test.css
git commit -m "test: hardcoded color"
git push -u origin test-branch

# Create PR → workflow runs
# Expected: ❌ RED (Phase 1 fail blocks merge)
# Verify: Cannot merge button shows "1 failing check"
```

### Test 2: Phase 2 Warning (Should Allow Merge)

```bash
# Create test file with opacity variant but valid exception
echo "color: rgb(255 20 147 / 50%);" > src/test.css
# (assuming exception exists in config/token-exceptions.json)
git add src/test.css
git commit -m "test: opacity variant with exception"
git push -u origin test-branch-2

# Create PR → workflow runs
# Expected: ✅ GREEN (Phase 2 warn doesn't block)
# Verify: Can merge button shows "1 passing check" + comment warning
```

### Test 3: Suppression Syntax Error (Should Block)

```bash
# Create test file with invalid suppression
echo "/* @token-exception: id="invalid" */
color: #FF1493;" > src/test.css
git add src/test.css
git commit -m "test: invalid suppression"
git push -u origin test-branch-3

# Create PR → workflow runs
# Expected: ❌ RED (Suppression fail blocks merge)
# Verify: Cannot merge button shows "1 failing check"
```

## Troubleshooting

### Q: Status check won't pass even after fixing violations

**A:** Workflow may be using an old checkout. Solution:
1. Close and re-open the PR
2. Force push an empty commit: `git commit --allow-empty -m "Re-trigger validation" && git push`
3. Check workflow run in Actions tab

### Q: Can't find "Design Token Validation" status check in branch protection settings

**A:** Ensure workflow has run at least once:
1. Go to **Actions** tab
2. Find "Design Token Validation" workflow
3. Click to view recent runs
4. If none, create a test PR to trigger it

### Q: Phase 2 warnings are blocking merge

**A:** Suppression syntax likely failed. Check PR comment for suppression errors and fix.

### Q: Need to force merge despite Phase 1 violations

**A:** Only repository administrators can bypass branch protection:
1. Admin clicks **Merge** despite checks (bypasses protection)
2. This should be rare and only for critical fixes
3. Update branch protection to restrict to only admins if needed

## Related Documentation

- **Spec 011 Overview:** [011-design-token-validation](../011-design-token-validation/)
- **Phase A Checklist:** [phase-a-checklist.md](./phase-a-checklist.md)
- **Phase B Checklist:** [phase-b-checklist.md](./phase-b-checklist.md)
- **GitHub Actions Workflow:** [.github/workflows/token-validation.yml](.github/workflows/token-validation.yml)
- **Comprehensive Validator:** [scripts/validate-tokens-comprehensive.ts](../../scripts/validate-tokens-comprehensive.ts)

---

**Next Step:** B3 - Audit & Reporting Scripts (exception lifecycle management)
