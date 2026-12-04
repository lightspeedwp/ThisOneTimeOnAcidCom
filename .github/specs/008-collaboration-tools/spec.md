# Collaboration Tools Specification

| Field | Value |
| --- | --- |
| Specification ID | 007 |
| Feature | Collaboration Tools |
| Status | Pre-specification (cascade clarification phase) |
| Owner | Ash; This One Time on Acid personal book project |
| Upstream Dependencies | Spec 005 (Reader Access), Spec 006 (Session Management) |
| Created | 2026-12-03 |
| Language | UK English |

## Outcome

Enable multiple authors to collaborate on content creation, reviews, and publishing with clear permission boundaries, session-based access control, and moderation-aware workflows.

## Context from Upstream Specs

### Spec 005 (Reader Access) Constraints

- **RBAC**: 4-role standard model (Reader, Commenter, Editor, Admin)
- **Access**: Email-verified, code-based entry; no password required
- **Comments**: Built-in moderation queue (pending/approved/rejected states)
- **Session**: 30-day rolling window per verified device
- **Scope Decision**: RBAC model must be extended, not replaced

### Spec 006 (Session Management) Constraints

- **Session Lifecycle**: 30-day rolling renewal on activity within session window
- **Device Limits**: Configurable concurrent sessions per reader
- **Activity Tracking**: Creation, renewal, termination events logged
- **Expiry Handling**: No grace period—expired session = access denied
- **Scope Decision**: Session termination automatically revokes collaborative access

## Scope

### In Scope

- Multi-author access control and role-based workflows
- Invitation model for adding co-authors to content
- Collaborative edit states (Draft, Review, Scheduled, Published)
- Comment-based feedback and moderation integration
- Session-gated access enforcement for co-authors
- Conflict detection and resolution strategies
- Version history and rollback for collaborative edits
- Activity audit trail for collaborative changes

### Out of Scope

- Real-time synchronous editing (Phase 2)
- Webhooks or external integrations
- Mobile app collaboration (Phase 2)
- Private team workspaces (addressed by reader access tiers)
- Async notification system (defer to Phase 2)
- Payment/freemium paywall enforcement (depends on future monetization spec)

## Clarifications Required

The following are upstream-scoped by Specs 005–006. Decisions below require owner approval:

### 1. Multi-Author Model

**Question**: Should Spec 007 support single author, co-author invites, or team workspaces?

**Upstream Context** (Spec 005–006):
- 4-role RBAC model established
- Session-based access with 30-day rolling window
- Device limit enforcement per reader

**Decision Options**:
- **Option A** (Recommended): Co-author invite model
  - Single author (Owner) can invite Editor-role users
  - Invitee gets time-limited invite token (24-48 hours)
  - Accepted invite creates co-author session within reader's 30-day session window
  - Revoke co-author access by revoking session (Spec 006 termination)
  
- **Option B**: Team workspaces
  - Requires new "Team" session tier (beyond individual reader sessions)
  - Would complicate Spec 006 session model; deferred to Phase 2
  
- **Option C**: Single-author only
  - Collaboration deferred to Phase 2
  - Only reader comments allowed (Spec 005.5)

**Constraint**: Must align with 4-role RBAC and 30-day session lifecycle from Specs 005–006.

---

### 2. Collaboration Paywall Tier

**Question**: Is multi-author collaboration a free or premium feature?

**Upstream Context**:
- Spec 005: Free MVP with Phase 2 freemium upgrade
- Spec 006: Session tier may gate collaboration access (depends on Phase 2 monetization)

**Decision Options**:
- **Option A** (Recommended for MVP): Collaboration is free
  - All verified readers can be invited as co-authors
  - No paywall gate in Phase 1
  
- **Option B**: Collaboration is premium
  - Invite/co-author access gated by subscription tier
  - Requires freemium paywall from Phase 2 spec
  
- **Option C**: Hybrid (1 co-author free, unlimited premium)
  - Single co-author included in free tier
  - Unlimited invites require premium subscription

**Constraint**: Free tier recommended for MVP (Phase 1). Paywall gating deferred pending freemium spec decision.

---

### 3. Edit Model: Comment-Based vs. Full Editing

**Question**: Can co-authors edit directly, or comment-only feedback?

**Upstream Context** (Spec 005.5):
- Comment moderation queue already established
- Moderation distinguishes approved/pending/rejected states
- Moderation workflow already supports collaboration feedback

**Decision Options**:
- **Option A** (Recommended): Full collaborative editing
  - Co-authors with Editor role can edit content directly
  - Comments used for reviewer feedback (asynchronous)
  - Conflict detection: last-write-wins (MVP) or merge (Phase 2)
  
- **Option B**: Comment-only collaboration
  - Editors make edits, co-authors comment/suggest
  - Owner/Admin reviews and applies changes
  - Leverages Spec 005.5 moderation queue
  
- **Option C**: Hybrid (direct edit + comment workflow)
  - Direct edits for co-author invitees (Editor role)
  - Comments for public reviewers (Commenter role)

**Constraint**: Comment moderation from Spec 005.5 must handle collaboration volume. Full editing deferred if moderation overloaded.

---

### 4. Workflow States

**Question**: What progression states define collaborative content (3, 4, or 5-state workflow)?

**Upstream Context** (Spec 005.4):
- Base states: Draft → Review → Published
- States determine who can read/edit content
- Session visibility tied to state (Spec 006)

**Decision Options**:
- **Option A** (Recommended): 4-state workflow
  - Draft (Collaborated, in-progress)
  - Review (Awaiting feedback/approval)
  - Scheduled (Approved, queued for publication)
  - Published (Live, read-only for collaborators)
  
- **Option B**: 3-state workflow
  - Draft (all collaborative edits)
  - Review (owner/admin review)
  - Published (locked)
  
- **Option C**: 5-state workflow
  - Draft (Collaborated)
  - Peer Review (awaiting reviewer feedback)
  - Owner Review (awaiting owner approval)
  - Scheduled
  - Published

**Constraint**: States must align with Spec 005 visibility rules and Spec 006 session lifecycle. Reviewer access expires when session expires.

---

### 5. Collaborator Discovery

**Question**: Manual-only or personalization-based collaborator discovery?

**Upstream Context** (Spec 006.2):
- Reading history tracked per session
- Personalization informs recommendations
- Privacy constraints: no unsolicited suggestions

**Decision Options**:
- **Option A** (Recommended for MVP): Manual invitation only
  - Owner searches by email and sends invite
  - Invite token valid for 24–48 hours
  - No automated discovery (deferred to Phase 2)
  
- **Option B**: Personalization-based discovery
  - Recommend co-authors based on reading/editing history
  - User opt-out for discovery visibility
  - Requires Spec 006 personalization layer
  
- **Option C**: Hybrid (manual + opt-in discovery)
  - Manual invites always available
  - Optional discovery for users who opt in

**Constraint**: Phase 1 scope = manual invitation. Discovery deferred if personalization layer unready.

---

## Requirements

### Functional Requirements (Upstream-Constrained)

- **FR-001** (Spec 005.2): Co-author access control uses 4-role RBAC model (Reader, Commenter, Editor, Admin)
- **FR-002** (Spec 006.1): Co-author access expires when reader session expires (30-day rolling window)
- **FR-003** (Spec 005.1): Email verification required before co-author invite accepted
- **FR-004** (Spec 005.5): Comments by co-authors enter moderation queue per Spec 005 workflow
- **FR-005** (Spec 006.4): Device limits from Spec 006 apply independently per collaborator—each co-author can use up to N devices per their own session limit (not cumulative across all co-authors)
- **FR-006**: Invite token expires after 24–48 hours if not accepted
- **FR-007**: Owner/Admin can revoke co-author access by terminating their session (per Spec 006 termination model)
- **FR-008**: Workflow state transitions logged with change author, timestamp, and state delta
- **FR-009**: Version history maintained; rollback available to Editor+ roles
- **FR-010**: Concurrent edit conflicts detected; last-write-wins (MVP) or queued for review (Phase 2)

### Non-Functional Requirements (Upstream-Inherited)

- **NFR-001** (Spec 005.5): Moderation queue must handle collaboration comment volume (SLA TBD)
- **NFR-002** (Spec 006.1): Session termination must cleanly revoke access within 30 seconds
- **NFR-003** (Spec 005.3): No collaboration UX implies email-based access (no password); session tokens only
- **NFR-004** (Spec 006.5): Audit trail for all session-based access to collaborative content

## Success Criteria

- **SC-001**: All requirements map to Spec 005–006 or are labelled new/Phase 2
- **SC-002**: RBAC from Spec 005.2 is extended (not replaced)—4-role model confirmed for collaboration
- **SC-003**: Session lifecycle from Spec 006.1 cleanly gates co-author access—30-day rolling window + expiry revokes edit rights
- **SC-004**: Comment moderation from Spec 005.5 handles collaboration feedback—moderation queue applies to co-author comments
- **SC-005**: Workflow states align with Spec 005.4 visibility rules—4-state (Draft/Review/Scheduled/Published) selected
- **SC-006**: 7 decisions clarified with provisional MVP recommendations; owner approval required before implementation
- **SC-007**: Freemium paywall deferred to Phase 2; free tier confirmed for MVP collaboration features
- **SC-008**: Per-device sessions (not shared workspace) selected—respects Spec 006 concurrent device limits
- **SC-009**: Manual-only collaborator discovery selected for MVP; personalization-based discovery deferred to Phase 2
- **SC-010**: Last-write-wins conflict resolution selected for MVP; merge/queue deferred to Phase 2 UX refinement

---

## Clarified Decisions (Provisional — Awaiting Owner Approval)

See `.github/specs/007-collaboration-tools/DECISIONS.md` for detailed cascade impacts and rationale.

### Decision 1: Multi-Author Model → **CO-AUTHOR INVITE (MVP)**

**Selected Option**: Co-author invite model  
**Rationale**:
- Aligns with Spec 005 4-role RBAC (Owner invites Editor-role users)
- Respects Spec 006 device limits (each co-author maintains separate session)
- Manageable Phase 1 scope (single owner, multiple invitees)
- Team workspaces deferred to Phase 2 (requires new session tier)

**Implications**:
- Owner sends time-limited invite token (24–48 hours)
- Invitee accepts; creates co-author session within 30-day rolling window
- Revoke via session termination (Spec 006 model)

---

### Decision 2: Collaboration Paywall Tier → **FREE (MVP)**

**Selected Option**: Collaboration is free tier feature  
**Rationale**:
- MVP must ship without paywall complexity (Spec 005 also free in Phase 1)
- Paywall gating deferred to Phase 2 monetization spec
- Enables immediate co-author testing and feedback
- No premium tier infrastructure required for Phase 1

**Implications**:
- All verified readers can be invited as co-authors
- No subscription check at invite acceptance
- Phase 2 may add premium tier with unlimited invites

---

### Decision 3: Edit Model → **FULL COLLABORATIVE EDITING (MVP)**

**Selected Option**: Co-authors with Editor role can edit content directly  
**Rationale**:
- Moderation queue (Spec 005.5) established and ready for feedback
- Full editing provides immediate collaborative value
- Comments used for async reviewer feedback (asynchronous workflow)
- Conflict detection: last-write-wins (MVP simplicity)
- Merge/queue strategies deferred to Phase 2 UX refinement

**Implications**:
- Editor-role co-authors edit content directly (not comment-only)
- Comments by any user (Editor/Commenter/Reader) enter moderation queue
- Simultaneous edits: last-write-wins (no merge logic)
- Editor activity logged per Spec 006 audit trail

---

### Decision 4: Workflow States → **4-STATE WORKFLOW (MVP)**

**Selected Option**: Draft → Review → Scheduled → Published  
**Rationale**:
- Aligns with Spec 005.4 base states (Draft/Review/Published)
- Adds Scheduled state (content approved, queued for publication)
- Clear separation: Collaborated (Draft) → Peer feedback (Review) → Ready (Scheduled) → Live (Published)
- 4-state respects Spec 006 session visibility (state = access gate)

**Workflow State Definitions**:
- **Draft**: Collaborated content in progress. All co-authors can edit. Readers cannot access.
- **Review**: Owner/Admin can view; reviewers (Commenter+ role) can comment. Editors can edit if reviewer approves.
- **Scheduled**: Content approved; queued for publication. Admins can edit scheduled content; Editors and Commenters cannot. Comments disabled.
- **Published**: Live content. Read-only for all; co-authors lose edit access (but retain read access per Spec 005).

**State Transitions**:
- Draft → Review: Any Editor (auto-escalate or explicit)
- Review → Draft: Owner/Admin (request changes)
- Review → Scheduled: Owner/Admin only
- Scheduled → Published: Admin only (via publication trigger)

---

### Decision 5: Collaborator Discovery → **MANUAL INVITATION ONLY (MVP)**

**Selected Option**: Manual email-based invitation  
**Rationale**:
- Personalization layer (Spec 006.2) may not be ready for MVP
- Manual invites are simpler and privacy-respecting
- Leverages existing email verification flow (Spec 005)
- No unsolicited suggestions (privacy-first)
- Personalized discovery deferred to Phase 2

**Invitation Flow**:
1. Owner searches collaborator by email
2. Sends invite via UI (email token sent backend)
3. Invite token valid 24–48 hours
4. Invitee accepts; session created

---

### Decision 6: Session Inheritance → **PER-DEVICE SESSIONS (MVP)**

**Selected Option**: Each co-author maintains per-device session (not shared workspace session)  
**Rationale**:
- Respects Spec 006 concurrent device limit (applies to each collaborator individually)
- Simplifies session model (reuse Spec 006 infrastructure)
- Cleaner access revocation (revoke = end session, not shared session)
- Shared workspace sessions deferred to Phase 2 (may require new session tier)

**Session Behavior**:
- Co-author invites create new session on invitee's device (or reuse existing reader session)
- Each co-author's session expires per Spec 006 (30-day rolling window)
- Session expiry = auto-revoke edit access (content shifts to read-only for that device)
- Concurrent edits on different devices are independent (last-write-wins)

---

### Decision 7: Conflict Resolution → **LAST-WRITE-WINS (MVP)**

**Selected Option**: Simultaneous edits resolved via last-write-wins  
**Rationale**:
- Simplest MVP implementation (no merge logic or conflict detection)
- Acceptable for draft workflow (async collaboration, not real-time co-editing)
- Audit trail (Spec 006.5) logs all edits; can manual restore from history
- Merge/queue strategies deferred to Phase 2 UX investment

**Conflict Scenario**:
- Co-author A edits section X at 14:00; saves
- Co-Author B edits section X at 14:01 (working from cached version); saves
- Result: Co-author B's version is current (last-write-wins)
- Audit trail shows both changes; A can manually restore A's version if needed

---

## Next Steps

1. **Owner Clarification**: Ash reviews decisions and approves selected options
2. **Run `/speckit-clarify`**: Resolve ambiguities scoped by Specs 005–006 constraints
3. **Run `/speckit-plan`**: Generate implementation plan with Specs 005–006 dependencies
4. **Run `/speckit-tasks`**: Decompose into actionable tasks
5. **Review for Spec 008 Cascade**: Book Distribution Pages may inherit collaboration workflows

---

*Specification prepared by Claude Haiku 4.5*  
*Pre-specification phase — awaiting owner clarifications and approvals*  
*Created: 2026-12-03*
