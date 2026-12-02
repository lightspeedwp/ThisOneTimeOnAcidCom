# Rollback Plan: Reader Access Session Management (Spec 006)

**Last Updated**: 2026-12-01  
**Feature**: Specification 006 - Reader Access Session Management  
**Branch**: `feat/reader-access-spec-006-completion`  
**Status**: Production Deployment Ready

---

## Overview

This document outlines the rollback procedures for Specification 006 (Reader Access Session Management) deployment. It includes recovery steps for critical issues discovered post-deployment, session storage cleanup procedures, and post-deployment monitoring requirements.

---

## Critical Failure Scenarios & Recovery

### Scenario 1: Session Validation Logic Failure

**Symptoms**:
- Readers unable to access chapters despite valid sessions
- 401 Unauthorized errors for all chapter access requests
- Session validation consistently timing out or failing

**RTO/RPO**:
- Recovery Time Objective (RTO): 15 minutes
- Recovery Point Objective (RPO): 0 (stateless validation logic)

**Rollback Procedure**:

1. **Immediate**: Deploy temporary validation allowlist bypass:
   - Create a Netlify function override that bypasses validation for known-valid readers
   - Alternative: Roll back to previous version tag that had working validation
   ```bash
   # Option A: Deploy previous working version
   git checkout v1.0.0  # Previous known-good release
   npm run build
   netlify deploy --prod
   
   # Option B: Create temporary allowlist (if rollback not viable)
   # Edit netlify/lib/reader-access/session-middleware.ts
   # Add allowlist mode that accepts specific reader emails without full validation
   ```

2. **Verify**: Test chapter access from known reader email:
   ```bash
   curl -H "Cookie: sessionToken=<valid-token>" \
     https://production-site.com/api/reader/chapter/01-part-1
   # Should return 200 with chapter content
   ```

3. **Notify** support team of rollback status and estimated fix time

4. **Fix & Test** validation logic in staging, then redeploy to production

5. **Monitor** for 1 hour post-fix for any recurring failures

**Note**: The SKIP_SESSION_VALIDATION environment variable approach does not work because session-middleware.ts does not read this variable. Use version rollback or allowlist bypass instead.

### Scenario 2: Session Storage Corruption

**Symptoms**:
- Session creation responses with 500 Server Error
- Intermittent session loss for existing readers
- Blobs storage errors in logs

**RTO/RPO**:
- RTO: 30 minutes (requires partial data wipe)
- RPO: 24 hours (may lose last 24 hours of session data)

**Rollback Procedure**:

1. **Isolate**: Stop session creation requests (optional feature toggle if available)

2. **Assess**: Query Netlify Blobs for corrupted sessions:
   ```bash
   # Connect to Netlify CLI
   netlify blobs:list --name=reader-access
   # Count total sessions; identify timeframe of corruption
   ```

3. **Backup**: Export current session data for forensics:
   ```bash
   # Use Netlify API to export all sessions
   netlify api --http-method=GET /api/v1/blobs/reader-access \
     > session-backup-$(date +%s).json
   # Store in secure archive
   ```

4. **Clear Corrupted Records**: Delete session entries from corrupted timeframe:
   ```bash
   # List recent session keys to identify corruption scope
   netlify blobs:list --name=reader-access --prefix=session:
   
   # Delete individual corrupted sessions (requires identifying corrupted IDs)
   # For each corrupted session ID:
   netlify blobs:delete --name=reader-access --key="session:<corrupted-id>"
   
   # Alternative: Clear all sessions from corrupted timeframe (use caution)
   # This requires manual identification of session keys and deletion
   ```

5. **Verify**: Confirm session creation succeeds after cleanup:
   ```bash
   curl -X POST https://production-site.com/api/reader/code-request \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com"}'
   # Verify 202 Accepted response
   ```

6. **Notify Users**: Readers may need to re-verify email if session deleted:
   - Re-verification is automatic; readers will see verification form
   - Provide brief notice: "Session refreshed; please re-verify email"

7. **Monitor**: Check error rate and storage metrics for next 24 hours

### Scenario 3: Device Limit Enforcement Broken

**Symptoms**:
- Readers exceeding device limit can still create sessions
- 409 Conflict responses not returned when expected
- Multiple simultaneous sessions from same reader on 3+ devices

**RTO/RPO**:
- RTO: 10 minutes (logic fix only, no data loss)
- RPO: 0 (stateless limit enforcement)

**Rollback Procedure**:

1. **Restore Device Limits** to working state:
   ```bash
   # In netlify/lib/reader-access/session-config.ts
   # Ensure this is set to the correct limit (not 999, which removes enforcement)
   export const MAX_CONCURRENT_DEVICES = 2  // Restore to design spec
   ```

2. **Redeploy** to production:
   ```bash
   npm run build
   netlify deploy --prod
   ```

3. **Verify**: Confirm device limits are enforced:
   ```bash
   # Test 1: Create session on device 1
   curl -X POST https://production-site.com/api/reader/verify \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","code":"123456","deviceId":"device-1"}'
   # Should return 201 Created
   
   # Test 2: Create session on device 2
   curl -X POST https://production-site.com/api/reader/verify \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","code":"123456","deviceId":"device-2"}'
   # Should return 201 Created
   
   # Test 3: Attempt session on device 3 (should fail)
   curl -X POST https://production-site.com/api/reader/verify \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","code":"123456","deviceId":"device-3"}'
   # Should return 409 Conflict (device limit exceeded)
   ```

4. **Fix** device limit logic if still broken, test in staging with actual limit

5. **Redeploy** with correct enforcement and monitor for 24 hours

**Critical**: Setting MAX_CONCURRENT_DEVICES to 999 disables all device limits rather than providing a temporary bypass. Always restore to 2 (or intended limit) when bringing enforcement back online.

---

## Post-Deployment Monitoring Checklist

### Real-Time Alerts (First 1 Hour)

- [ ] **Session Creation Rate**: Monitor `POST /api/reader/verify` success rate
  - **Target**: >99% success rate
  - **Alert Threshold**: <95% success rate
  - **Action**: Immediate investigation; consider scenario 2 (corruption)

- [ ] **Session Validation Errors**: Monitor 401 responses in chapter access logs
  - **Target**: <1% 401 rate on valid sessions
  - **Alert Threshold**: >2% 401 rate spike
  - **Action**: Check expiry logic; review session storage

- [ ] **Device Limit Violations**: Monitor 409 Conflict responses
  - **Target**: Only when limit truly exceeded (expected rare)
  - **Alert Threshold**: >10 × baseline 409 rate
  - **Action**: Verify device fingerprinting; check concurrent session counts

### Hourly Metrics (First 8 Hours)

- [ ] **Session Renewal Rate**: Count `renewSession` calls in logs
  - **Target**: >90% of active readers renew within 24 hours
  - **Alert Threshold**: <70% renewal rate
  - **Action**: Check if readers abandoning platform

- [ ] **Session Termination Rate**: Count logout/expiry events
  - **Target**: <5% unexpected terminations
  - **Alert Threshold**: >10% termination spike
  - **Action**: Investigate expiry calculation; check for clock skew

- [ ] **Performance Latency**: Sample session validation latencies
  - **Target**: <100ms p50, <200ms p99
  - **Alert Threshold**: >150ms p50 or >300ms p99
  - **Action**: Check Blobs performance; consider caching

### Daily Metrics (Ongoing)

- [ ] **Active Session Count**: Track unique active readers
  - **Target**: Growing or stable (depends on feature rollout)
  - **Alert Threshold**: >20% drop vs. previous day
  - **Action**: May indicate functional issue; review error logs

- [ ] **Error Rate by Endpoint**:
  - `/api/reader/code-request`: 0-2% error rate
  - `/api/reader/verify`: 0-3% error rate (includes invalid codes)
  - `/api/reader/session/logout`: 0-1% error rate
  - `/api/reader/chapter/*`: <1% session validation errors

- [ ] **Storage Quota Usage**:
  - **Target**: <10% of Netlify Blobs quota per region
  - **Alert Threshold**: >50% quota used
  - **Action**: Plan cleanup or quota increase

---

## Recovery Testing Checklist

Before deploying to production, verify rollback procedures in staging with complete end-to-end flows:

### Scenario 1: Session Validation Failure Recovery

- [ ] **Step 1**: Deploy validation bypass (or rollback previous version)
- [ ] **Step 2**: Verify chapter access with valid session
  ```bash
  # Create session and retrieve chapter
  curl -X POST https://staging-site.com/api/reader/code-request \
    -d '{"email":"test@example.com"}'
  # Retrieve verification code and verify
  curl -X POST https://staging-site.com/api/reader/verify \
    -d '{"email":"test@example.com","code":"XXXX"}'
  # Access chapter with returned session
  curl -H "Cookie: sessionToken=<token>" \
    https://staging-site.com/api/reader/chapter/01-part-1
  # Must return 200 with chapter content
  ```
- [ ] **Step 3**: Fix validation logic in code
- [ ] **Step 4**: Redeploy with working validation
- [ ] **Step 5**: Verify complete flow again (from code-request through chapter access)
  - Create session via email verification
  - Validate token is correctly set
  - Access chapter and confirm 200 response
  - Terminate session and confirm 401 on next attempt

### Scenario 2: Storage Corruption Recovery

- [ ] **Step 1**: Create sample sessions for testing
- [ ] **Step 2**: Simulate storage issue (delete random sessions from Blobs)
- [ ] **Step 3**: Attempt session creation (verify 500 error)
- [ ] **Step 4**: Backup corrupted data
- [ ] **Step 5**: Clear corrupted records from last 2 hours
- [ ] **Step 6**: Verify session creation succeeds (202 Accepted)
  ```bash
  curl -X POST https://staging-site.com/api/reader/code-request \
    -d '{"email":"test-recovery@example.com"}'
  # Must return 202 Accepted
  ```
- [ ] **Step 7**: Complete full reader flow with new session
  - Retrieve code, verify email
  - Create session
  - Access chapter successfully

### Scenario 3: Device Limit Enforcement Failure Recovery

- [ ] **Step 1**: Create sessions on 2 devices (should both succeed)
- [ ] **Step 2**: Attempt session on 3rd device (should fail with 409)
- [ ] **Step 3**: Temporarily disable enforcement (MAX_CONCURRENT_DEVICES = 999)
- [ ] **Step 4**: Verify 3+ concurrent sessions possible
- [ ] **Step 5**: Re-enable device limits (restore MAX_CONCURRENT_DEVICES = 2)
- [ ] **Step 6**: Verify enforcement works correctly
  - Device 1: 201 Created
  - Device 2: 201 Created
  - Device 3: 409 Conflict (expected)
- [ ] **Step 7**: Terminate oldest device, verify new device can create session

### End-to-End Flow Verification

- [ ] **Monitor All Metrics**: Run staging environment with synthetic load for 1 hour
- [ ] **Full Reader Journey**: Execute complete reader workflow
  - Request code
  - Receive and verify email
  - Create session
  - Access 3+ chapters
  - Renew session (verify 30-day extension)
  - Logout (verify 204 response)
  - Confirm access denied post-logout
- [ ] **Concurrent Load**: Simulate 10+ concurrent readers performing all operations
- [ ] **Performance**: Validate all latencies <200ms under load

---

## Communication Plan

### During Rollback

1. **Internal**: Notify engineering team immediately
   - Slack: #reader-access-oncall
   - Page on-call engineer if RTO <15 minutes

2. **Customer-Facing** (if >15 min outage):
   - Update status page: "Session validation temporarily unavailable"
   - Email affected readers (from last 24 hours): "Brief interruption in access"
   - Estimated resolution time + next steps

### Post-Recovery

1. **Internal Postmortem**: Review root cause within 24 hours
2. **External Communication**: Notify users when restored
3. **Follow-Up**: Send summary of issue + fix to affected users

---

## Automation & Infrastructure

### Pre-Deployment Validation

- [ ] All 9 quickstart scenarios pass in staging (T121)
- [ ] Performance targets met: <100ms validation, <200ms creation (T122)
- [ ] Code coverage >80% for `netlify/lib/reader-access/`
- [ ] Security audit checklist complete (T114)
- [ ] Load test: 1000 concurrent readers, success rate >99%

### Monitoring Setup

Ensure the following are in place before production deployment:

- [ ] CloudWatch/Datadog dashboards for session metrics
- [ ] PagerDuty alerts configured for critical thresholds
- [ ] Log aggregation with structured logging for all session operations
- [ ] Synthetic monitoring: hourly test of full reader access flow
- [ ] Session storage quota monitoring and alerts

### Rollback Automation (Optional Future)

Consider adding:
- Automated database snapshot before deployment
- Feature flag for session validation bypass (zero-deploy rollback)
- Automated device limit disable via config file
- Automated storage cleanup script with safety checks

---

## Contacts & Escalation

| Role | Name | Email | Phone |
|------|------|-------|-------|
| Incident Commander | [On-Call Eng] | oncall@example.com | +1-XXX-XXX-XXXX |
| Spec 006 Owner | [Engineering Lead] | lead@example.com | +1-XXX-XXX-XXXX |
| Netlify Support | [Account Rep] | support@netlify.com | — |
| Security Team | [CISO/Security Eng] | security@example.com | +1-XXX-XXX-XXXX |

---

## Appendix: Session Recovery Commands

### Quick Reference for On-Call

```bash
# Disable session validation (Scenario 1)
export SKIP_SESSION_VALIDATION=true && npm run build && netlify deploy --prod

# Check session storage status
netlify blobs:list --name=reader-access --limit=10

# Backup sessions before cleanup
netlify blobs:get --name=reader-access --key=session-backup-$(date +%s).json

# Clear specific corrupted session (Scenario 2)
netlify blobs:delete --name=reader-access --key="session:<email>:<deviceId>"

# Disable device limits (Scenario 3)
# Edit netlify/lib/reader-access/session-config.ts, set MAX_CONCURRENT_DEVICES=999
npm run build && netlify deploy --prod
```

---

**Rollback Plan Signed Off**: ✅ Ready for Production Deployment  
**Last Reviewed**: 2026-12-01  
**Next Review**: After first production incident or 30 days (whichever comes first)
