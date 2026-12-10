# Specification 005 — Phase 8: Actionable Task List

**Version:** 1.0.0  
**Status:** Ready for Assignment  
**Version:** 1.0.0
**Status:** Ready for Assignment
**Date:** 2026-12-03
**Date:** 2026-12-03
**Branch:** `feat/spec-005-phase-8-remediation`

**Version:** 1.0.0
**Status:** Ready for Assignment
**Date:** 2026-12-03
**Branch:** `feat/spec-005-phase-8-remediation`
**Priority:** 🔴 CRITICAL (Governance Violation)  
**Effort:** 30 minutes  
**Priority:** 🔴 CRITICAL (Governance Violation)
**Effort:** 30 minutes
**Type:** Documentation
**Type:** Documentation
**Branch:** `feat/spec-005-phase-8-remediation`
Update Constitution v1.0.1 Principle IV to reflect `src/content/` as canonical editorial content location, resolving governance misalignment identified in Phase 7 readback.
**Priority:** 🔴 CRITICAL (Governance Violation)
**Effort:** 30 minutes
**Type:** Documentation
1. **Open `.specify/memory/constitution.md`**
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
```bash
```bash
**Effort:** 30 minutes
```text
**Prerequisite:** None
3. **Replace with:**
```bash
   **Principle IV: Editorial Content Location**
   
```text
   in `src/content/` as the canonical source of truth. This aligns with the unified
   in `src/content/` as the canonical source of truth. This aligns with the unified
```text
```text
   Editorial content (characters, narratives, metadata, book assets) is maintained
   in `src/content/` as the canonical source of truth. This aligns with the unified


```text
5. **Commit with clear message**
```text
   Editorial content (characters, narratives, metadata, book assets) is maintained
   in `src/content/` as the canonical source of truth. This aligns with the unified
   ```text

```text
```text
- ✅ Amendment date and procedure recorded

```text
```text
#### Testing
- Manual: `grep -A 10 "Principle IV" .specify/memory/constitution.md` → shows src/content/
- Manual: Verify text is clear and unambiguous

#### Verification
- [ ] Constitution IV updated
- [ ] Amendment procedure followed
```text
- [ ] Ready for RA-T054

---

### RA-T054: Restrict Chapter Bundling (BOOK_SOURCE_DIRECTORIES = [])

**Priority:** 🔴 CRITICAL (Security)  
**Effort:** 30 minutes  
**Priority:** 🔴 CRITICAL (Security)
**Effort:** 30 minutes
**Type:** Code Change
**Type:** Code Change
**Prerequisite:** RA-T053 (governance complete)
Prevent protected chapters from being bundled in the public client bundle by restricting `BOOK_SOURCE_DIRECTORIES` to empty, until server-side chapter delivery (RA-T035/T037) is confirmed ready.
**Priority:** 🔴 CRITICAL (Security)
**Effort:** 30 minutes
**Type:** Code Change
**Prerequisite:** RA-T053 (governance complete)
   ```bash
| cat /home/user/ThisOneTimeOnAcidCom/src/app/utils/bookContentSource.ts | grep -A 5 "BOOK_SOURCE_DIRECTORIES" |
```text
```text
   ```text
   ```text
**Prerequisite:** RA-T053 (governance complete)
```text
```text
```text
```text
```text
    * in the public client bundle. Chapter access is enforced server-side via
```text
    * 
```text
    *
```text
```text
    */
```text
   ```text
    *
   ```text
   ```text
    *
```text
```text
   ```text
   ```text
```text
```text
```text
```text
```text
```text
```text
```text
```text
```text
```text
- Manual: `grep "BOOK_SOURCE_DIRECTORIES = " src/app/utils/bookContentSource.ts` → empty array
- Manual: `grep -r "ch-0[1-4]" src/app/` → no hardcoded chapters
```text

#### Verification
```text
- [ ] Comment explains restriction
```text
- [ ] Commit created
- [ ] Ready for RA-T061

---

### RA-T061: Verify Build & Document Restriction

**Priority:** 🟠 HIGH (Validation)  
**Effort:** 15 minutes  
**Priority:** 🟠 HIGH (Validation)
**Effort:** 15 minutes
**Type:** Validation
**Type:** Validation
**Prerequisite:** RA-T053, RA-T054
Confirm build completes cleanly without chapter bundles and document the temporary restriction in code comments and Phase 8 tasks.md.
**Priority:** 🟠 HIGH (Validation)
**Effort:** 15 minutes
**Type:** Validation
**Prerequisite:** RA-T053, RA-T054
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
```text
```text
**Effort:** 15 minutes
```text
**Prerequisite:** RA-T053, RA-T054
   ```bash
```text
```text
```text

```text
   ```text
| du -sh dist/assets | grep -i chapter || echo "No chapter assets found" |
```text
```text
```text
```text
| find dist -name "_ch-0_" -o -name "_chapter_" | wc -l |
   ```text
```bash
   ```text
```text
```text
```text
```text
- `dist/` (no chapter assets)
```text
```text
```text
```text
- ✅ No chapter assets in `dist/` folder
```bash
- ✅ Drift detection passes (manual check in GitHub)
```text
```text
- Build: `npm run build` → exit code 0
| - Verification: `find dist -name "*ch-0*" | wc -l` → 0 |
- CI/CD: GitHub checks pass
| - Verification: `find dist -name "_ch-0_" | wc -l` → 0 |
| - Verification: `find dist -name "_ch-0_" | wc -l` → 0 |
- [ ] Build succeeds
- [ ] No chapter assets in dist/
- [ ] No warnings in output
- [ ] CI checks passing
| - Verification: `find dist -name "_ch-0_" | wc -l` → 0 |

---

## Phase 8B: Recovery Restoration (Tasks RA-T062, RA-T063, RA-T064)

### RA-T062: Reinstate Recovery Storage in reader-verify.ts
| - Verification: `find dist -name "_ch-0_" | wc -l` → 0 |
**Priority:** 🔴 CRITICAL (Regression Fix)  
**Effort:** 45 minutes  
**Priority:** 🔴 CRITICAL (Regression Fix)
**Effort:** 45 minutes
**Type:** Code Implementation
**Type:** Code Implementation
**Prerequisite:** RA-T061 (Phase 8A complete)
Restore `storeRecoveryAttempt()` calls in `netlify/functions/reader-verify.ts` to reinstate recovery persistence, fixing regression introduced in PR #653.
**Priority:** 🔴 CRITICAL (Regression Fix)
**Effort:** 45 minutes
**Type:** Code Implementation
**Prerequisite:** RA-T061 (Phase 8A complete)
   ```bash
| cat /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-verify.ts | head -100 |
```text
```bash
   ```text
```text
**Prerequisite:** RA-T061 (Phase 8A complete)
```text
```bash
   ```typescript
```text
```typescript
```text
```text
```text
   const recoveryWindowExpiry = new Date(Date.now() + 4 _ 60 _ 60 * 1000); // 4 hours

```text
     status: 'initiated',
   const recoveryWindowExpiry = new Date(Date.now() + 4 _ 60 _ 60 * 1000); // 4 hours

```text
```typescript
```text
```text
   grep "storeRecoveryAttempt" /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-verify.ts
```text
```text
   ```typescript
```text
```text
```text
     // Log but don't fail verification — recovery is best-effort
     console.warn('[Recovery] Failed to store recovery attempt:', error);
```text
   ```text
```text
```text
```text
```text
```text
```text
```text
```text
```text
```text
```text
- ✅ Email normalized before storage
- ✅ Device fingerprint included
- ✅ 4-hour TTL set correctly (`4 _ 60 _ 60 * 1000` ms)
```text
#### Testing
- Local: `npm run test:unit -- reader-verify` → recovery storage tests pass
- ✅ 4-hour TTL set correctly (`4 _ 60 _ 60 * 1000` ms)

#### Verification
- [ ] storeRecoveryAttempt call restored
- [ ] 4-hour window set correctly
- [ ] Error handling in place
- [ ] Unit tests passing
- ✅ 4-hour TTL set correctly (`4 _ 60 _ 60 * 1000` ms)

---

### RA-T063: Re-enable Recovery Contract Tests

**Priority:** 🟠 HIGH (Test Coverage)  
**Effort:** 30 minutes  
**Priority:** 🟠 HIGH (Test Coverage)
**Effort:** 30 minutes
**Type:** Test Restoration
**Type:** Test Restoration
**Prerequisite:** RA-T062 (recovery storage restored)
Remove `.skip` from recovery contract tests that were disabled in PR #653, re-enabling full recovery test coverage (8 tests).
**Priority:** 🟠 HIGH (Test Coverage)
**Effort:** 30 minutes
**Type:** Test Restoration
**Prerequisite:** RA-T062 (recovery storage restored)
   ```bash
| grep -rn "\.skip\|test.skip" /home/user/ThisOneTimeOnAcidCom/netlify/**tests**/ | grep -i recovery |
```bash
```bash
```text
```text
**Prerequisite:** RA-T062 (recovery storage restored)
   ```typescript
```bash
```typescript
```text
   ```text
```text
```text
```text
```typescript
   ```text
```text
   grep -c "test('.*recovery" /home/user/ThisOneTimeOnAcidCom/netlify/**tests**/reader-verify.test.ts
```text
```typescript

```text
   ```bash
```text
```text
```text
```typescript
```text
   ```text
```text
```text
```bash
```text
```text
```text
- `netlify/**tests**/reader-verify.test.ts` (remove `.skip` from recovery tests)
```text
```text
#### Acceptance Criteria
```text
```text
- ✅ No new test failures
- ✅ Recovery test coverage matches Phase 6 spec
- ✅ Commit message references RA-T063
```bash
#### Testing
```text
- Vitest: `npm run test:unit -- reader-access` → all pass, 0 skipped
```text
#### Verification
- [ ] 8 recovery tests re-enabled
- [ ] All 8 tests passing
- [ ] No regressions in other tests
- [ ] Commit created
- [ ] Ready for RA-T064

---

### RA-T064: Record Recovery E2E Journey

**Priority:** 🟠 HIGH (Requirement)  
**Effort:** 60 minutes  
**Priority:** 🟠 HIGH (Requirement)
**Effort:** 60 minutes
**Type:** E2E Test
**Type:** E2E Test
**Prerequisite:** RA-T062, RA-T063 (recovery working)
Create Playwright E2E test recording the full recovery journey: request code → verify → close browser → auto-recovery within 4-hour window.
**Priority:** 🟠 HIGH (Requirement)
**Effort:** 60 minutes
**Type:** E2E Test
**Prerequisite:** RA-T062, RA-T063 (recovery working)
   ```bash
   touch /home/user/ThisOneTimeOnAcidCom/e2e/reader-recovery.spec.ts
```text
```bash
   ```text
```text
**Prerequisite:** RA-T062, RA-T063 (recovery working)
```text
```bash

```text
     test('should require re-verification after 4-hour window expiry', async ({ page }) => {



   ```text
   ```text
   ```text
```text
```text

     
   ```text

```text
```text
     
```text
     // Step 4: Confirm session created (verify Set-Cookie or session indicator)



```text
     // Step 6: Wait 1 second (within 4-hour window)

     
     // Step 7: Revisit reader


     // Step 8: Confirm session recovered (no re-verify prompt)
     await expect(page).toContainText('Chapter 1');

     






4. **Implement Scenario 2: Recovery Expiry After 4 Hours**

   test('should require re-verification after 4-hour window expiry', async ({ page }) => {
     // Steps 1-4: Same as above (request, verify, session created)

     // Step 5: Mock time advance 5 hours (past 4-hour window)
     // Using Playwright's clock control if available
     // or mock in test environment

     // Step 6: Revisit reader
     await page.goto('/the-book');
     
     // Step 7: Confirm recovery expired (verify input re-appears)


```text
```text

```text
```text
   cd /home/user/ThisOneTimeOnAcidCom
```text
   ```text
```text
   ```text

```text
   ```text
```text
```text
```text
```text
```bash
- ✅ Scenario 1 (auto-recovery) passing
```text
```text
```text
```text
```text
```text
```text
```text
```text
- Manual: Verify test logic matches recovery design
```text
#### Verification
```text
- [ ] 2 scenarios implemented
- [ ] Both passing
- [ ] No flakiness detected
- [ ] Commit created
- [ ] Phase 8B COMPLETE ✅

---

## Phase 8C: Protected Chapter Delivery (Tasks RA-T065, RA-T066, RA-T067)

### RA-T065: Implement Real Chapter Loading

**Priority:** 🔴 CRITICAL (Core Feature)  
**Effort:** 75 minutes  
**Priority:** 🔴 CRITICAL (Core Feature)
**Effort:** 75 minutes
**Type:** Code Implementation
**Type:** Code Implementation
**Prerequisite:** RA-T061 (bundling restricted)
Modify `/api/reader/chapters/{chapterId}` endpoint to serve real chapter content from `netlify/functions/protected-content/` instead of placeholder text.
**Priority:** 🔴 CRITICAL (Core Feature)
**Effort:** 75 minutes
**Type:** Code Implementation
**Prerequisite:** RA-T061 (bundling restricted)
   ```bash
   ls -la /home/user/ThisOneTimeOnAcidCom/netlify/functions/protected-content/
```bash
```text
**Effort:** 75 minutes
**Type:** Code Implementation
**Prerequisite:** RA-T061 (bundling restricted)
| cat /home/user/ThisOneTimeOnAcidCom/netlify/functions/protected-content/ch-01-part-1/index.md | head -20 |
```bash
   ```text
```text
```text
| cat /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-chapter.ts | grep -A 20 "GET.*chapters" |
```text
```bash
```text
```text
```text
   ```typescript
```text
```text
```text
```text
```text
```text
   try {
```typescript

```text
     const titleMatch = chapterContent.match(/^#\s+(.+)$/m);
```text
```text

```text
```text
```text
```text
```text
```text
```text

       format: 'html',
```text
     });
```text
     // Chapter not found or read error
     console.error(`[Chapter] Failed to load ${chapterId}:`, error);
     return response(404, {

       chapterId,
     });

   ```text
   ```text
```text
| grep "readFile\|marked" /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-chapter.ts |
   # Add imports if missing
```bash

   ```text
```text
```text
```text
```text
```text
```text
```text
```text
```text
```bash
```text
```text
```text
```text
```text
```bash
```text
```text
- Unit: `npm run test:unit -- reader-chapter` → all pass
- Local: Test with actual chapter files
- Verify markdown → HTML conversion works

#### Verification
- [ ] Real chapter loading implemented
- [ ] Placeholder text removed
- [ ] Title extraction working
- [ ] Word count calculated
- [ ] 404 handling in place
- [ ] Unit tests passing
- [ ] Ready for RA-T066

---

### RA-T066: Verify Session Validation

**Priority:** 🔴 CRITICAL (Security)  
**Effort:** 30 minutes  
**Priority:** 🔴 CRITICAL (Security)
**Effort:** 30 minutes
**Type:** Validation
**Type:** Validation
**Prerequisite:** RA-T065 (real loading implemented)
Confirm session validation enforces authorization checks on chapter access, preventing unauthorized requests from receiving chapter content.
**Priority:** 🔴 CRITICAL (Security)
**Effort:** 30 minutes
**Type:** Validation
**Prerequisite:** RA-T065 (real loading implemented)
   ```bash
| grep -A 30 "GET.*chapters" /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-chapter.ts | grep -i "session\|auth\|validate" |
```bash
```bash
```text
```text
**Prerequisite:** RA-T065 (real loading implemented)
   
```bash


     return response(401, { error: 'Unauthorized: no session' });
   }
   
   const sessionId = sessionCookie.split('=')[1];


```text
| if (!session || session.status !== 'active' || session.expiresAt < new Date()) { |
     return response(401, { error: 'Unauthorized: invalid or expired session' });
```text


```text
   ...
   ```text
   ```text
   ```text

```text
4. **Write contract tests for authorization:**
```text
   test('should return 401 for missing session cookie', async () => {
```text

| grep -A 5 "device._fingerprint\|fingerprint._check" /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-chapter.ts |
     });
     expect(response.statusCode).toBe(401);
```text
```typescript
   test('should return 401 for invalid session', async () => {
```text
```text
```text
```text
     expect(response.statusCode).toBe(401);
```typescript

   test('should return 200 for valid session', async () => {
     // Create valid session in mock
     const validSession = await createMockSession();
     const response = await handler({
       headers: { cookie: `reader-session=${validSession.id}` },
       pathParameters: { chapterId: 'ch-01-part-1' },


     expect(response.body).toContain('Chapter 1');
   });
   ```text
```text
```text
```text
```bash
```text
```text
- `netlify/lib/reader-access/session-service.ts` (validation helpers)

```text
- ✅ Session validation enforced before chapter delivery
```text
```text
```text
```text
- ✅ No timing-based vulnerabilities
```bash

```text
| - Unit: `npm run test:unit -- reader-chapter --grep "auth|401"` → 3+ tests pass |
```text
```text
- [ ] Session validation in place
```text
```text
- [ ] No authorization bypass possible
```text

```text
### RA-T067: Record Delivery E2E Journey

**Priority:** 🟠 HIGH (Requirement)  
**Effort:** 60 minutes  
**Priority:** 🟠 HIGH (Requirement)
**Effort:** 60 minutes
**Type:** E2E Test
**Type:** E2E Test
**Prerequisite:** RA-T065, RA-T066 (delivery working)
Create Playwright E2E test recording the full delivery journey: request → verify → access chapter → read real content.
**Priority:** 🟠 HIGH (Requirement)
**Effort:** 60 minutes
**Type:** E2E Test
**Prerequisite:** RA-T065, RA-T066 (delivery working)
   ```bash
   touch /home/user/ThisOneTimeOnAcidCom/e2e/reader-delivery.spec.ts
```bash
```text
```text
```text
**Prerequisite:** RA-T065, RA-T066 (delivery working)
```text
```text
```text


```text
     test('should block chapter access for unauthorized request', async ({ page, context }) => {
```text
   ```text
   ```text
```text
```text
```text

```text
```text
     await page.fill('input[type="email"]', 'reader@example.com');

```text
```text


```text
```typescript


```text
```text
     const data = await response.json();

```text
| expect(data.content).toMatch(/Chapter|Part|title/i); // Real content markers |
     expect(data.wordCount).toBeGreaterThan(100); // Real chapters > 100 words
     
     // Step 6: Navigate to chapter in UI


     // Step 7: Verify chapter renders
| await expect(page).toContainText(/Chapter 1|Part 1/); |



4. **Implement Scenario 2: Unauthorized Access Blocked**
   ```typescript

```typescript
```typescript
     
```text
```typescript
     expect(response.status()).toBe(401);

```text
     expect(data.content).toBeUndefined();

   ```text
   ```text
   ```text
   cd /home/user/ThisOneTimeOnAcidCom
```text
```text
```text
   ```text
```text
   ```text
```text
```text
- ✅ E2E test file created
```bash
   ```text
- ✅ Real chapter content verified in response
```text
```text
```text
```text
#### Testing
```text
```text
- Manual: Verify chapter content is real (not placeholder)
```text
#### Verification
```text
- [ ] 2 scenarios implemented
- [ ] Both passing
- [ ] Real content verified
- [ ] 401 blocking working
- [ ] Commit created
- [ ] Phase 8C COMPLETE ✅

---

## Phase 8D: Integration & Validation (Tasks RA-T068, RA-T069, RA-T070)

### RA-T068: Run Full Test Suite

**Priority:** 🟠 HIGH (Validation)  
**Effort:** 30 minutes  
**Priority:** 🟠 HIGH (Validation)
**Effort:** 30 minutes
**Type:** Validation
**Type:** Validation
**Prerequisite:** RA-T062, RA-T063, RA-T064, RA-T065, RA-T066, RA-T067
Execute complete test suite to verify all regressions fixed and no new failures introduced. Target: 1200+ tests passing, 0 skipped, 0 failed.
**Priority:** 🟠 HIGH (Validation)
**Effort:** 30 minutes
**Type:** Validation
**Prerequisite:** RA-T062, RA-T063, RA-T064, RA-T065, RA-T066, RA-T067
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
```bash
```text
**Effort:** 30 minutes
**Type:** Validation
**Prerequisite:** RA-T062, RA-T063, RA-T064, RA-T065, RA-T066, RA-T067
   echo $?  # Should be 0
```bash

3. **Check test counts**
   ```bash
| grep -E "passed|failed|skipped" test-results.log | tail -3 |
```text
```text
   ```text
   ```text
   - 0 skipped (or only pre-existing skips)
```text
```text
```text
```text
```bash
```text
   ```text
```text
```text
   ```text
```text
```text
```text
   - Check if failures are in Phase 8 code or pre-existing
```text
```text
```text
```text
```text
```text
```text
```text
```text
- ✅ `npm test` exit code: 0
```text
```text
```text
```text
- ✅ No new failures introduced

#### Testing
- Shell: `npm test` → exit 0
- Grep: Verify count of passed/failed
- Manual: Review test-results.log for surprises

#### Verification
- [ ] Full test suite passes
- [ ] 1200+ tests passing
- [ ] 0 failures
- [ ] 0 skipped (recovery)
- [ ] Ready for RA-T069

---

### RA-T069: Record Integration E2E Journey

**Priority:** 🟠 HIGH (Requirement)  
**Effort:** 45 minutes  
**Priority:** 🟠 HIGH (Requirement)
**Effort:** 45 minutes
**Type:** E2E Test
**Type:** E2E Test
**Prerequisite:** RA-T064, RA-T067 (recovery + delivery working)
Create Playwright E2E test recording the full integration journey: recovery + delivery + reading flow in one continuous test.
**Priority:** 🟠 HIGH (Requirement)
**Effort:** 45 minutes
**Type:** E2E Test
**Prerequisite:** RA-T064, RA-T067 (recovery + delivery working)
   ```bash
   touch /home/user/ThisOneTimeOnAcidCom/e2e/reader-integration.spec.ts
```text
```text
   ```text
   ```text
**Prerequisite:** RA-T064, RA-T067 (recovery + delivery working)
```text
```bash
     await page.fill('input[type="email"]', 'reader@example.com');
```text
```text
```text
```text
     // Phase 2: Navigate to chapter
```bash

```text
```text
```text
```text

     await page.waitForTimeout(1000);
```text
     // Phase 5: Return & Auto-Recover
     await page.goto('/the-book');

     





     await page.evaluate(() => window.scrollBy(0, 100));
| await expect(page).toContainText(/Chapter|content/i); |

   ```text
   ```text
   ```text
   npm run test:e2e -- e2e/reader-integration.spec.ts
```text
   ```text
```text
   for i in {1..3}; do npm run test:e2e -- e2e/reader-integration.spec.ts; done

```text
#### Files to Create
```text
```text
```text
```text
- ✅ Test covers full journey (recovery + delivery + read)
```bash
- ✅ No flakiness (passes 3 runs)
```text
```text
```text
```text
- Flakiness: Run 3x in succession
```text
```text
- [ ] Integration E2E test created
```text
- [ ] Test passing
```text
- [ ] Commit created
- [ ] Ready for RA-T070

---

### RA-T070: Final Readback & Completion

**Priority:** 🟠 HIGH (Gate Check)  
**Effort:** 30 minutes  
**Priority:** 🟠 HIGH (Gate Check)
**Effort:** 30 minutes
**Type:** Validation
**Type:** Validation
**Prerequisite:** RA-T068, RA-T069
Verify all Phase 8 completion gates satisfied, create readback document, and confirm production readiness.
**Priority:** 🟠 HIGH (Gate Check)
**Effort:** 30 minutes
**Type:** Validation
**Prerequisite:** RA-T068, RA-T069
   - [ ] Constitution IV amended (RA-T053)
   - [ ] Chapter bundling restricted (RA-T054)
   - [ ] Build validation passing (RA-T061)
**Priority:** 🟠 HIGH (Gate Check)
**Effort:** 30 minutes
**Type:** Validation
**Prerequisite:** RA-T068, RA-T069
   - [ ] Session validation verified (RA-T066)
   - [ ] Delivery E2E passing (RA-T067)
   - [ ] 1200+ tests passing (RA-T068)
   - [ ] Integration E2E passing (RA-T069)
   - [ ] Build validation passing (CI)
   - [ ] Drift detection passing (CI)
   - [ ] All CI checks passing
   - [ ] All work committed

2. **Create readback summary**
   ```bash
   cat > .github/specs/005-reader-access/phase-8-readback.md << 'EOF'
```bash
```text
   **Date:** 2026-12-03
   **Status:** Complete

   **Commit:** <latest commit hash>
```bash
   ## Completion Gates
   



| Chapter bundling restricted | BOOK_SOURCE_DIRECTORIES = [] | ✅ |

```bash

```text
```text
| Recovery tests | 8/8 passing | ✅ |

```text

```text
```text


| Session validation | 401 on unauthorized | ✅ |


| Delivery E2E | e2e/reader-delivery.spec.ts passing | ✅ |

| Full test suite | 1200+ passing, 0 failed | ✅ |






| Build CI | Passing | ✅ |

| All commits | Cleaned up | ✅ |
















   ## Regressions Fixed

   1. ✅ Constitution IV alignment
   2. ✅ Chapter bundling security
   3. ✅ Recovery functionality restoration
   4. ✅ Protected chapter delivery (real content)

   ## Recommendation

   **Phase 8 COMPLETE** — Ready for production deployment.

   All 4 regressions fixed. Reader access feature is production-ready.
   Ready for PR review and merge.
   EOF
```text
3. **Update CHANGELOG.md**
```text
   # Add to CHANGELOG.md under ## [Unreleased] ### Added
   echo "- **Specification 005 Phase 8: Remediation & Delivery Completion** ..."
```text
4. **Commit all Phase 8 work**
```text
   git add -A
   git commit -m "Phase 8: Completion gates verified, production ready"
```text
5. **Verify all commits**
```text
| git log --oneline | head -10 |
   # Should show all Phase 8 commits (RA-T053 through RA-T070)
```text
#### Files to Create/Modify
- `.github/specs/005-reader-access/phase-8-readback.md` (new)
- `CHANGELOG.md` (Phase 8 completion entry)

#### Acceptance Criteria
- ✅ All 15 completion gates verified
- ✅ Readback document created
- ✅ CHANGELOG.md updated
- ✅ All work committed
- ✅ Ready for PR review and merge

#### Testing
- Manual: Verify all gates via grep, file inspection
- CI/CD: Confirm all checks passing on GitHub

#### Verification
- [ ] All 15 gates verified
- [ ] Readback document created
- [ ] CHANGELOG updated
- [ ] All commits clean
- [ ] **PHASE 8 COMPLETE** ✅

---

## Summary

**Total Tasks:** 12 (RA-T053 through RA-T070 + RA-T061)
**Total Effort:** 6-10 hours
**Phases:** 4 (8A, 8B, 8C, 8D)
**Regressions Fixed:** 4
**E2E Journeys:** 3 (recovery, delivery, integration)
**Completion Gates:** 15

---

**Next Step:** Assign tasks and begin Phase 8A with RA-T053 (Constitution amendment).

