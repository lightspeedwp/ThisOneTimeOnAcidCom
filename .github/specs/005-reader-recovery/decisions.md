# Spec 005: Reader Recovery — Locked Decisions

**Decision Review Date:** 2026-12-03  
**Decided By:** Ash Shaw  
**Status:** ✅ Locked (ready for Specs 006 & 007 implementation)

---

## Q1: Resend Cooldown After Invalid Code

**Decision:** ⚡ **30s cooldown**

**Rationale:**
UX balance—30s is brief enough that most readers won't perceive it as punishment for a typo. Still protective against rapid-fire code-guessing attacks (limits attempts to ~2/min). Fits TOA's thoughtful reader base; they understand a brief pause is normal security without feeling punished.

---

## Q2: Per-Email or Per-Network Rate Limits

**Decision:** ✅ **Both (5/email + 10/network)**

**Rationale:**
Defense-in-depth approach protects against both targeted attacks (many attempts on one email) and network-level abuse (one network hammer-attacking the endpoint). Low false-positive risk for TOA's audience—readers don't share networks in bulk. Two clear, independent rules; easy to monitor and adjust.

---

## Q3: Concurrent Recovery Race Condition

**Decision:** ❌ **Cancel new code**

**Rationale:**
Prevents duplicate codes in flight; only one code path can proceed. "First one wins" is simple to reason about operationally. If a reader mistakenly starts recovery twice, the second device quietly gets nothing—not ideal, but they can retry after the first completes. Slightly more secure than "extend session" (doesn't allow unbounded session sprawl).

---

## Q4: Concurrent Device Limit

**Decision:** 📱 **5 devices**

**Rationale:**
Covers realistic personal use: phone, tablet, laptop, work laptop, + one buffer (TV, shared device). Discourages casual sharing (signals this is a personal account, not a family plan) without frustrating readers. A reader with 5+ devices is rare; hitting the limit is forgiving (can recover on a new device to boot oldest). Easy to monitor for abuse (100+ concurrent sessions = red flag).

---

## Q5: Recovery Start Event for 30-Day Timer

**Decision:** 🔄 **Recovery timestamp (fixed 30 days from recovery)**

**Rationale:**
Predictable—reader knows exactly when they need to re-authenticate. Sessions don't linger forever on abandoned devices. No complex "last activity" tracking; timestamp is a fixed datum. Active readers understand 30-day renewal as reasonable security; re-auth is frictionless with recovery codes already proven. Prevents indefinite persistence unlike "last activity."

---

## Implementation Requirements

### Spec 006 (Session Management)
- Enforce 30-day expiry from recovery timestamp with silent re-auth.
- Track last recovery event (not last activity) for renewal logic.
- Implement countdown UI: "Session expires in X days" messaging.

### Spec 007 (Device Limits)
- Enforce max 5 concurrent devices per reader.
- Boot oldest device when 6th device attempts recovery.
- Provide "device management" UI: view active devices, revoke individual sessions.

---

## Decision Summary Table

| # | Question | Choice | Security | UX | Complexity |
|---|----------|--------|----------|-----|------------|
| Q1 | Resend cooldown | 30s | ⭐⭐⭐ | ⭐⭐⭐⭐ | Low |
| Q2 | Rate limits | Both | ⭐⭐⭐⭐ | ⭐⭐⭐ | Medium |
| Q3 | Concurrent recovery | Cancel | ⭐⭐⭐ | ⭐⭐⭐ | Low |
| Q4 | Device limit | 5 | ⭐⭐⭐ | ⭐⭐⭐⭐ | Medium |
| Q5 | Recovery event | Timestamp | ⭐⭐⭐⭐ | ⭐⭐⭐ | Low |

**Overall:** Balanced approach. Strong baseline security without punishing active readers. Low operational complexity for 5-device management and timestamp-based expiry.

---

## Related Documents

- [Spec 005: Reader Recovery](./spec.md) — Full specification
- [Implementation Plan](./plan.md) — Phased rollout strategy
- [Task Breakdown](./tasks.md) — Actionable work items

---

*Locked decisions unblock Specs 006 (Session Management) and 007 (Device Limits) implementation.*
