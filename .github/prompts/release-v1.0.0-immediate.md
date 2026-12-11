# v1.0.0 Release Coordination — Immediate Actions

**Token Budget:** Minimal (this chat only)  
**Goal:** Create release/v1.0.0 branch + final PR with version bump + changelog  
**Prerequisites:** PR #699 already merged to main  
**Outcome:** release/v1.0.0 branch with PR ready for review
**Skills:** `/write-prompt` (entry), `/branch-validation`, `/validate`, `/test`, `/changelog`, `/pr-review`  
**Agents:** `release-agent`, `changelog-agent`, `testing-agent`  
**Reference:** `.claude/SKILLS_HANDOFF.md` for skills integration guide

---

## Instructions for Claude

Coordinate the release workflow using the latest skills and agents. Start with `/write-prompt` to frame context, then proceed through validation → quality gates → release actions.

### Step 0: Frame Release Context with `/write-prompt`
```
/write-prompt

# Task: Coordinate v1.0.0 Release

## Context
Final release for Spec 004 Navigation (WCAG 2.2 AA/AAA compliance complete).
All 1,369 tests passing. Build validation clean. Ready for production tag.

## Branch & PR Strategy
- **Branch:** release/v1.0.0 (validate before creating)
- **PR title:** v1.0.0 Release: Reader Access Platform with Navigation & Design System
- **Target:** main (then tag v1.0.0 on release branch)

## Skills to Use
- `/branch-validation` (validate release branch)
- `/validate` (build & CI verification)
- `/test` (full test suite: 1,369 tests)
- `/changelog` (update CHANGELOG.md)
- `/pr-review --workflow-only` (release decision guidance)

## Success Criteria
- ✅ Branch name validated
- ✅ All 1,369 tests passing
- ✅ Build validation passing
- ✅ CHANGELOG.md updated with v1.0.0 entry
- ✅ v1.0.0 tag created and pushed
- ✅ PR ready for review (or merged if approved)
```

**Expected Outcome:** Clear release context established. Ready to proceed to Step 1.

---

### Step 1: Validate Current State
```bash
git status
git log --oneline -5
npm run validate:branch-name -- --branch release/v1.0.0
```

### Step 2: Create Release Branch
```bash
git checkout -b release/v1.0.0
```

### Step 3: Run Release Skills (IN THIS ORDER)

**Skill 1: Run /validate**
```
/validate
```
Expected: Build passes, tests pass (1,369 tests), drift detection clean

**Skill 2: Run /test**
```
/test
```
Expected: All tests passing, no failures

**Skill 3: Run /changelog**
```
/changelog
```
Expected: CHANGELOG.md updated with v1.0.0 entry

**Skill 4: Coordinate Release Decision with /pr-review**
```
/pr-review --workflow-only
```
Expected: Clear next steps for PR creation and release workflow

### Step 4: Bump Version in package.json
Edit `package.json`:
- Change `"version": "0.x.x"` → `"version": "1.0.0"`
- Commit separately

### Step 5: Commit All Changes
```bash
git add package.json package-lock.json CHANGELOG.md
git commit -m "chore: Bump version to 1.0.0 for production release

- Update package.json version
- Update CHANGELOG.md with v1.0.0 entry
- Final validation: 1,369 tests passing
- Build: clean

Specifications included (001, 003-008):
- Repository Governance & Agentic Workflows (Spec 001)
- Refactor Guidelines (Spec 003)
- Book Website Navigation (Spec 004)
- Reader Access Complete (Spec 005)
- Reader Access Session Management (Spec 006)
- Book Distribution Pages (Spec 007)
- SASS Design System Migration (Spec 008)

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZhxjyZ2Esk9XXbCxVe"
```

### Step 6: Create Release Tag
```bash
git tag -a v1.0.0 -m "Release v1.0.0: Reader Access Platform with Navigation & Design System

Production Release
- 7 Specifications (001, 003-008)
- 1,369 Tests Passing
- WCAG 2.2 AA/AAA Accessibility
- Vercel Deployment Ready
- Netlify Functions (Reader API)

Deployment:
- Primary: Netlify (production host)
- Preview: Vercel (experimental)
- Functions: Netlify Functions
- Storage: Netlify Blobs

Reader Access Features:
- Email verification flow
- 30-day rolling sessions
- Recovery window
- Newsletter separation

Design System:
- 116 CSS variables
- 9-color palette
- Typography tokens
- Responsive navigation (mobile drawer, desktop inline)
- Full WCAG 2.2 AA/AAA compliance

Next:
1. Push release branch and tag
2. Create GitHub Release
3. Configure Netlify production deployment
4. DNS migration (by Chris to Netlify)
5. 24-hour post-launch monitoring"
```

### Step 7: Push to Remote
```bash
git push -u origin release/v1.0.0
git push origin v1.0.0
```

### Step 8: Verify Remote State
```bash
git branch -v
git tag -l | grep v1.0.0
```

---

## Success Criteria

- ✅ release/v1.0.0 branch exists locally and on origin
- ✅ v1.0.0 tag exists locally and on origin
- ✅ package.json version = 1.0.0
- ✅ CHANGELOG.md updated with v1.0.0 entry
- ✅ All 1,369 tests passing
- ✅ Build clean
- ✅ Drift detection passed

---

## Notes

- **Release Agent:** Available at `.agents/roles/release-agent.md` for specialized release coordination (review after for improvements)
- **Changelog Agent:** Available at `.agents/roles/changelog-agent.md` for automated CHANGELOG management
- **Testing Agent:** Available for test coverage analysis and verification
- **Skills Ecosystem:** See `.claude/SKILLS_HANDOFF.md` for complete skills integration guide and handoff patterns
- **PR Creation:** Happens after this sequence completes (use `/pr-review` for workflow guidance)
- **DNS:** Chris handles after Netlify config (see `dns-migration-brief-for-chris.md`)
- **Blobs Investigation:** Separate prompt (`netlify-blobs-investigation.md`)

---

## Skills Handoff Pattern

```
/write-prompt (frame release context)
  ↓
/branch-validation (validate release/v1.0.0)
  ↓
/validate (build verification)
  ↓
/test (test suite execution: 1,369 tests)
  ↓
/changelog (update CHANGELOG.md with v1.0.0)
  ↓
/pr-review --workflow-only (release decision guidance)
  ↓
release-agent (specialized coordination if needed)
```

---

**Run this prompt in a new session if token budget is low.**
**Reference:** See `.claude/SKILLS_HANDOFF.md` for complete skills reference and integration workflows.
