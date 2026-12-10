# Specification 005 — Phase 8: Implementation Plan

**Version:** 1.0.0  
**Status:** Ready for Implementation  
**Date:** 2026-12-03  
**Branch:** `feat/spec-005-phase-8-remediation`  
**Specification:** `phase-8-spec.md`

## Executive Summary

Phase 8 implementation follows a **4-phase sequential approach** delivering remediation (governance/security), restoration (recovery), completion (chapter delivery), and integration (validation). Each phase has clear completion criteria and E2E testing requirements.

**Critical Path:** 8A → 8B → 8C → 8D (sequential; 8B/8C can partially overlap)  
**Total Effort:** 6-10 hours (single developer)  
**Risk Level:** Medium (recovery regression is known issue; delivery is new code)  
**Success Metric:** All 4 regressions fixed + 1200+ tests passing + E2E journeys recorded

---

## Milestone Structure

```text
Phase 8: Remediation & Delivery Completion
├── Milestone 8A: Governance & Security (1-2h)
│   ├── Task 8A-1: Amend Constitution IV
│   ├── Task 8A-2: Restrict chapter bundling
│   └── Task 8A-3: Verify build & document
├── Milestone 8B: Recovery Restoration (2-3h)
│   ├── Task 8B-1: Reinstate recovery storage
│   ├── Task 8B-2: Re-enable recovery tests
│   └── Task 8B-3: Record recovery E2E
├── Milestone 8C: Protected Delivery (2-3h)
│   ├── Task 8C-1: Implement real chapter loading
│   ├── Task 8C-2: Verify session validation
│   └── Task 8C-3: Record delivery E2E
└── Milestone 8D: Integration & Validation (1-2h)
    ├── Task 8D-1: Run full test suite
    ├── Task 8D-2: Record integration E2E
    └── Task 8D-3: Final readback & validation
```text

---

## Milestone 8A: Governance & Security

**Duration:** 1-2 hours  
**Effort:** Low  
**Risk:** Very Low (documentation + configuration, no logic changes)  
**Blockers:** None  
**Dependencies:** Spec review complete

### Objective
Establish governance compliance and prevent unauthorized chapter bundling.

### Deliverables
- Constitution IV amended to reflect `src/content/` as canonical
- Chapter bundling restricted (zero chapters in public bundle)
- Build validation passing
- Deployment documentation updated

### Task 8A-1: Amend Constitution IV

**Effort:** 30 minutes  
**Priority:** CRITICAL  

**What to do:**
1. Open `.specify/memory/constitution.md`
2. Find Principle IV (content location rule)
3. Amend to: "Editorial content (characters, narratives, metadata) is maintained in `src/content/` as the canonical source, per PR #608."
4. Add date stamp and PR #608 reference
5. Verify amendment follows Constitution v1.0.0 amendment procedure

**Acceptance Criteria:**
- ✅ Constitution IV updated with `src/content/` as canonical
- ✅ PR #608 cited as evidence
- ✅ Amendment date and procedure recorded
- ✅ File committed with clear commit message

**Files to Modify:**
- `.specify/memory/constitution.md` (Principle IV)

**Testing:**
- Manual: Read updated Constitution and verify clarity
- No automated tests required

---

### Task 8A-2: Restrict Chapter Bundling

**Effort:** 30 minutes  
**Priority:** CRITICAL (Security)

**What to do:**
1. Open `src/app/utils/bookContentSource.ts`
2. Locate `BOOK_SOURCE_DIRECTORIES` constant (currently may contain chapter paths)
3. Set to empty: `export const BOOK_SOURCE_DIRECTORIES = [];`
4. Add comment: `// Temporarily empty until server-side chapter delivery (RA-T035/T037) ready`
5. Verify no hardcoded chapter paths in `bookContentLoader.ts`

**Acceptance Criteria:**
- ✅ `BOOK_SOURCE_DIRECTORIES = []` in source
- ✅ No chapter directories bundled (verify with grep)
- ✅ Comment explains temporary restriction and unblock condition
- ✅ Build completes without warnings
- ✅ No chapter assets in `dist/` folder

**Files to Modify:**
- `src/app/utils/bookContentSource.ts` (BOOK_SOURCE_DIRECTORIES)
- Optionally: `src/app/utils/bookContentLoader.ts` (verify no hardcoding)

**Testing:**
- Build: `npm run build` → verify zero chapter assets
- Grep: `grep -r "ch-0[1-4]" dist/` → should return nothing

---

### Task 8A-3: Verify Build & Document

**Effort:** 15 minutes  
**Priority:** High

**What to do:**
1. Run clean build: `npm run build`
2. Verify build passes without errors
3. Check build output: no chapter bundles mentioned
4. Create comment in Phase 8 tasks documenting:
   - Restriction reason (security: prevent unauthorized bundling)
   - Restriction timing (temporary, until RA-T035/T037 ready)
   - Unblock condition (server chapter function deployed and tested)
   - Reversal process (restore BOOK_SOURCE_DIRECTORIES when ready)

**Acceptance Criteria:**
- ✅ Build passes cleanly
- ✅ No chapter assets in dist/
- ✅ Drift detection passes
- ✅ CI checks (build, branch validation) pass
- ✅ Documentation comment added to code

**Testing:**
- CI/CD: Verify build validation passes in GitHub
- Manual: Confirm dist/ folder has no chapter content

---

## Milestone 8B: Recovery Restoration

**Duration:** 2-3 hours  
**Effort:** Medium  
**Risk:** Medium (regression fix; recovery is complex)  
**Blockers:** Milestone 8A must be complete  
**Dependencies:** Recovery infrastructure operational (Netlify Blobs)

### Objective
Restore recovery functionality by reinstatating RecoveryAttempt persistence and re-enabling tests.

### Deliverables
- RecoveryAttempt storage functions called in reader-verify.ts
- Recovery contract tests re-enabled (not skipped)
- 8/8 recovery tests passing
- Recovery E2E journey recorded

### Task 8B-1: Reinstate Recovery Storage

**Effort:** 45 minutes  
**Priority:** CRITICAL (Regression fix)

**What to do:**
1. Open `netlify/functions/reader-verify.ts`
2. Locate the code flow for successful verification (code consumed)
3. Find where `storeRecoveryAttempt()` was removed (check git blame for PR #653)
4. Reinstate the call with proper parameters:
   ```typescript
   await storeRecoveryAttempt({
     email,
     deviceFingerprint,
     codeConsumedAt: new Date(),
     recoveryWindowExpiry: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours
     status: 'initiated'
   });
   ```
5. Verify Netlify Blobs key path is consistent with Phase 6 design
6. Test locally with mock Blobs

**Acceptance Criteria:**
- ✅ `storeRecoveryAttempt()` called on successful code consumption
- ✅ Function signature matches Phase 6 recovery design
- ✅ 4-hour TTL set correctly
- ✅ Recovery state never exposed to client (only internal tracking)
- ✅ Local tests verify storage works

**Files to Modify:**
- `netlify/functions/reader-verify.ts` (restore storeRecoveryAttempt call)
- Optionally: `netlify/lib/reader-access/store.ts` (if storage functions need fixes)

**Testing:**
- Unit: Run recovery storage tests locally
- Vitest: `npm run test:unit -- reader-access` should include recovery tests (not skipped)

---

### Task 8B-2: Re-enable Recovery Tests

**Effort:** 30 minutes  
**Priority:** High

**What to do:**
1. Find skipped recovery tests (look for `.skip` or `test.skip` in test files)
2. Grep for "PR #653" or "skip" in recovery test files
3. Remove `.skip` from test declarations (restore to `test()`)
4. Verify 8 recovery contract tests exist (Phase 6 spec lists 8)
5. Run tests: `npm run test:unit -- reader-access`
6. Confirm all 8 tests pass

**Acceptance Criteria:**
- ✅ All 8 recovery contract tests re-enabled (not skipped)
- ✅ All 8 tests passing
- ✅ No new test failures introduced
- ✅ Recovery test coverage matches Phase 6 spec
- ✅ Tests verify: initiation, 4-hour window, expiry, race handling

**Files to Modify:**
- `netlify/__tests__/reader-verify.test.ts` or similar (remove .skip)
- Any recovery-specific test files

**Testing:**
- Vitest: `npm run test:unit -- recovery` → 8 tests pass
- Verify no regressions in other reader-access tests

---

### Task 8B-3: Record Recovery E2E Journey

**Effort:** 60 minutes  
**Priority:** High (Requirement)

**What to do:**
1. Create Playwright E2E test: `e2e/reader-recovery.spec.ts` or add to existing reader-access E2E
2. Test scenario: **Browser Close → Auto-Recovery**
   ```text
   Step 1: Visit reader flow, request code, verify code
   Step 2: Get session cookie (verify Set-Cookie header)
   Step 3: Close browser tab (simulate by clearing session storage)
   Step 4: Wait 1 second (within 4-hour window)
   Step 5: Revisit reader flow
   Step 6: Confirm session recovered (no re-verification needed)
   Step 7: Verify chapter accessible
   ```
3. Add second scenario: **Recovery Expiry**
   ```text
   Step 1-3: Same as above
   Step 4: Mock time advance 5 hours (past 4-hour window)
   Step 5: Revisit reader flow
   Step 6: Confirm recovery expired (requires new code verification)
   ```
4. Run test: `npm run test:e2e` (or Playwright CLI)
5. Verify test passes

**Acceptance Criteria:**
- ✅ E2E test file created with recovery scenarios
- ✅ Test 1 (auto-recovery within 4h) passing
- ✅ Test 2 (recovery expiry after 4h) passing
- ✅ No hard-coded sleeps; use Playwright time control
- ✅ Test runs in CI/CD without flakiness
- ✅ Clear test naming and comments

**Files to Create/Modify:**
- `e2e/reader-recovery.spec.ts` (new file)

**Testing:**
- Playwright: `npm run test:e2e -- reader-recovery`
- Run 3 times to verify no flakiness
- Verify on staging deployment if available

---

## Milestone 8C: Protected Chapter Delivery

**Duration:** 2-3 hours  
**Effort:** Medium  
**Risk:** Medium (new logic; chapter loading complex)  
**Blockers:** Milestone 8A must be complete (bundling restricted)  
**Dependencies:** Milestone 8B can run in parallel (no dependency)

### Objective
Complete protected chapter delivery by serving real chapter content instead of placeholder text.

### Deliverables
- `/api/reader/chapters/{chapterId}` returns real chapter content
- Session validation enforces authorization
- Chapter pipeline documented (fetch → parse → deliver)
- Delivery E2E journey recorded

### Task 8C-1: Implement Real Chapter Loading

**Effort:** 75 minutes  
**Priority:** CRITICAL (Core feature)

**What to do:**
1. Open `netlify/functions/protected-content/ch-01-part-1/index.md` (or similar)
2. Verify chapter file structure and content format
3. Open `netlify/functions/reader-chapter.ts` (endpoint for /api/reader/chapters/{id})
4. Locate where placeholder text is currently returned
5. Replace with real chapter loading:
   ```typescript
   // Inside GET /api/reader/chapters/{chapterId}
   const chapterPath = `${process.env.NETLIFY_FUNCTIONS_DIR}/protected-content/${chapterId}/index.md`;
   const chapterContent = await readFile(chapterPath, 'utf8');
   const html = marked.parse(chapterContent); // or convert markdown to HTML
   
   return response(200, {
     chapterId,
     title: extractTitle(chapterContent),
     content: html,
     format: 'html',
     wordCount: calculateWordCount(html)
   });
   ```
6. Test locally with mock chapter data

**Acceptance Criteria:**
- ✅ Chapter endpoint loads real markdown from protected-content/
- ✅ Markdown converted to HTML (or served as markdown, per design)
- ✅ Chapter metadata extracted (title, word count)
- ✅ No placeholder text returned
- ✅ Error handling for missing chapters (404)
- ✅ Local tests pass with real chapter files

**Files to Modify:**
- `netlify/functions/reader-chapter.ts` (replace placeholder with real loading)
- Optionally: `netlify/lib/chapter-loader.ts` (helper for loading)

**Testing:**
- Unit: Mock file system with real chapter content
- Local: Test endpoint with real chapter files
- Verify markdown → HTML conversion works

---

### Task 8C-2: Verify Session Validation

**Effort:** 30 minutes  
**Priority:** CRITICAL (Security)

**What to do:**
1. Open `netlify/functions/reader-chapter.ts`
2. Locate session validation logic (should check cookie or session ID)
3. Verify flow:
   ```text
   GET /api/reader/chapters/ch-01-part-1 (with session cookie)
   → Extract session from HttpOnly cookie
   → Validate session not expired
   → Check device fingerprint matches
   → If valid → return chapter (200)
   → If invalid → return 401 Unauthorized
   ```
4. Add test: Unauthorized request (no session) returns 401
5. Add test: Expired session returns 401
6. Run contract tests

**Acceptance Criteria:**
- ✅ Session validation enforced before chapter delivery
- ✅ Invalid/missing session returns 401
- ✅ Expired session returns 401
- ✅ Valid session returns chapter (200)
- ✅ Device fingerprint validation active
- ✅ No timing-based vulnerabilities

**Files to Verify:**
- `netlify/functions/reader-chapter.ts` (session validation logic)
- `netlify/lib/reader-access/session-service.ts` (session validation helpers)

**Testing:**
- Contract tests: `npm run test:unit -- reader-chapter` → all pass
- Verify 401 test cases exist and pass
- No unauthorized chapter access possible

---

### Task 8C-3: Record Delivery E2E Journey

**Effort:** 60 minutes  
**Priority:** High (Requirement)

**What to do:**
1. Create Playwright E2E test: `e2e/reader-delivery.spec.ts` or add to existing reader-access E2E
2. Test scenario: **Request → Verify → Access Chapter**
   ```text
   Step 1: Visit reader flow
   Step 2: Request code (POST /api/reader/code-requests)
   Step 3: Verify code (POST /api/reader/verify)
   Step 4: Get session cookie
   Step 5: Access chapter (GET /api/reader/chapters/ch-01-part-1)
   Step 6: Verify response includes real chapter content (not placeholder)
   Step 7: Verify chapter renders in reader UI
   ```
3. Add second scenario: **Unauthorized Access Blocked**
   ```text
   Step 1: Try to access chapter without session (GET /api/reader/chapters/ch-01-part-1)
   Step 2: Verify 401 response
   Step 3: Confirm chapter not delivered
   ```
4. Run test: `npm run test:e2e`
5. Verify test passes

**Acceptance Criteria:**
- ✅ E2E test file created with delivery scenarios
- ✅ Test 1 (authorized access) passing
- ✅ Test 2 (unauthorized access blocked) passing
- ✅ Chapter content in response verified (not placeholder)
- ✅ No flakiness (run 3 times)
- ✅ Clear test naming and comments

**Files to Create/Modify:**
- `e2e/reader-delivery.spec.ts` (new file)

**Testing:**
- Playwright: `npm run test:e2e -- reader-delivery`
- Verify real chapter content in response
- Confirm 401 returns no content

---

## Milestone 8D: Integration & Validation

**Duration:** 1-2 hours  
**Effort:** Low  
**Risk:** Low (validation only)  
**Blockers:** Milestones 8A, 8B, 8C must be complete  
**Dependencies:** None

### Objective
Validate all regressions fixed, run full test suite, and confirm production readiness.

### Deliverables
- 1200+ tests passing, 0 skipped, 0 failed
- Full recovery + delivery integration E2E passing
- Final readback verification complete
- Phase 8 completion gates all satisfied

### Task 8D-1: Run Full Test Suite

**Effort:** 30 minutes  
**Priority:** High

**What to do:**
1. Run full test suite: `npm test`
2. Capture output and verify:
   - All reader-access tests passing (not skipped)
   - All recovery tests passing (8/8)
   - All delivery tests passing
   - Total: 1200+ tests passing
   - 0 failed
   - 0 skipped (or only pre-existing skips)
3. If failures, debug and fix immediately
4. Document test results

**Acceptance Criteria:**
- ✅ `npm test` returns exit code 0 (success)
- ✅ 1200+ tests passing
- ✅ 0 test failures
- ✅ 0 skipped recovery tests
- ✅ All 4 regression areas have passing tests
- ✅ CI/CD checks all pass (build, drift, branch validation)

**Testing:**
- Shell: `npm test 2>&1 | tee test-results.log`
- Review results for phase 8 test coverage

---

### Task 8D-2: Record Integration E2E Journey

**Effort:** 45 minutes  
**Priority:** High (Requirement)

**What to do:**
1. Create Playwright E2E test: `e2e/reader-integration.spec.ts`
2. Test scenario: **Full Reader Journey (Recovery + Delivery)**
   ```text
   Step 1: Request code and verify
   Step 2: Get session, navigate to chapter
   Step 3: Close browser (simulate recovery)
   Step 4: Wait 1 second (within 4-hour window)
   Step 5: Revisit reader
   Step 6: Confirm session recovered (no re-verify needed)
   Step 7: Access same chapter or different chapter
   Step 8: Verify real chapter content displayed
   Step 9: Scroll through chapter (verify rendering)
   ```
3. Run test: `npm run test:e2e`
4. Verify test passes without flakiness

**Acceptance Criteria:**
- ✅ E2E test covers recovery + delivery + reading flow
- ✅ Test passing
- ✅ No hard-coded sleeps (use Playwright controls)
- ✅ No flakiness (run 3 times)
- ✅ Verifies both regressions fixed end-to-end

**Files to Create/Modify:**
- `e2e/reader-integration.spec.ts` (new file)

**Testing:**
- Playwright: `npm run test:e2e -- reader-integration`
- Run 3 times in succession (verify no flakiness)

---

### Task 8D-3: Final Readback & Completion

**Effort:** 30 minutes  
**Priority:** High

**What to do:**
1. Verify all Phase 8 completion gates:
   - Constitution IV amended ✅
   - Chapter bundling restricted ✅
   - Recovery tests re-enabled ✅
   - Recovery E2E passing ✅
   - Chapter delivery real content ✅
   - Delivery E2E passing ✅
   - Integration E2E passing ✅
   - Full test suite passing ✅
   - Build validation passing ✅
   - Drift detection passing ✅
   - CI checks passing ✅
2. Create readback summary in `.github/specs/005-reader-access/phase-8-readback.md`:
   - Date and commit hash
   - Test results (count and pass/fail)
   - E2E test recordings
   - Known issues (if any)
   - Recommendation (ready for production vs. blockers)
3. Update `CHANGELOG.md` with Phase 8 completion entry
4. Commit all work

**Acceptance Criteria:**
- ✅ All 10 completion gates verified
- ✅ Readback document created
- ✅ CHANGELOG.md updated
- ✅ All work committed
- ✅ Ready for PR review and merge

**Files to Create/Modify:**
- `.github/specs/005-reader-access/phase-8-readback.md` (new)
- `CHANGELOG.md` (Phase 8 completion entry)

**Testing:**
- Manual: Verify all gates via grep, file inspection, test output
- CI/CD: Confirm all checks pass on latest commit

---

## Critical Path & Dependencies

```text
Phase 8A (Governance): 1-2h
    ↓ (Must complete before 8C)
Phase 8B (Recovery): 2-3h (can run parallel with 8C)
    ↓
Phase 8D (Integration): 1-2h (depends on 8A, 8B, 8C)

Phase 8C (Delivery): 2-3h (can run parallel with 8B)
    ↓
Phase 8D (Integration): 1-2h
```text

**Recommended Sequence:** 8A → 8B || 8C → 8D (8B and 8C can overlap)

---

## Risk Assessment & Mitigation

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|-----------|
| Recovery integration incomplete | Sessions can't auto-recover | Medium | 8 contract tests verify storage + 2 E2E scenarios |
| Chapter file loading errors | Real content not served | Medium | Test with actual chapter files; error handling for 404 |
| Session validation bypass | Unauthorized chapter access | Low | Contract tests verify 401 on invalid session |
| E2E test flakiness | Tests fail intermittently | Medium | Use Playwright time control (not sleeps); run 3x |
| Constitution amendment not approved | Governance misalignment continues | Low | Follow amendment procedure; cite PR #608 |
| Build regression | Tests pass but build breaks | Low | Run `npm run build` after each major change |

---

## Resource & Timeline Estimates

**Single Developer Timeline (Serial Execution):**

| Milestone | Duration | Start | End |
|-----------|----------|-------|-----|
| 8A: Governance | 1-2h | Day 1 09:00 | Day 1 11:00 |
| 8B: Recovery | 2-3h | Day 1 11:00 | Day 1 14:00 |
| 8C: Delivery | 2-3h | Day 1 14:00 | Day 1 17:00 |
| 8D: Integration | 1-2h | Day 1 17:00 | Day 1 19:00 |
| **Total** | **6-10h** | **Day 1 09:00** | **Day 1 19:00** |

**Parallel Optimization (8B || 8C):**

| Phase | Duration | Start | End |
|-------|----------|-------|-----|
| 8A | 1-2h | Day 1 09:00 | Day 1 11:00 |
| 8B + 8C (parallel) | 2-3h | Day 1 11:00 | Day 1 14:00 |
| 8D | 1-2h | Day 1 14:00 | Day 1 16:00 |
| **Total** | **5-8h** | **Day 1 09:00** | **Day 1 16:00** |

---

## Quality Gates

All of these must pass for Phase 8 to be complete:

1. ✅ Constitution IV amended and committed
2. ✅ `BOOK_SOURCE_DIRECTORIES = []` in source
3. ✅ Build passes without chapter bundles
4. ✅ All 8 recovery contract tests re-enabled and passing
5. ✅ RecoveryAttempt storage actively used in reader-verify.ts
6. ✅ Chapter endpoint returns real content (not placeholder)
7. ✅ Session validation enforces authorization (401 on invalid)
8. ✅ Recovery E2E journey recorded and passing
9. ✅ Delivery E2E journey recorded and passing
10. ✅ Integration E2E journey recorded and passing
11. ✅ Full test suite: 1200+ passing, 0 skipped, 0 failed
12. ✅ Build validation passing
13. ✅ Drift detection passing
14. ✅ CI checks passing
15. ✅ CHANGELOG.md updated with Phase 8 completion

---

## Next Steps

After Phase 8 Implementation Plan Approval:

1. **Review & Approve** — Team consensus on 4-phase approach and timeline
2. **Assign Tasks** — Allocate 8A-1 through 8D-3 to developer(s)
3. **Begin Implementation** — Start Milestone 8A
4. **Daily Standups** — Sync on progress and blockers
5. **Task Tracking** — Use `/speckit-tasks` to create actionable task list
6. **Final Validation** — Run completion gates (Task 8D-3)
7. **Create PR** — Push all work to GitHub and create draft PR for review

---

**Approval Required:** Team review of 4-phase plan, timeline, and resource estimates  
**Next Skill:** `/speckit-tasks` (to generate RA-T053–RA-T064+ detailed task list)
