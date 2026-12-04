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
- **FR-005** (Spec 006.4): Device limits from Spec 006 apply—inviting nth co-author on (n+1)th device fails if device limit exceeded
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
- **SC-002**: RBAC from Spec 005.2 is extended (not replaced) for collaboration
- **SC-003**: Session lifecycle from Spec 006.1 cleanly gates co-author access
- **SC-004**: Comment moderation from Spec 005.5 handles collaboration feedback
- **SC-005**: Workflow states align with Spec 005.4 visibility rules
- **SC-006**: 7 open decisions documented; Ash approvals required before implementation
- **SC-007**: Freemium paywall impact documented; pending Phase 2 monetization spec

---

## Open Decisions Requiring Approval

See `.github/specs/007-collaboration-tools/DECISIONS.md` for detailed cascade impacts.

| # | Decision | Options | Constraint | Recommendation |
|---|----------|---------|-----------|-----------------|
| 1 | Multi-author model | Single / Co-invite / Teams | Extend Spec 005 RBAC | Co-invite (MVP) |
| 2 | Paywall tier | Free / Premium / Hybrid | Defer paywall until Phase 2 | Free (MVP) |
| 3 | Edit model | Full / Comment-only / Hybrid | Moderation queue capacity | Full editing (MVP) |
| 4 | Workflow states | 3 / 4 / 5-state | Align Spec 005.4 visibility | 4-state (MVP) |
| 5 | Collaborator discovery | Manual / Personalized / Hybrid | Privacy constraints (Spec 006) | Manual (MVP) |
| 6 | Session inheritance | Shared workspace / Per-device | Respect Spec 006 limits | Per-device sessions (MVP) |
| 7 | Conflict resolution | Last-write-wins / Merge / Queue | Complexity vs. UX tradeoff | Last-write-wins (MVP) |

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
