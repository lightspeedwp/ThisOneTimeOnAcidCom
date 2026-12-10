# Specification 006: Reader Experience — Actionable Tasks

**Status:** Tasks decomposed from plan; ready for assignment  
**Timeline:** Week 3 Q1 2027, phases 1–3  
**Branch:** `feat/spec-006-reader-experience`

## Task Decomposition

### Phase 1: Reading History Collection (1 week)

**Goal:** Silent reading history collection with encryption and session lifecycle respect

#### Task 1.1: Reading History API Endpoint
- **Description:** Implement Netlify Functions endpoint to record chapter completion events
- **Files:** `netlify/functions/reading-history.ts`
- **Acceptance Criteria:**
  - Accept POST requests with `{readerId, chapterId, readTime, timestamp}`
  - Validate reader session via HttpOnly cookie (Spec 005 Decision 5)
  - Encrypt payload with per-reader AES-256 key (derived from session token, C2)
  - Store in Netlify Blobs at `reader-profiles/{readerId}/reading-history`
  - Return 201 on success, 401 on invalid session, 429 on rate limit
  - Rate limit: 10 requests per reader per chapter (prevent spam)
- **Dependencies:** Spec 005 reader access PR #699 (merge first)
- **Effort:** 2–3 hours
- **Assigned:** [Backend dev]

#### Task 1.2: Event Tracking on Chapter Completion
- **Description:** Add chapter completion tracking to reader UI
- **Files:** `src/app/components/Reader/ChapterContent.tsx`, `src/app/utils/analytics.ts`
- **Acceptance Criteria:**
  - Track when reader reaches chapter end (100% scroll or 10 min read time, whichever later)
  - Send read completion event to `reading-history` endpoint
  - Include chapterId, readTime (elapsed ms), timestamp
  - Handle offline: queue events, replay on reconnect
  - No UI changes (silent collection)
  - Log errors to console (dev only, no Sentry in Phase 1)
- **Dependencies:** Task 1.1
- **Effort:** 1–2 hours
- **Assigned:** [Frontend dev]

#### Task 1.3: Resend Integration for Email Tracking
- **Description:** Configure Resend open/click tracking for weighting recommendations later
- **Files:** `.netlify/functions/email.ts`, `src/app/utils/resend-client.ts`
- **Acceptance Criteria:**
  - Resend client configured with tracking enabled (open + click, C1)
  - Email metadata includes `readerId` for correlation
  - Track events stored in Netlify Blobs at `reader-profiles/{readerId}/engagement`
  - Engagement score: (opens + 2×clicks) / emails sent
  - Privacy notice in email footer: "We track opens to improve recommendations"
  - Resend Data Processing Agreement acknowledged (Spec 005 Decision 1)
- **Dependencies:** Task 1.1
- **Effort:** 1 hour
- **Assigned:** [Backend dev]

#### Task 1.4: Encryption & Atomic Writes Testing
- **Description:** Validate reading history encryption and Blobs atomic consume-once
- **Files:** `src/tests/reading-history.test.ts`
- **Acceptance Criteria:**
  - Unit test: per-reader AES-256 encryption/decryption works
  - Unit test: Blobs atomic write (concurrent requests → only one succeeds)
  - Integration test: session lifecycle (10 min expiry → history inaccessible)
  - Integration test: Broadcast Channel sync across tabs (reading history tied to session)
  - All tests pass; coverage ≥80% (task 1.1–1.3 combined)
  - No breaking changes to Spec 005 reader access
- **Dependencies:** Tasks 1.1–1.3
- **Effort:** 2–3 hours
- **Assigned:** [QA / backend dev]

#### Task 1.5: Phase 1 Validation & Merge
- **Description:** Validate Phase 1 end-to-end; prepare for Phase 2
- **Files:** `docs/PHASE_1_VALIDATION.md`
- **Acceptance Criteria:**
  - Reading history persists across browser refresh
  - Encryption verified (Blobs decryption only by original reader)
  - 30-day session lifecycle respected (no reading after expiry)
  - Broadcast Channel keeps history in sync across tabs
  - No impact on Spec 005 reader access (email, comments, paywall)
  - CI/CD green (all tests pass)
  - Merge PR to main
  - Publish v1.0.0-phase-1 release
- **Dependencies:** Task 1.4
- **Effort:** 1 hour (validation + release)
- **Assigned:** [Release manager]

**Phase 1 Total:** ~9–13 hours

---

### Phase 2: Recommendation Engine + Personalization UI (2 weeks)

**Goal:** Personalized recommendations based on reading history; privacy-compliant

#### Task 2.1: Recommendation Algorithm
- **Description:** Implement recommendation model (chapter similarity + engagement)
- **Files:** `netlify/functions/recommendations.ts`, `src/lib/recommendation-engine.ts`
- **Acceptance Criteria:**
  - Input: reading history (chapters read + read time), Resend events (open/click weight)
  - Algorithm: cosine similarity (TF-IDF vectors of chapter content)
  - Engagement weight: ((opens + 2×clicks) / emails_sent) × chapter_tfidf
  - Output: top 3 recommendations per reader
  - Cache recommendations in Blobs for 24h (avoid recompute)
  - Fallback: show most-read chapters if no personalization data
  - Privacy: no PII in recommendations (only chapter IDs)
- **Dependencies:** Task 1.1–1.3
- **Effort:** 3–4 hours
- **Assigned:** [Backend / ML dev]

#### Task 2.2: Daily Batch Recommendation Refresh
- **Description:** Scheduled job to refresh recommendations for all active readers
- **Files:** `netlify/functions/recommendation-batch.ts`, `.netlify/functions/scheduled.json`
- **Acceptance Criteria:**
  - Job runs daily at 00:00 UTC (C3)
  - Processes all active readers (session within last 30 days)
  - Inactive readers (30+ days): wipe recommendations (privacy, Decision 9)
  - Atomic operation (use Blobs transactions)
  - Logs completion time, success/failure rate
  - Fits within Netlify Functions time limit (10 min max)
  - Alert Ash if job fails (Slack / email notification)
- **Dependencies:** Task 2.1
- **Effort:** 1–2 hours
- **Assigned:** [Backend dev]

#### Task 2.3: Personalization Sidebar UI
- **Description:** Add "Recommended for You" section to reader dashboard
- **Files:** `src/app/components/Reader/RecommendationSidebar.tsx`, `src/app/pages/dashboard.tsx`
- **Acceptance Criteria:**
  - Display top 3 recommendations with chapter title, brief description, estimated read time
  - Responsive: desktop (sidebar) + mobile (<768px: accordion below content)
  - Click tracking: send recommendation click event to Resend
  - Fallback text: "More chapters available" if no personalization data
  - Accessibility: ARIA labels, keyboard navigation (↑↓ arrows), focus management
  - Performance: load recs in <100ms (cached, no API latency)
  - Privacy notice: "Recommendations based on your reading history"
- **Dependencies:** Task 2.1
- **Effort:** 2–3 hours
- **Assigned:** [Frontend dev]

#### Task 2.4: Privacy Review & 12-Month Inactivity Purge
- **Description:** Review recommendations against privacy policy; implement data retention
- **Files:** `.github/specs/006-reader-experience/PRIVACY_REVIEW.md`, `netlify/functions/privacy-cleanup.ts`
- **Acceptance Criteria:**
  - Privacy review document signed off by Ash (Spec 005 Decision 9)
  - Reading history + recommendations deleted after 12 months inactivity (no login)
  - Automated cleanup job: runs monthly, checks last_login timestamp
  - Privacy notice displayed to readers (location: dashboard + settings)
  - Data deletion confirmation email sent via Resend
  - No data shared with third parties (Resend + Blobs only)
  - GDPR/CCPA compliance verified (documentation)
- **Dependencies:** Tasks 2.1–2.3
- **Effort:** 2–3 hours
- **Assigned:** [Privacy reviewer (Ash) + backend dev]

#### Task 2.5: Personalization Validation & Merge
- **Description:** Validate Phase 2 recommendations; prepare for Phase 3
- **Files:** `docs/PHASE_2_VALIDATION.md`
- **Acceptance Criteria:**
  - Manual QA: recommendations sensible for test readers (Ash reviews)
  - 100 readers with ≥5 chapters read: recommendations generated correctly
  - Resend open/click events correctly weight recommendations
  - Privacy notice visible on dashboard
  - 12-month cleanup job tested (dry-run with test data)
  - CI/CD green (all tests pass)
  - Merge PR to main
  - Publish v1.0.0-phase-2 release
  - Spec 007 (payments) can proceed in parallel
- **Dependencies:** Tasks 2.1–2.4
- **Effort:** 2–3 hours
- **Assigned:** [QA / release manager]

**Phase 2 Total:** ~16–22 hours

---

### Phase 3: Freemium Paywall + Analytics Dashboard (2 weeks)

**Goal:** Launch freemium model; prepare moderation analytics for Spec 008

#### Task 3.1: Freemium Paywall Logic
- **Description:** Implement feature-based paywall (2 chapters/month free, unlimited for Subscriber)
- **Files:** `netlify/functions/chapter-access.ts`, `src/app/utils/subscription-check.ts`
- **Acceptance Criteria:**
  - Free tier: 2 chapters/month (rolling 30 days from last activity, Spec 005 Decision 5)
  - Subscriber tier: unlimited chapters
  - Check via RBAC: Reader (free) vs. Subscriber (paid), from Spec 005.2
  - Return 200 on access allowed, 402 on payment required
  - Track paywall hits in analytics (task 3.3)
  - No breaking changes to Spec 005 reader access
  - Monthly reset uses 30-day rolling window (not calendar month)
- **Dependencies:** Tasks 2.1–2.5, Spec 007 subscription status API
- **Effort:** 2–3 hours
- **Assigned:** [Backend dev]

#### Task 3.2: Upgrade CTA & Freemium UI
- **Description:** Display upgrade prompt when free reader hits monthly limit
- **Files:** `src/app/components/Paywall/UpgradeCTA.tsx`, `src/app/pages/chapter.tsx`
- **Acceptance Criteria:**
  - Paywall modal appears after reader reaches 2 chapters/month
  - CTA: "Subscribe to Unlimited Access" → link to Stripe checkout (Spec 007)
  - Fallback: show featured/recommended chapters (not locked behind paywall)
  - Responsive: mobile-first design (touch-friendly CTAs)
  - Feature flag controlled (Netlify built-in, C6): gradual rollout 1% → 10% → 100%
  - Track CTA impression + click in analytics
  - Privacy: no tracking beyond paywall events
- **Dependencies:** Task 3.1, Spec 007 checkout URL
- **Effort:** 2–3 hours
- **Assigned:** [Frontend dev]

#### Task 3.3: Analytics Pipeline for Moderation (Spec 008 Feed)
- **Description:** Collect engagement events for moderation dashboard (Spec 008)
- **Files:** `netlify/functions/analytics.ts`, `src/app/utils/event-emitter.ts`
- **Acceptance Criteria:**
  - Events tracked:
    - Comment approved/rejected (from Spec 005.5, C4)
    - Comment author tier (free vs. subscriber)
    - Approval rate per moderator
    - Reader engagement score (personalization clicks + comment interactions)
  - Events stored in Netlify Blobs at `analytics/engagement/{event_type}/{timestamp}.json`
  - Daily export job (Spec 008 prereq): aggregated CSV of events
  - Privacy: reader IDs hashed (SHA-256), no PII
  - Retention: 12 months (Spec 005 Decision 9)
- **Dependencies:** Tasks 2.1–2.5, Spec 005 comment structure
- **Effort:** 2–3 hours
- **Assigned:** [Backend dev]

#### Task 3.4: Feature Flag Rollout & Testing
- **Description:** Configure Netlify feature flags for gradual paywall rollout
- **Files:** `.netlify/toml` (feature flag config), `src/app/utils/feature-flags.ts`
- **Acceptance Criteria:**
  - Paywall behind feature flag (Netlify built-in, C6)
  - Gradual rollout: 1% (day 1) → 10% (day 2) → 50% (day 3) → 100% (day 4)
  - Manual gate testing: 100% rollout in staging before production
  - Feature flag state logged in analytics (audit trail)
  - Rollback procedure: disable flag, revert to Phase 2 (no personalization paywall)
  - Performance: flag check <5ms (cached in memory)
- **Dependencies:** Task 3.2
- **Effort:** 1–2 hours
- **Assigned:** [DevOps / backend dev]

#### Task 3.5: Phase 3 Validation & Merge
- **Description:** Validate freemium model; prepare for Spec 007 & Spec 008
- **Files:** `docs/PHASE_3_VALIDATION.md`
- **Acceptance Criteria:**
  - Free reader hits paywall after 2 chapters
  - Subscriber can read unlimited chapters
  - Upgrade CTA displays correctly (mobile + desktop)
  - Feature flag rollout tested (1% → 100%)
  - Analytics events collected correctly
  - Monthly reset works (30-day rolling, not calendar)
  - No breaking changes to Spec 005 or Phase 2
  - Spec 007 (payments) integration validated
  - Spec 008 (moderation) analytics pipeline ready
  - CI/CD green (all tests pass)
  - Merge PR to main
  - Publish v1.0.0 release (Spec 006 complete)
  - Ash approves freemium model and privacy safeguards
- **Dependencies:** Tasks 3.1–3.4
- **Effort:** 2–3 hours
- **Assigned:** [QA / release manager]

**Phase 3 Total:** ~15–20 hours

---

## Task Summary by Role

### Backend Developer
- Task 1.1: Reading History API (2–3h)
- Task 1.3: Resend Integration (1h)
- Task 2.1: Recommendation Algorithm (3–4h)
- Task 2.2: Batch Refresh Job (1–2h)
- Task 2.4: Privacy Cleanup (2–3h)
- Task 3.1: Freemium Paywall (2–3h)
- Task 3.3: Analytics Pipeline (2–3h)
- Task 3.4: Feature Flags (1–2h)
- **Subtotal:** ~17–25 hours

### Frontend Developer
- Task 1.2: Event Tracking (1–2h)
- Task 2.3: Personalization UI (2–3h)
- Task 3.2: Upgrade CTA (2–3h)
- **Subtotal:** ~5–8 hours

### QA / Testing
- Task 1.4: Encryption & Blobs Testing (2–3h)
- Task 2.5: Phase 2 Validation (2–3h)
- Task 3.5: Phase 3 Validation (2–3h)
- **Subtotal:** ~6–9 hours

### Privacy Reviewer (Ash)
- Task 2.4: Privacy Review (included in backend estimate)
- Task 3.5: Freemium Approval (included in QA estimate)
- **Subtotal:** ~1–2 hours (review only)

### Release Manager
- Task 1.5: Phase 1 Release (1h)
- Task 2.5: Phase 2 Release (1h)
- Task 3.5: Phase 3 Release (1h)
- **Subtotal:** ~3 hours

---

## Critical Path

```text
Phase 1: 1.1 → 1.2 → 1.3 → 1.4 → 1.5 (sequential, 1 week)
   ↓
Phase 2: 2.1 → 2.2 → 2.3 → 2.4 → 2.5 (sequential, 2 weeks)
   ↓
Phase 3: 3.1 → 3.2 → 3.3 → 3.4 → 3.5 (sequential, 2 weeks)
   
Parallel track: Spec 007 (payments) can run during Phase 2
```text

**Total:** ~40–52 hours (5 weeks assuming 8h/day, 1 dev per role)

---

## Blocking Dependencies

| Task | Blocked By | Unblocked When |
|------|-----------|---|
| Phase 1 (all) | Spec 005 PR #699 | PR merges to main |
| Phase 2 (all) | Phase 1 complete | v1.0.0-phase-1 released |
| Phase 3.1–3.2 | Spec 007 payments | Subscription status API available |
| Phase 3.3 | Spec 005 comments | Comment events flowing |
| Phase 3.5 | Phase 3.1–3.4 | All tasks complete |

---

**Next:** Assign tasks to team; begin Phase 1 after Spec 005 PR #699 merges.
