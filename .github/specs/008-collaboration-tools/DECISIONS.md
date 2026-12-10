# Spec 008: Collaboration Tools — Cascade Impacts from Specs 005–006

## Specification Context

| Field | Value |

| --- | --- |
| Spec ID | 008 |

| Feature | Collaboration Tools |
| Status | Decision documentation (pre-specification) |

| Upstream Dependencies | Spec 005 (Reader Access), Spec 006 (Session Management) |
| Created | 2026-12-03 |

## Overview

Specification 008 (Collaboration Tools) enables multi-author editing, comments, and real-time collaboration on content. This document captures decision impacts cascading from Specs 005 and 006, which establish the security, session, and authentication foundations that collaboration features depend on.

---

## Decision Cascade from Specs 005–006

### 1. RBAC Impact: Spec 005.2 → Spec 007.1

**Upstream Decision (Spec 005) — PROVISIONAL:**
- Role-based access control model: 4-role standard (Reader, Commenter, Editor, Admin) proposed, NOT LOCKED
- Proposal may require additional "Editor" role for collaborative workflows
- Roles define what actions users can take on content
- **Status**: Provisional until confirmed in Spec 005 implementation; may change based on actual collaboration requirements

**Cascade to Spec 007:**
- **Decision Point**: Which roles can edit/author content in collaborative workflows?
- **Options**:
  - Option A: Editor role only (strict separation: Readers view, Editors edit, Admins manage)
  - Option B: Commenter + Editor roles (Comments for feedback, Editors for direct edits)
  - Option C: Introduce new "Co-Author" or "Contributor" role (more granular than Editor)
- **Constraint**: Must extend, not replace, the 4-role standard from Spec 005
- **Implication for 008**: Role enforcement must be consistent across collaborative workflows

**Questions Needing Resolution**:
- Do readers need commenter-only access, or can they edit?
- Can admins delegate editing authority?
- Do co-authors have equal edit rights or hierarchical authority?

---

### 2. Multi-Author Access: Spec 006.3 → Spec 007.2

**Upstream Decision (Spec 006):**
- Session management: 30-day rolling window per reader
- Concurrent device limits enforce session lifecycle
- Activity tracking logs session creation, renewal, termination

**Cascade to Spec 007:**
- **Decision Point**: What level of collaborative access is gated by Spec 006 sessions?
- **Options**:
  - Option A: Single-author drafting only (collaboration requires separate "Team" session tier)
  - Option B: Co-author access included in standard 30-day session (all sessions support collaboration)
  - Option C: Collaboration is premium feature (requires upgraded session tier from Spec 006)
- **Constraint**: Session lifecycle from Spec 006 applies—concurrent device limits affect how many devices can collaborate simultaneously
- **Implication for 008**: Multi-author workflows inherit 30-day rolling renewal from Spec 006

**Questions Needing Resolution**:
- Do co-authors share a single device session or maintain separate sessions?
- If co-author limit exceeds concurrent device limit, what takes precedence?
- Does inviting a co-author require reverification (new session) or extend existing session?

---

### 3. Session-Based Collaboration Model: Spec 006.1 → Spec 008.3

**Upstream Decision (Spec 006):**
- Sessions created upon email verification
- Each device maintains separate session
- Activity extends session by 30 days

**Cascade to Spec 008 (BLOCKED on Spec 006 session lifecycle decision):**
- **Blocking Issue**: Spec 006 session lifecycle MUST be locked to 1 authoritative model:
  - **Model 1 (Rolling Renewal)**: Sessions extend 30 days on each activity (no expiry ceiling)
  - **Model 2 (Absolute Expiry)**: Sessions die at day 30 regardless of activity
  - **Owner decision required**: Which model authorizes Spec 008 collaboration features?
- **Decision Point** (contingent): Are collaborative edits tied to individual sessions or shared workspace sessions?
- **Options** (contingent on lifecycle lock):
  - Option A: Collaborative workspace is session-agnostic (all co-author sessions can edit simultaneously, subject to their own expiry)
  - Option B: Collaborative edits are gated per session (one session per editor per device; expired session = no access)
  - Option C: Collaboration requires a "shared workspace session" separate from reader sessions (adds complexity)
- **Constraint**: Session expiry from Spec 006 MUST cleanly terminate collaborative access
- **Implication for 008**: Co-author access persists until their individual session expires per the locked Spec 006 model

**Questions Needing Resolution**:
- **Owner decision**: Rolling 30-day renewal or absolute 30-day expiry?
- What happens when a co-author's session expires mid-edit? (depends on lifecycle choice)
- Can multiple co-authors edit simultaneously if on different devices/sessions?
- Do edits sync across all active sessions in real-time or queue until session validation?

---

### 4. Comment Moderation & Workflow: Spec 005.5 → Spec 008.4

**Upstream Decision (Spec 005.5) — OPEN/UNRESOLVED:**
- **Decision Status**: Spec 005 Decision 5.5 (comment moderation strategy) is OPEN; no authoritative decision yet
- **Current State**: Comment system and moderation strategy are UNSELECTED
- Comments are conceptually distinct from reader access (confirmed)
- Pre-moderation is PROPOSED as one option, not an approved queue or mandatory state model
- Moderation may distinguish approved, pending, and rejected states (not yet decided)

**Cascade to Spec 008 (BLOCKED on Spec 005.5):**
- **Decision Point**: Are collaborative comments part of editing workflow or separate feedback channel?
- **Blocking Issue**: Spec 005 Decision 5.5 (comment moderation strategy) must be resolved FIRST
  - Until Spec 005.5 is locked, Spec 008 cannot design comment collaboration features
  - If Spec 005 chooses no moderation: Spec 008 collaborator comments can be unmoderated
  - If Spec 005 chooses pre-moderation: Spec 008 must respect that queue
  - If Spec 005 chooses post-moderation: Spec 008 can allow immediate co-author visibility
- **Options** (pending Spec 005.5):
  - Option A: Collaborative comments are edit suggestions (tied to draft/review workflow states)
  - Option B: Comments are independent feedback channel (separate from co-author edits)
  - Option C: Comments require moderation approval before visibility to co-authors
- **Constraint**: Whatever moderation queue Spec 005 settles on must handle collaboration-specific comment volume
- **Implication for 008**: Comment-based collaboration workflows depend on Spec 005's moderation choice

**Questions Needing Resolution**:
- Do all comments require moderation or only reviewer/admin comments?
- Can editors edit while comments are in moderation queue?
- How does comment moderation affect collaborative draft approval workflows?

---

### 5. Personalization & Collaborator Discovery: Spec 006.2 → Spec 007.5

**Upstream Decision (Spec 006):**
- Reading history and preferences tracked per session
- Personalization informs content recommendations

**Cascade to Spec 007:**
- **Decision Point**: Does Spec 007 include discovery of potential collaborators based on reading history?
- **Options**:
  - Option A: Collaborator discovery is out of scope (manual invitation only)
  - Option B: Recommend potential co-authors based on shared reading/editing history
  - Option C: Personalization includes collaboration signals (who has edited similar chapters)
- **Constraint**: Discovery must respect privacy—no unsolicited collaboration invitations
- **Implication for 008**: Collaboration may integrate with Spec 006's personalization layer

**Questions Needing Resolution**:
- Is collaborator discovery a Phase 1 or Phase 2 feature?
- What privacy controls govern collaborator visibility?
- Can authors opt out of being suggested as collaborators?

---

### 6. Workflow States: Spec 005.4 & Spec 006.1 → Spec 007.6

**Upstream Decisions (Specs 005–006):**
- Spec 005: Draft → Review → Published states
- Spec 006: Session lifecycle controls state visibility

**Cascade to Spec 007:**
- **Decision Point**: What workflow states define collaborative content progression?
- **Options**:
  - Option A: 4-state workflow (Draft → Review → Scheduled → Published)
  - Option B: 3-state workflow (Draft → Review → Published)
  - Option C: Collaboration-specific states (Collaborated Draft → Peer Review → Ready for Publication → Published)
- **Constraint**: Workflow states must align with Spec 005's review states and Spec 006's session visibility rules
- **Implication for 008**: State transitions are gated by RBAC and session validation from Specs 005–006

**Questions Needing Resolution**:
- Do draft states have sub-states (Collaborated, Awaiting Feedback, etc.)?
- Can editors move content between states independently or require approval?
- What happens to collaborative access if content moves from Draft to Published?

---

## Freemium/Paywall Implications (From Phase 2 Roadmap)

**Potential Impact (Spec 006.2 / Future Spec X):**
If Spec 006 or a future monetization spec introduces freemium paywall with feature-based gates:

- **Question**: Is multi-author collaboration a free or premium feature?
  - Option A: Collaboration is free tier (all readers can co-author)
  - Option B: Collaboration is premium tier (paywall gates co-author invites)
  - Option C: Hybrid (single co-author free, unlimited co-authors premium)

- **Implication for 007**: Freemium paywall constraints must be documented in Spec 007 scope

---

## Decision Dependencies Summary

| Cascade | From Spec | To Spec 007 | Constraint | Status |

|---------|-----------|------------|-----------|--------|
| RBAC model | 005.2 | 007.1 | Extend 4-role standard | Locked (from Spec 005) |

| Session lifecycle | 006.1 | 007.3 | 30-day rolling window | Locked (from Spec 006) |
| Access control | 005.1 | 007.2 | Email verification required | Locked (from Spec 005) |

| Comment moderation | 005.5 | 007.4 | Moderation queue applies | Locked (from Spec 005) |
| Session termination | 006.1 | 007.3 | Expiry = auto-revoke access | Locked (from Spec 006) |

| Personalization | 006.2 | 007.5 | Privacy-respecting discovery | To clarify |
| Workflow states | 005.4 | 007.6 | Align with Spec 005 states | To clarify |

| Freemium paywall | Future | 007.2 | Gates collaboration access? | Blocked (depends on Spec 006 Phase 2) |

---

## Open Questions for Clarification

Before `/speckit-clarify` can resolve ambiguities, the following must be decided:

1. **Multi-author model scope**: Single author, co-author invites, or team workspaces?
2. **Collaboration tier**: Free or premium feature? (Depends on future freemium spec)
3. **Comment-based vs. full editing**: Can co-authors edit directly or comment-only?
4. **Workflow states**: 3, 4, or 5-state progression for collaborative content?
5. **Collaborator discovery**: Manual invitation only or personalization-based discovery?
6. **Session inheritance**: Do co-authors share workspace sessions or maintain individual sessions?
7. **Conflict resolution**: How are simultaneous edits from multiple co-authors handled?

---

## Next Steps

1. **Task 1 (Complete)**: Document cascade impacts ✅
2. **Task 2**: Update decision template with cascade options
3. **Task 3**: Run `/speckit-clarify` to resolve upstream-scoped questions
4. **Task 4**: Run `/speckit-plan` to generate implementation plan with Specs 005–006 constraints
5. **Task 5**: Run `/speckit-tasks` to decompose into actionable tasks
6. **Task 6**: Commit, push, and prepare for Spec 008 cascade

---

_Document prepared by Claude Haiku 4.5_
_Created: 2026-12-03_
