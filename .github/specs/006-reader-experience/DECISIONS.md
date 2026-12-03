# Reader Experience decisions and cascade from Spec 005

## Decision Cascade from Spec 005

Spec 005 (Reader Access) locked these decisions on 2026-12-02. Spec 006 must respect these constraints:

### 5.1 Email Provider → 6.1 Transactional Analytics

**Cascade Source:** Decision 1 — Resend selected for transactional SMTP

**Impact:** Personalization features must integrate with Resend analytics
- Personalized reading recommendations are sent via email (Resend delivery channel)
- Engagement metrics (opens, clicks) feed recommendation algorithm
- Freemium upsell emails sent via same provider for consistency

**Decision Required:** Which Resend events trigger personalization updates?
- Email open (high engagement signal)
- Link click (specific topic interest)
- Delivery failure (inactive reader)

**Constraint:** Must be compatible with Resend data-processing agreement (Spec 005 Decision 1)

---

### 5.2 Storage Model → 6.2 Personalization Data Location

**Cascade Source:** Decision 11 — Netlify Blobs selected for protected content + session storage

**Impact:** Reading history and recommendation metadata stored in Blobs
- Reading history: `netlify/blobs/reader-profiles/<reader_id>/reading-history`
- Recommendations: `netlify/blobs/reader-profiles/<reader_id>/recommendations`
- Freemium paywall state: `netlify/blobs/paywall/<reader_id>/subscription`

**Decision Required:** Encryption strategy for personal reading history?
- AES-256 at rest in Blobs (like session tokens, Decision 11)
- Separate key per reader (highest privacy)

**Constraint:** Must align with Netlify Blobs atomic consume-once pattern (RA-T022)

---

### 5.4 Session Lifetime (30-day rolling) → 6.3 Recommendation Refresh Cycle

**Cascade Source:** Decision 5 — Rolling 30 days from last activity; active readers never expire mid-session

**Impact:** Personalization recommendations must stay fresh across reader lifecycle
- Inactive reader (>30 days): recommendations purged, reset on re-activation
- Active reader: recommendations update daily (tied to reading activity)
- Freemium upgrade: recommendations retain history (reader retains paid access)

**Decision Required:** When do recommendations refresh for active readers?
- On daily server run (batch job)
- On each chapter read (real-time)
- Weekly (balance freshness vs. compute)

**Constraint:** Must not trigger session timeout edge cases (Decision 5's "never expire mid-session")

---

### 5.5 Comments + Pre-moderation → 6.4 Moderation Analytics & Personalization

**Cascade Source:** Spec 005 comment decision (pre-moderation) + Decision 9 (privacy/deletion)

**Impact:** Comment activity feeds personalization engagement signals
- Reader who comments regularly: higher engagement score
- Moderated comment: rejection signals topic quality threshold
- Comment deletion (privacy request): wipe from recommendation model

**Decision Required:** Which comment events trigger analytics tracking?
- Submission (before moderation)
- Approval (post-moderation)
- Rejection (reader feedback)

**Constraint:** Must comply with 12-month inactivity TTL (Decision 9) for comment-sourced signals

---

### 5.3 RBAC Model (4 roles) → Spec 006 Scope Decision

**Cascade Source:** Spec 005 RBAC (Reader, Subscriber, Editor, Admin)

**Impact:** Freemium model layers on top of existing 4-role model
- Reader = Free tier (reading + comments)
- Subscriber = Premium tier (early access, offline reading, ad-free)
- Editor role: Does scope 006 include "Collaborative editing" for subscribers?
- Admin: Moderation dashboard for subscriber engagement

**Decision Required:** Does Subscriber role grant "Editor" capability (collaborative drafting)?
- Option A: No — Subscriber = read-only premium
- Option B: Yes — Subscriber = premium reader + editor features (blocker for Spec 007)

**Constraint:** Must extend 4-role standard model, not replace it (Spec 005 guardrail)

---

### 5.6 Deployment: Netlify Production → 6.5 Feature Flag Strategy

**Cascade Source:** Decision 10 — Netlify production + auto-deploy on `main`

**Impact:** Personalization and freemium features release on `main` auto-deploy
- Reading history collection: behind feature flag (Phase 1 silent collection)
- Recommendation engine: behind feature flag (Phase 2 rollout)
- Freemium paywall UI: behind feature flag (Phase 3 buyer journey)

**Decision Required:** Feature flag provider and rollout strategy?
- Netlify's built-in feature flags (tied to Netlify Functions)
- LaunchDarkly (external, more control)
- Custom flags in environment variables

**Constraint:** Must work with Netlify auto-deploy (Decision 10) — no manual gate

---

## Decisions Marked for Spec 006

| # | Topic | Cascade From | Decision Required | Status |
|---|-------|--------------|------------------|--------|
| 1 | Resend analytics events | Spec 005.1 | Which events (open/click/fail)? | ⏳ Pending |
| 2 | Personalization storage location | Spec 005.11 | Encryption per-reader? | ⏳ Pending |
| 3 | Recommendation refresh cycle | Spec 005.5 | Batch / real-time / weekly? | ⏳ Pending |
| 4 | Comment analytics tracking | Spec 005.5 | Which comment events? | ⏳ Pending |
| 5 | Subscriber editor scope | Spec 005.2 | Include collaborative editing? | ⏳ Pending |
| 6 | Feature flag provider | Spec 005.10 | Netlify / LaunchDarkly / custom? | ⏳ Pending |

---

## Specification Scope (Preliminary)

**Reader Experience (Spec 006)** covers three layers:

1. **Personalization** — Reading history → recommendations
2. **Freemium model** — Feature-based paywall selection
3. **Engagement analytics** — Resend + comment events → user signals

**Timeline:** Week 3 Q1 2027  
**Duration:** ~2–3 hours per cascade cycle

**Next:** Run `/speckit-clarify` to resolve pending decisions with Spec 005 constraints baked in.
