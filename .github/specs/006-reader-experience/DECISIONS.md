# Spec 006: Reader Experience & Engagement — Decision Capture

> **Status:** Awaiting scope confirmation + Spec 005 decision cascade
> **Due:** Week 3 Q1 2027 (after Spec 005 locked)
> **Dependencies:** Spec 005 decisions

---

## 🎯 Overview

**Hypothesis:** Spec 006 covers personalization, freemium monetization model, OAuth/Magic Links authentication upgrade, and analytics infrastructure.

This document will be updated after:
1. Ash locks Spec 005 decisions
2. Claude cascades impacts (Decision X.2 and monetization funnel)
3. Spec 006 scope is formally clarified

---

## **Pending Decisions (Cascade from Spec 005)**

These decisions will be populated once Spec 005 is locked:

| Decision | From Spec 005 | Impact on Spec 006 |

|----------|---|---|
| **Monetization Model** | 5.4 | Locks freemium/subscription pricing tier & paywall strategy |

| **Authentication Upgrade** | 5.1 (Phase 2) | Determines OAuth providers & Magic Links implementation |
| **RBAC Expansion** | 5.2 | May add "Editor" role for collaborative drafting |

| **Comment Moderation** | 5.5 | Cascades moderation queue to analytics dashboard |

---

## **Planned Decisions (Spec 006 Scope)**

Once scope is confirmed, decisions will include:

### **Decision 6.1: Personalization Strategy**
- Reading history + simple recommendations
- Preference profiles (genres, difficulty)
- AI-driven curation (ML-based)
- None (static experience)

### **Decision 6.2: Freemium Model Type** (If Spec 005 chooses monetization)
- Feature-based paywall (recommended)
- Article-based paywall
- Time-based trial
- Hybrid approach

### **Decision 6.3: Analytics Events & Tracking**
- Minimal tracking (privacy-first)
- Standard analytics (reading time, completed articles)
- Advanced behavior tracking (scroll depth, time-on-page)
- Custom events (Ash-specified KPIs)

### **Decision 6.4: OAuth Provider Selection** (If Spec 005 chooses OAuth upgrade)
- Google only (simplest)
- Google + GitHub (developer-friendly)
- Google + GitHub + Apple (broadest reach)
- Other providers

### **Decision 6.5: Recommendation Algorithm**
- Collaborative filtering (users like you read X)
- Content-based (similar to articles you've read)
- Hybrid (combine both)
- Manual curation (Ash's picks)

---

## ✅ Next Steps

1. **Week 2 Q1 2027:** Ash locks Spec 005 decisions
2. **Week 3 Q1 2027:** Claude cascades impacts → updates this file with locked decisions
3. **Week 3 Q1 2027:** Ash reviews & confirms Spec 006 scope
4. **Week 3 Q1 2027:** Ash approves Spec 006 decisions
5. **Week 4 Q1 2027:** Regenerate plans/tasks → cascade to Spec 007

---

**Status:** 🔴 Awaiting Spec 005 decisions before proceeding.

| _Created: 2026-12-03 | Last updated: 2026-12-03_ |
