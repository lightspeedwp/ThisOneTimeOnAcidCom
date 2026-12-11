# Specification 006: Reader Experience

**Status:** Spec 005 decisions locked; Spec 006 clarification phase
**Branch:** `feat/spec-006-reader-experience`
**Timeline:** Week 3 Q1 2027
**Duration:** ~2–3 hours per cascade cycle

## Overview

Spec 006 builds on Spec 005 (Reader Access) locked decisions to deliver three layers of reader experience:

1. **Personalization** — Reading history → content recommendations
2. **Freemium model** — Feature-based paywall selection (free MVP + premium tiers)
3. **Engagement analytics** — Resend + comment events → behavioral signals

## Cascade Constraints from Spec 005

Spec 005's locked decisions form hard constraints on Spec 006. See [DECISIONS.md](DECISIONS.md) for detailed cascade impact analysis.

### Key Locked Decisions

| Decision | Detail | Impact on Spec 006 |

|----------|--------|-------------------|
| **1. Email provider** | Resend for transactional SMTP | Personalized emails via Resend; analytics from delivery events |

| **2. Storage** | Netlify Blobs (atomic consume-once) | Reading history & recommendations stored in Blobs; encrypted at rest |
| **4. Session lifetime** | 30-day rolling from last activity; active readers never expire mid-session | Recommendations refresh daily for active readers; inactive readers reset on re-activation |

| **5. Recovery mechanics** | HttpOnly Secure SameSite=Lax cookie; Broadcast Channel sync | Cross-tab personalization state must stay in sync |
| **9. Privacy & deletion** | 12-month inactivity TTL; Ash as privacy reviewer | Recommendation model must purge data after 12 months; deletion triggers cascade wipe |

| **10. Production host** | Netlify + auto-deploy on `main` | Features release via feature flags; no manual gates |
| **11. Edition storage** | Netlify Blobs (Option 1); fetch chapters at build-time | Personalization metadata co-located with protected chapters |

## Specification Decisions

See [DECISIONS.md](DECISIONS.md) for 6 decisions pending clarification:

1. **Resend analytics events** — Which delivery events (open/click/fail) trigger personalization updates?
2. **Personalization storage location** — Per-reader encryption or single key for all?
3. **Recommendation refresh cycle** — Batch daily / real-time on read / weekly?
4. **Comment analytics tracking** — Which comment events (submit/approve/reject) feed signals?
5. **Subscriber editor scope** — Does Premium tier include collaborative editing features?
6. **Feature flag provider** — Netlify built-in / LaunchDarkly / custom environment variables?

## Success Criteria

- [ ] All 6 pending decisions clarified and documented
- [ ] Cascade impacts from Spec 005 integrated into plan
- [ ] Personalization MVP designed (reading history → recommendations)
- [ ] Freemium paywall model selected (feature-based paywall)
- [ ] Analytics event taxonomy defined (tied to moderation dashboard in Spec 008)
- [ ] Feature flag strategy aligned with Netlify auto-deploy
- [ ] No conflicts with Spec 005 constraints
- [ ] Ready for Phase 1 (silent reading history collection)

## Clarifications (from `/speckit-clarify`)

Clarifications resolve 6 pending decisions using Spec 005 constraints as guardrails:

### C1: Resend Analytics Events → Personalization Triggers

**Question:** Which Resend delivery events trigger personalization updates?

**Options:**
- **Option A (Recommended):** Email open + link click
  - Opens show high engagement (reader found email valuable)
  - Clicks show specific topic interest (granular signal)
  - Trade-off: Requires link tracking setup; adds latency to recommendation updates
  - Fits Spec 005: Resend data-processing agreement permits event tracking

- **Option B:** Delivery confirmation only
  - Simpler: only track if email was delivered
  - Trade-off: Coarse signal; misses engagement nuance
  - Risk: Can't distinguish interested vs. uninterested readers

- **Option C:** Manual feedback loop
  - Thumbs up/down on recommendations
  - Trade-off: Requires reader interaction; most don't respond
  - Benefit: Explicit signal (no privacy concerns)

**Clarification (C1):** Select **Option A** — email open + link click, with privacy notice in recommendation copy.

---

### C2: Personalization Storage Encryption

**Question:** How to encrypt reading history in Netlify Blobs?

**Options:**
- **Option A (Recommended):** Per-reader encryption (AES-256)
  - Each reader: unique key derived from session token
  - Benefit: Highest privacy (reader loses access to data after session expires)
  - Trade-off: Key derivation complexity; must rotate on session refresh
  - Fits Spec 005: Aligns with HttpOnly cookie + Broadcast Channel (Decision 5)

- **Option B:** Single provider key
  - Simplest: Blobs handles encryption at-rest with single key
  - Trade-off: Blobs operator sees all reading history (trust model)
  - Benefit: Lower complexity; Netlify manages key rotation
  - Fits Spec 005: Acceptable under Resend data-processing model

- **Option C:** Hybrid (reader-specific salt)
  - Blobs key + reader salt (derive per-reader key)
  - Trade-off: Middle ground; more complexity than B, less privacy than A

**Clarification (C2):** Select **Option A** — per-reader AES-256 encryption using session token derivation.

---

### C3: Recommendation Refresh Cycle

**Question:** When do recommendations update for active readers?

**Options:**
- **Option A (Recommended):** Daily batch job
  - Runs overnight (00:00 UTC, avoid peak traffic)
  - Processes all active readers in parallel
  - Benefits: Predictable freshness; compute at off-peak times
  - Trade-off: Recs can be up to 24h stale
  - Fits Spec 005: Never expires mid-session (batch completes within 1 hour)

- **Option B:** Real-time on chapter read
  - Trigger recommendation update immediately after chapter completion
  - Benefits: Most fresh personalization
  - Trade-off: Compute cost per reader; latency on chapter load
  - Risk: Can trigger session timeout edge cases (Decision 5)

- **Option C:** Weekly digest
  - Recommendation emails sent weekly (Thursday morning)
  - Benefits: Lower compute; aligns with newsletter cadence (Decision 8)
  - Trade-off: 7-day staleness; misses reading activity
  - Fits Spec 005: Weekly cycle avoids session timeout

**Clarification (C3):** Select **Option A** — daily batch job starting 00:00 UTC.

---

### C4: Comment Analytics Tracking

**Question:** Which comment events feed recommendation signals?

**Options:**
- **Option A (Recommended):** Approval only
  - Track comments after moderator approves
  - Benefits: Only "quality" signals; avoids spam/low-quality feedback
  - Trade-off: Moderation lag (0–24h); slower signal propagation
  - Fits Spec 005: Pre-moderation comment model (5.5)

- **Option B:** Submission + approval tracking
  - Track both pre- and post-moderation
  - Benefits: Real-time engagement signal (reader submitted)
  - Trade-off: Spam/low-quality comments included; complexity
  - Risk: Moderation dashboard may need separate "pending" queue

- **Option C:** No comment tracking in Spec 006
  - Defer comment signals to Spec 008 (moderation dashboard)
  - Benefits: Cleaner separation; Spec 008 owns analytics
  - Trade-off: Recommendation engine missing engagement signal
  - Fits Spec 005: Comments tied to Spec 005 architecture (5.5)

**Clarification (C4):** Select **Option A** — track approved comments only; defer "pending" analytics to Spec 008.

---

### C5: Subscriber Editor Scope

**Question:** Does Premium tier (Subscriber) include collaborative editing?

**Options:**
- **Option A (Recommended):** No — Subscriber = read-only premium
  - Subscriber tier: early access + offline reading + ad-free
  - Collaborative editing deferred to Spec 007 or Spec 009
  - Benefits: Narrow Spec 006 scope; clearer MVP
  - Trade-off: Premium readers can't contribute (may reduce stickiness)
  - Fits Spec 005: 4-role model unchanged (Spec 005.2)

- **Option B:** Yes — Subscriber = premium reader + editor
  - Subscriber can draft posts (Editor role capability)
  - Benefits: Higher engagement; premium value proposition
  - Trade-off: Scope creep; content moderation workflow needed
  - Risk: Blocks Spec 007 if Editor role is deferred

- **Option C:** Partial — Subscriber = comment co-author only
  - Subscriber can propose collaborative comments (not full posts)
  - Benefits: Moderate engagement; lower moderation load
  - Trade-off: Unclear value proposition vs. Option A

**Clarification (C5):** Select **Option A** — Subscriber remains read-only premium. Collaborative editing deferred to Spec 007+.

---

### C6: Feature Flag Provider

**Question:** Which provider for feature flags?

**Options:**
- **Option A (Recommended):** Netlify built-in feature flags
  - Native to Netlify Functions; no external dependency
  - Integrates with Netlify environment
  - Benefits: Zero setup; works with auto-deploy (Decision 10)
  - Trade-off: Limited rollout controls (no gradual percentage rollout)
  - Fits Spec 005: Netlify production host (Decision 10)

- **Option B:** LaunchDarkly
  - Industry standard; powerful rollout controls
  - Team management; audit trails
  - Benefits: Gradual rollout (1% → 10% → 100%); feature targeting
  - Trade-off: External dependency; pricing (free tier up to 5 flags)
  - Risk: Added complexity for MVP

- **Option C:** Custom environment variables
  - Define flags in `netlify.toml` environment
  - Benefits: No external service; version-controlled
  - Trade-off: Requires commit to change; no runtime rollback
  - Risk: Doesn't support gradual rollout

**Clarification (C6):** Select **Option A** — Netlify built-in flags for MVP (Phase 1–2). Migrate to LaunchDarkly if gradual rollout needed in Phase 3+ (freemium paywall).

---

## Ambiguities

**Resolved during clarification:**

| Ambiguity | Resolution | Maps to |

|-----------|-----------|---------|
| When do Resend events trigger rec updates? | Email open + link click (Option A, C1) | Decision 1 |

| How to encrypt reading history? | Per-reader AES-256 (Option A, C2) | Decision 2 |
| When do recs refresh for active readers? | Daily batch 00:00 UTC (Option A, C3) | Decision 3 |

| Which comment events feed signals? | Approved comments only (Option A, C4) | Decision 4 |
| Does Subscriber role include editing? | No, read-only premium (Option A, C5) | Decision 5 |

| Which feature flag provider? | Netlify built-in MVP (Option A, C6) | Decision 6 |

---

**Next:** Run `/speckit-clarify` to resolve pending decisions and cascade constraints.
