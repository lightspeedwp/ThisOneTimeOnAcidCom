# Spec 008: Performance & Scale — Clarifications Needed

**Date**: 2026-12-03  
**Status**: Awaiting owner decisions  
**Cascades from**: Specs 005–007 locked decisions

---

## Critical Path Clarifications (Block Implementation)

### C1: Session Activity Logging Frequency

**Question**: How often should session `lastActivityAt` be updated—on every page/chapter load, or sampled (e.g., every 30 seconds)?

**Impact**: 
- Every load: Higher write volume to Netlify Blobs, more accurate activity tracking, higher cost
- Sampled (30s): Lower write volume, acceptable accuracy, reduced latency impact

**Recommendation**: Sampled every 30 seconds (balances cost/accuracy)

**Affects**:
- Blobs storage quota sizing
- Session renewal performance (FR-003)
- Activity log size (retention/cleanup)

**Decision**: ___________________

---

### C2: Bookmark Persistence Scope (MVP vs Future)

**Question**: Should bookmarks be persisted to backend for multi-device access, or stay in localStorage for MVP?

**Impact**:
- localStorage only (MVP): No backend dependency, faster launch, readers lose bookmarks on device change
- Backend sync: Enables multi-device bookmarks, requires additional API/storage, deferred to future phase

**Recommendation**: localStorage only for MVP (Spec 007 already allows, simplifies Phase 1)

**Affects**:
- Spec 007 reader experience (FR-009)
- Backend API scope
- Blobs storage growth

**Decision**: ___________________

---

### C3: Email Delivery SLA for Verification Codes

**Question**: What is acceptable latency for verification code emails? Must arrive within X seconds of request?

**Impact**:
- < 30s: Non-blocking on user journey (they can close email and return), acceptable for typical use
- < 5s: Blocking expectation, requires queueing/optimization
- Resend typical: 2–10s median, 30s p95

**Recommendation**: < 30s acceptable (non-blocking, Resend typical performance)

**Affects**:
- Resend queueing strategy (in-memory vs Blobs retry)
- User experience on signup/recovery flow
- Email provider selection (Resend capability)

**Decision**: ___________________

---

## Implementation Planning Clarifications

### C4: Target Concurrent Reader Count for Launch

**Question**: What is the expected concurrent reader count at initial launch (day 1, week 1)?

**Impact**:
- 10 concurrent: Conservative, minimal scaling needs, Netlify Functions default adequate
- 100 concurrent: Medium scale, Blobs quota sizing critical, monitoring essential
- 1000+ concurrent: High scale, edge optimization needed, CDN strategy critical

**Recommendation**: Assume 100 concurrent (supports newsletter launch + organic growth, requires monitoring)

**Affects**:
- Blobs quota sizing (storage + throughput)
- CDN cache strategy (hit rate expectations)
- Monitoring alert thresholds
- Function memory/timeout allocation

**Decision**: ___________________

---

### C5: Blobs Region Selection

**Question**: Should Netlify Blobs use default us-east-1 region, or optimize for reader geography?

**Impact**:
- Default us-east-1: Lowest latency for US readers, adequate for initial launch, simplest
- Multi-region: Higher latency for closest region, more complex, deferred to scale phase

**Recommendation**: Default us-east-1 for MVP (simplifies Phase 1, adequate for North American launch)

**Affects**:
- Session query latency (p95 < 100ms requirement, FR-006)
- Email delivery latency (Resend multi-region already)
- Monitoring thresholds

**Decision**: ___________________

---

### C6: Monitoring Platform Selection

**Question**: Which platform should host dashboards and alerts—Netlify built-in observability, or third-party (Datadog, New Relic, Grafana)?

**Impact**:
- Netlify built-in: Included, minimal setup, adequate for MVP, limited dashboards
- Third-party (Datadog): Advanced dashboards, $, overkill for MVP
- Hybrid (Netlify + Grafana): Mix built-in + open-source, deferred to scale

**Recommendation**: Netlify built-in for MVP (included, sufficient, simplify stack)

**Affects**:
- Alert routing (Slack/email via Netlify)
- Dashboard visibility (ops/engineering)
- Instrumentation scope (function metrics only vs custom events)

**Decision**: ___________________

---

### C7: CDN Cache TTL for Chapter Content

**Question**: What cache TTL should chapters use at CDN—7 days (stable content), 1 day (agility), or no-cache (live)?

**Impact**:
- 7 days: Highest cache hit ratio, lowest CDN cost, risk stale content if emergency edit needed
- 1 day: Faster updates, still good hit ratio, balanced
- no-cache: Every request reaches origin, highest freshness, higher latency/cost

**Recommendation**: 7 days (chapters infrequently updated, acceptable for Ash's approval workflow)

**Affects**:
- Core Web Vitals (LCP impact via CDN latency)
- Chapter update agility (must wait 7 days for cache expiry)
- CDN cost (fewer origin requests)

**Decision**: ___________________

---

### C8: Session Cleanup Strategy

**Question**: Should expired sessions be cleaned up in real-time (on query) or batch (hourly/daily background job)?

**Impact**:
- Real-time cleanup: Blobs records deleted immediately, slightly higher per-request latency, simpler (no background job)
- Batch cleanup: Blobs records linger 24+ hours, lower per-request latency, requires background job, eventual consistency acceptable

**Recommendation**: Batch cleanup (hourly via Netlify Functions) — reduces per-request latency, acceptable for session management

**Affects**:
- Session query latency (FR-006)
- Blobs storage usage (temporary growth until cleanup runs)
- Monitoring for failed cleanup jobs

**Decision**: ___________________

---

## Validation & Consensus

**Clarifications consolidated by**: Claude Haiku 4.5  
**Date prepared**: 2026-12-03  
**Awaiting decisions from**: Ash Shaw (owner)

---

## Next Steps

1. Ash reviews clarifications and provides decisions (C1–C8)
2. Update spec.md with decided directions
3. Run `/speckit-plan` to generate implementation plan
4. Run `/speckit-tasks` to decompose into actionable work
5. Consolidate PR with all 4 Spec 008 artifacts (spec, clarifications, plan, tasks)

---

*Clarifications prepared for owner decision authorization*
