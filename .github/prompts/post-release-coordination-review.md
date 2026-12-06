# Post-Release Coordination Review — Process Improvement

**When:** After running release-v1.0.0-immediate.md prompt  
**Goal:** Identify issues + propose improvements to /validate, /test, /changelog skills and release agent  
**Owner:** Ash  
**Outcome:** Actionable task list for release process improvements (v1.1.0+)

---

## Context from Earlier Sessions

**Ash's Requirements for Release Process:**
- ✅ Repeatable processes for /changelog, /validate, /test
- ✅ Clear handoff workflow (no ambiguity)
- ✅ Release agent polished and improved
- ✅ Everything documented and ready for v1.0.0
- ✅ Single final PR with version bump + all changes

**Locked Decisions:**
- Specs 001, 003-008 shipping in v1.0.0
- 1,369 tests passing
- Netlify primary, Vercel experimental
- DNS owned by Chris

---

## Review Tasks (In Order)

### Task 1: Run Release Coordination
Execute `.github/prompts/release-v1.0.0-immediate.md` exactly as written:
- [ ] Create release/v1.0.0 branch
- [ ] Run `/validate` skill
- [ ] Run `/test` skill
- [ ] Run `/changelog` skill
- [ ] Bump version to 1.0.0
- [ ] Commit + create v1.0.0 tag
- [ ] Push to origin

**Document any issues encountered:**
- Error messages (copy exact text)
- Unexpected behavior
- Timing issues (did skills run sequentially?)
- Output clarity (did you understand each step?)

---

### Task 2: Evaluate `/validate` Skill

**What it should do:**
- Run build command (`npm run build`)
- Verify 1,369 tests pass
- Check drift detection (config is canonical)
- Confirm no breaking changes

**Questions to answer:**
1. Did `/validate` run all checks without error?
2. Were output messages clear?
3. Did it catch any real issues?
4. Should it auto-fix or just report?
5. Missing checks? (security, performance, accessibility)

**Suggested improvements:**
- [ ] Clear pass/fail summary at end
- [ ] Export structured JSON report
- [ ] Parallelized checks (faster execution)
- [ ] Integration with pre-commit hooks
- [ ] Options for selective validation (--skip-tests, --skip-build, etc.)

---

### Task 3: Evaluate `/test` Skill

**What it should do:**
- Run full test suite (Jest, Playwright, etc.)
- Report pass/fail ratio
- Identify flaky tests
- Surface test coverage gaps

**Questions to answer:**
1. Did `/test` execute all tests?
2. Were results clearly reported?
3. Did it identify any failures or flakiness?
4. How long did it take?
5. Should it run only changed tests or full suite?

**Suggested improvements:**
- [ ] Progress indicator (X of Y tests passing)
- [ ] Fail-fast option (stop on first failure)
- [ ] Coverage report with thresholds (80%+ for release)
- [ ] Flaky test detection (runs 3x, flags inconsistencies)
- [ ] Export test results to artifact (for dashboards)

---

### Task 4: Evaluate `/changelog` Skill

**What it should do:**
- Parse git commits since last release
- Generate v1.0.0 entry following Keep a Changelog format
- Include Specs 001, 003-008 summary
- Update CHANGELOG.md

**Questions to answer:**
1. Did `/changelog` generate correct entry?
2. Was format correct (Keep a Changelog 1.1.0)?
3. Did it include all relevant specs?
4. Should it prompt for additional notes?
5. Was git history parsed correctly?

**Suggested improvements:**
- [ ] Categorize commits (Breaking, Features, Fixes, Chores)
- [ ] Link to spec files (.github/specs/NNN/)
- [ ] Cross-reference related issues/PRs
- [ ] Template validation (ensure format compliance)
- [ ] Interactive mode for manual additions
- [ ] Diff preview before writing (confirm changes)

---

### Task 5: Review Release Agent

**File:** `.agents/roles/release-agent.md`

**What it should do:**
- Orchestrate release workflow
- Run /validate, /test, /changelog in sequence
- Create release branch
- Manage git operations
- Provide clear handoff to Netlify config

**Analysis:**
1. Does agent correctly invoke all three skills?
2. Does it handle errors gracefully?
3. Are instructions clear for next steps?
4. Missing automation (branch creation, versioning)?
5. Does it provide validation checklist?

**Suggested improvements:**
- [ ] Add skill validation checks (confirm skills exist)
- [ ] Parallelization where possible (validate + test parallel)
- [ ] Clear error messages with recovery steps
- [ ] Interactive checklist for manual steps
- [ ] Integration with GitHub Actions (auto-PR creation)
- [ ] Post-release handoff (what's next? who does what?)
- [ ] Rollback procedure (what if something fails?)

---

### Task 6: Identify Blockers & Pain Points

**For each skill and the agent, ask:**

1. **Did it work as expected?** (Y/N)
2. **What was confusing?** (unclear output, missing info, etc.)
3. **What took longest?** (bottleneck identification)
4. **What should be automated?** (manual steps that could be scripted)
5. **What needs documentation?** (unclear procedures)

---

### Task 7: Create Improvement Roadmap

**Generate actionable task list:**

```
Release Process Improvements (v1.1.0+)
======================================

Priority 1 (Blockers — fix before next release):
- [ ] Task: [description]
  Skill affected: [/validate | /test | /changelog | release-agent]
  Effort: [low | medium | high]
  Impact: [blocks release | improves clarity | reduces time]

Priority 2 (Nice-to-have):
- [ ] Task: [description]
  ...

Priority 3 (Future enhancements):
- [ ] Task: [description]
  ...
```

---

## Deliverables

### 1. Release Execution Report
**File:** `docs/RELEASE-v1.0.0-EXECUTION-REPORT.md`

Document:
- Steps completed ✅/❌
- Issues encountered
- Time taken for each step
- Success criteria met?

### 2. Skills Review Summary
**File:** `docs/SKILLS-REVIEW-v1.0.0.md`

For each skill:
- Did it work? (Y/N)
- Key issues
- Suggested improvements
- Priority ranking

### 3. Release Agent Evaluation
**File:** `docs/RELEASE-AGENT-REVIEW-v1.0.0.md`

- Current capabilities
- Gaps identified
- Improvement proposals
- Recommended refactoring

### 4. Improvement Roadmap
**File:** `docs/RELEASE-PROCESS-ROADMAP.md`

Actionable tasks prioritized:
- Priority 1: Blockers
- Priority 2: Improvements
- Priority 3: Enhancements
- Effort estimates
- Dependencies

---

## Success Criteria

- ✅ v1.0.0 tag created and pushed
- ✅ Release process documented (what worked, what didn't)
- ✅ All three skills evaluated
- ✅ Release agent reviewed
- ✅ Improvement tasks identified and prioritized
- ✅ Clear roadmap for v1.1.0 release process
- ✅ No ambiguity for future releases

---

## Notes

- **Repeatable Process:** After this review, /validate + /test + /changelog should be reliable for future releases
- **Release Agent:** May need significant refactoring based on findings
- **Documentation:** All improvements should be documented for the team
- **Future Releases:** v1.1.0 should use improved process (don't defer improvements)

---

## Related Files

- `.agents/roles/release-agent.md` — Agent to review
- `.github/prompts/release-v1.0.0-immediate.md` — Run first
- `docs/NETLIFY-PRODUCTION-SETUP.md` — Next step after release
- `CLAUDE.md` — Locked decisions and timeline

---

**Run this prompt AFTER completing release-v1.0.0-immediate.md**

Expected time: 1–2 hours (execution + review + documentation)
