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

*Pending — to be populated after clarification session*

## Ambiguities

*Pending — to be identified during clarification*

---

**Next:** Run `/speckit-clarify` to resolve pending decisions and cascade constraints.
