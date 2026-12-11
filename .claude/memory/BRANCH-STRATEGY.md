# Branch, PR, and Merge Strategy

**Reference for all git operations on ThisOneTimeOnAcidCom**

---

## Branch Naming Convention

**Pattern:** `{type}/{scope}-{title}`

**Types:**
- `feat/` — Feature or enhancement
- `fix/` — Bug fix
- `docs/` — Documentation
- `refactor/` — Code refactoring
- `chore/` — Maintenance or tooling

**Scope:** Descriptive identifier (e.g., `spec-002`, `nav-accessibility`, `token-system`)
**Title:** Brief description in kebab-case

### Valid Examples

✅ `feat/spec-004-book-navigation` — Spec feature work  
✅ `fix/carousel-mobile-performance` — Bug fix  
✅ `docs/setup-guide-dev-environment` — Documentation  
✅ `refactor/token-system-simplification` — Code refactoring  
✅ `chore/update-dependencies-q1-2027` — Maintenance  

### Invalid Examples

❌ `claude/my-feature` — Claude Code reserved  
❌ `copilot/my-feature` — GitHub Copilot reserved  
❌ `my-feature` — Missing type prefix  
❌ `feat_my_feature` — Use hyphens, not underscores  
❌ `feat/my feature` — No spaces; use hyphens  

### Validation

**Before creating or pushing:**
```bash
git checkout -b feat/your-scope-title
npm run validate:branch-name -- --branch feat/your-scope-title
```

---

## Branch Workflow

### 1. Create Branch from main

```bash
# Ensure main is up-to-date
git fetch origin main
git checkout main
git pull origin main

# Create feature branch
git checkout -b feat/your-feature-title

# Validate branch name
npm run validate:branch-name -- --branch feat/your-feature-title
```

### 2. Make Changes & Commit

```bash
# Make changes...
# Test frequently
npm test
npm run build

# Commit with clear message (conventional commits preferred)
git add .
git commit -m "feat: add feature description" -m "Longer context here"
```

**Commit message style:**
- First line: `{type}: {description}` (e.g., `feat: add mobile nav drawer`)
- Keep first line <70 characters
- Use imperative mood ("add", not "added")

### 3. Push & Create PR

```bash
# Push to remote
git push -u origin feat/your-feature-title

# Create PR (auto-select template based on branch type)
gh pr create --draft \
  --title "Brief description" \
  --body "Full context and motivation"
```

**PR created as DRAFT** until ready for review.

---

## PR Workflow & Templates

### Template Auto-Selection

GitHub automatically selects template based on branch type:

| Branch Type | Template | Focus |
|-------------|----------|-------|
| `feat/*` | Feature template | Specs, acceptance criteria, testing |
| `fix/*` | Bug fix template | Issue reference, reproduction, verification |
| `docs/*` | Documentation template | Content changes, link verification |
| `refactor/*` | Refactoring template | Scope, verification, behavior preservation |
| `chore/*` | Maintenance template | Dependency updates, tooling changes |

### Standard PR Format

```markdown
## Summary
[1-2 sentence description of change]

## Motivation & Context
[Why this change, what problem it solves, related issue if any]

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] No regressions in related features

## File Edit Plan
| File | Change | Lines |
|------|--------|-------|
| `src/components/Navigation.tsx` | Modify (accessibility fixes) | 45–78 |
| `src/hooks/useNavigation.ts` | New (drawer state machine) | — |
| `CHANGELOG.md` | Add entry | 1–5 |

## Checklist
- [ ] Branch name validated (`npm run validate:branch-name`)
- [ ] Tests passing (`npm test`)
- [ ] Build succeeding (`npm run build`)
- [ ] Linting clean (`npm run lint`)
- [ ] CHANGELOG.md updated
- [ ] PR follows template
- [ ] Commits have clear messages

---
_Generated with [Claude Code](https://claude.com/claude-code)_
```

### Labeling Rules

Labels auto-apply via `.github/labeler.yml`:

| Label | Auto-trigger |
|-------|--------------|
| `type:spec` | Files in `.github/specs/` |
| `type:test` | Test files (`*.spec.ts`, `*.test.tsx`) |
| `type:docs` | Markdown, `README.md` |
| `type:feat` | Branch starts with `feat/` |
| `type:fix` | Branch starts with `fix/` |
| `type:refactor` | Branch starts with `refactor/` |
| `status:draft` | PR created as draft |
| `status:ready` | PR marked ready for review |
| `priority:critical` | Assigned manually if blocking other work |
| `priority:high` | Assigned manually if important |

**Manually apply if needed:**
```bash
gh pr edit <pr-number> --add-label type:spec,priority:high
```

### Review Gates (CI/CD)

All checks must pass before merge:

| Check | Command | Requirement | Blocks |
|-------|---------|-------------|--------|
| **Build** | `npm run build` | Must pass | ✅ Merge |
| **Tests** | `npm test` | 1690+ tests passing | ✅ Merge |
| **Linting** | `npm run lint` | ESLint + Prettier | ✅ Merge |
| **Spec Validation** | `.github/specs/` | Markdown linting | ✅ Merge |
| **Drift Detection** | Config consistency | No config drift | ✅ Merge |
| **Vercel Deploy** | Staging | Deployment succeeds | ✅ Merge |

**Pre-push verification:**
```bash
npm test
npm run build
npm run lint
```

---

## Merge Strategy Decision Tree

### When to Use Squash Merge (DEFAULT)

**Scenario:** Single logical change with multiple incremental commits

**Example:**
- 5 commits: "WIP: add drawer", "Fix bugs", "Add tests", "Refactor styles", "Update docs"
- Result: 1 clean commit on main

**Decision factors:**
- ✅ Feature is one coherent unit
- ✅ PR has 2+ commits with incremental work
- ✅ Want readable main history

**Command:**
```bash
gh pr merge <pr-number> --squash --delete-branch
```

**Result:** One commit on main with full PR context

---

### When to Use Rebase Merge

**Scenario:** Series of independent, logical commits that should each stand alone

**Example:**
- 3 commits: "Fix bug A", "Fix bug B", "Fix bug C"
- Result: 3 commits on main (each independently valuable)

**Decision factors:**
- ✅ Each commit is independently valuable
- ✅ Commits represent distinct fixes/features
- ✅ Want full history preserved

**Command:**
```bash
gh pr merge <pr-number> --rebase --delete-branch
```

**Result:** All commits appear on main in order

---

### When to Use Fast-Forward Merge

**Scenario:** Linear history, no branching needed

**When:** Very rare (branch already up-to-date with main)

**Decision factors:**
- ✅ Branch is 1-2 commits ahead
- ✅ No conflicts with main
- ✅ Absolute linear history required

**Use squash instead in practice.**

---

## Merge Checklist

Before merging, verify:

- [ ] All CI/CD checks passing (green checkmarks)
- [ ] Branch is up-to-date with main (no conflicts)
- [ ] PR has clear description and file edit plan
- [ ] CHANGELOG.md updated (for user-facing changes)
- [ ] Commit messages are clear (conventional commits)
- [ ] Review approved (self-approval OK for solo dev)

**Post-merge:**
- [ ] Delete remote branch (auto with `--delete-branch` flag)
- [ ] Update memory files (PROJECT-STATE.md, DECISIONS.md if applicable)
- [ ] Close any related issues

---

## Deployment Gates

### Pre-Merge Requirements

1. **Build succeeds** (`npm run build` ✅)
2. **All tests pass** (`npm test` ✅ 1690+ tests)
3. **Linting clean** (`npm run lint` ✅)
4. **Specification validation** (markdown linting ✅)
5. **Drift detection** (config consistency ✅)
6. **Vercel preview** (staging deployment ✅)
7. **Branch up-to-date** (no conflicts with main)
8. **Review approved** (self-review sufficient for solo dev)

### Post-Merge Deployment

```
main branch push → GitHub webhook triggers Vercel
              ↓
        Build & test on staging
              ↓
        Deploy to production CDN
              ↓
        DNS resolves to live (2 min)
              ↓
        Monitoring active (Core Web Vitals, errors)
```

**Rollback strategy:** Create `fix/` branch, revert or fix, merge via PR

---

## Common Git Commands

```bash
# Validate branch name
npm run validate:branch-name -- --branch feat/your-branch

# Create branch from main
git checkout -b feat/your-feature
git push -u origin feat/your-feature

# Update branch with latest main
git fetch origin main
git rebase origin/main

# Squash merge (default)
gh pr merge <pr-number> --squash --delete-branch

# Rebase merge (preserve all commits)
gh pr merge <pr-number> --rebase --delete-branch

# Check PR status
gh pr view <pr-number> --json state,checks,labels

# Apply label
gh pr edit <pr-number> --add-label type:spec

# Mark PR ready for review
gh pr ready <pr-number>

# Check CI status before merge
gh pr checks <pr-number>
```

---

## Troubleshooting

**Q: How do I resolve conflicts?**
```bash
git fetch origin main
git rebase origin/main
# Resolve conflicts in your editor
git add .
git rebase --continue
git push --force-with-lease origin feat/your-branch
```

**Q: How do I add a file I forgot?**
```bash
# Add file and amend last commit (don't create new commit)
git add forgotten-file.ts
git commit --amend --no-edit
git push --force-with-lease origin feat/your-branch
```

**Q: Can I delete a branch after merge?**
```bash
# Auto-delete with merge flag (recommended)
gh pr merge <pr-number> --squash --delete-branch

# Manual delete
git push origin --delete feat/your-branch
```

**Q: How do I rollback if I merged wrong?**
```bash
# Create fix branch
git checkout -b fix/revert-bad-merge

# Revert the commit
git revert <commit-sha>

# Push and merge via PR
git push -u origin fix/revert-bad-merge
gh pr create --draft
```

---

*Last updated: 2026-12-11*  
*Reference for all branch, PR, and merge operations*
