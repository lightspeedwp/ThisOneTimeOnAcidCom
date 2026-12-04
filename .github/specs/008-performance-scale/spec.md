# Feature Specification: Performance & Scale

**Feature Branch**: `task/spec-008-cascade-decisions`

**Created**: 2026-12-03

**Status**: Ready for Implementation (all owner decisions confirmed 2026-12-04)

**Input**: Specs 005–007 decisions locked. Document performance and infrastructure cascade: Netlify Blobs storage optimization, email delivery at scale (Resend), session management scalability, ebook reader performance, and monitoring/alerting for production reliability.

---

## Decision Cascade from Specs 005–007

**Spec 005 (Reader Access) locked decisions → 008 storage & email:**
- Email provider: **Resend** (native Netlify integration)
- Storage: **Netlify Blobs** with salted hashing, atomic consume-once
- Session credential: **HttpOnly Secure SameSite=Lax cookie**
- Deployment: **Netlify production + auto-deploy on `main`**

**Spec 006 (Session Management) locked decisions → 008 session scalability:**
- 30-day rolling session window (extends from last activity)
- Activity tracking: creation, renewal, termination timestamps
- Concurrent device limits (configurable, affects session storage volume)
- Cross-device sync: **Broadcast Channel API** + shared cookie

**Spec 007 (Book Distribution) locked decisions → 008 reader performance:**
- Unlimited bookmarks (localStorage + potential sync to backend)
- Newsletter + ebook reader pages (high read traffic expected)
- Chapter navigation, theme persistence, last-read position restoration
- Email verification gating (email delivery SLA critical)

---

## Performance & Scale Implications

### 8.1 Storage Scaling (Netlify Blobs)

**Impact**: Specs 005 & 006 require Netlify Blobs for:
- Verification codes (10-minute TTL, consumed once)
- Session records (30-day rolling, concurrent device tracking)
- Activity logs (audit trail for session events)

**Decisions needed**:
- Key/value organization strategy (by user, by code, by session, by timestamp)
- TTL enforcement (automatic cleanup for expired codes/sessions)
- Concurrent read/write volume (expected simultaneous readers)
- Failover/retry strategy for Blobs unavailability

**Recommended approach**:
- Verification codes: `codes/{email}_{timestamp}_{hash}` with 10-minute TTL
- Sessions: `sessions/{deviceId}_{email}` with 30-day rolling TTL, updated on activity
- Activity log: `activities/{sessionId}/{timestamp}_{eventType}` immutable, 12-month retention
- Concurrent design: atomic read-modify-write for session renewal to prevent race conditions

---

### 8.2 Email Delivery at Scale (Resend)

**Impact**: Specs 005 & 007 require Resend for:
- Verification code emails (1 per signup, 10-minute validity window)
- Newsletter confirmation emails (double opt-in via Brevo workflows)
- Potential rate-limiting: 5-minute cooldown, 10/hour IP limit

<<<<<<< HEAD
**Owner decision (confirmed)**:
- Email delivery SLA: **< 30 seconds** (non-blocking on user journey, acceptable latency for verification flow)

**Implementation approach**:
- Resend for transactional (verification codes)
- Brevo for newsletters (double opt-in, list management)
- Queueing strategy: in-memory + Netlify Edge Functions for immediate delivery, Blobs for retry state
- Monitoring: delivery rate (target 99.5%), bounce rate (alert > 5%), complaint rate
- Fallback: implement retry logic with Blobs state tracking if Resend quota exceeded
=======
**Decisions needed**:
- Resend account limits (deliverability, rate limits, bounce handling)
- Fallback strategy if Resend quota exceeded
- Email template versioning (approval workflow for updates)
- Bounce/complaint handling and list hygiene

**Recommended approach**:
- Resend for transactional (verification codes)
- Brevo for newsletters (double opt-in, list management)
- Monitoring: delivery rate, bounce rate, complaint rate
- Queueing strategy: in-memory + Netlify Edge Functions for immediate delivery, Blobs for retry state
>>>>>>> origin/main

---

### 8.3 Session Management Scalability

**Impact**: Spec 006 requires tracking sessions at scale:
- Multiple concurrent sessions per reader (device limits)
- 30-day rolling window (activity-based expiry)
- Broadcast Channel sync across browser tabs

<<<<<<< HEAD
**Owner decisions (confirmed)**:
- Activity event write frequency: **sampled every 30 seconds** (reduces Blobs write volume, acceptable accuracy)
- Stale session cleanup strategy: **batch cleanup via hourly Netlify Functions job** (reduces per-request latency)

**Implementation approach**:
- Session record: `{sessionId, deviceId, email, createdAt, lastActivityAt, expiresAt}`
- Activity sampling: log activity every 30 seconds (reduce write volume, acceptable for session extension logic)
- Concurrent cleanup: background job on Netlify Functions (hourly, removes expired sessions)
=======
**Decisions needed**:
- Session storage volume growth (expected readers × devices × 30 days)
- Concurrent session query performance (device limit checks)
- Activity event write frequency (every chapter load? every 30 seconds?)
- Stale session cleanup strategy (batch, real-time, or lazy)

**Recommended approach**:
- Session record: `{sessionId, deviceId, email, createdAt, lastActivityAt, expiresAt}`
- Activity sampling: log activity every 30 seconds (reduce write volume)
- Concurrent cleanup: background job on Netlify Functions (hourly, removes expired)
>>>>>>> origin/main
- Device limit: query session count per reader (< 5ms p95 latency target)

---

### 8.4 Reader Performance (Ebook & Newsletter)

**Impact**: Spec 007 reader pages need fast load times:
- Table of contents rendering (all chapters visible)
- Chapter content delivery (cached, paginated, lazy-loaded)
- Theme/bookmark persistence (localStorage + potential backend sync)
- Page responsiveness (mobile 768px, tablet 1024px, desktop)

<<<<<<< HEAD
**Owner decisions (confirmed)**:
- Bookmark persistence: **localStorage only for MVP** (simplifies Phase 1, no backend dependency; multi-device sync deferred to future)
- CDN cache TTL for chapters: **7 days** (high cache hit ratio, acceptable for infrequent updates; emergency edits require manual cache purge)

**Implementation approach**:
- Chapters: static HTML + CSS, cached at CDN with 7-day TTL (purge on chapter updates)
- Pagination: full chapter in initial request (typical chapter <100KB for fast load)
- Bookmarks: localStorage primary (no backend sync for MVP)
=======
**Decisions needed**:
- Chapter content delivery: static pages, CDN cache headers, or dynamic API
- Pagination strategy: full chapter in one request or progressive loading
- Bookmark sync: localStorage only vs. backend persistence
- Performance targets (LCP, INP, CLS Core Web Vitals)

**Recommended approach**:
- Chapters: static HTML + CSS, cached at CDN (long TTL, purge on chapter updates)
- Pagination: full chapter in initial request (typical chapter <100KB)
- Bookmarks: localStorage primary, optional backend sync for multi-device readers (future)
>>>>>>> origin/main
- Performance targets: LCP < 2.5s, INP < 100ms, CLS < 0.1 (desktop/mobile)

---

### 8.5 Monitoring & Alerting

**Impact**: Specs 005–007 production reliability requires observability:
- Session lifecycle events (creation/renewal/termination)
- Email delivery confirmation (sent/bounced/complained)
- Code consumption (success/expiry/invalid attempts)
- Netlify Blobs performance (latency, quota usage)

<<<<<<< HEAD
**Owner decision (confirmed)**:
- Monitoring platform: **Netlify built-in observability** (included in production, adequate for MVP; third-party integration deferred to scale phase)

**Implementation approach**:
- Logging: Netlify built-in functions logging + Blobs metrics
- Alert thresholds: Netlify Functions timeout, Resend quota 80%+, verification failure rate > 5%, Blobs quota 80%+
- Dashboard: reader activity heatmap, session distribution, email delivery metrics, function cold start tracking
- Tracing: OpenTelemetry-compatible (future instrument via Netlify Observability on scale phase)
=======
**Decisions needed**:
- Logging destination (Netlify built-in, third-party, or custom)
- Alert thresholds (email bounce rate, Blobs quota %, session expiry lag)
- Dashboard metrics (reader count, session duration, verification success rate)
- Performance tracing (function duration, cold start impact)

**Recommended approach**:
- Logging: Netlify built-in functions logging + Blobs metrics
- Alerts: Netlify Functions timeout, Resend quota 80%+, verification failure rate > 5%
- Dashboard: reader activity heatmap, session distribution, email delivery metrics
- Tracing: OpenTelemetry-compatible (future instrument via Netlify Observability)
>>>>>>> origin/main

---

### 8.6 Infrastructure & Deployment

**Impact**: Spec 005 locks **Netlify production + auto-deploy on `main`**:
- All features deployed through Netlify auto-deploy trigger
- Functions scale horizontally (Netlify managed)
- Edge caching via CDN (content delivery acceleration)
- Blobs storage region (default or configurable)

<<<<<<< HEAD
**Owner decision (confirmed)**:
- Blobs region: **default us-east-1** (simplest for MVP, adequate for North American launch; multi-region deferred to scale phase)

**Implementation approach**:
- CDN cache: chapter HTML 7 days, assets 30 days, auth endpoints cache=no-store
- Functions: 30s timeout, 1GB memory (default adequate for Blobs I/O)
- Blobs region: default us-east-1 (monitor latency; adjust if global expansion needed)
=======
**Decisions needed**:
- CDN cache headers for static content (chapters, assets)
- Functions timeout and memory allocation (code/session handlers)
- Blobs region selection (latency impact on global readers)
- Vercel preview environment (PR previews remain on Vercel for testing)

**Recommended approach**:
- CDN cache: chapter HTML 7 days, assets 30 days, auth endpoints cache=no-store
- Functions: 30s timeout, 1GB memory (default adequate for Blobs I/O)
- Blobs region: default (us-east-1) or closest to readers (needs monitoring)
>>>>>>> origin/main
- Preview deployments: remain on Vercel for fast PR feedback

---

## User Scenarios & Testing *(cascade-focused)*

### Scenario 1 - 100 Concurrent Readers at Launch

**Test**: Deploy with 100 simultaneous readers accessing chapters, requesting verification codes.

**Cascade impact**:
- Spec 005: 100 verification requests → Resend delivery + Blobs storage
- Spec 006: 100 sessions created → session query performance for device limits
- Spec 007: 100 readers → chapter CDN cache hit rate, theme/bookmark load time

**Success criteria**:
- All verification emails delivered within 30 seconds
- Session creation latency < 100ms p95
- Chapter pages load in < 2.5s (LCP)
- No Blobs quota exceeded

---

### Scenario 2 - 30-Day Rolling Session Window

**Test**: Reader active for 20 days, session extends to day 50 on day 20.

**Cascade impact**:
- Spec 006: session renewal logic + activity tracking writes
- Spec 008: Blobs TTL updates, cleanup strategy for stale records

**Success criteria**:
- Session expiry timestamp updates within 100ms of activity
- Activity log records each renewal event
- Stale sessions (> 30 days inactive) cleaned up hourly

---

### Scenario 3 - Cross-Device Session Sync

**Test**: Reader opens chapter on phone, switches to tablet, session recognized.

**Cascade impact**:
- Spec 006: Broadcast Channel API synchronization
- Spec 008: session query must reflect device limits across browsers

**Success criteria**:
- Tablet tab recognizes phone session via cookie
- Device limit enforced (if 2 device max, third device prompts re-verification)
- Activity on tablet updates shared session `lastActivityAt`

---

## Requirements *(cascade-derived)*

### Functional Requirements

- **FR-001**: Netlify Blobs MUST handle concurrent read/write for session and code operations without race conditions
- **FR-002**: Verification codes MUST expire automatically after 10 minutes (Blobs TTL)
- **FR-003**: Session records MUST update `lastActivityAt` on any authenticated request (activity sampling acceptable to reduce write volume)
- **FR-004**: Session MUST extend expiry to 30 days from current time on renewal (not from creation date)
- **FR-005**: Resend email MUST be delivered within 30 seconds of verification code request
- **FR-006**: Device limit enforcement MUST query concurrent sessions per reader with < 5ms latency
- **FR-007**: Chapter content MUST load within 2.5s LCP on broadband connections (mobile 4G acceptable degradation)
- **FR-008**: Theme preference MUST persist across page reloads and new tabs on same device
- **FR-009**: Bookmarks MUST load from localStorage on page load (no backend dependency for MVP)
- **FR-010**: Stale sessions (> 30 days inactive) MUST be cleaned up automatically (batch job or real-time cleanup)
- **FR-011**: Email bounce/complaint rate MUST be monitored; > 5% bounce rate triggers alert
- **FR-012**: Netlify Blobs quota usage MUST be monitored; > 80% triggers alert

### Non-Functional Requirements

- **NFR-001**: Session query p95 latency < 100ms (device limit checks)
- **NFR-002**: Email delivery SLA: 99.5% within 1 minute of request
- **NFR-003**: Core Web Vitals target: LCP < 2.5s, INP < 100ms, CLS < 0.1 (desktop)
- **NFR-004**: Mobile Core Web Vitals target: LCP < 4s, INP < 300ms, CLS < 0.25 (4G network)
- **NFR-005**: Function cold start impact < 500ms (Netlify default acceptable)
- **NFR-006**: Session storage TTL enforcement within 24 hours of expiry (eventual consistency acceptable)

---

## Success Criteria *(cascade-focused)*

- ✅ Specs 005–007 locked decisions clearly traced to Spec 008 performance requirements
- ✅ Netlify Blobs storage strategy documents concurrency, TTL, and cleanup
- ✅ Email delivery SLA documented (Resend + fallback strategy)
- ✅ Session scalability design supports concurrent devices, rolling window, and monitoring
- ✅ Reader performance targets (Core Web Vitals) established for ebook pages
- ✅ Monitoring/alerting strategy covers critical failure modes
- ✅ Infrastructure decisions (CDN, Functions, Blobs region) documented with rationale

---

<<<<<<< HEAD
## Owner Decisions (Confirmed 2026-12-04)

| ID | Decision | Confirmed |
|---|----------|-----------|
| **C1** | Email delivery SLA | < 30 seconds (non-blocking on user journey) ✅ |
| **C2** | Session activity logging | Sampled every 30 seconds (reduces Blobs write volume) ✅ |
| **C3** | Target concurrent readers | 100 concurrent at launch (medium scale, requires monitoring) ✅ |
| **C4** | Bookmark persistence | localStorage only for MVP (backend sync deferred to future) ✅ |
| **C5** | Monitoring platform | Netlify built-in observability (third-party deferred to scale phase) ✅ |
| **C6** | CDN cache TTL for chapters | 7 days (high cache hit, acceptable for infrequent updates) ✅ |
| **C7** | Blobs region | Default us-east-1 (simplest for MVP, multi-region deferred) ✅ |
| **C8** | Session cleanup strategy | Batch cleanup hourly via Netlify Functions (reduces per-request latency) ✅ |
=======
## Clarifications Needed

- **C1**: What is acceptable email delivery latency for verification codes? (Recommended: < 30s, non-blocking on user journey)
- **C2**: Should session activity be logged for every chapter load, or sampled (e.g., every 30 seconds)? (Recommended: sampled to reduce Blobs write volume)
- **C3**: What is the target concurrent reader count for initial launch? (Affects Blobs quota sizing and monitoring thresholds)
- **C4**: Should bookmarks be synced to backend for multi-device access, or remain localStorage-only for MVP? (Recommended: localStorage only for MVP)
- **C5**: What monitoring platform should host dashboards and alerts? (Recommended: Netlify built-in observability + third-party if needed later)

---

## Open Decisions

1. **Storage key naming**: Which strategy for Blobs keys (by user, by resource, by timestamp)?
2. **Email queueing**: In-memory, Blobs-based, or external queue for delivery retry?
3. **Blobs region**: default us-east-1 or closest to readers (requires geo-distribution data)?
4. **CDN TTL**: 7 days for chapters (suitable for infrequent updates), or shorter for agility?
5. **Monitoring platform**: Netlify built-in sufficient, or integrate third-party (Datadog, New Relic, Grafana)?
6. **Bookmark backend sync**: MVP scope (localStorage only) or include backend persistence?
>>>>>>> origin/main

---

## Related Specifications

- **Spec 005**: Reader Access (email verification, storage, deployment)
- **Spec 006**: Reader Access Session Management (session lifecycle, device limits)
- **Spec 007**: Book Distribution Pages (ebook reader, newsletter, performance targets)
- **Spec 004**: Book Website Make (navigation, design system baseline)

---

*Specification cascade documented 2026-12-03*
<<<<<<< HEAD
*Owner decisions confirmed 2026-12-04*
*Status: Ready for Implementation*
*Next: Proceed to plan.md review, then task breakdown and implementation Phase 1*
=======
*Status: Draft - awaiting clarification and decision authorization*
>>>>>>> origin/main
