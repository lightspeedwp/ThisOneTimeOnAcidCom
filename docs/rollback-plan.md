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

1. **Immediate**: Disable session validation middleware in production:
   ```bash
   # In netlify/lib/reader-access/session-middleware.ts
   # Set SKIP_SESSION_VALIDATION=true in environment
   export SKIP_SESSION_VALIDATION=true
   ```

2. **Redeploy** to production with validation bypass:
   ```bash
   npm run build
   netlify deploy --prod
   ```

3. **Verify**: Test chapter access from known reader email:
   ```bash
   curl -H "Cookie: sessionToken=<valid-token>" \
     https://production-site.com/api/reader/chapter/01-part-1
   # Should return 200 with chapter content
   ```

4. **Notify** support team of bypass status and estimated fix time

5. **Fix & Test** in staging, then redeploy without bypass flag

6. **Monitor** for 1 hour post-fix for any recurring failures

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
   netlify blobs:get --name=reader-access --key=session-backup-$(date +%s).json
   # Store in secure archive
   ```

4. **Clear Corrupted Records**: Delete session entries from corrupted timeframe:
   ```bash
   # Manually delete session keys from Blobs via Netlify CLI
   # Recommend clearing only entries from last 2 hours
   netlify blobs:delete --name=reader-access --key="session:*" \
     --filter-after="<timestamp-2-hours-ago>"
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

1. **Disable Device Limits** (temporary bypass):
   ```bash
   # In netlify/lib/reader-access/session-config.ts
   export const MAX_CONCURRENT_DEVICES = 999  // Disable enforcement
   ```

2. **Redeploy** to production:
   ```bash
   npm run build
   netlify deploy --prod
   ```

3. **Verify**: Confirm readers can create multiple sessions:
   ```bash
   # Test creating 3+ concurrent sessions from different devices
   # All should succeed with 201 Created responses
   ```

4. **Fix** device limit logic in staging, test with 2-device limit

5. **Redeploy** with correct enforcement and monitor for 24 hours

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

Before deploying to production, verify rollback procedures in staging:

- [ ] **Test Scenario 1**: Disable session validation, verify chapter access still works
- [ ] **Test Scenario 2**: Delete sample sessions, verify readers can create new ones
- [ ] **Test Scenario 3**: Disable device limits, verify multiple concurrent sessions possible
- [ ] **Test Scenario 1 Recovery**: Re-enable validation, confirm working
- [ ] **Test Scenario 2 Recovery**: Verify session creation after storage cleanup
- [ ] **Test Scenario 3 Recovery**: Re-enable device limits, test 3-device rejection
- [ ] **Monitor All Metrics**: Run staging environment with synthetic load for 1 hour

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
