# Spec 005: Reader Access — Decision Capture

> **Status:** Awaiting Ash's approval  
> **Due:** Week 2 Q1 2027  
> **Reviewer:** Ashley Shaw (ashley@lightspeedwp.agency)

---

## 🎯 Overview

This document captures 5 core decisions required to finalize Spec 005: Reader Access implementation. Each decision includes trade-offs, recommended option, and space for Ash's approval date.

**Timeline:**
1. **Review:** Ash reviews recommendations & trade-offs (Week 2 Q1 2027)
2. **Decide:** Ash approves/modifies each decision with approval date
3. **Lock:** Claude locks decisions with approval dates
4. **Regenerate:** Run `/speckit-clarify` → `/speckit-plan` → `/speckit-tasks`
5. **Cascade:** Update Specs 006–008 with decision impacts

---

## **Decision 5.1: Authentication Model**

**Category:** Security & UX  
**Impact:** Highest (gates all reader features)  
**Complexity:** Low–High depending on option

### Options

| # | Option | Pros | Cons | Recommendation |
|---|--------|------|------|---|
| **1** | Email/Password | Simple, familiar, no 3rd-party dependency | Password fatigue, account recovery overhead | ✅ **Recommended** (MVP) |
| **2** | OAuth (Google/GitHub) | Frictionless onboarding, reduced support burden | 3rd-party dependency, vendor lock-in risk | 🟡 Phase 2 |
| **3** | Magic Links only | No password management, secure | Relies on email delivery, cold start feels unfamiliar | 🟡 Alternative |
| **4** | Enterprise SSO (Cognito/Auth0) | Enterprise-ready, scalable, MFA built-in | Vendor lock-in, monthly cost, over-engineered | ❌ Defer |

### Decision Framework

**Choose one:**
- [ ] Email/Password (Recommended)
- [ ] OAuth (Google/GitHub)
- [ ] Magic Links only
- [ ] Enterprise SSO
- [ ] Other: ________________

**Approval Date:** ___________  
**Ash Signature:** ___________

**Rationale for choice:**
```text
[Ash: explain your decision and any constraints]
```text

---

## **Decision 5.2: Role-Based Access Control (RBAC) Model**

**Category:** Architecture & Governance  
**Impact:** High (shapes permission system for all specs)  
**Complexity:** Low–High depending on option

### Options

| # | Option | Roles | Use Case | Scalability | Recommendation |
|---|--------|-------|----------|-------------|---|
| **1** | Simple | Reader, Admin | Basic book access | Limited | 🔵 Minimal |
| **2** | Standard | Reader, Contributor, Moderator, Admin | Readers + comments + moderation | Good | ✅ **Recommended** (MVP) |
| **3** | Fine-grained | 8+ roles + permission matrix | Enterprise access control | Excellent | ❌ Over-engineered |
| **4** | Custom | _____ | _____ | _____ | 🟡 Specify below |

### Role Descriptions (Standard Model)

```text
📖 Reader
  - View published content
  - Leave comments (pre-moderated)
  - Create private highlights/notes
  - Download book (if permitted)

✍️ Contributor
  - All Reader permissions
  - Submit comments/notes for public visibility
  - Requires moderator approval before publication

🛡️ Moderator
  - All Reader permissions
  - Approve/reject contributor submissions
  - Delete spam/abuse
  - View moderation queue & metrics

🔑 Admin
  - All permissions
  - Manage users, roles, settings
  - View analytics dashboard
  - Configure DRM, pricing, policies
```text

### Decision Framework

**Choose one:**
- [ ] Simple (2 roles)
- [ ] Standard (4 roles: Reader/Contributor/Moderator/Admin)
- [ ] Fine-grained (8+ roles)
- [ ] Custom (describe): ________________

**Approval Date:** ___________  
**Ash Signature:** ___________

**Rationale for choice:**
```text
[Ash: explain your decision]
```text

**Note on Spec 006–007:** This role model may expand in Spec 006 (add "Editor" for collaborative drafting) or Spec 007 (add "TeamAdmin" for workspace management).

---

## **Decision 5.3: Content Protection & DRM**

**Category:** IP Protection & Compliance  
**Impact:** Medium (affects download/sharing policies & legal risk)  
**Complexity:** Minimal–High depending on option

### Options

| # | Option | Protection Level | Complexity | Reader Experience | Recommendation |
|---|--------|---|---|---|---|
| **1** | No DRM | View online only, no download | Minimal | Open, transparent | ✅ **Recommended** (MVP) |
| **2** | Watermarking | Embeds reader ID in PDFs | Low–moderate | Slight friction (PDF degraded) | 🟡 Phase 2 |
| **3** | DRM (Adobe/Vimeo) | Encryption, expiration, tracking | High | Restricted, anti-consumer | ❌ Too complex, consider later |
| **4** | API Tokens + Session Tracking | Time-limited access keys | Moderate | Moderate friction | 🟡 If subscriptions added (Spec 006) |

### Trade-offs

**No DRM (Recommended)**
- ✅ Simplest to implement & maintain
- ✅ Best reader experience (no friction)
- ✅ Transparent—builds trust with community
- ❌ Higher piracy risk (content can be redistributed)
- ❌ No usage tracking
- **Legal strategy:** Strong ToS, DMCA takedown process, community reporting

**Watermarking (Phase 2)**
- ✅ Deters casual copying (reader ID visible)
- ✅ Tracks who leaked content
- ❌ Requires backend PDF generation (cost)
- ❌ Slightly degrades reader experience
- **Use case:** If piracy becomes a material problem

**DRM (Not recommended for Spec 005)**
- ✅ Maximum protection
- ❌ Industry backlash (readers hate DRM)
- ❌ High implementation cost
- ❌ Anti-consumer perception
- **Defer unless:** High-value IP or enterprise requirement

### Decision Framework

**Choose one:**
- [ ] No DRM (Recommended)
- [ ] Watermarking (Phase 2)
- [ ] DRM (Adobe/Vimeo)
- [ ] API Tokens + Session Tracking
- [ ] Other: ________________

**Approval Date:** ___________  
**Ash Signature:** ___________

**Rationale for choice:**
```text
[Ash: explain your decision & any IP/legal constraints]
```text

**IP/Legal Concerns?**
```text
[Ash: note any specific content protection concerns]
```text

---

## **Decision 5.4: Subscription & Monetization Model**

**Category:** Business & Revenue  
**Impact:** Critical (revenue driver, shapes reader funnel)  
**Complexity:** Minimal (MVP)–Very High (later phases)

### Options for Spec 005

| # | Option | Revenue | Implementation | Recommendation | Timeline |
|---|--------|---------|---|---|---|
| **1** | Free (forever) | None | Minimal | 🔵 Valid option | Perpetual |
| **2** | Free → Freemium | Low–medium | Medium complexity (Phase 2) | ✅ **Recommended** (MVP + upgrade) | Spec 005 (free) → Spec 006 (freemium) |
| **3** | Free trial → Subscription | Medium–high | High complexity | 🟡 Alternative | Spec 005 (7-day free) → Spec 006 (recurring billing) |
| **4** | One-time purchase | Medium | Low–moderate | 🟡 Alternative to subscription | Spec 006 |

### Freemium Model Comparison (Spec 006)

If you choose "Free → Freemium," which paywall model?

| Strategy | Free Tier | Premium ($9.99/mo) | Complexity |
|----------|-----------|---|---|
| **Feature-based** | Comments only | Comments + downloads + early access | Low–moderate |
| **Article-based** | 3 articles/month | Unlimited | Low |
| **Time-based** | 30-day free trial | Unlimited | Low |
| **Hybrid** | 5 articles + limited comments | Unlimited + exclusive features | Moderate |

**Recommendation:** Feature-based paywall (keeps free readers engaged, premium unlocks workflow).

### Decision Framework

**For Spec 005 (this spec):**
- [ ] Free (forever)
- [ ] Free → Freemium (lock model in Spec 006)
- [ ] Free trial → Subscription (lock model in Spec 006)
- [ ] Other: ________________

**Approval Date:** ___________  
**Ash Signature:** ___________

**Rationale for choice:**
```text
[Ash: explain your decision & revenue expectations]
```text

**If choosing Freemium/Subscription:**

Preferred paywall model for Spec 006:
- [ ] Feature-based (recommended)
- [ ] Article-based
- [ ] Time-based
- [ ] Hybrid
- [ ] Undecided (defer to Spec 006)

**Revenue target?**
```text
[Ash: monthly revenue expectations? user targets?]
```text

---

## **Decision 5.5: Comment System Architecture**

**Category:** Features & Moderation  
**Impact:** Medium (engagement driver, moderation overhead)  
**Complexity:** Low–High depending on option

### Options

| # | Option | Features | Moderation | Complexity | Recommendation |
|---|--------|----------|-----------|-----------|---|
| **1** | No comments (MVP) | None | None | Minimal | 🔵 Valid Phase 1 |
| **2** | Private notes only | Reader highlights/annotations, not public | Zero moderation | Low | 🟡 Phase 1.5 |
| **3** | Chapter comments | Per-chapter threads (Disqus style) | Moderate | Low–moderate | 🟡 Simple alternative |
| **4** | Inline comments | Per-passage comments with threading (Genius.com style) | High engagement, needs moderation | Moderate | ✅ **Recommended** (engagement) |
| **5** | Custom (describe) | _____ | _____ | _____ | 🟡 Specify below |

### Moderation Strategy (If comments enabled)

| Approach | Speed to Publish | Community Trust | Complexity |
|----------|---|---|---|
| **Pre-moderation** (review before publish) | Slower (1–24hr) | Highest | Moderate |
| **Post-moderation** (auto-publish, review later) | Instant | Medium | Moderate |
| **Auto-filter + flagging** (spam detection + user reports) | Instant | Medium–high | High |

**Recommendation:** Pre-moderation queue for Spec 005 (quality control + community trust).

### Decision Framework

**Choose comment system:**
- [ ] No comments (MVP)
- [ ] Private notes only
- [ ] Chapter comments
- [ ] Inline comments (Recommended)
- [ ] Custom: ________________

**If comments enabled, choose moderation:**
- [ ] Pre-moderation (review before publish)
- [ ] Post-moderation (auto-publish, review later)
- [ ] Auto-filter + flagging
- [ ] Other: ________________

**Approval Date:** ___________  
**Ash Signature:** ___________

**Rationale for choice:**
```text
[Ash: explain your decision & moderation capacity]
```text

**Moderation Capacity?**
```text
[Ash: how much moderation can you handle? Is Spec 006 adding moderators?]
```text

---

## **📊 Decision Summary**

| # | Decision | Your Choice | Approval Date | Notes |
|---|----------|-------------|---|---|
| **5.1** | Authentication | [ ] Email/Password / [ ] OAuth / [ ] Other: _____ | __________ | |
| **5.2** | RBAC Model | [ ] Simple / [ ] Standard / [ ] Other: _____ | __________ | |
| **5.3** | DRM | [ ] None / [ ] Watermark / [ ] Other: _____ | __________ | |
| **5.4** | Monetization | [ ] Free / [ ] Freemium / [ ] Other: _____ | __________ | |
| **5.5** | Comments | [ ] None / [ ] Inline / [ ] Other: _____ | __________ | |

---

## **🔗 Spec 006–008 Decision Dependencies**

Your choices above will cascade to downstream specs:

```text
Spec 005 (Reader Access)
  ├─ Auth model → Spec 006 (adds OAuth/Magic Links in Phase 2)
  ├─ RBAC → Spec 007 (may add Editor/TeamAdmin roles)
  ├─ Monetization → Spec 006 (freemium pricing model)
  ├─ Comments → Spec 007 (collaborative annotations)
  └─ All → Spec 008 (analytics & moderation dashboard)
```text

---

## **✅ Next Steps**

1. **Review** this document and my recommendations (this week)
2. **Decide** on each of the 5 decisions (Week 2 Q1 2027)
3. **Approve** by filling in your choices + approval dates
4. **Notify Claude** when ready (send completed DECISIONS.md)
5. **Lock** decisions in this file (Claude adds approval dates)
6. **Regenerate** downstream specs with `/speckit-clarify` → `/speckit-plan` → `/speckit-tasks`
7. **Cascade** impacts to Specs 006–008
8. **Create PR** for Ash's final review before merge

---

**Questions or need clarification on any decision?** Reply in this document and we'll refine before locking.

---

*Last updated: 2026-12-03*  
*Created by: Claude Haiku 4.5*
