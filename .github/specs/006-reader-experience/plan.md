# Specification 006: Reader Experience — Implementation Plan

**Status:** Clarifications resolved; plan ready for decomposition  
**Timeline:** Week 3 Q1 2027  
**Duration:** ~2–3 hours per phase  
**Branch:** `feat/spec-006-reader-experience`

## Overview

Spec 006 (Reader Experience) delivers personalization, freemium monetization, and engagement analytics in three phases, each building on Spec 005's locked reader access infrastructure.

## Phase Roadmap

### Phase 1: Reading History Collection (Silent, ~1 week)

**Goal:** Collect reading data without displaying recommendations  
**Effort:** Low (read/write to Blobs, no UI changes)  
**Trigger:** Merge Spec 004 (PR #699)

**Scope:**
- Reading history API endpoint (Netlify Functions)
  - Accept chapter read completion events from reader client
  - Encrypt and store in Netlify Blobs per C2 (per-reader AES-256)
  - Atomic writes (use Blobs consume-once to prevent duplicates)
  - Privacy: encrypted at-rest; reader loses access after session expires
- Event tracking on chapter completion
  - Capture chapter ID, read time, timestamp
  - Tie to reader session via HttpOnly cookie (Spec 005 Decision 5)
  - Resend integration: track email open/click (C1) for weighting

**Dependencies:**
- Netlify Blobs (Spec 005 Decision 11) ✅ already available
- Resend client (Spec 005 Decision 1) ✅ already integrated
- HttpOnly session cookie (Spec 005 Decision 5) ✅ from reader access

**Validation:**
- Read history persists across browser tabs (Broadcast Channel, Decision 5)
- Reading history encrypted at rest in Blobs
- No UI changes (silent collection)
- 30-day session lifecycle respected (Decision 5)

**Risk:** None — silent, no breaking changes

---

### Phase 2: Recommendation Engine + Personalization UI (~2 weeks)

**Goal:** Generate personalized recommendations based on reading history  
**Effort:** Medium (ML model setup, caching, UI)  
**Trigger:** Phase 1 reads collected; sufficient data (~100 readers)

**Scope:**
- Recommendation algorithm
  - Input: reading history (chapters read, read time), Resend events (open/click)
  - Output: "You might like" list (top 3 recommendations per reader)
  - Weights: chapter similarity (cosine distance) + engagement score (email open/click weight per C1)
  - Refresh: daily batch job 00:00 UTC (C3)
- Personalization sidebar (UI)
  - Add "Recommended for You" section to reader dashboard
  - Display top 3 chapter recommendations
  - Track clicks on recommendations (Resend integration)
  - Fallback: show most-read chapters if no personalization data
- Privacy safeguards
  - Display privacy notice: "Recommendations based on your reading"
  - Tie privacy review to Ash (Spec 005 Decision 9)
  - Data deletion: wipe reading history + recommendations after 12 months (Decision 9)

**Dependencies:**
- Phase 1 reading history collection ✓
- Recommendation model training data
- Daily batch job infrastructure (Netlify Functions scheduled)

**Validation:**
- Recommendation model produces sensible results for test readers
- UI renders correctly (desktop + mobile, 768px breakpoint)
- Resend open/click events integrate with recommendations
- 12-month inactivity purge logic tested

**Risk:** Model produces spam/irrelevant recommendations → mitigated by manual review in first week

---

### Phase 3: Freemium Paywall + Analytics Dashboard (~2 weeks)

**Goal:** Launch freemium model and prepare moderation analytics for Spec 008  
**Effort:** High (paywall logic, UI, analytics pipeline)  
**Trigger:** Phase 2 recommendations validated; ready for monetization

**Scope:**
- Freemium paywall model (feature-based, C5 Subscriber read-only)
  - Free tier: 2 chapters/month + comments + recommendations
  - Subscriber tier: unlimited chapters + offline reading + ad-free
  - Implementation: Netlify Functions check subscription status before chapter delivery
  - Feature flags: Netlify built-in flags (C6) for gradual rollout
- Upgrade CTA (call-to-action)
  - Appear after reader hits monthly limit (chapter 3)
  - Link to subscription purchase (Stripe integration, Spec 007)
  - Resend: send "You've reached monthly limit" email via Resend
- Analytics pipeline (preps for Spec 008)
  - Comment approval rate: approved/rejected per moderator
  - Reader tier: free vs. subscriber
  - Engagement score: personalization clicks + comment interactions
  - Export events to aggregation layer (Spec 008 owns dashboard)

**Dependencies:**
- Phase 2 recommendations ✓
- Stripe payment processor (Spec 007 prerequisite)
- Moderation queue from Spec 005 comments
- Resend for upgrade emails (Spec 005 Decision 1)

**Validation:**
- Free reader can read 2 chapters, then paywall appears
- Subscriber can read unlimited chapters
- Monthly reset works correctly (use 30-day rolling from Spec 005 Decision 5)
- Comment approval events recorded in analytics pipeline
- Freemium model compatible with RBAC (Spec 005.2: Reader/Subscriber/Editor/Admin)

**Risk:** Paywall too aggressive (limit too low) → mitigated by A/B testing (defer to Spec 007)

---

## Cross-Phase Concerns

### Spec 005 Constraint Integration

| Constraint | Phase 1 | Phase 2 | Phase 3 | Notes |
|-----------|---------|---------|---------|-------|
| **Resend (Decision 1)** | Email tracking | Rec click tracking | Upgrade emails | Consistent provider |
| **Netlify Blobs (Decision 11)** | Reading history store | Rec cache | Subscription state | Atomic writes required |
| **30-day session (Decision 5)** | Session tie | Rec reset on inactivity | Monthly limit per session | Broadcast Channel sync |
| **Comments (Decision 5.5)** | (N/A) | (N/A) | Approval analytics | Pre-moderation feeds signals (C4) |
| **12-month TTL (Decision 9)** | Privacy review | History purge logic | Analytics retention | Scheduled cleanup job |
| **Netlify production (Decision 10)** | Auto-deploy on main | Feature flags (C6) | Gradual rollout | No manual gates |

### Dependencies on Other Specs

| Spec | Why | Impact | Timeline |
|------|-----|--------|----------|
| **Spec 005** | Reader access (email, session, comments) | Prerequisite (must merge PR #699) | Blocks Phase 1 |
| **Spec 007** | Subscriber payment processing (Stripe) | Freemium upgrade flow (Phase 3) | Parallel track (Spec 007 feeds Phase 3) |
| **Spec 008** | Moderation dashboard | Analytics pipeline (Phase 3 feeds Spec 008) | Phase 3 → Phase 8 unidirectional |

---

## Effort Estimates

| Phase | Tasks | Complexity | Estimate | Critical Path |
|-------|-------|-----------|----------|---|
| **Phase 1** | Reading history API, event tracking, encryption | Low | 1 week | ✓ Prerequisite for Phases 2–3 |
| **Phase 2** | Recommendation algorithm, UI, privacy review | Medium | 2 weeks | ✓ Unlocks freemium value proposition |
| **Phase 3** | Paywall logic, upgrade CTA, analytics pipeline | High | 2 weeks | ✓ Monetization go-live |

**Total:** ~5 weeks end-to-end (can run Spec 007 payment in parallel with Phase 2)

---

## Risk Mitigation

| Risk | Impact | Mitigation | Owner |
|------|--------|-----------|-------|
| **Recommendation model spam** | Bad UX; reader distrust | Manual review in Phase 2.1; fallback to most-read | Ash (review) |
| **Paywall too aggressive** | Low conversion; churn | A/B test limit (2 → 3 → 4 chapters) in Phase 3.2 | Product (Spec 007) |
| **30-day session reset edge case** | Recommendation loss mid-read | Test Broadcast Channel sync; use rolling timer (not calendar reset) | Dev (Spec 006.1) |
| **12-month TTL not enforced** | Privacy violation | Automated cleanup job; audit log checks | Ash (privacy review) |
| **Resend delivery failure** | Upgrade email unsent | Fallback to in-app CTA; retry logic in Netlify Functions | Dev (Spec 006.3) |
| **Feature flag misconfiguration** | Paywall rolls out to wrong readers | Manual gate testing (100% rollout in staging first) | QA (Spec 006.3) |

---

## Success Criteria (End of Phase 3)

- ✅ Phase 1: Reading history collection silent, encrypted, 30-day session lifecycle respected
- ✅ Phase 2: Personalization recommendations served to 100% of readers; privacy notice visible
- ✅ Phase 3: Freemium paywall live; Subscriber conversion tracked; moderation analytics pipeline active
- ✅ All phases: No breakage of Spec 005 reader access (email, session, comments)
- ✅ All phases: Feature flags allow gradual rollout (Netlify built-in, C6)
- ✅ Ready for Spec 007 (subscriber payments) and Spec 008 (moderation dashboard)

---

**Next:** Run `/speckit-tasks` to decompose phases into actionable tasks.
