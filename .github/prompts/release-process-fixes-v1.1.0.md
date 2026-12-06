# Release Process Fixes for v1.1.0 — Implementation Prompt

**Goal:** Implement Priority 1 skill fixes identified in v1.0.0 release verification  
**Owner:** Ash  
**Timeline:** Before v1.1.0 release (target: 1-2 weeks)  
**Effort:** ~25-30 hours (4 fixes)  
**Outcome:** Repeatable, automated release process for v1.1.0+

---

## Decision: Where to Implement Fixes?

**Three Options:**

### Option A: Fix on release/v1.0.0 Branch ✗ NOT RECOMMENDED
- **Pro:** All release work in one place
- **Con:** Delays v1.0.0 from shipping (already tagged)
- **Con:** Mixes release coordination with skill implementation
- **Status:** v1.0.0 already complete; prefer not to reopen

### Option B: Fix on separate feat/release-process-fixes Branch ✅ RECOMMENDED
- **Pro:** v1.0.0 ships as-is (already tagged and documented)
- **Pro:** Improvements become v1.1.0 feature work
- **Pro:** Cleaner separation: release vs. infrastructure improvements
- **Pro:** Can test fixes independently before v1.1.0 release
- **Status:** Preferred approach for clean workflow

### Option C: Schedule Fixes for v1.1.0 Sprint Later ⚠️ RISKY
- **Pro:** Current sprint focuses on features
- **Con:** Next release repeats same problems
- **Status:** Not recommended (data loss risk too high)

**Recommendation:** Use **Option B** — Implement fixes on `feat/release-process-fixes` branch, merge to `main` before v1.1.0 release sprint.

---

## Implementation Strategy

### Phase 1: Skill Implementations (Priority 1)

#### Fix 1.1: Implement `/validate` Skill ✅
**File:** `.claude/skills/validate/SKILL.md` (convert to executable)  
**Effort:** 2-4 hours  
**What It Should Do:**
- Run `npm run build` → pass/fail
- Run `npm run test:unit` → test count verification
- Run drift detection (`.claude/settings.json` canonical)
- Structured output: JSON format for CI/CD integration
- Parallelized checks (all three simultaneously)

**Acceptance Criteria:**
- `/validate` executes (not returns documentation)
- Build passes/fails clearly reported
- 1,369 test count verified (not "tests passed" vague)
- Drift detection confirms `.claude/settings.json` is canonical
- Output structured as JSON for parsing
- Runs in <5 seconds (parallelized)
- Pre-commit hooks pass

**Branch:** `feat/release-process-fixes`  
**Testing:** Create test run on `release/v1.0.0` after implementation

---

#### Fix 1.2: Implement `/test` Skill ✅
**File:** `.claude/skills/test/SKILL.md` (convert to executable)  
**Effort:** 6-8 hours  
**What It Should Do:**
- Execute `npm run test` with streaming output
- Real-time progress: "250/1369 passing..." every 10 tests
- Fail-fast option: `--fail-fast` to stop on first failure
- Coverage report with thresholds (error if <80%)
- Export JSON results to `exports/test-results.json`
- Flaky test detection: run 3x, flag inconsistencies
- Handle 3+ minute test run without timeout

**Acceptance Criteria:**
- `/test` executes full suite (not documentation)
- Real-time progress visible (every 10-20 tests)
- All 1,369 tests complete without timeout
- JSON output exportable for dashboards
- Coverage thresholds enforced (error if <80%)
- Flaky tests identified and reported
- Pre-commit hooks pass

**Branch:** `feat/release-process-fixes`  
**Testing:** Verify on `release/v1.0.0`; confirm no timeout with 3+ min tests

---

#### Fix 1.3: Implement `/changelog` Skill ✅ HIGHEST PRIORITY
**File:** `.claude/skills/changelog/SKILL.md` (convert to executable)  
**Effort:** 8-10 hours  
**What It Should Do:**
- Parse git commits since last tag
- Categorize: Breaking, Features, Fixes, Chores
- Generate Keep a Changelog 1.1.0 compliant entry
- Cross-reference specification files (.github/specs/NNN/)
- **Interactive mode:** show diff before writing
- **Safety:** Create `.CHANGELOG.md.bak` backup before writing
- **Validation:** ensure format compliance before writing
- Link to related PR/issues where available

**Acceptance Criteria:**
- `/changelog` executes (not documentation)
- Git log parsed correctly since last tag
- Commits categorized (Breaking/Features/Fixes/Chores)
- Keep a Changelog 1.1.0 format verified
- Spec files cross-referenced (.github/specs/004/, etc.)
- **CRITICAL:** Interactive confirmation before writing (show diff)
- **CRITICAL:** Backup created (.CHANGELOG.md.bak)
- Format validation prevents malformed entries
- No data loss risk
- Pre-commit hooks pass

**Branch:** `feat/release-process-fixes`  
**Testing:** Test on `release/v1.0.0` with generated entry; verify format

---

#### Fix 1.4: Fix Skill Invocation Path ✅
**Files:** 
- `.claude/settings.json` (verify skill registration)
- `.claude/agents/release-agent.md` (update if needed)

**Effort:** 1-2 hours  
**What It Should Do:**
- Verify `/validate`, `/test`, `/changelog` registered in settings
- Ensure skills invoke executable logic (not documentation returns)
- Update release agent to call fixed skills
- Document skill registration for future releases

**Acceptance Criteria:**
- `/validate` executes (verified)
- `/test` executes (verified)
- `/changelog` executes (verified)
- Settings.json configured correctly
- Release agent calls all three skills in sequence
- Pre-commit hooks pass

**Branch:** `feat/release-process-fixes`  
**Testing:** Manual test with `/validate`, `/test`, `/changelog`

---

### Phase 2: Release Agent Update (Priority 2)

**File:** `.agents/roles/release-agent.md`  
**Effort:** 2-3 hours  
**What It Should Do:**
- Orchestrate the three fixed skills
- Error handling: clear recovery steps if any skill fails
- Validation checklist: pre-flight & post-release checks
- Handoff instructions: what's next after skills complete
- Interactive mode: ask user to confirm before git operations

**Acceptance Criteria:**
- Agent calls `/validate`, `/test`, `/changelog` in sequence
- Error messages guide recovery (not just fail silently)
- Checklist prevents missed steps
- Clear handoff to Netlify config phase
- Interactive prompts before destructive operations

**Branch:** `feat/release-process-fixes`  
**Testing:** Run agent end-to-end on release/v1.0.0

---

### Phase 3: Integration Testing (Priority 1)

**What to Test:**
1. **Skill Execution Test**
   - Run `/validate` on release/v1.0.0 → verify output format
   - Run `/test` on release/v1.0.0 → verify 1,369 tests pass
   - Run `/changelog` on release/v1.0.0 → verify Keep a Changelog format

2. **Safety Test**
   - Create backup before `/changelog` writes
   - Verify interactive confirmation works
   - Verify no data loss

3. **Agent Integration Test**
   - Run release agent on release/v1.0.0
   - Verify all three skills called in order
   - Verify error handling (simulate failure)

4. **Performance Test**
   - `/validate` completes in <5 seconds
   - `/test` streams progress without timeout
   - `/changelog` interactive confirmation under 30 seconds

**Branch:** `feat/release-process-fixes`  
**Documentation:** Record test results in `docs/RELEASE-PROCESS-TEST-RESULTS.md`

---

## Workflow: Create Branch & Implement Fixes

### Step 1: Create Feature Branch
```bash
git checkout main
git pull origin main
git checkout -b feat/release-process-fixes
```

**Validation:**
- Branch name follows pattern: `feat/release-process-fixes` ✅
- Branched from main (not from release/v1.0.0)
- Pre-commit hooks pass

### Step 2: Implement Fix 1.1 (/validate)
- [ ] Read `.claude/skills/validate/SKILL.md`
- [ ] Convert documentation to executable logic
- [ ] Implement build check, test count, drift detection
- [ ] Add parallelized execution
- [ ] Structured JSON output
- [ ] Commit with clear message

**Commit Message:**
```
feat: Implement /validate skill with executable logic

- Run npm run build with pass/fail reporting
- Verify 1,369 test count (not vague "tests passed")
- Drift detection confirms canonical config
- Parallelized checks (complete in <5s)
- Structured JSON output for CI/CD
- Pre-commit hooks pass

Fixes: https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/docs/RELEASE-v1.0.0-EXECUTION-REPORT.md#priority-1
Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZdcgN1p3AdCoo3GkUm
```

### Step 3: Implement Fix 1.2 (/test)
- [ ] Read `.claude/skills/test/SKILL.md`
- [ ] Convert documentation to executable logic
- [ ] Stream real-time progress (every 10 tests)
- [ ] Fail-fast option
- [ ] Coverage thresholds
- [ ] JSON export
- [ ] Flaky test detection
- [ ] Commit with clear message

**Commit Message:** Similar to 1.1, reference `/test` skill

### Step 4: Implement Fix 1.3 (/changelog) ⚠️ CRITICAL
- [ ] Read `.claude/skills/changelog/SKILL.md`
- [ ] Git log parsing with categorization
- [ ] Keep a Changelog 1.1.0 format generation
- [ ] **Safety:** Backup before write
- [ ] **Safety:** Interactive confirmation
- [ ] **Safety:** Format validation
- [ ] Spec cross-references
- [ ] Commit with clear message

**Commit Message:** Similar to 1.1, emphasize safety mechanisms

### Step 5: Implement Fix 1.4 (Skill Invocation)
- [ ] Verify `.claude/settings.json` skill registration
- [ ] Update `.agents/roles/release-agent.md` if needed
- [ ] Test `/validate`, `/test`, `/changelog` execution
- [ ] Commit with clear message

### Step 6: Update Release Agent
- [ ] Read `.agents/roles/release-agent.md`
- [ ] Add orchestration logic (call skills in sequence)
- [ ] Error handling with recovery steps
- [ ] Validation checklist
- [ ] Handoff instructions
- [ ] Commit with clear message

### Step 7: Integration Testing
- [ ] Create test document: `docs/RELEASE-PROCESS-TEST-RESULTS.md`
- [ ] Test `/validate` on release/v1.0.0
- [ ] Test `/test` on release/v1.0.0
- [ ] Test `/changelog` on release/v1.0.0
- [ ] Test release agent end-to-end
- [ ] Document all results
- [ ] Commit with clear message

### Step 8: Push & Create PR
```bash
git push -u origin feat/release-process-fixes
gh pr create --title "Release Process Fixes for v1.1.0" --body "$(cat <<'EOF'
## Summary

Implement Priority 1 skill fixes identified in v1.0.0 release verification:
- /validate: Executable validation logic (not docs)
- /test: Streaming output + coverage thresholds
- /changelog: Safe implementation with interactive confirmation
- Skill invocation: Fix registration path
- Release agent: Orchestration with error handling

## Addresses

- Skill implementations missing (returned docs instead)
- Changelog data loss risk (destroyed 138 lines on v1.0.0)
- Test timeout blocking (120s limit insufficient for 3+ min tests)
- Release agent coordination gaps

## Test plan

- Skill execution tests (all three skills on release/v1.0.0)
- Safety tests (changelog backup, confirmation)
- Agent integration test (end-to-end workflow)
- Performance tests (<5s /validate, streaming /test, <30s /changelog)

## Results

See: docs/RELEASE-PROCESS-TEST-RESULTS.md

---
_Generated with [Claude Code](https://claude.ai/code)_
EOF
)"
```

---

## Decision Point: When to Merge?

**Before v1.1.0 Release:**
- [ ] All Priority 1 fixes implemented and tested
- [ ] Release agent verified end-to-end
- [ ] v1.0.0 release execution report reviewed
- [ ] Test results documented

**Merge to main:**
```bash
git checkout main
git pull origin main
git merge feat/release-process-fixes
git push origin main
```

**Next Release (v1.1.0):**
- Use improved `/validate`, `/test`, `/changelog` skills
- Use updated release agent
- Expected: 9/10 or 10/10 success criteria met (up from 7/8)

---

## Success Criteria for This Implementation

| Criterion | Expected | Verification |
|-----------|----------|--------------|
| `/validate` executes (not docs) | ✅ | Manual test |
| `/test` streams progress | ✅ | Manual test, check output |
| `/changelog` safe (backup + confirm) | ✅ | Manual test, verify backup created |
| Skill invocation fixed | ✅ | Settings.json verified |
| Release agent orchestrates | ✅ | End-to-end test |
| All skills tested on release/v1.0.0 | ✅ | Test results document |
| Performance targets met | ✅ | Timing measurements |
| Pre-commit hooks pass | ✅ | No build errors |

---

## Related Documents

- `.github/prompts/release-v1.0.0-immediate.md` — Original release coordination (reference for what failed)
- `docs/RELEASE-v1.0.0-EXECUTION-REPORT.md` — Verification findings (reference for what to fix)
- `.claude/skills/validate/SKILL.md` — Skill to implement
- `.claude/skills/test/SKILL.md` — Skill to implement
- `.claude/skills/changelog/SKILL.md` — Skill to implement (CRITICAL)
- `.agents/roles/release-agent.md` — Agent to update

---

## Estimated Timeline

| Task | Effort | Duration | Start Date | End Date |
|------|--------|----------|------------|----------|
| Fix 1.1: /validate | 2-4 hrs | Day 1 | 2026-12-07 | 2026-12-07 |
| Fix 1.2: /test | 6-8 hrs | Days 2-3 | 2026-12-08 | 2026-12-09 |
| Fix 1.3: /changelog | 8-10 hrs | Days 4-5 | 2026-12-10 | 2026-12-11 |
| Fix 1.4: Invocation | 1-2 hrs | Day 6 | 2026-12-12 | 2026-12-12 |
| Phase 2: Release Agent | 2-3 hrs | Day 7 | 2026-12-13 | 2026-12-13 |
| Phase 3: Testing | 3-4 hrs | Days 8-9 | 2026-12-14 | 2026-12-15 |
| **Total** | **~25-30 hrs** | **~1-2 weeks** | **2026-12-07** | **2026-12-15** |

---

## Questions Before Starting?

1. **Branch approach:** Use `feat/release-process-fixes` (Option B) or different?
2. **Timeline:** Start this week (Dec 7-9) or schedule for later?
3. **Testing:** Test on release/v1.0.0 branch or separate test branch?
4. **Priority:** Implement all 4 Priority 1 fixes, or start with /changelog (data loss risk)?
5. **Release date:** When is v1.1.0 release planned? (affects deadline pressure)

---

## Next Steps

1. **Decision:** Choose branch strategy (Option A/B/C)
2. **Approval:** Confirm timeline and effort estimate
3. **Kick-off:** Create feature branch and start Fix 1.1
4. **Regular check-ins:** Daily updates on progress (use this prompt as tracking sheet)

---

Generated: 2026-12-06  
Claude Haiku 4.5  
Reference: v1.0.0 Release Verification Report

