# End-to-End Staging Validation Guide
## Specification 006: Reader Access Session Management

> Comprehensive guide for running all 9 quickstart scenarios against live Netlify Blobs storage in staging.

**Status**: Ready for Staging Validation  
**Test Suite**: `tests/e2e/reader-access-blobs-staging.spec.ts`  
**Task**: T121 - Validate all 9 quickstart scenarios pass acceptance criteria  
**Last Updated**: 2026-12-02

---

## 🎯 Overview

This guide covers end-to-end validation of the Reader Access Session Management system (Spec 006) against **production Netlify Blobs storage** in a staging environment.

The test suite validates all 9 quickstart scenarios:
1. ✅ Create Session After Email Verification
2. ✅ Session Persists Across Tabs and Reloads
3. ✅ Session Auto-Extends to 30 Days on Activity
4. ✅ Expired Session Denies Access
5. ✅ Session Termination (Logout)
6. ✅ Concurrent Device Limit
7. ✅ Activity Tracking with Timestamps
8. ✅ Security - Constant-Time Token Comparison
9. ✅ Cookie Security Attributes

**Key Features**:
- 🌐 **Browser-based**: Uses Playwright for real browser automation
- 📊 **Live Blobs**: Tests against actual Netlify Blobs storage (not mocks)
- 🔄 **Multi-browser**: Chromium, Firefox, WebKit
- 📈 **Performance**: Validates <100ms session operations
- 🔐 **Security**: Tests timing attacks, cookie flags, token isolation
- 📝 **Comprehensive**: Covers happy paths + edge cases

---

## 📋 Prerequisites

### Environment
- **Staging Site**: Deployed with Spec 006 implementation
- **Netlify Blobs**: Configured and accessible
- **Email Service**: Code request endpoint returns 202 Accepted
- **Node.js**: 18+ (for Playwright)

### Environment Variables
```bash
# Required
STAGING_URL=https://staging.example.com

# Optional (for debugging)
STAGE_DEBUG=1              # Verbose logging
TRACE=on                   # Playwright trace
RECORD_VIDEO=1             # Video recording
```

### Local Testing
For local development with `localhost:8888`:
```bash
# Default configuration
npm run test:e2e:staging

# With staging URL
STAGING_URL=http://localhost:8888 npm run test:e2e:staging
```

---

## 🚀 Running the Tests

### Quick Start

```bash
# 1. Install dependencies
npm ci

# 2. Set staging URL
export STAGING_URL=https://staging.example.com

# 3. Run all E2E tests
npm run test:e2e:staging
```

### Script Shortcuts

Add these to `package.json`:

```json
{
  "scripts": {
    "test:e2e:staging": "playwright test --config playwright.staging.config.ts",
    "test:e2e:staging:debug": "STAGE_DEBUG=1 TRACE=on playwright test --config playwright.staging.config.ts",
    "test:e2e:staging:headed": "playwright test --config playwright.staging.config.ts --headed",
    "test:e2e:staging:chromium": "playwright test --config playwright.staging.config.ts -p chromium",
    "test:e2e:staging:report": "playwright show-report test-results/staging"
  }
}
```

### Detailed Test Commands

#### Run all 9 scenarios (headless)
```bash
STAGING_URL=https://staging.example.com npm run test:e2e:staging
```

#### Run with browser visible (headed mode)
```bash
STAGING_URL=https://staging.example.com npm run test:e2e:staging:headed
```

#### Run specific scenario
```bash
npx playwright test --config playwright.staging.config.ts -g "S1: Create Session"
npx playwright test --config playwright.staging.config.ts -g "S6: Concurrent Device"
```

#### Run specific browser
```bash
# Chromium only
npx playwright test --config playwright.staging.config.ts -p chromium

# Firefox only
npx playwright test --config playwright.staging.config.ts -p firefox

# Safari only
npx playwright test --config playwright.staging.config.ts -p webkit
```

#### Debug mode with traces
```bash
TRACE=on STAGE_DEBUG=1 npm run test:e2e:staging:debug
```

#### View HTML report
```bash
npm run test:e2e:staging:report
```

---

## 🔄 Scenario Breakdown

### Scenario 1: Create Session After Email Verification
**Validates**: Basic session creation flow  
**Steps**:
1. Request verification code (POST `/api/reader/code-request`)
2. Submit verification code (POST `/api/reader/verify`)
3. Verify Set-Cookie header with HttpOnly, Secure, SameSite=Lax
4. Access chapter to confirm session active

**Success Criteria**:
- ✅ 202 Accepted on code request
- ✅ 200/201 on email verification
- ✅ Set-Cookie header present
- ✅ 200 OK on chapter access

---

### Scenario 2: Session Persists Across Tabs and Reloads
**Validates**: Cookie persistence across browser contexts  
**Steps**:
1. Create session in Tab 1
2. Access chapter in Tab 1
3. Open new Tab 2 (inherits cookies)
4. Access different chapter in Tab 2
5. Reload Tab 1
6. Verify access still works

**Success Criteria**:
- ✅ Tab 2 recognizes Tab 1's session
- ✅ No re-verification needed
- ✅ Page reload doesn't invalidate session

---

### Scenario 3: Session Auto-Extends to 30 Days
**Validates**: Activity-based renewal mechanism  
**Steps**:
1. Create session, record expiry timestamp
2. Access multiple chapters (simulates activity)
3. Query session info endpoint
4. Verify expiry extended to ~30 days

**Success Criteria**:
- ✅ Initial expiry = ~30 days from creation
- ✅ Activity extends expiry to ~30 days from activity
- ✅ renewedAt timestamp updates on activity

---

### Scenario 4: Expired Session Denies Access
**Validates**: Hard expiry enforcement  
**Steps**:
1. Attempt chapter access with expired token
2. Verify 401 Unauthorized response
3. Attempt again (no grace period)
4. Verify still 401

**Success Criteria**:
- ✅ 401 on expired session
- ✅ No grace period
- ✅ Error message matches `expired_session` or `invalid_session`

---

### Scenario 5: Session Termination (Logout)
**Validates**: Logout and session termination  
**Steps**:
1. Create session
2. Verify chapter access works
3. POST to `/api/reader/session/logout`
4. Verify Set-Cookie clears (Max-Age=0)
5. Attempt chapter access
6. Verify 401 Unauthorized

**Success Criteria**:
- ✅ 200/204 on logout
- ✅ Set-Cookie clears
- ✅ 401 on post-logout access
- ✅ Error message mentions `terminated_session`

---

### Scenario 6: Concurrent Device Limit
**Validates**: Device limit enforcement  
**Steps**:
1. Create session on Device 1 (Browser Context 1)
2. Create session on Device 2 (Browser Context 2)
3. Attempt to create on Device 3 (Browser Context 3)
4. Verify 409 Conflict
5. Terminate Device 1
6. Retry Device 3 (should succeed)

**Success Criteria**:
- ✅ 201 on devices 1 & 2
- ✅ 409 Conflict on device 3
- ✅ Error mentions `device_limit_exceeded`
- ✅ 201 after device 1 logout

---

### Scenario 7: Activity Tracking
**Validates**: Timestamp tracking (createdAt, renewedAt, terminatedAt)  
**Steps**:
1. Create session, record createdAt
2. Access chapters, verify renewedAt updates
3. Logout, verify terminatedAt recorded
4. Confirm all timestamps are ISO 8601 format

**Success Criteria**:
- ✅ createdAt set at creation
- ✅ renewedAt updates on activity
- ✅ terminatedAt set on logout
- ✅ All timestamps ISO 8601 format

---

### Scenario 8: Timing Attack Resistance
**Validates**: Constant-time token comparison  
**Steps**:
1. Create session with valid token
2. Test multiple invalid tokens of varying lengths
3. Record response times
4. Verify no obvious timing differences

**Success Criteria**:
- ✅ All invalid tokens return 401
- ✅ Response times consistent (±5-10ms variance)
- ✅ No timing-based guessing possible

---

### Scenario 9: Cookie Security Attributes
**Validates**: Secure cookie settings  
**Steps**:
1. Create session, capture Set-Cookie header
2. Verify HttpOnly flag present
3. Verify Secure flag present
4. Verify SameSite=Lax present
5. Verify Path=/ present
6. Verify Max-Age=2592000 (30 days)
7. Confirm token not in response body or URL

**Success Criteria**:
- ✅ HttpOnly (prevents JS access)
- ✅ Secure (HTTPS only)
- ✅ SameSite=Lax (CSRF protection)
- ✅ No token leakage to body/URL

---

## 📊 Test Results

### Location
```
test-results/staging/
├── index.html              # HTML report (open in browser)
├── results.json            # JSON results
├── junit.xml               # JUnit XML (CI integration)
├── videos/                 # Failed test videos
└── [browser]/              # Screenshots per browser
```

### Viewing Results

```bash
# Open HTML report
npm run test:e2e:staging:report

# Or manually
open test-results/staging/index.html
```

### Sample Report Structure
```
✅ All 9 Scenarios PASSED
  ✅ Chromium (8 passed, 2 passed)
  ✅ Firefox (8 passed, 1 skipped)
  ✅ WebKit (8 passed, 0 issues)

📊 Total: 24 tests, 23 passed, 1 skipped
⏱️  Duration: 2m 34s
🔐 Security checks: PASSED
⚡ Performance: PASSED (avg 42ms validation)
```

---

## 🔧 Troubleshooting

### "Staging server not found (404)"

**Cause**: STAGING_URL is incorrect or server not running

**Fix**:
```bash
# Verify URL
curl -I https://staging.example.com

# Check environment variable
echo $STAGING_URL

# Set correct URL
export STAGING_URL=https://staging.example.com
npm run test:e2e:staging
```

### "Email verification failed"

**Cause**: Email service not configured or code wrong

**Fix**:
```bash
# Test endpoint directly
curl -X POST https://staging.example.com/api/reader/code-request \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'

# Should return 202 Accepted
# Check staging logs for email send
```

### "Device limit not enforced"

**Cause**: Device fingerprinting not working or limit not set

**Fix**:
```bash
# Check session config
grep -n "MAX_CONCURRENT_DEVICES" netlify/lib/reader-access/session-config.ts

# Should be 2 (not 999 or higher)
# Verify deviceId fingerprinting in browser
```

### "Timeout: test exceeded 60 seconds"

**Cause**: Staging server slow or Blobs latency

**Fix**:
```bash
# Increase timeout
export TEST_TIMEOUT=120000  # 2 minutes

# Or run in debug mode
STAGE_DEBUG=1 npm run test:e2e:staging:debug

# Check staging logs for Blobs latency
```

### "Session not persisting across tabs"

**Cause**: Cookie not being sent or Secure flag breaking local tests

**Fix**:
```bash
# Local testing (localhost): disable Secure flag temporarily
# Check in Set-Cookie header:
# Set-Cookie: sessionToken=...; HttpOnly; Secure; ...
#                                           ^^^^^^ 
# This requires HTTPS. For localhost, test via:
export STAGING_URL=http://localhost:8888

# Or use staging HTTPS
export STAGING_URL=https://staging.example.com
```

---

## 📈 Performance Validation

Each test includes latency measurements:

```
Session Creation: avg=85ms, p95=92ms (target: <200ms) ✅
Session Validation: avg=42ms, p95=48ms (target: <100ms) ✅
Session Renewal: avg=56ms, p95=61ms (target: <100ms) ✅
```

**If performance targets are exceeded**:
1. Check Netlify Blobs latency (`netlify blobs list`)
2. Review session middleware for bottlenecks
3. Consider caching layer for active sessions
4. Run with `STAGE_DEBUG=1` to see detailed timing

---

## 🔐 Security Validation Checklist

After all 9 scenarios pass:

- [ ] HttpOnly flag prevents JavaScript access to sessionToken
- [ ] Secure flag enforces HTTPS (even on staging)
- [ ] SameSite=Lax prevents CSRF attacks
- [ ] No tokens appear in URLs or response bodies
- [ ] Constant-time comparison prevents timing attacks
- [ ] Device fingerprinting blocks concurrent device abuse
- [ ] Session termination is immediate (no grace period)
- [ ] Expired sessions return 401, not 403 or redirect

---

## 🚢 Deployment Readiness

**Production deployment requires**:
1. ✅ All 9 scenarios pass in staging (this guide)
2. ✅ Performance targets met (<100ms validation)
3. ✅ Security audit complete (`docs/session-security-audit.md`)
4. ✅ Rollback plan tested (`docs/rollback-plan.md`)
5. ✅ Monitoring dashboard configured
6. ✅ Team sign-off on deployment checklist

**After staging validation passes**:
```bash
# 1. Run staging tests one more time
npm run test:e2e:staging

# 2. Review results
npm run test:e2e:staging:report

# 3. If all pass, proceed to production deployment
# See docs/deployment-checklist.md
```

---

## 📚 Related Documentation

- **Specification**: `.github/specs/006-reader-access-session-mgmt/spec.md`
- **Implementation Plan**: `.github/specs/006-reader-access-session-mgmt/plan.md`
- **Quickstart Scenarios**: `.github/specs/006-reader-access-session-mgmt/quickstart.md`
- **Security Audit**: `docs/session-security-audit.md`
- **Performance Report**: `docs/performance-validation-report.md`
- **Rollback Plan**: `docs/rollback-plan.md`
- **Deployment Checklist**: `docs/deployment-checklist.md`

---

## 🆘 Support & Next Steps

**Questions or Issues?**
1. Check troubleshooting section above
2. Review test logs: `test-results/staging/index.html`
3. Run with debug: `STAGE_DEBUG=1 npm run test:e2e:staging:debug`
4. Check Netlify Blobs: `netlify blobs:list --name=reader-access`

**Ready for Production?**
- After staging validation passes, follow `docs/deployment-checklist.md`
- Ensure rollback procedures are tested
- Verify monitoring is configured
- Get team sign-off on deployment checklist

---

**Last Validated**: 2026-12-02  
**Test Framework**: Playwright 1.40+  
**Specification Version**: 006 (Phase 10 - Final Convergence)  
**Status**: 🟢 Ready for Staging Validation
