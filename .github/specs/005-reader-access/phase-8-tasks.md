# Specification 005 — Phase 8: Actionable Task List

**Version:** 1.0.0  
**Status:** Ready for Assignment  
**Date:** 2026-12-03  
**Branch:** `feat/spec-005-phase-8-remediation`  
**Plan Reference:** `phase-8-plan.md`

---

## Phase 8A: Governance & Security (Tasks RA-T053, RA-T054, RA-T061)

### RA-T053: Amend Constitution IV for src/content/ Canonical Location

**Priority:** 🔴 CRITICAL (Governance Violation)  
**Effort:** 30 minutes  
**Type:** Documentation  
**Prerequisite:** None  
**Blocks:** None (runs independently)

#### Objective
Update Constitution v1.0.1 Principle IV to reflect `src/content/` as canonical editorial content location, resolving governance misalignment identified in Phase 7 readback.

#### What to Do

1. **Open `.specify/memory/constitution.md`**
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
   cat .specify/memory/constitution.md | grep -A 5 "Principle IV"
   ```

2. **Locate current Principle IV text** (should reference `content/` or be outdated)

3. **Replace with:**
   ```
   **Principle IV: Editorial Content Location**
   
   Editorial content (characters, narratives, metadata, book assets) is maintained 
   in `src/content/` as the canonical source of truth. This aligns with the unified 
   source structure established in PR #608. The structure is:
   
   - `src/content/book/` — Protected book content (chapters 1-4)
   - `src/content/journal/` — Journal entries
   - `src/content/meta.json` — Metadata
   
   Amendment: 2026-12-03 (Phase 8) | Evidence: PR #608
   ```

4. **Verify Constitution amendment procedure** (should follow Constitution v1.0.0 rules)

5. **Commit with clear message**

#### Files to Modify
- `.specify/memory/constitution.md` (Principle IV section)

#### Acceptance Criteria
- ✅ Constitution IV text updated with `src/content/` as canonical
- ✅ PR #608 cited as evidence
- ✅ Amendment date and procedure recorded
- ✅ File committed to git
- ✅ Commit message references RA-T053

#### Testing
- Manual: `grep -A 10 "Principle IV" .specify/memory/constitution.md` → shows src/content/
- Manual: Verify text is clear and unambiguous

#### Verification
- [ ] Constitution IV updated
- [ ] Amendment procedure followed
- [ ] Commit created
- [ ] Ready for RA-T054

---

### RA-T054: Restrict Chapter Bundling (BOOK_SOURCE_DIRECTORIES = [])

**Priority:** 🔴 CRITICAL (Security)  
**Effort:** 30 minutes  
**Type:** Code Change  
**Prerequisite:** RA-T053 (governance complete)  
**Blocks:** RA-T061 (build validation)

#### Objective
Prevent protected chapters from being bundled in the public client bundle by restricting `BOOK_SOURCE_DIRECTORIES` to empty, until server-side chapter delivery (RA-T035/T037) is confirmed ready.

#### What to Do

1. **Open `src/app/utils/bookContentSource.ts`**
   ```bash
   cat /home/user/ThisOneTimeOnAcidCom/src/app/utils/bookContentSource.ts | grep -A 5 "BOOK_SOURCE_DIRECTORIES"
   ```

2. **Locate current value** (likely contains chapter paths)

3. **Replace with:**
   ```typescript
   /**
    * Temporarily empty to prevent protected chapters from bundling.
    * 
    * Restriction reason: Protected chapters (ch-01-04) must not be included
    * in the public client bundle. Chapter access is enforced server-side via
    * /api/reader/chapters/{chapterId} with session validation.
    * 
    * Unblock condition: When RA-T035 (server chapter function) and RA-T037
    * (E2E chapter delivery) are confirmed working, restore chapter paths here.
    * 
    * See RA-T054 in Phase 8 plan for reversal process.
    */
   export const BOOK_SOURCE_DIRECTORIES = [];
   ```

4. **Verify no other chapter loading paths** (grep for hardcoded chapter refs)
   ```bash
   grep -r "ch-0[1-4]" src/app/utils/ src/app/pages/ || echo "No hardcoded chapters found"
   ```

5. **Run build to verify** (see RA-T061)

#### Files to Modify
- `src/app/utils/bookContentSource.ts` (set `BOOK_SOURCE_DIRECTORIES = []`)
- Optionally: `src/app/utils/bookContentLoader.ts` (verify no hardcoding)

#### Acceptance Criteria
- ✅ `BOOK_SOURCE_DIRECTORIES = []` in source
- ✅ Comment explains restriction and unblock condition
- ✅ No other chapter loading paths exist
- ✅ File committed to git
- ✅ Commit message references RA-T054

#### Testing
- Manual: `grep "BOOK_SOURCE_DIRECTORIES = " src/app/utils/bookContentSource.ts` → empty array
- Manual: `grep -r "ch-0[1-4]" src/app/` → no hardcoded chapters
- Manual: Run build (see RA-T061)

#### Verification
- [ ] BOOK_SOURCE_DIRECTORIES set to []
- [ ] Comment explains restriction
- [ ] No hardcoded chapter paths
- [ ] Commit created
- [ ] Ready for RA-T061

---

### RA-T061: Verify Build & Document Restriction

**Priority:** 🟠 HIGH (Validation)  
**Effort:** 15 minutes  
**Type:** Validation  
**Prerequisite:** RA-T053, RA-T054  
**Blocks:** None (gates exit of Phase 8A)

#### Objective
Confirm build completes cleanly without chapter bundles and document the temporary restriction in code comments and Phase 8 tasks.md.

#### What to Do

1. **Clean build**
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
   npm run build
   ```
   Expected: Build succeeds, no chapter assets warnings

2. **Verify no chapter bundles in dist/**
   ```bash
   find dist -name "*ch-0*" -o -name "*chapter*" | wc -l
   # Should return 0
   ```

3. **Verify no chapter assets**
   ```bash
   du -sh dist/assets | grep -i chapter || echo "No chapter assets found"
   ```

4. **Check build output for warnings**
   ```bash
   npm run build 2>&1 | grep -i "chapter\|bundle" || echo "No chapter bundle warnings"
   ```

5. **Document in Phase 8 tasks.md** (this file):
   - Add completion note under Phase 8A section
   - Note build timestamp and verification results

#### Files to Verify
- `dist/` (no chapter assets)
- Build output (no warnings)

#### Acceptance Criteria
- ✅ Build succeeds (`npm run build` exit code 0)
- ✅ No chapter assets in `dist/` folder
- ✅ No chapter bundle warnings in output
- ✅ Drift detection passes (manual check in GitHub)
- ✅ CI checks pass (build validation in GitHub)

#### Testing
- Build: `npm run build` → exit code 0
- Verification: `find dist -name "*ch-0*" | wc -l` → 0
- CI/CD: GitHub checks pass

#### Verification
- [ ] Build succeeds
- [ ] No chapter assets in dist/
- [ ] No warnings in output
- [ ] CI checks passing
- [ ] Phase 8A COMPLETE ✅

---

## Phase 8B: Recovery Restoration (Tasks RA-T062, RA-T063, RA-T064)

### RA-T062: Reinstate Recovery Storage in reader-verify.ts

**Priority:** 🔴 CRITICAL (Regression Fix)  
**Effort:** 45 minutes  
**Type:** Code Implementation  
**Prerequisite:** RA-T061 (Phase 8A complete)  
**Blocks:** RA-T063, RA-T064

#### Objective
Restore `storeRecoveryAttempt()` calls in `netlify/functions/reader-verify.ts` to reinstate recovery persistence, fixing regression introduced in PR #653.

#### What to Do

1. **Examine current reader-verify.ts flow**
   ```bash
   cat /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-verify.ts | head -100
   ```

2. **Locate successful verification section** (where code is consumed and verified)

3. **Find where recovery should be stored** (after session creation, before response)

4. **Add storeRecoveryAttempt call:**
   ```typescript
   // After successful code verification and session creation
   
   // Store recovery attempt for session recovery window
   const recoveryWindowExpiry = new Date(Date.now() + 4 * 60 * 60 * 1000); // 4 hours
   
   await storeRecoveryAttempt({
     email: normalizeEmail(email),
     deviceFingerprint,
     codeConsumedAt: new Date(),
     recoveryWindowExpiry,
     status: 'initiated',
     sessionId: session.sessionId,
   });
   ```

5. **Verify imports** (check that `storeRecoveryAttempt` is imported from store.ts)
   ```bash
   grep "storeRecoveryAttempt" /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-verify.ts
   # If missing, add import
   ```

6. **Check for error handling**
   ```typescript
   try {
     await storeRecoveryAttempt(...);
   } catch (error) {
     // Log but don't fail verification — recovery is best-effort
     console.warn('[Recovery] Failed to store recovery attempt:', error);
   }
   ```

7. **Run unit tests locally** (see RA-T063 for test validation)

#### Files to Modify
- `netlify/functions/reader-verify.ts` (restore storeRecoveryAttempt call)
- Possibly: `netlify/lib/reader-access/store.ts` (verify storeRecoveryAttempt exists)

#### Acceptance Criteria
- ✅ `storeRecoveryAttempt()` called on successful code verification
- ✅ Function signature matches Phase 6 recovery design
- ✅ 4-hour TTL set correctly (`4 * 60 * 60 * 1000` ms)
- ✅ Email normalized before storage
- ✅ Device fingerprint included
- ✅ Error handling for storage failures (don't fail verification)
- ✅ Commit message references RA-T062

#### Testing
- Local: `npm run test:unit -- reader-verify` → recovery storage tests pass
- Local: Verify mock Blobs storage captures recovery data

#### Verification
- [ ] storeRecoveryAttempt call restored
- [ ] 4-hour window set correctly
- [ ] Error handling in place
- [ ] Unit tests passing
- [ ] Ready for RA-T063

---

### RA-T063: Re-enable Recovery Contract Tests

**Priority:** 🟠 HIGH (Test Coverage)  
**Effort:** 30 minutes  
**Type:** Test Restoration  
**Prerequisite:** RA-T062 (recovery storage restored)  
**Blocks:** RA-T064

#### Objective
Remove `.skip` from recovery contract tests that were disabled in PR #653, re-enabling full recovery test coverage (8 tests).

#### What to Do

1. **Find skipped recovery tests**
   ```bash
   grep -rn "\.skip\|test.skip" /home/user/ThisOneTimeOnAcidCom/netlify/__tests__/ | grep -i recovery
   ```

2. **For each skipped test, remove `.skip`**
   
   Example: Change this:
   ```typescript
   test.skip('should store recovery attempt on code consumption', async () => {
   ```
   
   To this:
   ```typescript
   test('should store recovery attempt on code consumption', async () => {
   ```

3. **Verify test file structure** (8 recovery tests should exist)
   ```bash
   grep -c "test('.*recovery" /home/user/ThisOneTimeOnAcidCom/netlify/__tests__/reader-verify.test.ts
   # Should return 8 (or similar number per Phase 6 spec)
   ```

4. **Run recovery tests only**
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
   npm run test:unit -- reader-verify -- --grep "recovery"
   ```
   Expected: 8/8 passing

5. **Run full reader-access test suite**
   ```bash
   npm run test:unit -- reader-access
   ```
   Expected: All pass, 0 skipped

#### Files to Modify
- `netlify/__tests__/reader-verify.test.ts` (remove `.skip` from recovery tests)
- Any other recovery test files

#### Acceptance Criteria
- ✅ All 8 recovery tests re-enabled (no `.skip`)
- ✅ All 8 tests passing
- ✅ No new test failures
- ✅ Recovery test coverage matches Phase 6 spec
- ✅ Commit message references RA-T063

#### Testing
- Vitest: `npm run test:unit -- reader-verify --grep recovery` → 8 tests pass
- Vitest: `npm run test:unit -- reader-access` → all pass, 0 skipped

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
**Type:** E2E Test  
**Prerequisite:** RA-T062, RA-T063 (recovery working)  
**Blocks:** RA-T068 (integration)

#### Objective
Create Playwright E2E test recording the full recovery journey: request code → verify → close browser → auto-recovery within 4-hour window.

#### What to Do

1. **Create new Playwright E2E test file**
   ```bash
   touch /home/user/ThisOneTimeOnAcidCom/e2e/reader-recovery.spec.ts
   ```

2. **Write test structure**
   ```typescript
   import { test, expect } from '@playwright/test';
   
   test.describe('Reader Recovery: Browser Close & Auto-Recovery', () => {
     
     test('should auto-recover session within 4-hour window', async ({ page }) => {
       // Test implementation here
     });
     
     test('should require re-verification after 4-hour window expiry', async ({ page }) => {
       // Test implementation here
     });
   });
   ```

3. **Implement Scenario 1: Auto-Recovery Within 4 Hours**
   ```typescript
   test('should auto-recover session within 4-hour window', async ({ page }) => {
     // Step 1: Navigate to reader flow
     await page.goto('/the-book');
     
     // Step 2: Request code
     await page.fill('input[type="email"]', 'test@example.com');
     await page.click('button:has-text("Send code")');
     await expect(page).toContainText('Code sent');
     
     // Step 3: Verify code (assume code is 123456 in test env)
     await page.fill('input[type="text"]', '123456');
     await page.click('button:has-text("Verify")');
     
     // Step 4: Confirm session created (verify Set-Cookie or session indicator)
     await expect(page).toContainText('Chapter 1');
     
     // Step 5: Close browser/clear storage (simulate browser close)
     await page.context().clearCookies(); // or use Playwright time control
     
     // Step 6: Wait 1 second (within 4-hour window)
     await page.waitForTimeout(1000);
     
     // Step 7: Revisit reader
     await page.goto('/the-book');
     
     // Step 8: Confirm session recovered (no re-verify prompt)
     await expect(page).toContainText('Chapter 1');
     await expect(page).not.toContainText('Send code'); // Verify input not shown
     
     // Step 9: Access chapter
     await page.click('a:has-text("Chapter 1")');
     await expect(page).toContainText(/Chapter 1|Part 1/);
   });
   ```

4. **Implement Scenario 2: Recovery Expiry After 4 Hours**
   ```typescript
   test('should require re-verification after 4-hour window expiry', async ({ page }) => {
     // Steps 1-4: Same as above (request, verify, session created)
     
     // Step 5: Mock time advance 5 hours (past 4-hour window)
     // Using Playwright's clock control if available
     // or mock in test environment
     
     // Step 6: Revisit reader
     await page.goto('/the-book');
     
     // Step 7: Confirm recovery expired (verify input re-appears)
     await expect(page).toContainText('Send code');
     await expect(page).not.toContainText('Chapter 1'); // No auto-recovery
   });
   ```

5. **Run E2E tests**
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
   npm run test:e2e -- e2e/reader-recovery.spec.ts
   ```
   Expected: 2 tests passing

6. **Run 3x to verify no flakiness**
   ```bash
   for i in {1..3}; do npm run test:e2e -- e2e/reader-recovery.spec.ts; done
   ```

#### Files to Create
- `e2e/reader-recovery.spec.ts` (new Playwright E2E test)

#### Acceptance Criteria
- ✅ E2E test file created
- ✅ Scenario 1 (auto-recovery) passing
- ✅ Scenario 2 (recovery expiry) passing
- ✅ No hard-coded sleeps (use Playwright time control or mock)
- ✅ No flakiness (passes 3 consecutive runs)
- ✅ Clear test naming and comments
- ✅ Commit message references RA-T064

#### Testing
- Playwright: `npm run test:e2e -- reader-recovery.spec.ts` → 2 tests pass
- Flakiness: Run 3x in succession
- Manual: Verify test logic matches recovery design

#### Verification
- [ ] E2E test file created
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
**Type:** Code Implementation  
**Prerequisite:** RA-T061 (bundling restricted)  
**Blocks:** RA-T066, RA-T067

#### Objective
Modify `/api/reader/chapters/{chapterId}` endpoint to serve real chapter content from `netlify/functions/protected-content/` instead of placeholder text.

#### What to Do

1. **Examine chapter directory structure**
   ```bash
   ls -la /home/user/ThisOneTimeOnAcidCom/netlify/functions/protected-content/
   # Should show ch-01-part-1/, ch-02-part-1/, etc.
   ```

2. **Check chapter file format**
   ```bash
   cat /home/user/ThisOneTimeOnAcidCom/netlify/functions/protected-content/ch-01-part-1/index.md | head -20
   # Verify markdown format and structure
   ```

3. **Open `netlify/functions/reader-chapter.ts`**
   ```bash
   cat /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-chapter.ts | grep -A 20 "GET.*chapters"
   ```

4. **Locate placeholder text** (search for "placeholder" or hardcoded "lorem ipsum")

5. **Replace placeholder with real loading:**
   ```typescript
   // Inside GET /api/reader/chapters/{chapterId}
   
   // Load real chapter from protected-content
   const functionDir = process.env.NETLIFY_FUNCTIONS_DIR || './netlify/functions';
   const chapterPath = `${functionDir}/protected-content/${chapterId}/index.md`;
   
   try {
     const chapterContent = await readFile(chapterPath, 'utf8');
     
     // Extract title from markdown (first # heading)
     const titleMatch = chapterContent.match(/^#\s+(.+)$/m);
     const title = titleMatch ? titleMatch[1] : chapterId;
     
     // Convert markdown to HTML (use marked library)
     const marked = require('marked');
     const html = marked.parse(chapterContent);
     
     // Calculate word count
     const wordCount = chapterContent.split(/\s+/).length;
     
     return response(200, {
       chapterId,
       title,
       content: html,
       format: 'html',
       wordCount,
     });
   } catch (error) {
     // Chapter not found or read error
     console.error(`[Chapter] Failed to load ${chapterId}:`, error);
     return response(404, {
       error: 'Chapter not found',
       chapterId,
     });
   }
   ```

6. **Verify imports**
   ```bash
   grep "readFile\|marked" /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-chapter.ts
   # Add imports if missing
   ```

7. **Test locally with mock chapter data**
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
   npm run test:unit -- reader-chapter
   ```

#### Files to Modify
- `netlify/functions/reader-chapter.ts` (replace placeholder with real loading)
- Possibly: `netlify/lib/chapter-loader.ts` (helper functions if needed)

#### Acceptance Criteria
- ✅ Chapter endpoint loads from `protected-content/{chapterId}/`
- ✅ Markdown converted to HTML (or served as markdown, per design)
- ✅ Title extracted from markdown
- ✅ Word count calculated
- ✅ No placeholder text in response
- ✅ 404 returned for missing chapters
- ✅ Commit message references RA-T065

#### Testing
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
**Type:** Validation  
**Prerequisite:** RA-T065 (real loading implemented)  
**Blocks:** RA-T067

#### Objective
Confirm session validation enforces authorization checks on chapter access, preventing unauthorized requests from receiving chapter content.

#### What to Do

1. **Review session validation logic in reader-chapter.ts**
   ```bash
   grep -A 30 "GET.*chapters" /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-chapter.ts | grep -i "session\|auth\|validate"
   ```

2. **Verify validation flow:**
   ```typescript
   // At start of GET /api/reader/chapters/{chapterId}
   
   // Extract session from HttpOnly cookie
   const sessionCookie = req.headers.cookie?.split('; ').find(c => c.startsWith('reader-session='));
   if (!sessionCookie) {
     return response(401, { error: 'Unauthorized: no session' });
   }
   
   const sessionId = sessionCookie.split('=')[1];
   
   // Validate session
   const session = await validateSession(sessionId, deviceFingerprint);
   if (!session || session.status !== 'active' || session.expiresAt < new Date()) {
     return response(401, { error: 'Unauthorized: invalid or expired session' });
   }
   
   // Proceed to chapter loading
   const chapterContent = await loadChapter(chapterId);
   ...
   ```

3. **Verify device fingerprint check**
   ```bash
   grep -A 5 "device.*fingerprint\|fingerprint.*check" /home/user/ThisOneTimeOnAcidCom/netlify/functions/reader-chapter.ts
   ```

4. **Write contract tests for authorization:**
   ```typescript
   test('should return 401 for missing session cookie', async () => {
     const response = await handler({
       headers: {},
       pathParameters: { chapterId: 'ch-01-part-1' },
     });
     expect(response.statusCode).toBe(401);
   });
   
   test('should return 401 for invalid session', async () => {
     const response = await handler({
       headers: { cookie: 'reader-session=invalid-token' },
       pathParameters: { chapterId: 'ch-01-part-1' },
     });
     expect(response.statusCode).toBe(401);
   });
   
   test('should return 200 for valid session', async () => {
     // Create valid session in mock
     const validSession = await createMockSession();
     const response = await handler({
       headers: { cookie: `reader-session=${validSession.id}` },
       pathParameters: { chapterId: 'ch-01-part-1' },
     });
     expect(response.statusCode).toBe(200);
     expect(response.body).toContain('Chapter 1');
   });
   ```

5. **Run contract tests**
   ```bash
   npm run test:unit -- reader-chapter
   ```

#### Files to Verify
- `netlify/functions/reader-chapter.ts` (session validation)
- `netlify/lib/reader-access/session-service.ts` (validation helpers)

#### Acceptance Criteria
- ✅ Session validation enforced before chapter delivery
- ✅ Missing session returns 401
- ✅ Invalid/expired session returns 401
- ✅ Valid session returns chapter (200)
- ✅ Device fingerprint check active
- ✅ No timing-based vulnerabilities
- ✅ Contract tests verify authorization

#### Testing
- Unit: `npm run test:unit -- reader-chapter --grep "auth|401"` → 3+ tests pass

#### Verification
- [ ] Session validation in place
- [ ] 401 tests passing
- [ ] 200 test for valid session passing
- [ ] No authorization bypass possible
- [ ] Ready for RA-T067

---

### RA-T067: Record Delivery E2E Journey

**Priority:** 🟠 HIGH (Requirement)  
**Effort:** 60 minutes  
**Type:** E2E Test  
**Prerequisite:** RA-T065, RA-T066 (delivery working)  
**Blocks:** RA-T068 (integration)

#### Objective
Create Playwright E2E test recording the full delivery journey: request → verify → access chapter → read real content.

#### What to Do

1. **Create new Playwright E2E test file**
   ```bash
   touch /home/user/ThisOneTimeOnAcidCom/e2e/reader-delivery.spec.ts
   ```

2. **Write test structure**
   ```typescript
   import { test, expect } from '@playwright/test';
   
   test.describe('Reader Delivery: Request → Access → Read', () => {
     
     test('should deliver real chapter content to authorized reader', async ({ page }) => {
       // Test implementation here
     });
     
     test('should block chapter access for unauthorized request', async ({ page, context }) => {
       // Test implementation here
     });
   });
   ```

3. **Implement Scenario 1: Authorized Access**
   ```typescript
   test('should deliver real chapter content to authorized reader', async ({ page }) => {
     // Step 1: Navigate to reader
     await page.goto('/the-book');
     
     // Step 2: Request code
     await page.fill('input[type="email"]', 'reader@example.com');
     await page.click('button:has-text("Send code")');
     await expect(page).toContainText('Code sent');
     
     // Step 3: Verify code
     await page.fill('input[type="text"]', '123456');
     await page.click('button:has-text("Verify")');
     await expect(page).toContainText('Chapter 1');
     
     // Step 4: Access chapter via API (or UI)
     const response = await page.request.get('/api/reader/chapters/ch-01-part-1', {
       headers: { cookie: await page.context().cookies() },
     });
     
     // Step 5: Verify response includes real content (not placeholder)
     const data = await response.json();
     expect(response.status()).toBe(200);
     expect(data.content).toBeTruthy();
     expect(data.content).not.toContain('placeholder');
     expect(data.content).toMatch(/Chapter|Part|title/i); // Real content markers
     expect(data.wordCount).toBeGreaterThan(100); // Real chapters > 100 words
     
     // Step 6: Navigate to chapter in UI
     await page.click('a:has-text("Chapter 1")');
     
     // Step 7: Verify chapter renders
     await expect(page).toContainText(/Chapter 1|Part 1/);
   });
   ```

4. **Implement Scenario 2: Unauthorized Access Blocked**
   ```typescript
   test('should block chapter access for unauthorized request', async ({ page, context }) => {
     // Clear all cookies (no session)
     await context.clearCookies();
     
     // Step 1: Try to access chapter without session
     const response = await page.request.get('/api/reader/chapters/ch-01-part-1');
     
     // Step 2: Verify 401 response
     expect(response.status()).toBe(401);
     
     // Step 3: Verify no content delivered
     const data = await response.json();
     expect(data.error).toBeTruthy();
     expect(data.content).toBeUndefined();
   });
   ```

5. **Run E2E tests**
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
   npm run test:e2e -- e2e/reader-delivery.spec.ts
   ```

6. **Verify no flakiness** (run 3x)
   ```bash
   for i in {1..3}; do npm run test:e2e -- e2e/reader-delivery.spec.ts; done
   ```

#### Files to Create
- `e2e/reader-delivery.spec.ts` (new Playwright E2E test)

#### Acceptance Criteria
- ✅ E2E test file created
- ✅ Scenario 1 (authorized access) passing
- ✅ Scenario 2 (unauthorized blocked) passing
- ✅ Real chapter content verified in response
- ✅ No flakiness (passes 3 runs)
- ✅ Clear test naming
- ✅ Commit message references RA-T067

#### Testing
- Playwright: `npm run test:e2e -- reader-delivery.spec.ts` → 2 tests pass
- Flakiness: Run 3x in succession
- Manual: Verify chapter content is real (not placeholder)

#### Verification
- [ ] E2E test file created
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
**Type:** Validation  
**Prerequisite:** RA-T062, RA-T063, RA-T064, RA-T065, RA-T066, RA-T067  
**Blocks:** RA-T069

#### Objective
Execute complete test suite to verify all regressions fixed and no new failures introduced. Target: 1200+ tests passing, 0 skipped, 0 failed.

#### What to Do

1. **Run full test suite**
   ```bash
   cd /home/user/ThisOneTimeOnAcidCom
   npm test 2>&1 | tee test-results.log
   ```

2. **Verify exit code**
   ```bash
   echo $?  # Should be 0
   ```

3. **Check test counts**
   ```bash
   grep -E "passed|failed|skipped" test-results.log | tail -3
   ```
   Expected:
   - 1200+ passed
   - 0 failed
   - 0 skipped (or only pre-existing skips)

4. **Specifically check reader-access tests**
   ```bash
   npm run test:unit -- reader-access 2>&1 | grep -E "passed|failed|skipped"
   ```

5. **Specifically check recovery tests**
   ```bash
   npm run test:unit -- reader-access --grep "recovery" 2>&1 | grep -E "passed|failed"
   ```
   Expected: 8/8 passing

6. **If failures, debug immediately**
   - Check if failures are in Phase 8 code or pre-existing
   - Run individual test: `npm run test:unit -- <file>` to isolate
   - Review error output for missing imports, assertion issues, etc.

7. **Document results** (reference in RA-T070 readback)

#### Files to Verify
- All test files pass

#### Acceptance Criteria
- ✅ `npm test` exit code: 0
- ✅ 1200+ tests passing
- ✅ 0 test failures
- ✅ 0 recovery tests skipped
- ✅ All reader-access tests passing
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
**Type:** E2E Test  
**Prerequisite:** RA-T064, RA-T067 (recovery + delivery working)  
**Blocks:** RA-T070

#### Objective
Create Playwright E2E test recording the full integration journey: recovery + delivery + reading flow in one continuous test.

#### What to Do

1. **Create new Playwright E2E test file**
   ```bash
   touch /home/user/ThisOneTimeOnAcidCom/e2e/reader-integration.spec.ts
   ```

2. **Combine recovery + delivery scenarios:**
   ```typescript
   test('should complete full journey: recovery → access → read', async ({ page }) => {
     // Phase 1: Request & Verify
     await page.goto('/the-book');
     await page.fill('input[type="email"]', 'reader@example.com');
     await page.click('button:has-text("Send code")');
     await page.fill('input[type="text"]', '123456');
     await page.click('button:has-text("Verify")');
     
     // Phase 2: Navigate to chapter
     await page.goto('/the-book/chapter/1');
     await expect(page).toContainText('Chapter 1');
     
     // Phase 3: Close browser (simulate by clearing storage)
     await page.context().clearCookies();
     
     // Phase 4: Wait within recovery window (1 second)
     await page.waitForTimeout(1000);
     
     // Phase 5: Return & Auto-Recover
     await page.goto('/the-book');
     await expect(page).toContainText('Chapter 1'); // No re-verify prompt
     
     // Phase 6: Access same chapter again
     await page.click('a:has-text("Chapter 1")');
     await expect(page).toContainText(/Chapter 1|Part 1/);
     
     // Phase 7: Scroll & read (verify rendering)
     await page.evaluate(() => window.scrollBy(0, 100));
     await expect(page).toContainText(/Chapter|content/i);
   });
   ```

3. **Run integration test**
   ```bash
   npm run test:e2e -- e2e/reader-integration.spec.ts
   ```

4. **Run 3x for flakiness**
   ```bash
   for i in {1..3}; do npm run test:e2e -- e2e/reader-integration.spec.ts; done
   ```

#### Files to Create
- `e2e/reader-integration.spec.ts` (new Playwright E2E test)

#### Acceptance Criteria
- ✅ Integration E2E test created
- ✅ Test covers full journey (recovery + delivery + read)
- ✅ Test passing
- ✅ No flakiness (passes 3 runs)
- ✅ Commit message references RA-T069

#### Testing
- Playwright: `npm run test:e2e -- reader-integration.spec.ts` → 1 test pass
- Flakiness: Run 3x in succession

#### Verification
- [ ] Integration E2E test created
- [ ] Full journey covered
- [ ] Test passing
- [ ] No flakiness
- [ ] Commit created
- [ ] Ready for RA-T070

---

### RA-T070: Final Readback & Completion

**Priority:** 🟠 HIGH (Gate Check)  
**Effort:** 30 minutes  
**Type:** Validation  
**Prerequisite:** RA-T068, RA-T069  
**Blocks:** None (Phase 8 complete)

#### Objective
Verify all Phase 8 completion gates satisfied, create readback document, and confirm production readiness.

#### What to Do

1. **Verify all 15 completion gates**
   - [ ] Constitution IV amended (RA-T053)
   - [ ] Chapter bundling restricted (RA-T054)
   - [ ] Build validation passing (RA-T061)
   - [ ] Recovery storage restored (RA-T062)
   - [ ] 8 recovery tests re-enabled (RA-T063)
   - [ ] Recovery E2E passing (RA-T064)
   - [ ] Real chapter loading (RA-T065)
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
   # Phase 8 Readback: Remediation & Delivery Completion
   
   **Date:** 2026-12-03
   **Status:** Complete
   **Branch:** feat/spec-005-phase-8-remediation
   **Commit:** <latest commit hash>
   
   ## Completion Gates
   
   | Gate | Evidence | Status |
   |------|----------|--------|
   | Constitution IV amended | .specify/memory/constitution.md | ✅ |
   | Chapter bundling restricted | BOOK_SOURCE_DIRECTORIES = [] | ✅ |
   | Build validation | npm run build | ✅ |
   | Recovery storage | storeRecoveryAttempt() in reader-verify.ts | ✅ |
   | Recovery tests | 8/8 passing | ✅ |
   | Recovery E2E | e2e/reader-recovery.spec.ts passing | ✅ |
   | Chapter loading | Real content in /api/reader/chapters/{id} | ✅ |
   | Session validation | 401 on unauthorized | ✅ |
   | Delivery E2E | e2e/reader-delivery.spec.ts passing | ✅ |
   | Full test suite | 1200+ passing, 0 failed | ✅ |
   | Integration E2E | e2e/reader-integration.spec.ts passing | ✅ |
   | Build CI | Passing | ✅ |
   | Drift detection | Passing | ✅ |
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
   ```

3. **Update CHANGELOG.md**
   ```bash
   # Add to CHANGELOG.md under ## [Unreleased] ### Added
   echo "- **Specification 005 Phase 8: Remediation & Delivery Completion** ..."
   ```

4. **Commit all Phase 8 work**
   ```bash
   git add -A
   git commit -m "Phase 8: Completion gates verified, production ready"
   ```

5. **Verify all commits**
   ```bash
   git log --oneline | head -10
   # Should show all Phase 8 commits (RA-T053 through RA-T070)
   ```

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

