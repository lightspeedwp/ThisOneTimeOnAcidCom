# Spec 007: Collaboration Tools — Implementation Plan

| Field | Value |

| --- | --- |
| Specification | 007: Collaboration Tools |

| Plan Created | 2026-12-04 |
| Phase 1 Target | Q1 2027 (8–10 weeks) |

| Upstream Dependencies | Spec 005 (Reader Access), Spec 006 (Session Management) |
| Risk Level | Medium (integration complexity with Specs 005–006) |

## Implementation Approach

Collaboration Tools is implemented in **3 phases**, each building on verified Specs 005–006 infrastructure:

- **Phase 1 (MVP)**: Co-author invites, 4-state workflow, full editing, last-write-wins conflict resolution
- **Phase 2 (UX & Discovery)**: Merge/queue conflict strategies, personalization-based discovery, audit refinement
- **Phase 3 (Premium)**: Shared workspaces, concurrent device teams, advanced permission models

---

## Phase 1: MVP Collaboration (8–10 weeks)

**Objective**: Enable co-author invites and collaborative editing with Specs 005–006 session infrastructure.

**Entry Criteria**:
- ✅ Spec 005 (Reader Access) implementation complete and verified
- ✅ Spec 006 (Session Management) implementation complete and verified
- ✅ Email verification flow and session lifecycle tested end-to-end
- ✅ Moderation queue (Spec 005.5) operational

**Exit Criteria**:
- ✅ Co-author invites functional (email token, 24–48 hour validity)
- ✅ 4-state workflow (Draft/Review/Scheduled/Published) implemented
- ✅ Full collaborative editing working (last-write-wins)
- ✅ Session expiry correctly revokes edit access
- ✅ Audit trail logs all edits (Spec 006.5)
- ✅ Manual collaborator search functional
- ✅ E2E tests cover main workflows
- ✅ Performance acceptable under concurrent editing

### Milestone 1.1: Co-Author Invite System (2 weeks)

**Deliverables**:
- Invite token generation and validation (backend)
- Invite acceptance flow (email link → accept UI)
- Co-author role assignment in RBAC (Spec 005.2 extension)
- Session creation for invitee (reuse Spec 006 session model)
- Database schema for invites (token, email, inviter, expiry, status)

**Dependencies**:
- Spec 005 email delivery infrastructure
- Spec 006 session creation API
- Spec 005 RBAC role model

**Effort Estimate**: 80 engineering hours

**Risks**:
- Invite token security (ensure single-use, expiry enforcement)
- Session creation race condition if invitee already has reader session
- Email delivery SLA under load

**Mitigation**:
- Cryptographically signed tokens with HMAC validation
- Atomic session merge/update on invite acceptance
- Queue-based email delivery with retry

---

### Milestone 1.2: 4-State Workflow System (2.5 weeks)

**Deliverables**:
- State machine for Draft/Review/Scheduled/Published
- State transition rules and permissions (per RBAC role)
- State-based access control (who can read/edit per state)
- UI for state transitions (buttons in content editor)
- Workflow history/audit log

**Dependencies**:
- Spec 005 visibility rules (Draft private, Review semi-public, Published public)
- Spec 006 session tracking (log state changes by session)
- Spec 005.5 moderation queue integration

**Effort Estimate**: 100 engineering hours

**Risks**:
- State machine complexity (Draft ↔ Review ↔ Scheduled → Published one-way?)
- Access revocation on state change (e.g., Draft → Published = edit rights end)
- Comment visibility during Review state

**Mitigation**:
- Explicit state diagram with all transitions
- Access revocation tests for each state change
- Moderation queue isolation per state

---

### Milestone 1.3: Collaborative Editing & Conflict Resolution (2.5 weeks)

**Deliverables**:
- Multi-author edit support (concurrent edits, locking)
- Last-write-wins conflict detection and resolution
- Edit timestamp and author tracking (per Spec 006 audit)
- Conflict notification (optional for MVP)
- Version history (read-only snapshots per edit)

**Dependencies**:
- Spec 006 session activity tracking (who edited, when)
- Database optimistic locking or version tracking
- Audit schema from Spec 006.5

**Effort Estimate**: 120 engineering hours

**Risks**:
- Concurrent write performance (database contention)
- Race condition between conflict detection and resolution
- Version history growth (storage/query performance)
- Editor UX during conflicts (should warn if another user edited?)

**Mitigation**:
- Database row-level locking or version column
- Last-write-wins resolution (simple, predictable)
- Version cleanup strategy (retention limit, archive old versions)
- Audit trail enables manual recovery if needed

---

### Milestone 1.4: Manual Collaborator Discovery & UI (1.5 weeks)

**Deliverables**:
- Collaborator search UI (email input)
- Invite button and confirmation flow
- Invite status display (pending/accepted/rejected)
- Accept/decline UI on invitee side
- Settings: revoke co-author access

**Dependencies**:
- Invite token system (Milestone 1.1)
- RBAC role display (Spec 005.2)
- Spec 006 session management

**Effort Estimate**: 80 engineering hours

**Risks**:
- Search privacy (should owners see all users? only verified readers?)
- Typo tolerance in email (send to wrong person?)
- Invite spam prevention

**Mitigation**:
- Search only verified readers (Spec 005 verified email list)
- Confirm email before sending invite
- Rate limit: max 5 invites per hour per owner

---

### Milestone 1.5: Testing & Validation (1 week)

**Deliverables**:
- E2E test suite: invite → accept → edit → publish flow
- Concurrent editing tests (multiple users, conflict scenarios)
- Session expiry tests (revoke access on expiry)
- State transition tests (all workflows)
- Performance baseline (acceptable latency under load)
- Security audit (token validation, role enforcement)

**Dependencies**:
- All milestones 1.1–1.4 complete
- Test environment with real or seeded data

**Effort Estimate**: 60 engineering hours

**Risks**:
- Race condition in concurrent tests (flaky tests)
- Performance baseline acceptable? (unclear what acceptable is)
- Security edge cases missed

**Mitigation**:
- Deterministic test data, explicit ordering
- Load testing with 10+ concurrent users
- Security checklist review

---

## Phase 2: UX & Discovery Refinement (5–6 weeks)

**Objective**: Improve conflict resolution UX, add personalization-based discovery, refine audit trails.

**Entry Criteria**:
- ✅ Phase 1 MVP complete, tested, and deployed to staging
- ✅ User feedback from Phase 1 collected
- ✅ Spec 006.2 personalization layer ready (reading history available)

**Exit Criteria**:
- ✅ Merge/queue conflict strategies selectable per workspace
- ✅ Personalization-based collaborator recommendations available
- ✅ Audit UI shows activity timeline with filters
- ✅ Conflict notification UX tested with users
- ✅ Performance acceptable with 100+ edits/session

### Milestone 2.1: Conflict Strategy Selection (1.5 weeks)

**Deliverables**:
- Merge strategy implementation (3-way merge, manual review, auto-accept)
- Queue strategy (edits queued for owner review before apply)
- Conflict detection UI (show conflicts to editor, ask how to resolve)
- Settings: workspace conflict strategy (last-write-wins / merge / queue)

**Dependencies**:
- Phase 1 edit system
- Diff/merge library (e.g., diff-match-patch, 3-way-merge)

**Effort Estimate**: 100 engineering hours

---

### Milestone 2.2: Personalization-Based Collaborator Discovery (1.5 weeks)

**Deliverables**:
- Collaborator recommendation engine (based on reading history)
- Privacy controls: opt-out of being recommended
- UI: suggested collaborators in invite flow
- Recommendation audit log (who was suggested, by whom)

**Dependencies**:
- Spec 006.2 personalization/reading history data
- Recommendation algorithm (simple: shared chapters read, same subscription tier)

**Effort Estimate**: 80 engineering hours

---

### Milestone 2.3: Audit Trail UI & Analytics (1.5 weeks)

**Deliverables**:
- Audit timeline UI (who changed what, when)
- Filters: by user, by state, by date range
- Change diff view (show before/after for each edit)
- Export audit log (CSV, JSON for compliance)

**Dependencies**:
- Spec 006.5 audit data schema
- UI framework (React, Vue, etc.)

**Effort Estimate**: 70 engineering hours

---

### Milestone 2.4: Testing & User Feedback (1 week)

**Deliverables**:
- Conflict scenarios tested (3-way merge, queue review)
- Collaborator discovery recommendations tested
- Audit UI usability tested
- Performance validated (100+ edits/session)
- Bug fixes from Phase 1 addressed

**Effort Estimate**: 50 engineering hours

---

## Phase 3: Premium & Advanced Collaboration (Deferred)

**Objective**: Enable team workspaces, concurrent device teams, premium features.

**Timeline**: Q2–Q3 2027 (contingent on user demand and monetization strategy)

**Features**:
- Shared workspace sessions (team tier, Spec 006 extension)
- Concurrent device limits per team (not per individual)
- Advanced permission models (granular role editing)
- Freemium paywall enforcement (Spec 006 Phase 2 monetization)
- Real-time sync notifications (async → real-time)
- Webhook integrations (notify external systems on state changes)

**Effort Estimate**: 15–20 weeks (not in Phase 1 scope)

---

## Dependency Map

```text
Spec 005 (Reader Access)        Spec 006 (Session Management)
      ↓                                ↓
   RBAC Model ─────────────→ Co-Author Access Control
   Email Verification ──────→ Invite Acceptance Flow
   Comment Moderation ──────→ Collaboration Feedback Queue
   Draft/Review/Published ──→ 4-State Workflow + Visibility
   Visibility Rules ────────→ State-Based Access
      ↓                                ↓
   Spec 007: Collaboration Tools ──→ Phase 1 MVP (8–10 weeks)
      ↓                                ↓
   Phase 2 UX Refinement (5–6 weeks) ← Personalization Layer (Spec 006.2)
      ↓
   Phase 3 Premium (Q2–Q3 2027) ← Freemium Paywall (Future Spec X)
```text
---

## Critical Path

The critical path (longest chain of dependencies) is:

1. **Spec 005 complete** (Email verification, RBAC, comment moderation)
2. **Spec 006 complete** (Session lifecycle, activity tracking, audit)
3. **Phase 1.1–1.5**: Co-author system, 4-state workflow, editing, testing
   - Critical: Invite system (blocks edit workflows)
   - Critical: Session integration (must correctly revoke on expiry)
4. **Phase 2** (optional for MVP, adds UX polish)

**Critical Milestones**:
- Phase 1.1 (Invite system): Week 1–2
- Phase 1.2 (4-State workflow): Week 3–5 (depends on 1.1 for session setup)
- Phase 1.3 (Editing): Week 6–8 (depends on 1.1, 1.2)
- Phase 1.5 (Testing): Week 9–10

---

## Resource Allocation

**Phase 1 (MVP)**:
- Backend Engineers: 2 FTE (8–10 weeks)
- Frontend Engineers: 1–2 FTE (8–10 weeks)
- QA/Testing: 1 FTE (last 2 weeks intensive, then as-needed)
- Product/Design: 0.5 FTE (approval, edge case review)

**Total Effort**: ~380 engineering hours (~2 engineers, 10 weeks)

**Phase 2**:
- Backend: 1–2 FTE
- Frontend: 1 FTE
- QA: 0.5 FTE
- **Total**: ~200 hours

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |

|------|-------------|--------|-----------|
| Session integration complexity (Specs 005–006) | Medium | High | Early integration testing, Spec 006 team pairing |

| Concurrent edit race conditions | Medium | High | Database locking, deterministic tests |
| Performance degradation (many edits) | Medium | Medium | Load testing, version cleanup strategy |

| Merge algorithm complexity (Phase 2) | Low | High | Use battle-tested merge library, start with last-write-wins |
| Invite spam/abuse | Low | Medium | Rate limiting, verified reader list only |

| Email delivery SLA failure | Low | Medium | Retry queue, in-app invite status |
| Freemium paywall gate (Phase 3) | Medium | Medium | Defer paywall to Phase 3; don't block MVP |

---

## Success Metrics

**Phase 1 MVP**:
- ✅ All E2E tests passing
- ✅ No critical security issues in audit
- ✅ Co-author invites working end-to-end
- ✅ Session expiry correctly revokes access (Spec 006 contract honored)
- ✅ Concurrent editing works without data loss
- ✅ Performance: <1s edit latency, <500ms state transitions
- ✅ User testing: 3+ collaborators test workflow, provide feedback

**Phase 2**:
- ✅ Conflict resolution chosen and implemented
- ✅ Collaborator discovery available and tested
- ✅ Audit UI accessible and performant
- ✅ User testing: recommendations feel natural, not intrusive

---

## Timeline & Milestones

```text
Week 1–2:   Phase 1.1 (Invite System)
Week 3–5:   Phase 1.2 (4-State Workflow) [depends on 1.1]
Week 6–8:   Phase 1.3 (Editing) [depends on 1.1, 1.2]
Week 5–6:   Phase 1.4 (UI) [overlaps with 1.3]
Week 9–10:  Phase 1.5 (Testing & Validation)

PHASE 1 COMPLETE: End of Week 10

Week 11–15: Phase 2.1–2.4 (UX & Discovery) [optional for MVP ship]

PHASE 2 COMPLETE: End of Week 15

Future:     Phase 3 (Premium, deferred)
```text
**MVP Ship Target**: End of Week 10 (10 weeks from Phase 1 start)

---

## Assumptions

1. **Spec 005 complete**: Email verification, RBAC, comment moderation operational
2. **Spec 006 complete**: Session lifecycle, activity tracking, termination working
3. **Email infrastructure**: Reliable, <1 minute delivery
4. **Database**: Supports optimistic locking or version tracking
5. **Team availability**: 2–3 engineers dedicated for Phase 1
6. **User feedback loop**: Phase 1 MVP tested with 3+ users before Phase 2
7. **No major Specs 005–006 changes**: Changes during Phase 1 would require rework

---

## Next Steps

1. **Owner Approval**: Ash reviews plan, approves timeline and resource allocation
2. **Task Decomposition**: Run `/speckit-tasks` to generate detailed task list
3. **Sprint Planning**: Allocate Milestones 1.1–1.5 to sprints (2-week cycles)
4. **Kick-off**: Coordinate with Specs 005–006 teams for integration testing setup

---

_Implementation plan prepared by Claude Haiku 4.5_
_Created: 2026-12-04_
_Status: Ready for owner approval and task decomposition_
