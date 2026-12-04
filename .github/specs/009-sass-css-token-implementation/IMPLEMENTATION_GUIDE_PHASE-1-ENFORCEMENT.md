# Specification 009: Phase 1 — Token Enforcement Setup

**Status:** 🚀 READY TO START (Dec 4, 2026)  
**Foundation:** Spec 008 Phase 1 (MERGED TO MAIN)  
**Timeline:** 2 weeks (Dec 4–18)  
**Goal:** Establish enforcement mechanisms (pre-commit hook, stylelint hardening, CI validation)

---

## Foundation: Spec 008 Phase 1 ✅ COMPLETE

**What's already done (merged to main):**
- ✅ `src/styles/_tokens.scss` with 180+ organized tokens
- ✅ Naming convention: `$prefix-category-name` (e.g., `$color-primary`, `$spacing-unit`)
- ✅ stylelint configured with 3 custom token enforcement rules
- ✅ 1169 tests passing
- ✅ Zero visual regressions

**Files created by Spec 008:**
- `src/styles/_tokens.scss` — Source of truth
- `.stylelintrc.json` — Linting rules
- `scripts/stylelint-token-rules.js` — Custom rule enforcement
- `src/styles/TOKEN_ENFORCEMENT.md` — Rule documentation

---

## Phase 1: Token Enforcement Setup (Weeks 1–2)

**Goal:** Lock down token compliance so violations cannot enter the codebase.

### Deliverables

| Milestone | Days | Effort | Status |
|-----------|------|--------|--------|
| **M1.4: Pre-commit Hook** | 1–2 | 4h | 🚀 START |
| **M1.5: Hardened stylelint Rules** | 3–4 | 6h | ⏳ Next |
| **M1.6: CI/CD Validation Setup** | 5–8 | 4h | ⏳ Next |
| **M1.7: Violation Audit Script** | 9–10 | 6h | ⏳ Next |

---

## 🚀 START TODAY: Phase 1 Milestone M1.4

### **Task: Create Pre-commit Hook for Token Enforcement**

**Time: 2 hours**  
**Effort: 4 hours total (scope 2 hours today)**  
**Success Criteria:**
- [ ] `.git/hooks/pre-commit` script created
- [ ] Hook runs stylelint before commit
- [ ] Violations block commits
- [ ] `--no-verify` bypass works (documented)
- [ ] Hook tested locally
- [ ] Team communication clear (why violations are blocked)

### **Implementation Steps**

#### **Step 1: Understand Current Linting** (10 min)
Check what stylelint is already doing:

```bash
npm run lint:css:check
```

Expected: Passes (since Spec 008 set it up). This is the baseline.

#### **Step 2: Create Pre-commit Hook Script** (45 min)

```bash
mkdir -p .git/hooks
cat > .git/hooks/pre-commit << 'HOOK'
#!/bin/bash
# Token Enforcement Pre-commit Hook
# Prevents non-compliant CSS/SCSS from being committed

echo "🔍 Checking CSS token compliance..."

# Run stylelint on changed CSS/SCSS files
npm run lint:css:check -- --allow-empty-input

LINT_STATUS=$?

if [ $LINT_STATUS -ne 0 ]; then
  echo ""
  echo "❌ CSS linting failed. Token violations detected:"
  echo ""
  echo "   Run: npm run lint:css:fix (auto-fixes most issues)"
  echo "   Or:  npm run lint:css:check (see detailed report)"
  echo ""
  echo "   To bypass (not recommended):"
  echo "   git commit --no-verify"
  echo ""
  echo "   Why blocked? Pre-commit enforcement prevents violations from"
  echo "   entering the codebase. This protects design system compliance."
  echo ""
  exit 1
fi

echo "✅ CSS tokens compliant. Proceeding with commit."
exit 0
HOOK
chmod +x .git/hooks/pre-commit
```

#### **Step 3: Verify Hook Works** (25 min)

```bash
# Test by trying to commit a violation (create temporary test file)
cat > src/styles/test-violation.scss << 'TEST'
.test { color: #ff0000; } // Hardcoded color (should trigger stylelint)
TEST

git add src/styles/test-violation.scss

# Try to commit — should be blocked
git commit -m "test: This should fail"

# Expected: Pre-commit hook blocks it ✅
# Remove the test file
git reset HEAD src/styles/test-violation.scss
rm src/styles/test-violation.scss
```

#### **Step 4: Document the Bypass Policy** (10 min)

Create `.git/hooks/PRE_COMMIT_BYPASS.md`:

```markdown
# Pre-commit Hook Bypass Policy

## When You Can Use `--no-verify`

Pre-commit hooks block commits with CSS token violations. In emergencies only, you can bypass:

```bash
git commit --no-verify
```

**Use cases (rare):**
- Production hotfix that must ship without refactoring
- Reverting a commit that introduced violations
- Working on a temporary branch (will be fixed before PR)

**Never use for:**
- Convenience (use `npm run lint:css:fix` instead)
- Skipping mandatory design system compliance
- Getting around team standards

## Logging

Commits with `--no-verify` are visible in `git log`:
```bash
git log --oneline --grep="no-verify"
```

This creates an audit trail. Excessive bypasses trigger team review.

## If You Forget --no-verify

The hook will reject your commit. Options:
1. **Fix the CSS:** Run `npm run lint:css:fix`, then commit
2. **Stash & bypass:** `git stash`, then `git commit --no-verify`, then `git stash pop`
3. **Ask for help:** Violations may be false positives (new tokens not in stylelint yet)
```

#### **Step 5: Commit Hook** (5 min)

```bash
git add .git/hooks/pre-commit
git add .git/hooks/PRE_COMMIT_BYPASS.md
git commit -m "feat(spec-009): Add pre-commit hook for token enforcement

Implements Phase 1 Milestone M1.4

Pre-commit hook now blocks commits with CSS token violations.
- Runs stylelint before each commit
- Prevents hardcoded colors, spacing values, font sizes
- --no-verify bypass available for emergencies only
- Audit trail documented in PRE_COMMIT_BYPASS.md

This ensures no violations enter the codebase while development
continues on stylesheet refactoring (Phase 3).

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZhSt75SRFmLWQ6ABKX"
```

---

## ✅ Verification Checklist

After completing Phase 1 M1.4, verify:

- [ ] Pre-commit hook script exists: `.git/hooks/pre-commit`
- [ ] Hook is executable: `ls -la .git/hooks/pre-commit` shows `x` flag
- [ ] `npm run lint:css:check` passes
- [ ] Hook blocks commits with violations
- [ ] Hook allows compliant commits
- [ ] `--no-verify` bypass works
- [ ] Bypass documentation clear and committed
- [ ] Commit on `feat/spec-009-sass-token-implementation` branch

---

## 📅 This Week's Schedule (Dec 4–10)

| Day | Milestone | Task |
|-----|-----------|------|
| **Dec 4** | M1.4 | Pre-commit hook (TODAY) |
| **Dec 5–6** | M1.5 | Hardened stylelint rules |
| **Dec 7–8** | M1.6 | CI/CD validation setup |
| **Dec 9–10** | M1.7 | Violation audit script |

**Total Week 1: ~20 hours**

---

## 🎯 Key Principles for Phase 1

1. **Non-disruptive:** Enforcement mechanisms don't refactor CSS yet
2. **Preventive:** New violations blocked from day 1
3. **Reversible:** Can disable hook with `--no-verify` if needed
4. **Documented:** Team understands why violations are blocked
5. **Transparent:** Audit trail of bypasses visible in git history

---

## 🛠️ Tools & Environment

**Ensure you have:**
```bash
# Check Node.js
node --version          # v20+

# Check npm
npm --version           # v9+

# Verify stylelint installed
npm run lint:css:check  # Should pass
```

---

## 📌 Reference Files

| File | Purpose |
|------|---------|
| `.stylelintrc.json` | Linting config (from Spec 008) |
| `scripts/stylelint-token-rules.js` | Custom rules (from Spec 008) |
| `src/styles/_tokens.scss` | Tokens (from Spec 008, 180+ tokens) |
| `.git/hooks/pre-commit` | Your hook script (TODAY) |
| `.git/hooks/PRE_COMMIT_BYPASS.md` | Bypass documentation (TODAY) |

---

## 🚨 When You Get Stuck

**Issue: "Hook doesn't block violations"**
→ Check: `ls -la .git/hooks/pre-commit` has `x` flag? Run `chmod +x .git/hooks/pre-commit`

**Issue: "Hook blocks valid CSS"**
→ Check: Is token defined in `src/styles/_tokens.scss`? Add it if missing

**Issue: "Can't remember --no-verify"**
→ Read: `.git/hooks/PRE_COMMIT_BYPASS.md`

**Issue: "Hook interferes with my workflow"**
→ Use: `git commit --no-verify` for temporary branches, document in commit message

---

## ✅ You're Ready

**Everything is in place:**
- ✅ Spec 008 tokens merged to main
- ✅ stylelint configured and working
- ✅ Naming conventions established
- ✅ Now you add the enforcement layer

**What to do NOW:**
1. ✅ Read this guide (you're here!)
2. ✅ Create `.git/hooks/pre-commit` (45 min)
3. ✅ Test hook locally (25 min)
4. ✅ Document bypass policy (10 min)
5. ✅ Commit hook to branch (5 min)
6. ✅ Move to M1.5 tomorrow

---

**🚀 Ready to implement? Start with Step 1 today.**

---

*Implementation guide (enforcement-focused) created: 2026-12-04*  
*Branch: feat/spec-009-sass-token-implementation*  
*Timeline: Dec 4–18 (Phase 1)*  
*Status: BUILD ON SPEC 008, NOT REPEAT IT*
