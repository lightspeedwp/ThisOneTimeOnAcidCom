# Spec 006: Reader Session Management

**Status:** 📋 Draft
**Linked Spec:** [Spec 005: Reader Recovery](../005-reader-recovery/spec.md)
**Locked Decision Reference:** [Q5: Recovery Start Event](../005-reader-recovery/decisions.md#q5-recovery-start-event-for-30-day-timer)
**Target Timeline:** Q1 2027 (Phase 1 & 2)

---

## Overview

Implement **time-bound session management** for reader access. Sessions expire 30 days from recovery timestamp (not from last activity), with predictable renewal cycle and silent re-authentication flow. Readers understand the 30-day renewal as standard security practice.

**Key Design Choice:** Recovery timestamp (fixed expiry) over last-activity (indefinite persistence) balances security baseline with reader UX—sessions don't linger on abandoned devices, but active readers aren't surprised by mid-session boot-offs.

---

## Requirements

### Functional Requirements

**FR1: Session Expiry Mechanism**
- Sessions expire exactly 30 days after recovery timestamp
- Expiry is **absolute**, not sliding/activity-based
- System tracks `recovery_timestamp` and `expiry_timestamp` (computed)
- Pre-calculate expiry at recovery time; no runtime calculation

**FR2: Silent Re-Authentication**
- When session is accessed after expiry, reader is transparently re-authenticated
- No explicit "your session expired" error message
- Redirect reader to recovery flow if session is dead
- Maintain request continuity (buffer in-flight requests if possible)

**FR3: Session Renewal UI**
- Display countdown: "Session expires in X days" (optional, based on UX research)
- Warn readers at 1 day before expiry (optional)
- Provide quick "renew now" button to restart recovery flow

**FR4: Timezone & Clock Handling**
- Use UTC timestamps consistently (no locale conversion)
- Handle clock skew gracefully (±5 minute tolerance)
- Handle daylight saving time transitions (automatic, no special logic needed with UTC)

### Non-Functional Requirements

**NFR1: Performance**
- Expiry check on every session access: < 5ms (database query + cache)
- Batch expiry cleanup: runs nightly, removes expired sessions in chunks

**NFR2: Reliability**
- Session data survives database failover
- Expiry timestamps are immutable once set
- No race conditions between parallel access and expiry

**NFR3: Security**
- Expired sessions are cryptographically invalidated (not just marked)
- No "ghost" sessions that remain usable after expiry
- Audit log: track session creation, renewal, expiry per reader

**NFR4: Scalability**
- Support 100K+ concurrent sessions
- Nightly cleanup processes 1M+ expired sessions without locking readers

---

## Success Criteria

- ✅ Sessions expire exactly 30 days from recovery timestamp
- ✅ Expired sessions transparently trigger re-authentication (no error page)
- ✅ Readers can manually renew (re-start recovery flow) before expiry
- ✅ All 1169 tests pass (existing + new session management tests)
- ✅ No regression in reader access flow (measured by e2e tests)
- ✅ Audit trail shows session lifecycle per reader
- ✅ Zero data loss during expiry cleanup (nightly batch)

---

## Dependencies

**Depends On:**
- ✅ Spec 005: Reader Recovery (locked decisions, specifically Q5)
- ✅ Spec 004: Navigation Component (session header integration, optional)

**Blocks:**
- Spec 007: Device Limits (needs session ID tracking)
- Spec 008: Reader Analytics (optional, session lifecycle events)

---

## Assumptions

1. Recovery timestamp is immutable and set at recovery completion
2. Database has reliable clock synchronization (NTP)
3. Readers have network connectivity during expiry (can re-authenticate)
4. Silent re-auth is acceptable UX (no explicit "session expired" page)
5. 30-day window is predictable enough for reader communication

---

## Open Questions

**Q1:** Should we implement optional countdown UI ("Session expires in 3 days"), or keep it silent?
- **Decision Needed From:** UX/Ash
- **Impact:** Affects reader awareness; silent is simpler, explicit is more transparent

**Q2:** Should renewal extend the session, or force fresh recovery?
- **Options:**
  - Extend: add 30 days to current session (seamless)
  - Fresh: start new recovery flow (more secure, requires re-verification)
- **Decision Needed From:** Security posture / Ash

**Q3:** How strict should clock skew tolerance be?
- **Options:** ±0 (exact), ±5m, ±1h
- **Impact:** Affects false negatives (readers kicked off too early) vs. false positives (sessions live too long)
- **Decision Needed From:** Operations / reliability

---

## Technical Sketch

### Session Schema
```typescript
{
  session_id: string;           // UUID
  reader_id: string;            // from recovery
  recovery_timestamp: ISO8601;  // set at recovery
  expiry_timestamp: ISO8601;    // computed = recovery + 30d
  created_at: ISO8601;
  last_accessed: ISO8601;       // for analytics only, not for expiry
| status: 'active' | 'expired' | 'revoked'; |
}
```text
### Session Lifecycle
```text
Recovery → Session Created (recovery_timestamp)
         → Session Active (checks < expiry)
         → Session Expired (time >= expiry)
         → Redirect to Recovery Flow
         → New Session Created (new recovery_timestamp)
```text
### Expiry Check Logic
```python
access_session(session_id):
  session = db.get(session_id)
  if (now > session.expiry_timestamp):
```text
session.status = 'expired'
```text
```text
redirect to recovery flow
```text
  else:
```text
allow access (no timestamp update)
```text
```text
---

## Delivery Phases

### Phase 1: Foundation (Week 1-2)
- [ ] Session schema & database migrations
- [ ] Recovery flow → session creation
- [ ] Expiry check middleware

### Phase 2: UX & Cleanup (Week 3-4)
- [ ] Manual renewal flow (re-enter recovery)
- [ ] Nightly expiry cleanup batch job
- [ ] Audit logging
- [ ] Tests & edge case handling

### Phase 3: Integration (Week 5+)
- [ ] Device limits (Spec 007) session tracking
- [ ] Session header UI updates
- [ ] Analytics events (optional)

---

## Related Documents

- [Spec 005: Reader Recovery](../005-reader-recovery/spec.md)
- [Spec 005 Locked Decisions](../005-reader-recovery/decisions.md)
- [Spec 007: Device Limits](../007-device-limits/spec.md)

---

_Draft specification for Spec 006. Awaiting Ash's approval of Spec 005 decisions before detailed planning._
