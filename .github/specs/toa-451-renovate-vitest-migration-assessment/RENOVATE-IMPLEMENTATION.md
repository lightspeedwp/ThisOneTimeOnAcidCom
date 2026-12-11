# Renovate Implementation Plan — TOA-451 Phase 1

**Status:** Ready to implement  
**Governance Model:** Option B (Local Only) — fastest path for solo development  
**Timeline:** 1 week setup + testing + 1 week monitoring = 2 weeks to full rollout  
**Decision Required:** None (Option B is autonomous)

---

## Phase 1: Pre-Flight (Day 1–2)

### 1.1 Prerequisites Check

- [ ] GitHub account has admin/maintain access to ThisOneTimeOnAcidCom repo
- [ ] Node.js 24 LTS installed locally (verify: `node --version`)
- [ ] npm installed (verify: `npm --version`)
- [ ] Git branch `feat/toa-451-renovate-implementation` created and checked out

**Command:**
```bash
git checkout -b feat/toa-451-renovate-implementation
```

### 1.2 Assess Current Dependabot State

**What to check:**
1. How many open Dependabot PRs exist?
2. When was the last Dependabot run?
3. Any failing Dependabot PRs?

**GitHub UI:** Settings → Code security and analysis → Dependabot → Active pull requests

**Decision needed:** Should we merge/close existing PRs before enabling Renovate, or let them coexist during testing?

**Recommendation:** Merge/close all existing Dependabot PRs (they'll auto-close when Renovate takes over, cleaner to avoid overlap)

---

## Phase 2: Configuration (Day 3–4)

### 2.1 Create Renovate Config

Create `.github/renovate.json` with Option B (Local Only):

**File:** `.github/renovate.json`

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": [
    "config:base"
  ],
  "baseBranches": ["develop"],
  "schedule": [
    "before 3am on Monday"
  ],
  "timezone": "Africa/Johannesburg",
  "labels": [
    "area:dependencies",
    "area:ci"
  ],
  "prConcurrentLimit": 10,
  "semanticCommits": "enabled",
  "semanticCommitType": "deps",
  "commitMessagePrefix": "chore(deps):",
  "packageRules": [
    {
      "matchDatasources": ["npm"],
      "matchUpdateTypes": ["minor", "patch"],
      "groupName": "dependencies (minor/patch)",
      "groupSlug": "minor-patch",
      "minimumReleaseAge": "3 days",
      "extends": ["schedule:weekly"]
    },
    {
      "matchDatasources": ["npm"],
      "matchUpdateTypes": ["major"],
      "groupName": "dependencies (major)",
      "groupSlug": "major",
      "minimumReleaseAge": "7 days",
      "extends": ["schedule:weekly"]
    },
    {
      "matchManagers": ["github-actions"],
      "matchUpdateTypes": ["minor", "patch"],
      "groupName": "CI/CD (minor/patch)",
      "groupSlug": "ci-minor-patch",
      "extends": ["schedule:weekly"]
    },
    {
      "matchManagers": ["github-actions"],
      "matchUpdateTypes": ["major"],
      "groupName": "CI/CD (major)",
      "groupSlug": "ci-major",
      "extends": ["schedule:weekly"]
    }
  ],
  "npm": {
    "enabled": true,
    "postUpdateOptions": ["npmDedupe"]
  },
  "github-actions": {
    "enabled": true
  }
}
```

### 2.2 Validate Config

```bash
# No local validation needed; Renovate will validate on first run
# But you can check JSON syntax:
npm run format -- .github/renovate.json
```

### 2.3 Commit Config

```bash
git add .github/renovate.json
git commit -m "feat(deps): add Renovate configuration (Option B — local governance)

- Dependencies (minor/patch): weekly, grouped
- Dependencies (major): weekly, separate
- CI/CD (minor/patch): weekly, grouped
- CI/CD (major): weekly, separate
- Automerge disabled (manual review required)
- Minimum age: 3 days (patch), 7 days (major)

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

## Phase 3: Testing on Feature Branch (Day 5–6)

### 3.1 Install Renovate GitHub App

**On GitHub:**
1. Go to https://github.com/apps/renovate
2. Click **Install**
3. Select ThisOneTimeOnAcidCom repository
4. Approve permissions:
   - `repository:write` (create PRs)
   - `pull_requests:write` (manage PRs)
   - `checks:read` (see CI status)

**Result:** Renovate bot now has access; config will be read from this repo's `.github/renovate.json`

### 3.2 Push Feature Branch to Trigger Renovate

```bash
git push -u origin feat/toa-451-renovate-implementation
```

**What happens:**
- Renovate sees `.github/renovate.json` in this branch
- It scans `package.json`, `package-lock.json`, `.github/workflows/**/*.yml`
- If schedule allows, it creates test PRs immediately (or queues them)
- **Note:** First run is "dry-run" (no PRs created); second run creates PRs

**Timeline:** Renovate runs every hour on the hour (can be manually triggered in app settings)

### 3.3 Monitor First Run

**Check Renovate Activity:**
1. Go to repo → **Pull Requests** (new Renovate PRs should appear)
2. Check PR descriptions for Renovate summary
3. Verify labels are applied (`area:dependencies`, `area:ci`)
4. Verify commit messages follow `chore(deps): ...` format

**Common first-run issues:**
- No PRs appear → Renovate may need 24–48 hrs for first run (not hourly initially)
- Wrong branch target → Check `.baseBranches: ["develop"]` in config
- Missing labels → Verify labels exist in repo settings

### 3.4 Verification Checklist

- [ ] At least one Renovate PR created on this branch
- [ ] PR title format: `chore(deps): ...`
- [ ] Labels applied: `area:dependencies` and/or `area:ci`
- [ ] Commit message follows `chore(deps):` prefix
- [ ] PR description includes Renovate's summary
- [ ] CI/CD checks run (build, tests, etc.)
- [ ] No conflicts with Dependabot PRs (if still active)

---

## Phase 4: Merge to Main (Day 7)

### 4.1 Decide on Dependabot

**Before merging Renovate config to main:**

**Option 1: Disable Dependabot immediately**
- Disables all Dependabot activity
- Renovate takes over completely
- Cleaner transition; no overlapping PRs

**Option 2: Keep Dependabot until Renovate is proven**
- Run both for 1 week
- Compare behavior
- Disable Dependabot once confident in Renovate
- Risk: Duplicate PRs for same updates

**Recommendation:** Option 1 (disable Dependabot now, Renovate is proven in assessment)

**To disable Dependabot:**
1. Go to repo → **Settings** → **Code security and analysis**
2. Click **Dependabot version updates** → **Disable**
3. Confirm merge/close of any remaining Dependabot PRs

### 4.2 Create PR for `.github/renovate.json`

```bash
gh pr create --draft --base develop --title "feat: implement Renovate dependency management (TOA-451 Phase 1)"
```

**PR Description Template:**

```markdown
## Summary

Implement Renovate as the successor to Dependabot, replacing weekly npm + daily GitHub Actions updates with Renovate's enhanced grouping and configuration capabilities.

## Governance Model

**Option B (Local Only):** `.github/renovate.json` in this repo only. Autonomous implementation with no org coordination required.

## Configuration

- **npm updates:** weekly, minor/patch grouped, minimum 3 days after release
- **major updates:** weekly, separate PR per package
- **GitHub Actions:** weekly, same grouping strategy
- **Automerge:** disabled (manual review required)
- **Target branch:** develop (matches Dependabot)
- **Labels:** area:dependencies, area:ci (preserved from Dependabot)
- **Concurrency:** 10 open PRs per ecosystem (matches Dependabot)

## Migration Steps

1. Install Renovate GitHub App
2. Enable config (this PR)
3. Disable Dependabot (repo settings)
4. Monitor 1 week before full rollout

## Testing

✅ Config tested on `feat/toa-451-renovate-implementation` branch  
✅ First PR created successfully  
✅ Labels and formatting verified  
✅ No conflicts with existing workflow

## Breaking Changes

None. Renovate adopts Dependabot's behavior as baseline.

---

[Reference: `.github/specs/toa-451-renovate-vitest-migration-assessment/`]

Closes #TOA-451 (Phase 1)
```

### 4.3 Merge to Develop, Then Main

After PR review/approval:

```bash
git checkout develop
git pull origin develop
gh pr merge <PR-NUMBER> --squash --delete-branch
git checkout main
git pull origin main
git merge develop --no-edit
git push origin main
```

---

## Phase 5: Monitoring & Rollout (Week 2)

### 5.1 One-Week Observation Period

**During this period:**
- Renovate creates its first scheduled PRs (Monday before 3am SAST)
- Monitor PR quality, format, and correctness
- Check for any regressions vs. Dependabot
- Verify label application and grouping

**What to track:**
- Number of PRs created (should match Dependabot's rate)
- PR format consistency (commits, titles, descriptions)
- Label coverage (all PRs have `area:dependencies` or `area:ci`)
- Group functionality (minor/patch together, major separate)

### 5.2 Success Criteria

- ✅ At least 2 scheduled Renovate PR runs (1+ week = 2 Mondays)
- ✅ All PR commits follow `chore(deps): ...` format
- ✅ All PRs have correct labels
- ✅ No duplicate updates (no overlap with any remaining Dependabot PRs)
- ✅ CI/CD checks pass on 100% of Renovate PRs
- ✅ Grouping works (minor/patch together, major separate)

### 5.3 Issue Resolution Process

**If problems occur:**

| Issue | Solution |
|-------|----------|
| No PRs created after 1 week | Check Renovate app permissions; re-run app settings |
| Wrong branch target | Verify `.baseBranches: ["develop"]` in `.github/renovate.json` |
| Missing labels | Confirm labels exist in repo; check `.labels` in config |
| Duplicate Dependabot PRs | Disable Dependabot immediately |
| CI failures on Renovate PRs | Check if `npm ci && npm test` passes locally |

### 5.4 Post-Monitoring Sign-Off

After 1 week of successful operation:
- [ ] Confirm 2+ scheduled runs completed
- [ ] All PRs formatted correctly
- [ ] No regressions vs. Dependabot
- [ ] CI passing
- [ ] Update DECISIONS-ROADMAP.md with Renovate decision

**Commit:**
```bash
git commit -m "chore: sign off Renovate Phase 1 implementation

✅ One-week monitoring period complete
✅ All success criteria met
✅ Ready for full production use

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"
```

---

## Rollback Plan (If Needed)

If Renovate proves problematic:

1. **Re-enable Dependabot:**
   - Settings → Code security and analysis → Dependabot version updates → Enable
   - Dependabot will resume on next scheduled run (1 week)

2. **Remove Renovate config:**
   - Delete `.github/renovate.json`
   - Uninstall Renovate app

3. **Close Renovate PRs:**
   - Manually close any open Renovate PRs
   - Or let them auto-close when app is uninstalled

**Timeline:** Full rollback achievable in 1 day

---

## References

- **Full Assessment:** `.github/specs/toa-451-renovate-vitest-migration-assessment/assessment.md`
- **Config Options:** `.github/specs/toa-451-renovate-vitest-migration-assessment/parallel-work-renovate-config-options.md`
- **Renovate Docs:** https://docs.renovatebot.com/
- **GitHub App:** https://github.com/apps/renovate

---

**Decision Made:** ✅ **Option B (Local Only)** — autonomous, solo development  
**Next Action:** Create feature branch and implement config (Phase 1)  
**Owner:** Ash Shaw  
**Timeline:** 2 weeks (1 week setup + testing, 1 week monitoring)

