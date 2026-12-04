# Spec 008: Performance & Scale — Task Breakdown

**Generated**: 2026-12-03  
**Status**: Draft (pending clarification decisions)  
**Total Tasks**: 42 actionable items across 6 phases

---

## Phase 1: Storage & Query Optimization (W1–W2, 24h)

### P1.1 Design Blobs Schema (4h)

- [ ] **P1.1.1** Document key naming convention decision (by user vs by resource vs by timestamp)
  - Recommendation: by user + resource type (e.g., `users/{email}/codes/{codeId}`, `users/{email}/sessions/{sessionId}`)
  - Owner: Backend engineer
  - Effort: 1h
  - Deliverable: `.github/specs/008-performance-scale/blobs-schema.md`

- [ ] **P1.1.2** Define TTL strategy per resource type
  - Verification codes: 10-minute TTL
  - Sessions: 30-day TTL (rolling, extends on activity)
  - Activity logs: 12-month TTL (privacy retention)
  - Owner: Backend engineer + privacy reviewer
  - Effort: 1h
  - Reference: Spec 005 decisions.md (Decision 11)

- [ ] **P1.1.3** Document atomic operations for each resource
  - Codes: consume-once (read + mark consumed in single operation)
  - Sessions: read-modify-write (refresh expiry without race conditions)
  - Owner: Backend engineer
  - Effort: 1h
  - Test criteria: RA-T022/RA-T023 patterns

- [ ] **P1.1.4** Validate schema against concurrent access patterns
  - Scenario: two requests simultaneously redeeming same code
  - Scenario: two requests simultaneously refreshing same session
  - Owner: Backend engineer
  - Effort: 1h
  - Acceptance: both patterns pass isolated unit tests

---

### P1.2 Implement Session Query Handler (6h)

- [ ] **P1.2.1** Build "list all sessions for reader" query
  - Input: email
  - Output: array of `{sessionId, deviceId, createdAt, expiresAt, lastActivityAt}`
  - Owner: Backend engineer
  - Effort: 2h
  - Acceptance: returns all active sessions, sorted by createdAt desc

- [ ] **P1.2.2** Implement latency target validation
  - Target: < 100ms p95 latency (FR-006)
  - Measure: query time with 10+ sessions per reader
  - Owner: Backend engineer
  - Effort: 1h
  - Test: load test script (used in P6)

- [ ] **P1.2.3** Handle pagination if reader has 100+ sessions
  - Implement cursor-based pagination
  - Return: array + cursor (if more results)
  - Owner: Backend engineer
  - Effort: 2h
  - Acceptance: pagination works for extreme case

- [ ] **P1.2.4** Add error handling and retry logic
  - Handle Blobs unavailability (return 503)
  - Add exponential backoff for retries
  - Log: errors and retry attempts
  - Owner: Backend engineer
  - Effort: 1h

---

### P1.3 Implement Verification Code Storage (4h)

- [ ] **P1.3.1** Build code generation and storage handler
  - Generate: 6-digit code (or configurable)
  - Store in Blobs with 10-minute TTL
  - Return: code (for email) + storage key
  - Owner: Backend engineer
  - Effort: 1h
  - Maps to: Spec 005 RA-T005

- [ ] **P1.3.2** Implement consume-once operation
  - Atomic read-delete (get code, verify not consumed, delete)
  - Return: success (code redeemed) or error (code expired/already consumed)
  - Owner: Backend engineer
  - Effort: 1.5h
  - Test: RA-T022 (concurrent consume-once validation)

- [ ] **P1.3.3** Build retry/backoff for Blobs race conditions
  - If atomic operation fails (race), retry up to 3 times
  - Exponential backoff (100ms, 200ms, 400ms)
  - Owner: Backend engineer
  - Effort: 1h
  - Acceptance: 100% atomic success rate under low concurrency

- [ ] **P1.3.4** Add monitoring and logging
  - Log: code generation, redemption (success/failure), expiry
  - Track: 10-minute TTL enforcement
  - Owner: Backend engineer
  - Effort: 0.5h

---

### P1.4 Implement Session Storage & Renewal (5h)

- [ ] **P1.4.1** Build session creation handler
  - On verification code redemption, create session
  - Generate: sessionId, store with createdAt, expiresAt (30 days), lastActivityAt
  - Cookie: HttpOnly, Secure, SameSite=Lax with sessionId
  - Owner: Backend engineer
  - Effort: 1h
  - Maps to: Spec 005/006 RA-T007

- [ ] **P1.4.2** Implement activity-based renewal
  - On activity (chapter load, etc.), update lastActivityAt
  - Extend expiresAt to 30 days from current time (not creation date)
  - Decision: sampling frequency (C1 to be confirmed)
  - Owner: Backend engineer
  - Effort: 1.5h
  - Test: session renewal logic under concurrent load

- [ ] **P1.4.3** Build session expiry validation
  - On authenticated request, check if expiresAt < now
  - If expired, return 401 (prompt re-verification)
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P1.4.4** Implement session termination
  - On explicit sign-out, delete session from Blobs
  - Also delete associated activities (optional, for cleanup)
  - Owner: Backend engineer
  - Effort: 1h
  - Maps to: FR-007

- [ ] **P1.4.5** Add error handling and monitoring
  - Handle Blobs unavailability, rate limits, quota
  - Log: session creation, renewal, expiry, termination
  - Owner: Backend engineer
  - Effort: 0.5h

---

### P1.5 Implement Cleanup Job (5h)

- [ ] **P1.5.1** Build hourly cleanup scheduled function
  - Trigger: Netlify Functions scheduler (hourly)
  - Query: all sessions with expiresAt < now
  - Delete: expired sessions + associated activity logs
  - Owner: Backend engineer
  - Effort: 2h
  - Maps to: FR-010

- [ ] **P1.5.2** Implement batch deletion with limits
  - Delete in batches (e.g., 100 at a time) to avoid timeouts
  - Track: total deleted, time elapsed
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P1.5.3** Add monitoring and alerting
  - Log: cleanup run stats (started, completed, records deleted)
  - Alert: if cleanup job fails or takes > 5 minutes
  - Dashboard metric: cleanup success rate
  - Owner: Backend engineer + ops
  - Effort: 1.5h

- [ ] **P1.5.4** Test cleanup job idempotency
  - Run twice in rapid succession
  - Verify: no duplicate deletes, consistent results
  - Owner: Backend engineer
  - Effort: 0.5h

---

## Phase 2: Email Delivery & Reliability (W2–W3, 16h)

### P2.1 Optimize Resend Integration (4h)

- [ ] **P2.1.1** Review Resend account limits and capabilities
  - Contact Resend support: deliverability limits, rate limits, quota
  - Document: account tier, monthly email limit, regional endpoints
  - Owner: Backend engineer + ops
  - Effort: 1h
  - Reference: Spec 005 Decision 1 (Resend selected)

- [ ] **P2.1.2** Implement in-memory queueing for verification codes
  - Queue: email requests in memory (small queue, not persistent)
  - Process: batch send via Resend API (1 or N requests at a time)
  - Timeout: 30 seconds to deliver (C3 decision)
  - Owner: Backend engineer
  - Effort: 1.5h
  - Acceptance: 90th percentile delivery < 30s

- [ ] **P2.1.3** Add error handling and exponential backoff
  - Resend API errors: retry up to 3 times with backoff
  - Resend quota exceeded: return error to user (they can retry)
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P2.1.4** Measure and validate delivery latency
  - Test: send 10 codes, measure end-to-end latency
  - Latency: request submitted → email delivered
  - Target: 90th percentile < 30s (C3)
  - Owner: Backend engineer
  - Effort: 0.5h

---

### P2.2 Implement Rate Limiting (4h)

- [ ] **P2.2.1** Build 5-minute email cooldown per recipient
  - On code request, check: last code sent for email > 5 minutes ago
  - If not, return 429 Too Many Requests
  - Owner: Backend engineer
  - Effort: 1h
  - Maps to: Spec 005 Decision 6 (RA-T007)

- [ ] **P2.2.2** Implement 10/hour IP rate limit
  - On code request, check: IP requests in past hour < 10
  - If not, return 429 Too Many Requests
  - Owner: Backend engineer
  - Effort: 1h
  - Maps to: Spec 005 Decision 6 (RA-T007)

- [ ] **P2.2.3** Add monitoring for rate limit events
  - Log: rate limit triggers (cooldown, IP limit)
  - Track: rate limit hit rate (% of requests that hit limit)
  - Alert: if rate limit hit rate > 10% (possible abuse pattern)
  - Owner: Backend engineer + ops
  - Effort: 1h

- [ ] **P2.2.4** Test rate limiting under load
  - Scenario: same IP, 15 requests in 1 minute (expect 10 success, 5 rate-limited)
  - Scenario: same email, 3 requests in 10 minutes (expect 2 success, 1 cooldown)
  - Owner: Backend engineer
  - Effort: 1h

---

### P2.3 Monitor Email Metrics (4h)

- [ ] **P2.3.1** Subscribe to Resend webhooks
  - Events: sent, delivered, bounced, complained, deferred
  - Endpoint: Netlify Function receiving webhooks
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P2.3.2** Build email metrics logging
  - Log events: timestamp, email, event type, bounce reason (if applicable)
  - Store in Blobs or Netlify Edge Config (queryable)
  - Owner: Backend engineer
  - Effort: 1h
  - Retention: 90 days (ops decision)

- [ ] **P2.3.3** Calculate delivery metrics
  - Delivery rate: delivered / sent %
  - Bounce rate: bounced / sent %
  - Complaint rate: complained / sent %
  - Owner: Backend engineer
  - Effort: 1h
  - Thresholds: alert if bounce > 5%, complaint > 1% (FR-012)

- [ ] **P2.3.4** Create dashboard and alerts
  - Dashboard: delivery rate, bounce rate, complaint rate (daily/weekly)
  - Alerts: bounce rate > 5%, complaint rate > 1%, failures > 10/hour
  - Channel: Slack or email via Netlify
  - Owner: Backend engineer + ops
  - Effort: 1h

---

### P2.4 Implement Fallback Strategy (4h)

- [ ] **P2.4.1** Document fallback options
  - Option A: Queue in Blobs, retry on next slot
  - Option B: Return error to user (they can retry manually)
  - Decision: TBD (C3 related, needs Ash input)
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P2.4.2** Implement selected fallback
  - If Option A: build Blobs-based retry queue
  - If Option B: build user-friendly error message
  - Owner: Backend engineer
  - Effort: 1.5h
  - Test: simulate Resend quota exceeded scenario

- [ ] **P2.4.3** Add monitoring for fallback activation
  - Log: fallback activations (quota exceeded, etc.)
  - Alert: fallback activated (needs investigation)
  - Owner: Backend engineer + ops
  - Effort: 0.5h

- [ ] **P2.4.4** Test fallback strategy
  - Scenario: Resend quota exhausted, fallback activates
  - Verify: users can recover, emails eventually delivered
  - Owner: Backend engineer
  - Effort: 1h

---

## Phase 3: Session Scalability & Cleanup (W2–W4, 32h)

### P3.1 Implement Activity Sampling (4h)

- [ ] **P3.1.1** Decide on sampling strategy
  - Decision C1: every load vs every 30 seconds
  - If sampled: implement throttling (e.g., max 1 update per 30s per session)
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P3.1.2** Build activity update handler
  - On activity (chapter load, etc.), queue update if not throttled
  - Batch updates if sampling (reduce Blobs writes)
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P3.1.3** Measure latency impact
  - Latency with activity tracking enabled: target < 100ms additional
  - Latency without sampling vs with sampling: compare
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P3.1.4** Tune sampling parameters
  - If sampling takes too long, increase interval (e.g., 60s)
  - If Blobs write volume too high, enable sampling
  - Owner: Backend engineer
  - Effort: 1h

---

### P3.2 Implement Device Limit Enforcement (6h)

- [ ] **P3.2.1** Define device limit configuration
  - Configurable max devices per reader (e.g., 2 devices)
  - Stored in environment or Netlify config
  - Owner: Backend engineer
  - Effort: 0.5h

- [ ] **P3.2.2** Build device limit check on session creation
  - Query: active sessions for reader
  - If count >= limit, prompt user: select device to terminate or re-verify
  - Owner: Backend engineer
  - Effort: 2h
  - Maps to: FR-006

- [ ] **P3.2.3** Implement device termination handler
  - User selects device to terminate
  - Delete: session for that device
  - Create: new session for current device
  - Owner: Backend engineer
  - Effort: 1.5h

- [ ] **P3.2.4** Test concurrent device limit enforcement
  - Scenario: reader on 3 devices simultaneously, limit is 2
  - Expected: 3rd device prompted, can terminate 1st or re-verify
  - Owner: Backend engineer
  - Effort: 1.5h

- [ ] **P3.2.5** Add monitoring
  - Log: device limit enforcements
  - Track: % of readers hitting device limit
  - Owner: Backend engineer
  - Effort: 0.5h

---

### P3.3 Implement Cross-Tab Sync (6h)

- [ ] **P3.3.1** Understand Broadcast Channel API
  - Research: Broadcast Channel support across browsers
  - Fallback for browsers without support (cookies only)
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P3.3.2** Implement session creation broadcast
  - On successful verification, post session to Broadcast Channel
  - Payload: `{type: 'sessionCreated', sessionId, email, deviceId}`
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P3.3.3** Implement tab listening for session events
  - Tab 2 listens for 'sessionCreated' from Broadcast Channel
  - On receive: update local session state, enable chapter access
  - Fallback: rely on cookie if Broadcast Channel unavailable
  - Owner: Frontend engineer
  - Effort: 2h

- [ ] **P3.3.4** Test cross-tab scenarios
  - Scenario 1: Tab 1 creates session, Tab 2 recognizes via Broadcast Channel
  - Scenario 2: Tab 1 closes, Tab 2 continues reading (cookie persists)
  - Scenario 3: Browser without Broadcast Channel support (fallback to cookie)
  - Owner: Frontend engineer
  - Effort: 2h

---

### P3.4 Implement Activity Logging (4h)

- [ ] **P3.4.1** Define activity event schema
  - Events: created, renewed, terminated
  - Fields: timestamp, sessionId, email, deviceId, eventType, metadata (IP, user agent, etc.)
  - Owner: Backend engineer
  - Effort: 0.5h

- [ ] **P3.4.2** Build activity logging handler
  - Log events to Blobs under `activities/{sessionId}/{timestamp}_{eventType}`
  - Include metadata for security audit trail
  - Owner: Backend engineer
  - Effort: 1h
  - Maps to: FR-012

- [ ] **P3.4.3** Implement activity history query
  - Query: all activities for given session/email
  - Return: sorted by timestamp (newest first), paginated
  - Owner: Backend engineer
  - Effort: 1.5h

- [ ] **P3.4.4** Add retention and cleanup
  - Retention: 12 months (privacy policy)
  - Cleanup: delete activities older than 12 months (in P1.5 cleanup job)
  - Owner: Backend engineer
  - Effort: 1h

---

### P3.5 Implement Cleanup Job (4h)

- [ ] **P3.5.1** Build cleanup job for stale sessions
  - Scheduled: hourly via Netlify Functions
  - Delete: sessions with expiresAt < now
  - Also delete: activities older than 12 months
  - Owner: Backend engineer
  - Effort: 2h
  - Maps to: FR-010

- [ ] **P3.5.2** Implement batch deletion
  - Delete in batches (100 records at a time)
  - Track: total deleted, time elapsed
  - Log: cleanup stats
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P3.5.3** Add error handling and monitoring
  - Alert: cleanup job fails or takes > 5 minutes
  - Log: cleanup stats per run (success/failure, records deleted)
  - Owner: Backend engineer + ops
  - Effort: 1h

---

### P3.6 Performance Testing (8h)

- [ ] **P3.6.1** Build load test script
  - Scenario: 100 concurrent session creations
  - Measure: latency p50/p95/p99, error rate, Blobs quota
  - Owner: Backend engineer
  - Effort: 2h

- [ ] **P3.6.2** Run load test and collect metrics
  - Ramp: 10 → 50 → 100 concurrent readers over 10 minutes
  - Measure: session creation latency, success rate, quota usage
  - Expected: < 100ms p95, 0% errors
  - Owner: Backend engineer
  - Effort: 2h

- [ ] **P3.6.3** Test device limit query performance
  - Scenario: query session count with 100+ sessions per reader
  - Measure: query latency p95
  - Target: < 100ms p95 (FR-006)
  - Owner: Backend engineer
  - Effort: 1.5h

- [ ] **P3.6.4** Test activity sampling impact
  - Measure: latency with and without activity sampling
  - Measure: Blobs write volume impact
  - Tune: sampling interval if needed
  - Owner: Backend engineer
  - Effort: 2.5h

---

## Phase 4: Reader Performance & CDN (W3–W5, 28h)

### P4.1 Configure CDN Cache Headers (3h)

- [ ] **P4.1.1** Set chapter content cache headers
  - Cache-Control: max-age=604800 (7 days)
  - Decision C7: 7 days suitable for chapters (to be confirmed)
  - Owner: Backend engineer
  - Effort: 0.5h

- [ ] **P4.1.2** Set asset cache headers
  - CSS/JS: Cache-Control: max-age=2592000 (30 days)
  - Images: Cache-Control: max-age=1209600 (14 days)
  - Owner: Backend engineer
  - Effort: 0.5h

- [ ] **P4.1.3** Set auth endpoints cache policy
  - Cache-Control: no-store (no caching)
  - Applies to: session validation, verification endpoints
  - Owner: Backend engineer
  - Effort: 0.5h

- [ ] **P4.1.4** Implement cache purge on chapter updates
  - Triggered: when Ash approves chapter for publication
  - Purge: chapter HTML from CDN cache
  - Verification: new version visible immediately
  - Owner: Backend engineer
  - Effort: 1.5h
  - Maps to: Spec 007 chapter publication workflow

---

### P4.2 Optimize Chapter Delivery (5h)

- [ ] **P4.2.1** Measure chapter content size
  - Typical chapter size (HTML, assets, images)
  - If > 500KB, consider pagination or lazy loading
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.2.2** Optimize chapter HTML
  - Minify HTML
  - Remove unused CSS/JS
  - Measure: before/after sizes
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.2.3** Implement lazy loading for images (if any)
  - Loading="lazy" for images below fold
  - Measure: LCP impact
  - Owner: Frontend engineer
  - Effort: 1.5h

- [ ] **P4.2.4** Measure and validate LCP/TTFB
  - Target: LCP < 2.5s (desktop), < 4s (mobile 4G)
  - Measure: with real chapter content, real CDN
  - Owner: Frontend engineer
  - Effort: 1.5h

---

### P4.3 Optimize Theme & Bookmark Loading (4h)

- [ ] **P4.3.1** Load theme preference on page load
  - Source: localStorage key `theme`
  - Apply immediately (before DOM render if possible)
  - Fallback: system preference if localStorage unavailable
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.3.2** Load bookmarks from localStorage
  - On page load, fetch bookmarks array
  - Render bookmark markers in chapter content
  - Measure: time to render bookmarks
  - Target: < 500ms (P4.3)
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.3.3** Handle localStorage unavailability
  - Browser privacy mode: localStorage may be unavailable
  - Fallback: render page without saved preferences
  - Alert: notify user (optional)
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.3.4** Measure combined load time
  - Measure: time from page load to bookmarks rendered
  - Target: < 500ms
  - Owner: Frontend engineer
  - Effort: 1h

---

### P4.4 Implement Last-Read Position Restoration (4h)

- [ ] **P4.4.1** Store current chapter on client
  - On page load, store current chapter ID in localStorage
  - On navigation, update stored chapter
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.4.2** Restore last-read position on page load
  - On page load, check localStorage for last chapter
  - If exists, navigate to that chapter
  - If not (first visit), show chapter 1
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.4.3** Implement scroll position restoration (optional)
  - Store scroll position per chapter
  - Restore on return (e.g., back button)
  - Owner: Frontend engineer
  - Effort: 1.5h

- [ ] **P4.4.4** Test position restoration
  - Scenario: reader on chapter 3, refreshes page
  - Expected: lands on chapter 3 (not chapter 1)
  - Owner: Frontend engineer
  - Effort: 0.5h

---

### P4.5 Performance Audit & Optimization (6h)

- [ ] **P4.5.1** Run Lighthouse audit on chapter pages
  - Desktop and mobile viewports
  - Identify bottlenecks (LCP, FCP, CLS, TBT)
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.5.2** Optimize images and assets
  - Compress images (WebP, JPEG)
  - Minify CSS and JS
  - Remove unused assets
  - Owner: Frontend engineer
  - Effort: 2h

- [ ] **P4.5.3** Optimize fonts and typography
  - Font-display: swap (avoid invisible text)
  - Preload critical fonts
  - Subset fonts if possible
  - Owner: Frontend engineer
  - Effort: 1.5h

- [ ] **P4.5.4** Target Lighthouse score > 90
  - Run Lighthouse, verify score
  - If < 90, iteratively optimize
  - Owner: Frontend engineer
  - Effort: 1.5h

---

### P4.6 Mobile Performance Testing (4h)

- [ ] **P4.6.1** Test on mobile viewport (768px)
  - Responsive design check: layout correct, text readable
  - Measure: LCP, INP, CLS on mobile
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.6.2** Test on 4G network (simulated)
  - Use Lighthouse throttling: 1.6 Mbps down, 750 Kbps up, 150ms latency
  - Measure: LCP target < 4s, INP < 300ms, CLS < 0.25
  - Owner: Frontend engineer
  - Effort: 1.5h

- [ ] **P4.6.3** Identify and fix mobile bottlenecks
  - LCP too slow: optimize images, CSS, fonts
  - INP too high: defer non-critical JS, optimize event handlers
  - CLS too high: reserve space for ads, images, fonts
  - Owner: Frontend engineer
  - Effort: 1h

- [ ] **P4.6.4** Final mobile validation
  - Verify targets met on mobile 4G (p90 acceptable)
  - Owner: Frontend engineer
  - Effort: 0.5h

---

## Phase 5: Monitoring, Alerting & Dashboards (W4–W6, 12h)

### P5.1 Instrument Functions (4h)

- [ ] **P5.1.1** Add timing metrics to handlers
  - Measure: function execution time (start to end)
  - Track: handler name, duration, error (if any)
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P5.1.2** Measure cold start impact
  - Separate metric: cold start vs warm start duration
  - Track: how often cold starts occur
  - Target: cold start < 500ms (NFR-005)
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P5.1.3** Add error tracking
  - Log: error type, message, stack trace
  - Track: error rate by handler
  - Alert: if error rate > 1%
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P5.1.4** Add Blobs operation metrics
  - Track: Blobs read/write counts, latency, errors
  - Alert: if Blobs unavailable or latency > 500ms
  - Owner: Backend engineer
  - Effort: 1h

---

### P5.2 Monitor Blobs Quota (3h)

- [ ] **P5.2.1** Build quota monitoring query
  - Query: current Blobs usage (objects, storage bytes)
  - Run: periodically (hourly or on-demand)
  - Owner: Backend engineer + ops
  - Effort: 1h

- [ ] **P5.2.2** Implement alert at 80% quota
  - Alert: Blobs quota 80%+ full
  - Channel: Slack or email
  - Owner: Backend engineer + ops
  - Effort: 1h

- [ ] **P5.2.3** Create quota usage dashboard
  - Display: current usage, trend over time
  - Calculate: projected time to quota exhaustion
  - Owner: Backend engineer + ops
  - Effort: 1h

---

### P5.3 Collect Email Metrics (3h)

- [ ] **P5.3.1** Subscribe to Resend webhooks (already in P2)
  - Ensure: all events captured (sent, bounced, complained, delivered)
  - Owner: Backend engineer
  - Effort: 0 (done in P2)

- [ ] **P5.3.2** Calculate delivery rate metrics
  - Delivery rate: delivered / sent %
  - Bounce rate: bounced / sent %
  - Complaint rate: complained / sent %
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P5.3.3** Implement email metric alerts
  - Alert: bounce rate > 5%
  - Alert: complaint rate > 1%
  - Alert: delivery failures > 10/hour
  - Owner: Backend engineer + ops
  - Effort: 1h

- [ ] **P5.3.4** Create email metrics dashboard
  - Display: delivery rate, bounce rate, complaint rate (daily/weekly)
  - Display: average delivery latency
  - Owner: Backend engineer + ops
  - Effort: 1h

---

### P5.4 Log Session Events (2h)

- [ ] **P5.4.1** Instrument session handlers
  - Log: on session creation, renewal, termination
  - Fields: timestamp, sessionId, email, deviceId, eventType
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P5.4.2** Create session event query
  - Query: all events for given session/email
  - Return: paginated, sorted by timestamp
  - Owner: Backend engineer
  - Effort: 1h

---

### P5.5 Create Dashboards (3h)

- [ ] **P5.5.1** Build reader activity dashboard
  - Display: sign-ups per day, active readers, return rate
  - Metrics: calculated from session events
  - Owner: Backend engineer + ops
  - Effort: 1h

- [ ] **P5.5.2** Build session distribution dashboard
  - Display: average session duration, devices per reader, distribution by chapter
  - Metrics: calculated from session events + activity logs
  - Owner: Backend engineer + ops
  - Effort: 1h

- [ ] **P5.5.3** Build performance dashboard
  - Display: function latency (p50/p95/p99), cold starts, error rate
  - Display: Blobs operation latency, quota usage
  - Display: chapter page LCP, mobile performance
  - Owner: Backend engineer + ops
  - Effort: 1h

---

### P5.6 Configure Alerts (2h)

- [ ] **P5.6.1** Set up Functions timeout alerts
  - Alert: if 5 consecutive function timeouts
  - Channel: Slack or email
  - Owner: Backend engineer + ops
  - Effort: 0.5h

- [ ] **P5.6.2** Set up Blobs quota alerts
  - Alert: quota > 80%
  - Owner: Backend engineer + ops
  - Effort: 0.5h

- [ ] **P5.6.3** Set up email delivery alerts
  - Alert: bounce rate > 5%, failures > 10/hour
  - Owner: Backend engineer + ops
  - Effort: 0.5h

- [ ] **P5.6.4** Set up session cleanup alerts
  - Alert: cleanup job fails or takes > 5 minutes
  - Owner: Backend engineer + ops
  - Effort: 0.5h

---

## Phase 6: Load Testing & Validation (W5–W6, 8h)

### P6.1 Load Test Session Creation (3h)

- [ ] **P6.1.1** Build load test script (Locust, k6, or similar)
  - Scenario: ramp from 10 → 50 → 100 concurrent readers
  - Duration: 10 minutes total ramp
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P6.1.2** Run load test and collect metrics
  - Measure: session creation latency (p50, p95, p99)
  - Measure: error rate, Blobs quota consumption
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P6.1.3** Analyze results and identify bottlenecks
  - Expected: < 100ms p95, 0% errors, quota growing linearly
  - If missed: identify bottleneck (Blobs latency, function duration, etc.)
  - Owner: Backend engineer
  - Effort: 1h

---

### P6.2 Load Test Chapter Access (3h)

- [ ] **P6.2.1** Build chapter access load test
  - Scenario: 100 concurrent authenticated readers accessing chapters
  - Duration: 10 minutes
  - Owner: Frontend/Backend engineer
  - Effort: 1h

- [ ] **P6.2.2** Run load test and collect metrics
  - Measure: chapter page load time (LCP, TTFB)
  - Measure: CDN cache hit rate, error rate
  - Owner: Frontend/Backend engineer
  - Effort: 1h

- [ ] **P6.2.3** Analyze results
  - Expected: LCP < 2.5s, cache hit > 95%, 0% errors
  - If missed: identify bottleneck (CDN, function, assets)
  - Owner: Frontend/Backend engineer
  - Effort: 1h

---

### P6.3 Load Test Email Volume (2h)

- [ ] **P6.3.1** Build email load test
  - Scenario: 100 verification code requests in 1 minute
  - Owner: Backend engineer
  - Effort: 0.5h

- [ ] **P6.3.2** Run load test and collect metrics
  - Measure: delivery latency (p50, p95), error rate, Resend quota impact
  - Owner: Backend engineer
  - Effort: 0.5h

- [ ] **P6.3.3** Analyze results
  - Expected: < 30s p95, 0% errors, quota consumption tracked
  - If missed: identify bottleneck (Resend rate limit, cooling down, etc.)
  - Owner: Backend engineer
  - Effort: 1h

---

### P6.4 Load Test Device Limits (2h)

- [ ] **P6.4.1** Build device limit load test
  - Scenario 1: 10 readers, 10 device queries each simultaneously
  - Scenario 2: stress test with 10 readers × 20 devices (200 concurrent sessions)
  - Owner: Backend engineer
  - Effort: 1h

- [ ] **P6.4.2** Run load tests and collect metrics
  - Measure: query latency (p50, p95), error rate
  - Expected: < 100ms p95, 0% errors
  - Owner: Backend engineer
  - Effort: 1h

---

### P6.5 Validate Dashboards (1h)

- [ ] **P6.5.1** Verify metrics appear during load test
  - Run dashboards while load test runs
  - Check: reader activity, session distribution, performance metrics
  - Owner: Backend engineer + ops
  - Effort: 0.5h

- [ ] **P6.5.2** Validate dashboard update frequency
  - Expected: metrics update every 1–5 minutes
  - Owner: Backend engineer + ops
  - Effort: 0.5h

---

### P6.6 Document Findings & Go/No-Go Decision (1h)

- [ ] **P6.6.1** Write load test report
  - Scenarios run, results (p50/p95/p99 latencies, error rates)
  - Bottlenecks identified, recommendations for optimization
  - Performance targets met / not met (justify any misses)
  - Owner: Backend engineer
  - Effort: 0.5h

- [ ] **P6.6.2** Make go/no-go decision
  - Go: all performance targets met, monitoring working
  - No-go: targets missed, issues identified, requires optimization
  - Decision: documented in report, communicated to team
  - Owner: Tech lead / Ash
  - Effort: 0.5h

---

## Task Prioritization & Dependencies

**Critical Path (must complete in order)**:
1. P1 (storage optimization) → 2. P3 (session scalability) → 3. P5 (monitoring) → 4. P6 (validation)

**Parallel Opportunities**:
- P2 (email) can start once P1.1 schema designed
- P4 (reader perf) can start immediately (depends on Spec 007)
- P5 (monitoring) can start once individual components (P1–P4) have instrumentation points

**Blocking Issues**:
- Clarifications (C1–C8) must be decided before P1 implementation
- Spec 005 must be merged before P1 start
- Spec 006 must be implemented before P3 start
- Spec 007 must be implemented before P4 start

---

## Effort Summary by Role

| Role | Hours | Tasks |
|------|-------|-------|
| Backend Engineer | 70h | P1 (24h), P2 (10h), P3 (24h), P5 (8h), P6 (4h) |
| Frontend Engineer | 32h | P4 (28h), P6 (4h) |
| DevOps/Ops | 12h | P2 (6h), P5 (4h), P6 (2h) |
| Tech Lead | 6h | Planning, decisions, sign-off |
| **Total** | **120h** | **42 tasks** |

---

*Task breakdown prepared 2026-12-03*  
*Ready for execution pending clarification decisions and owner approval*
