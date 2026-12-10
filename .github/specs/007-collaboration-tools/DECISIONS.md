# Spec 007: Collaboration & Creator Tools — Decision Capture

> **Status:** Awaiting scope confirmation + cascade from Specs 005–006
> **Due:** Week 4 Q1 2027
> **Dependencies:** Specs 005, 006

---

## 🎯 Overview

**Hypothesis:** Spec 007 covers multi-author support, collaborative drafting, publishing workflows, and creator analytics.

This document will be updated after:
1. Specs 005 & 006 decisions cascade
2. Ash confirms Spec 007 scope & feature priorities
3. RBAC decisions (Spec 005.2) determine role requirements

---

## **Pending Decisions (Cascade from earlier specs)**

| Decision | Source | Impact |

|----------|--------|--------|
| **Multi-author support needed?** | Ash's requirements | Determines architecture (single vs. team) |

| **RBAC roles** | Spec 005.2 | May need "Editor" role + team-level roles |
| **Freemium model** | Spec 006.2 | May restrict collaboration to premium tier |

---

## **Planned Decisions (Spec 007 Scope)**

### **Decision 7.1: Multi-Author Model**
- Single author (Ash only) — minimal
- Co-author invites (Ash + collaborators) — recommended
- Team workspaces (multiple projects) — comprehensive
- None (defer collaboration to Spec 008)

### **Decision 7.2: Draft/Publish Workflow States**
- Simple: Draft → Published (2 states)
- Standard: Draft → Review → Published (3 states) — recommended
- Comprehensive: Draft → Review → Scheduled → Published (4 states)
- Custom: _____ (specify)

### **Decision 7.3: Collaborative Editing**
- Comments/suggestions only (non-destructive)
- Full collaborative editing (Google Docs-style)
- Track changes (Microsoft Word-style)
- None (each author edits separately)

### **Decision 7.4: Publish Approval Requirements**
- No approval (author can publish anytime)
- Self-approval only (Ash approves own drafts)
- Peer review (requires co-author approval) — if multi-author enabled
- Community review (reader feedback before publish)

### **Decision 7.5: Version Control & Rollback**
- No versioning (live edits only)
- Automatic versioning (snapshots on each save)
- Manual versioning (explicit "save version" action)
- Full git-style history (branches, diff, merge)

---

## ✅ Next Steps

1. **Week 3 Q1 2027:** Specs 005 & 006 decisions cascade
2. **Week 4 Q1 2027:** Ash confirms Spec 007 scope & answers these decisions
3. **Week 4 Q1 2027:** Claude regenerates plan/tasks
4. **Week 4 Q1 2027:** Cascade to Spec 008

---

**Status:** 🔴 Awaiting earlier specs before proceeding.

| _Created: 2026-12-03 | Last updated: 2026-12-03_ |
