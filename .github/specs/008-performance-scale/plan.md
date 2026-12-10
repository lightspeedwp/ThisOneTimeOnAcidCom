# Spec 008: Performance & Scale — Implementation Plan

**Timeline**: Week 1–6 Q1 2027 (6 weeks, parallel phases possible)
**Effort**: ~120 engineering hours + 20 hours ops/monitoring
**Status**: Draft (pending clarification decisions)

---

## Phase Overview

Spec 008 cascades from Specs 005–007 locked decisions. Work is organized by subsystem (storage, email, sessions, reader performance, monitoring), with internal dependencies but parallelizable against other specs.

| Phase | Focus | Duration | Dependencies | Effort |

|-------|-------|----------|--------------|--------|
| **P1** | Storage & Query Optimization | W1–W2 | Spec 005 merged | 24h |

| **P2** | Email Delivery & Reliability | W2–W3 | Spec 005 merged, Resend account | 16h |
| **P3** | Session Scalability & Cleanup | W2–W4 | Spec 006 implementation | 32h |

| **P4** | Reader Performance & CDN | W3–W5 | Spec 007 implementation | 28h |
| **P5** | Monitoring, Alerting & Dashboards | W4–W6 | P1–P4 instrumentation | 12h |

| **P6** | Load Testing & Validation | W5–W6 | P1–P5 complete | 8h |

---

## Phase 1: Storage & Query Optimization (W1–W2)

**Goal**: Optimize Netlify Blobs storage strategy for concurrent reads/writes, session queries, and TTL enforcement.

**Success Criteria**:
- ✅ Blobs key naming strategy documented and validated
- ✅ Concurrent read-modify-write tests pass (session renewal race conditions)
- ✅ TTL enforcement tested (codes expire after 10 minutes, sessions after 30 days)
- ✅ Session query latency < 100ms p95 (device limit checks)

**Tasks**:

1. **Design Blobs Schema** (4h)
   - Define key naming convention (by user, by resource, by timestamp)
   - Document directory structure: `codes/`, `sessions/`, `activities/`
   - TTL strategy per resource type
   - Atomic operations (consume-once for codes, read-modify-write for sessions)

2. **Implement Session Query Handler** (6h)
   - Query: "List all sessions for reader X" (device limit checks)
   - Latency target: < 100ms p95
   - Pagination/batch strategy if many sessions
   - Test with 100+ concurrent readers

3. **Implement Verification Code Storage** (4h)
   - Store codes in Blobs with 10-minute TTL
   - Atomic consume-once operation (prevent double-redemption)
   - Test race conditions (two requests simultaneously redeeming same code)
   - Maps to RA-T022 (concurrent consume-once validation)

4. **Implement Session Storage & Renewal** (5h)
   - Create session on verification (RA-T007)
   - Update `lastActivityAt` on activity (sampled if C1 chosen)
   - Extend expiry to 30 days from current time (not creation date)
   - Test activity refresh logic, concurrent updates

5. **Implement Cleanup Job** (5h)
   - Batch cleanup task for expired sessions (> 30 days inactive)
   - Scheduled via Netlify Functions (hourly)
   - Also cleanup expired codes (> 10 minutes old)
   - Logging: track how many records cleaned per run

**Dependencies**: Spec 005 merged (Netlify Blobs integration, storage contracts)

**Risks**:
- Race conditions in session renewal (high impact)
- Blobs quota exceeded under load (medium impact)
- TTL enforcement lag (low impact, eventual consistency acceptable)

**Mitigations**:
- Concurrent test suite (RA-T022/RA-T023 patterns)
- Blobs quota monitoring from day 1
- Stale record cleanup ensures storage doesn't grow unbounded

---

## Phase 2: Email Delivery & Reliability (W2–W3)

**Goal**: Optimize Resend email delivery for verification codes with monitoring and fallback strategy.

**Success Criteria**:
- ✅ Verification emails delivered within 30 seconds (90th percentile)
- ✅ Email bounce rate monitored and < 5%
- ✅ Fallback strategy documented (what happens if Resend quota exceeded)
- ✅ Alerting configured for delivery failures

**Tasks**:

1. **Optimize Resend Integration** (4h)
   - Review Resend account limits (deliverability, rate limits)
   - Implement in-memory queueing for immediate delivery
   - Test with Spec 005 verification code flow
   - Measure delivery latency (target < 30s p95, C3)

2. **Implement Rate Limiting** (4h)
   - 5-minute email cooldown per recipient (Decision 6, RA-T007)
   - 10/hour IP rate limit (Decision 6, RA-T007)
   - Return 429 Too Many Requests on excess
   - Test with concurrent requests from same IP

3. **Monitor Email Metrics** (4h)
   - Track sent/bounced/complained via Resend webhooks
   - Alert if bounce rate > 5% or complaint rate > 1%
   - Dashboard: delivery rate, bounce rate, avg latency
   - Maps to Spec 008 NFR-002 (99.5% delivery SLA)

4. **Implement Fallback Strategy** (4h)
   - Document: what happens if Resend quota exhausted
   - Option A: Queue in Blobs, retry on next slot
   - Option B: Return error to user (they can retry)
   - Decision: TBD (C3 related, needs Ash input)

**Dependencies**: Spec 005 merged, Resend account provisioned

**Risks**:
- Resend quota exceeded under high load (medium impact)
- Email delivery latency > 30s (medium impact)
- Bounce rate unexpectedly high (low impact, affects list quality)

**Mitigations**:
- Resend quota monitoring with alerts at 80%+
- Fallback strategy tested before launch
- Bounce rate monitored for trend analysis

---

## Phase 3: Session Scalability & Cleanup (W2–W4)

**Goal**: Ensure session management scales to concurrent reader count, with activity tracking and device limit enforcement.

**Success Criteria**:
- ✅ Session creation latency < 100ms (FR-001)
- ✅ Device limit query latency < 100ms p95 (FR-006)
- ✅ Concurrent device limit enforced (max configurable, e.g., 2 devices)
- ✅ Activity tracking sampled (if C1 chosen) with minimal latency impact
- ✅ Stale sessions cleaned up (> 30 days inactive) hourly

**Tasks**:

1. **Implement Activity Sampling** (4h)
   - Decision on frequency (C1: every load vs every 30s)
   - If sampled: batch activity updates to reduce Blobs writes
   - Measure latency impact of activity tracking
   - Test with concurrent readers

2. **Implement Device Limit Enforcement** (6h)
   - Query session count for reader (device limit check)
   - Enforce limit when creating new session on 3rd device
   - Prompt user: select device to terminate or re-verify
   - Test with concurrent requests (same reader, multiple devices)

3. **Implement Cross-Tab Sync** (6h)
   - Broadcast Channel API for same-domain tab sync
   - Tab 1: session created with cookie
   - Tab 2: recognizes session via Broadcast Channel message
   - Tab 1 loss: Tab 2 continues if same device (cookie still valid)
   - Test: multiple tabs, one tab closed, activity in remaining tabs

4. **Implement Activity Logging** (4h)
   - Log events: created, renewed, terminated (FR-012)
   - Store: timestamp, sessionId, email, deviceId, eventType
   - Retention: audit trail for 12 months (privacy decision from Spec 005)
   - Query: activity history for given session/email

5. **Implement Cleanup Job** (4h)
   - Scheduled job: hourly cleanup of expired sessions (> 30 days)
   - Also delete activity logs older than 12 months
   - Logging: cleanup stats per run
   - Monitoring: alert if cleanup job fails

6. **Performance Testing** (8h)
   - Load test: 100 concurrent session creations
   - Device limit query latency with 100+ sessions per reader
   - Activity sampling impact on latency
   - Blobs quota consumption under load

**Dependencies**: Spec 006 implementation (session contracts), Phase 1 complete (Blobs optimization)

**Risks**:
- Session query latency > 100ms under load (high impact, violates FR-006)
- Race conditions in concurrent session creation (high impact)
- Activity logging write volume overwhelming Blobs (medium impact)

**Mitigations**:
- Load testing before launch (P6)
- Concurrent test suite (P1 patterns)
- Activity sampling if write volume too high (C1 decision)

---

## Phase 4: Reader Performance & CDN (W3–W5)

**Goal**: Optimize ebook reader and chapter delivery for Core Web Vitals targets.

**Success Criteria**:
- ✅ Chapter pages load with LCP < 2.5s (desktop), < 4s (mobile 4G)
- ✅ INP < 100ms (desktop), < 300ms (mobile 4G)
- ✅ CLS < 0.1 (desktop), < 0.25 (mobile)
- ✅ CDN cache hit ratio > 95% for chapter content
- ✅ Theme persistence and bookmarks load in < 500ms

**Tasks**:

1. **Configure CDN Cache Headers** (3h)
   - Chapter content: Cache-Control: max-age=604800 (7 days, C7)
   - Assets (CSS, JS): Cache-Control: max-age=2592000 (30 days)
   - API endpoints (auth, session): Cache-Control: no-store
   - Implement cache purge on chapter updates (Ash approval workflow)

2. **Optimize Chapter Delivery** (5h)
   - Measure: chapter HTML size, asset bundle size
   - Paginate if needed (typical chapter < 100KB acceptable)
   - Lazy load images (if any) below fold
   - Measure LCP, FCP, TTFB for each scenario

3. **Optimize Theme & Bookmark Loading** (4h)
   - Load theme preference from localStorage (should be instant)
   - Load bookmarks from localStorage on page load
   - Measure impact on page load time (target < 500ms)
   - Fallback if localStorage unavailable

4. **Implement Last-Read Position Restoration** (4h)
   - Store current chapter on client (localStorage)
   - Restore on page load
   - Measure: time to restore, scroll-to-chapter latency
   - Fallback if localStorage unavailable

5. **Performance Audit & Optimization** (6h)
   - Run Lighthouse on each chapter page
   - Identify bottlenecks (images, CSS, fonts, JS)
   - Optimize: minify, compress, lazy load
   - Target: Lighthouse score > 90

6. **Mobile Performance Testing** (4h)
   - Test on emulated 4G network (Lighthouse throttling)
   - Measure LCP, INP, CLS on mobile viewport
   - Identify responsive design bottlenecks (768px, 1024px breakpoints)
   - Optimize mobile-specific performance

**Dependencies**: Spec 007 implementation (ebook reader), Phase 1 complete (Blobs available for content)

**Risks**:
- Chapter content too large (high impact, violates LCP target)
- Mobile performance unacceptable on 4G (high impact)
- CSS/JS bundle bloat (medium impact)

**Mitigations**:
- Lighthouse audit before launch
- Mobile throttling testing (P6)
- Asset optimization (minify, compress, lazy load)

---

## Phase 5: Monitoring, Alerting & Dashboards (W4–W6)

**Goal**: Instrument production for real-time visibility into reader access, session management, and email delivery.

**Success Criteria**:
- ✅ Netlify Functions instrumented with timing and error metrics
- ✅ Blobs quota usage monitored (alert at 80%+)
- ✅ Email delivery metrics collected (sent/bounced/complained)
- ✅ Session lifecycle events logged (created/renewed/terminated)
- ✅ Dashboard: reader activity, session distribution, email metrics
- ✅ Alerts configured for critical failures

**Tasks**:

1. **Instrument Functions** (4h)
   - Add timing metrics to all handlers (verification, session creation, activity update)
   - Track error rates and types (rate limit, Blobs unavailable, etc.)
   - Log: function name, duration, error (if any)
   - Measure cold start impact (should be < 500ms, NFR-005)

2. **Monitor Blobs Quota** (3h)
   - Query Blobs usage periodically (hourly or on-demand)
   - Alert if usage > 80% of quota
   - Track: total objects, storage bytes, operation latency
   - Dashboard: quota usage trend

3. **Collect Email Metrics** (3h)
   - Subscribe to Resend webhooks (sent, bounced, complained, delivered)
   - Log: timestamp, email, event type, bounce reason (if applicable)
   - Alert if bounce rate > 5% or complaint rate > 1%
   - Dashboard: delivery rate, bounce rate, avg latency

4. **Log Session Events** (2h)
   - Instrument session handlers to log lifecycle events
   - Log: timestamp, sessionId, email, deviceId, eventType (created/renewed/terminated)
   - Query: session events for given reader/session
   - Retention: 12 months (privacy policy)

5. **Create Dashboards** (3h)
   - Reader activity: sign-ups per day, active readers, return rate
   - Session distribution: average session duration, devices per reader
   - Email metrics: delivery rate, bounce rate, verification success rate
   - Performance: function latency p50/p95/p99, Blobs operation latency
   - Platform: Netlify built-in observability (C6 decision)

6. **Configure Alerts** (2h)
   - Functions timeout: alert if > 5 consecutive timeouts
   - Blobs quota: alert if > 80% usage
   - Email delivery: alert if bounce rate > 5% or failures > 10/hour
   - Session cleanup: alert if cleanup job fails
   - Channel: Slack or email via Netlify

**Dependencies**: P1–P4 complete (instrumentation points available)

**Risks**:
- Instrumentation overhead impacts latency (low impact, should be < 50ms)
- Alert fatigue (medium impact, false positives)
- Dashboard data freshness lag (low impact, 1-5 minute delay acceptable)

**Mitigations**:
- Timing tests to verify instrumentation overhead
- Alert thresholds tuned based on baseline metrics
- Expect 1-5 minute dashboard update lag initially

---

## Phase 6: Load Testing & Validation (W5–W6)

**Goal**: Validate performance targets under realistic load, with concurrent readers, email volume, and device limits.

**Success Criteria**:
- ✅ 100 concurrent readers: session creation < 100ms p95, chapter load < 2.5s LCP
- ✅ Email delivery: 100 verification emails in < 30s (90th percentile)
- ✅ Device limit enforcement: query < 100ms p95 with 10+ devices per reader
- ✅ Blobs quota: no exceeded during 1-hour load test
- ✅ Monitoring dashboards show expected metrics (no gaps)

**Tasks**:

1. **Load Test Session Creation** (3h)
   - Ramp: 10 → 50 → 100 concurrent readers over 10 minutes
   - Measure: session creation latency (p50, p95, p99), error rate, Blobs quota
   - Expected: < 100ms p95, 0% errors, quota growing linearly
   - Identify bottlenecks (Blobs latency, function duration, etc.)

2. **Load Test Chapter Access** (3h)
   - Authenticated load: 100 concurrent readers accessing chapters
   - Measure: chapter page load time (LCP, TTFB), CDN cache hit rate, error rate
   - Expected: LCP < 2.5s, cache hit rate > 95%, 0% errors
   - Identify bottlenecks (CDN latency, function latency, asset size, etc.)

3. **Load Test Email Volume** (2h)
   - Simulate: 100 verification code requests in 1 minute
   - Measure: delivery latency (p50, p95), error rate, Resend quota impact
   - Expected: < 30s p95, 0% errors, quota consumption tracking
   - Verify fallback strategy if quota approaching

4. **Load Test Device Limits** (2h)
   - Scenario: 10 readers, 10 device queries each simultaneously
   - Measure: query latency (p50, p95), error rate
   - Expected: < 100ms p95, 0% errors
   - Stress test: 10 readers × 20 devices (200 concurrent sessions)

5. **Dashboard Validation** (1h)
   - Verify metrics appear during load test (reader activity, session distribution, email metrics)
   - Check dashboard update frequency (expect 1-5 minute lag)
   - Validate alerts fire for critical events (errors, quota approaching, etc.)

6. **Document Findings** (2h)
   - Write load test report: scenarios, results, bottlenecks, recommendations
   - Performance targets met / not met (justify any misses)
   - Hotspots identified and optimization recommendations
   - Go/no-go decision for production deployment

**Dependencies**: P1–P5 complete, monitoring configured

**Risks**:
- Performance targets missed under load (high impact, blocks launch)
- Blobs quota exceeded (high impact)
- Cascading failures (email → session creation feedback loop, medium impact)

**Mitigations**:
- Load test 2 weeks before launch (time for optimizations)
- Staged rollout: 10 readers → 50 → 100 (catch issues early)
- Fallback strategies in place (rate limiting, Resend quota management)

---

## Critical Path & Dependencies

```text
P1: Storage & Query Optimization (W1–W2)
  ↓
P3: Session Scalability (W2–W4) [depends on P1]
  ↓
P5: Monitoring & Dashboards (W4–W6) [depends on P3]
  ↓
P6: Load Testing & Validation (W5–W6) [depends on P1–P5]

P2: Email Delivery (W2–W3) [independent]

P4: Reader Performance & CDN (W3–W5) [depends on Spec 007]
```text
**Critical path**: P1 → P3 → P5 → P6 (8 weeks if sequential, but P2 & P4 parallel)

**Parallelization**:
- P2 (email) and P4 (reader perf) can start while P1 is in progress
- P5 (monitoring) can start once individual components (P1–P4) have instrumentation points

---

## Risk Assessment & Mitigation

| Risk | Impact | Likelihood | Mitigation |

|------|--------|------------|-----------|
| Session query latency > 100ms p95 | High | Medium | Load test before launch (P6) |

| Blobs quota exceeded | High | Medium | Monitor quota, cleanup strategy, alert at 80%+ |
| Email delivery SLA missed | High | Low | Fallback strategy, rate limiting, Resend account limits verified |

| Core Web Vitals targets missed | Medium | Medium | Lighthouse audit, mobile 4G testing, asset optimization |
| Cascading failures under load | Medium | Low | Staged rollout, fallback strategies, rate limiting |

| Instrumentation overhead | Low | Low | Timing tests, overhead < 50ms acceptable |
| Alert fatigue | Medium | Medium | Tuned thresholds based on baseline, avoid false positives |

---

## Timeline & Effort Summary

| Phase | Duration | Effort | Parallel Possible |

|-------|----------|--------|------------------|
| P1 | W1–W2 | 24h | No (critical path) |

| P2 | W2–W3 | 16h | Yes (with P1 end) |
| P3 | W2–W4 | 32h | Partial (depends on P1) |

| P4 | W3–W5 | 28h | Yes (depends on Spec 007) |
| P5 | W4–W6 | 12h | Partial (depends on P1–P4) |

| P6 | W5–W6 | 8h | No (depends on P1–P5) |
| **Total** | **6 weeks** | **120h** | **50% parallelizable** |

---

## Success Metrics (Post-Launch)

After deployment, measure and track:

- **Session Creation**: < 100ms p95 latency, 0 errors (3 consecutive days)
- **Email Delivery**: 99.5% within 1 minute, bounce rate < 5%
- **Reader Performance**: LCP < 2.5s (desktop), < 4s (mobile 4G), 90th percentile
- **Device Limits**: < 100ms p95 query latency, 0 enforcement failures
- **Blobs Quota**: usage < 80% with 1-week buffer
- **Alerts**: minimal false positives, all critical events detected

---

## Notes & Assumptions

- Assumes Specs 005–007 implementation merged before P1 start
- Assumes Netlify production environment ready (auto-deploy on `main`)
- Assumes Resend account provisioned with adequate quota
- Load test assumes 100 concurrent readers as target (C4, to be confirmed)
- Assumes eventual consistency acceptable for session cleanup (C8, to be confirmed)
- Assumes 7-day CDN cache TTL suitable for chapters (C7, to be confirmed)

---

_Implementation plan prepared 2026-12-03_
_Awaiting clarification decisions (C1–C8) and owner approval before execution_
