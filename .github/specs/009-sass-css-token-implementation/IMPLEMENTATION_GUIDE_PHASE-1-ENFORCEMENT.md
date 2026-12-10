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
```text

Expected: Passes (since Spec 008 set it up). This is the baseline.

#### **Step 2: Enable Token Enforcement via Lefthook** (10 min)

The token enforcement hook is already configured in `.lefthook.yaml` via the `css-tokens` command. This runs stylelint on staged CSS/SCSS files only, preventing violations without blocking unrelated commits.

The existing configuration:
```yaml
css-tokens:
  glob: 'src/**/*.{css,scss}'
  run: npx stylelint {staged_files}
  skip: merge
  description: 'Enforce CSS/SCSS token compliance'
  stage_fixed: true
```text

**To enable it:** No changes needed—Lefthook is already integrated via `npm run postinstall`. The hook will:
- Run stylelint on staged CSS/SCSS files only (prevents blocking docs-only commits)
- Block commits with token violations
- Allow `git commit --no-verify` for emergencies
- Work alongside existing branch-name and build-check hooks

Verify Lefthook is active:
```bash
npx lefthook install
npx lefthook list
```text

#### **Step 3: Verify Token Enforcement** (15 min)

```bash
# Test by trying to commit a violation (create temporary test file)
cat > src/styles/test-violation.scss << 'TEST'
.test { color: #ff0000; } // Hardcoded color (should trigger stylelint)
TEST

git add src/styles/test-violation.scss

# Try to commit — Lefthook should block it
git commit -m "test: This should fail"

# Expected: Lefthook CSS enforcement blocks it ✅
# Remove the test file
git reset HEAD src/styles/test-violation.scss
rm src/styles/test-violation.scss

# Verify Lefthook configuration
npx lefthook list
```text

#### **Step 4: Document the Bypass Policy** (10 min)

Create `docs/TOKEN_ENFORCEMENT_BYPASS_POLICY.md`:

```markdown
# Pre-commit Hook Bypass Policy

## When You Can Use `--no-verify`

Pre-commit hooks block commits with CSS token violations. In emergencies only, you can bypass:

```bash
git commit --no-verify
```text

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
```text

This creates an audit trail. Excessive bypasses trigger team review.

## If You Forget --no-verify

The hook will reject your commit. Options:
1. **Fix the CSS:** Run `npm run lint:css:fix`, then commit
2. **Stash & bypass:** `git stash`, then `git commit --no-verify`, then `git stash pop`
3. **Ask for help:** Violations may be false positives (new tokens not in stylelint yet)

#### **Step 5: Commit Bypass Policy Documentation** (5 min)

Add bypass policy documentation to tracked files:

```bash
# Create bypass policy documentation
mkdir -p docs
cat > docs/TOKEN_ENFORCEMENT_BYPASS_POLICY.md << 'POLICY'
# CSS Token Enforcement Bypass Policy

Pre-commit hooks block commits with CSS token violations via Lefthook. In emergencies only, you can bypass:

```bash
git commit --no-verify
```text

**Use cases (rare):**
- Production hotfix that must ship without refactoring
- Reverting a commit that introduced violations
- Working on a temporary branch (will be fixed before PR)

**Never use for:**
- Convenience (use `npm run lint:css:fix` instead)
- Skipping mandatory design system compliance
- Getting around team standards

## Monitoring

Commits with `--no-verify` can be found in git history:
```bash
git log --all --oneline | grep -i "no-verify"
```text

Excessive bypasses should trigger team review.

---

**More info:** See `.lefthook.yaml` for the `css-tokens` hook configuration.
POLICY

git add docs/TOKEN_ENFORCEMENT_BYPASS_POLICY.md
git commit -m "docs(spec-009): Add CSS token enforcement bypass policy

Implements Phase 1 Milestone M1.4

Documents when and how to bypass CSS token enforcement via Lefthook:
- Bypass mechanism: git commit --no-verify
- Intended for emergencies only
- Team review recommended for excessive bypasses
- Lefthook css-tokens hook enforces staged file scanning

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZhSt75SRFmLWQ6ABKX"
```bash

---

## ✅ Verification Checklist

After completing Phase 1 M1.4, verify:

- [ ] Lefthook is active: `npx lefthook list` shows `css-tokens` command
- [ ] `.lefthook.yaml` has `css-tokens` configured for staged files only
- [ ] `npm run lint:css:check` passes (global check)
- [ ] Hook blocks staged violations: test with temporary violation file
- [ ] Hook allows compliant staged commits
- [ ] `git commit --no-verify` bypass works
- [ ] Bypass policy documented: `docs/TOKEN_ENFORCEMENT_BYPASS_POLICY.md` committed
- [ ] Commit on `feat/spec-009-sass-token-implementation` branch
- [ ] `.stylelintrc.json` excludes component CSS until Phase 2/3 refactor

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
```text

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
