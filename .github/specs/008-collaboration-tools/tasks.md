# Spec 008: Collaboration Tools — Task Breakdown

| Field | Value |
| --- | --- |
| Specification | 008: Collaboration Tools (MVP Phase 1) |
| Total Tasks | 24 actionable tasks |
| Total Effort | ~440 engineering hours (~11 weeks, 2 FTE) |
| Phase 1 Scope | Milestones 1.1–1.5 (MVP: Invite → Edit → Publish) |
| Task Created | 2026-12-04 |

## Task Execution Flow

```text
Milestone 1.1 (Invite System)
  ├─ 1.1.1: Invite token schema & generation
  ├─ 1.1.2: Invite acceptance API endpoint
  ├─ 1.1.3: Co-author role assignment (RBAC extension)
  ├─ 1.1.4: Session creation on invite acceptance
  └─ 1.1.5: Invite UI (frontend)

Milestone 1.2 (4-State Workflow) [depends on 1.1 ✓]
  ├─ 1.2.1: State machine schema & validation
  ├─ 1.2.2: State transition API & permissions
  ├─ 1.2.3: State-based access control (read/edit per state)
  ├─ 1.2.4: Workflow UI (buttons, state display)
  └─ 1.2.5: Workflow history & audit

Milestone 1.3 (Editing) [depends on 1.1, 1.2 ✓]
  ├─ 1.3.1: Concurrent edit support (locking/versioning)
  ├─ 1.3.2: Last-write-wins conflict detection
  ├─ 1.3.3: Edit timestamp & author tracking
  ├─ 1.3.4: Version history snapshots
  └─ 1.3.5: Editor UI updates

Milestone 1.4 (UI & Discovery) [depends on 1.1, 1.3 ✓]
  ├─ 1.4.1: Collaborator search (email input)
  ├─ 1.4.2: Invite confirmation UI
  ├─ 1.4.3: Co-author settings (revoke access)
  └─ 1.4.4: Accept/decline flow (invitee UX)

Milestone 1.5 (Testing) [depends on 1.1–1.4 ✓]
  ├─ 1.5.1: E2E test suite (invite → accept → edit → publish)
  ├─ 1.5.2: Concurrent editing tests
  ├─ 1.5.3: Session expiry tests
  ├─ 1.5.4: Performance tests (load, latency)
  ├─ 1.5.5: Security audit & tests
  └─ 1.5.6: User testing & feedback
```text

---

## Milestone 1.1: Co-Author Invite System (2 weeks, 80 hours)

### Task 1.1.1: Invite Token Schema & Generation

**Objective**: Design and implement invite token generation system (backend).

**Acceptance Criteria**:
- ✅ Invite table created: `invites(id, token, email, inviter_id, invitee_id, content_id, status, created_at, expires_at, accepted_at)`
- ✅ Token generation: Cryptographically secure, random 32-byte hex string
- ✅ Token storage: Hashed in database (HMAC-SHA256), not plaintext
- ✅ Token validity: 24–48 hours configurable
- ✅ Single-use enforcement: Token deleted after first successful acceptance
- ✅ API endpoint: `POST /api/invites` → generates invite, sends email

**Testing**:
- ✅ Token uniqueness (no duplicates)
- ✅ Token expiry enforcement (reject expired tokens)
- ✅ Single-use validation (second use fails)
- ✅ Email delivery integration (async queue)

**Dependencies**:
- Spec 005 email delivery infrastructure
- Database migration framework

**Effort**: 20 engineering hours

**Owner**: Backend engineer

---

### Task 1.1.2: Invite Acceptance API Endpoint

**Objective**: Implement invite token validation and acceptance workflow (backend).

**Acceptance Criteria**:
- ✅ Endpoint: `POST /api/invites/{token}/accept` → validates token, creates co-author record
- ✅ Token validation: Check expiry, single-use, email match
- ✅ Error responses: 400 (expired), 401 (invalid), 409 (already accepted)
- ✅ Co-author record: `collaborators(id, content_id, invitee_id, inviter_id, role, joined_at, status)`
- ✅ Idempotency: Second accept attempt on same token returns 409 (already accepted)
- ✅ Session integration: Link invite acceptance to session creation (task 1.1.4)

**Testing**:
- ✅ Valid token acceptance succeeds
- ✅ Expired token rejected
- ✅ Invalid token rejected (bad hash)
- ✅ Idempotency: Second accept fails
- ✅ Error messages clear to end-user

**Dependencies**:
- Task 1.1.1 (Invite generation)
- Spec 006 session API (for task 1.1.4)

**Effort**: 15 engineering hours

**Owner**: Backend engineer

---

### Task 1.1.3: Co-Author Role Assignment (RBAC Extension)

**Objective**: Extend Spec 005 RBAC model to support co-author role (backend).

**Acceptance Criteria**:
- ✅ Role model extended: Existing roles (Reader/Commenter/Editor/Admin) + "Co-Author" privilege scope
- ✅ Co-author = Editor on specific content (scoped permission, not global)
- ✅ Inviter must be Editor+ to invite co-authors
- ✅ Invitee becomes Editor on that content only (not globally)
- ✅ Revocation: Remove co-author = remove Editor role on that content
- ✅ RBAC validation: Enforce role checks on edit, state transition, publish

**Testing**:
- ✅ Reader cannot invite co-authors
- ✅ Editor can invite (and must be inviter)
- ✅ Co-author has edit rights on specific content only
- ✅ Co-author cannot edit other content (unless invited/assigned separately)
- ✅ Revocation removes edit rights immediately

**Dependencies**:
- Spec 005 RBAC model
- Task 1.1.2 (Invite acceptance sets role)

**Effort**: 15 engineering hours

**Owner**: Backend engineer

---

### Task 1.1.4: Session Creation on Invite Acceptance

**Objective**: Link invite acceptance to Spec 006 session lifecycle (backend).

**Acceptance Criteria**:
- ✅ On invite acceptance, check if invitee has existing reader session
- ✅ If existing session: Extend session to co-author scope (or create co-author session linked to reader session)
- ✅ If no session: Create new session (similar to Spec 006 login)
- ✅ Session expiry: Respect Spec 006 30-day rolling window (invitee's session expires, co-author access revoked)
- ✅ Session termination: If invitee signs out or session expires, co-author edit rights end (access = read-only)
- ✅ Concurrent device limits: Respect Spec 006 device limit (invitee can't exceed concurrent sessions)

**Testing**:
- ✅ Accept invite → session created/extended
- ✅ Session expiry test: Co-author access revoked after 30 days inactivity
- ✅ Session termination: Edit rights lost on sign-out
- ✅ Device limit: Inviting on 4th device fails if limit=3

**Dependencies**:
- Spec 006 session API
- Task 1.1.2 (Invite acceptance)
- Task 1.1.3 (Role assignment)

**Effort**: 20 engineering hours

**Owner**: Backend + Spec 006 integration

---

### Task 1.1.5: Invite UI (Frontend)

**Objective**: Implement user-facing invite flow (frontend).

**Acceptance Criteria**:
- ✅ UI component: Invite collaborator form (email input, submit button)
- ✅ Validation: Email format, check if already invited/co-author
- ✅ Confirmation: "Invite sent to X@example.com (expires in 48h)"
- ✅ Invite status display: Show pending invites, accepted co-authors, revoke button
- ✅ Invitee email: Link to accept invite (token in URL)
- ✅ Accept flow: Invitee clicks link → "Accept" button → joins workspace
- ✅ Error handling: Expired link, already accepted, network errors

**Testing**:
- ✅ Invite form validates email
- ✅ Success message shown
- ✅ Invite status updates after acceptance
- ✅ Expired token shows error message
- ✅ Accept flow works end-to-end

**Dependencies**:
- Tasks 1.1.1–1.1.4 (backend APIs)
- Design system (UI components)

**Effort**: 10 engineering hours

**Owner**: Frontend engineer

---

## Milestone 1.2: 4-State Workflow System (2.5 weeks, 100 hours)

### Task 1.2.1: State Machine Schema & Validation

**Objective**: Design and implement 4-state workflow (Draft/Review/Scheduled/Published).

**Acceptance Criteria**:
- ✅ Content state field: `contents.state` enum (draft, review, scheduled, published)
- ✅ State machine rules:
  - Draft → Review (any Editor+)
  - Review → Draft (Owner/Admin, "request changes")
  - Review → Scheduled (Owner/Admin only)
  - Scheduled → Published (Admin only, via publication trigger)
  - Published → ~~Draft~~ (one-way, no reversal)
- ✅ Validation: Enforce transitions, reject invalid state changes
- ✅ Timestamps: Track `state_at`, `state_changed_by` for audit
- ✅ Default state: "draft" for new content

**Testing**:
- ✅ All valid transitions succeed
- ✅ Invalid transitions rejected (e.g., Draft → Published)
- ✅ Timestamps recorded correctly
- ✅ Audit trail shows who changed state

**Dependencies**:
- Database schema design
- Spec 005 visibility rules (inform state definitions)

**Effort**: 20 engineering hours

**Owner**: Backend engineer

---

### Task 1.2.2: State Transition API & Permissions

**Objective**: Implement API endpoints for state transitions with role-based access control.

**Acceptance Criteria**:
- ✅ Endpoint: `PATCH /api/contents/{id}/state` → {state: "review"}
- ✅ Permissions:
  - Draft → Review: Editor+ can request
  - Review → Draft: Owner/Admin only (request changes)
  - Review → Scheduled: Owner/Admin only
  - Scheduled → Published: Admin only
- ✅ Error responses: 400 (invalid transition), 403 (forbidden), 409 (already published)
- ✅ Soft transitions: Optionally save draft without publishing

**Testing**:
- ✅ Authorized transitions succeed
- ✅ Unauthorized transitions rejected (403)
- ✅ Invalid transitions rejected (400)
- ✅ Audit trail logs transitions

**Dependencies**:
- Task 1.2.1 (State machine)
- Task 1.1.3 (RBAC roles)
- Spec 005 visibility rules

**Effort**: 20 engineering hours

**Owner**: Backend engineer

---

### Task 1.2.3: State-Based Access Control (Read/Edit Per State)

**Objective**: Enforce read/edit permissions based on content state.

**Acceptance Criteria**:
- ✅ **Draft**: Only Owner/Editors can read & edit. Readers cannot access.
- ✅ **Review**: Reviewers (Commenter+) can read & comment. Editors can still edit if reviewer approves.
- ✅ **Scheduled**: Readers cannot access. Admin only can view (not edit).
- ✅ **Published**: All readers can access (read-only). Co-authors can still see it but not edit.
- ✅ Enforcement: Middleware or service layer checks state before allowing access

**Testing**:
- ✅ Reader cannot read Draft content (401/403)
- ✅ Commenter can read Review-state content
- ✅ Editor can edit Review-state content
- ✅ All readers can read Published content

**Dependencies**:
- Task 1.2.1 (State definitions)
- Spec 005 visibility rules
- Spec 005 RBAC enforcement

**Effort**: 15 engineering hours

**Owner**: Backend engineer

---

### Task 1.2.4: Workflow UI (State Display & Transitions)

**Objective**: Display state and transitions in content editor UI (frontend).

**Acceptance Criteria**:
- ✅ State indicator: Show current state (Draft/Review/Scheduled/Published)
- ✅ State buttons: "Request Review" (Draft→Review), "Back to Draft" (Review→Draft), etc.
- ✅ Button availability: Show/hide based on user role and current state
- ✅ Confirmation dialog: "Are you sure?" before state change
- ✅ Error display: Show why transition failed (permissions, validation)
- ✅ Responsive: Works on desktop and tablet

**Testing**:
- ✅ State displayed correctly
- ✅ Authorized buttons shown
- ✅ Unauthorized buttons hidden
- ✅ State changes reflected immediately
- ✅ Error messages clear

**Dependencies**:
- Task 1.2.2 (State transition API)
- Design system (buttons, dialogs)

**Effort**: 15 engineering hours

**Owner**: Frontend engineer

---

### Task 1.2.5: Workflow History & Audit

**Objective**: Log state transitions in audit trail for compliance and troubleshooting.

**Acceptance Criteria**:
- ✅ Audit table: `state_changes(id, content_id, old_state, new_state, changed_by, changed_at, reason)`
- ✅ Logging: Every state change recorded with timestamp and actor
- ✅ Queryable: Get state history for content (order by date descending)
- ✅ Immutable: Audit records cannot be deleted or modified
- ✅ Spec 006.5 compliance: Integrate with session activity tracking (log which session changed state)

**Testing**:
- ✅ State changes logged
- ✅ Timestamps accurate
- ✅ Query history works
- ✅ Audit records immutable

**Dependencies**:
- Task 1.2.1 (State machine)
- Spec 006.5 audit infrastructure

**Effort**: 10 engineering hours

**Owner**: Backend engineer

---

## Milestone 1.3: Collaborative Editing & Conflict Resolution (2.5 weeks, 120 hours)

### Task 1.3.1: Concurrent Edit Support (Locking/Versioning)

**Objective**: Enable multiple co-authors to edit content simultaneously without data loss.

**Acceptance Criteria**:
- ✅ Versioning: Content has `version` field (auto-increment on save)
- ✅ Conflict detection: When saving, check if `version` changed since user loaded content
- ✅ Race condition prevention: Use database row-level locking or optimistic locking
- ✅ Conflict response: "Someone else edited this. Reload to see latest." (don't silently overwrite)
- ✅ Read-before-write: Editor must load latest version before editing
- ✅ Atomic updates: Content + version + timestamp updated atomically

**Testing**:
- ✅ Single editor edit succeeds
- ✅ Concurrent edits: Editor A saves, then Editor B saves (conflict detected)
- ✅ No data loss (Editor A's changes preserved in history, Editor B gets conflict error)
- ✅ Reload works (fetch latest version after conflict)

**Dependencies**:
- Database transactions support
- Task 1.3.3 (Edit tracking)

**Effort**: 30 engineering hours

**Owner**: Backend engineer

---

### Task 1.3.2: Last-Write-Wins Conflict Detection

**Objective**: Detect and resolve conflicts using last-write-wins strategy.

**Acceptance Criteria**:
- ✅ Conflict detection: Compare `version` at save time vs. current version in DB
- ✅ Last-write-wins: If conflict, Editor B's save overwrites Editor A's (B's timestamp is newer)
- ✅ Notification: Editor A gets message: "Your changes were not saved. Someone else edited this. <Reload>"
- ✅ Audit trail: Both edits logged (Editor A's discarded, Editor B's current)
- ✅ Manual recovery: Editor A can reload, manually reapply their changes

**Testing**:
- ✅ Conflict detected
- ✅ Last-write-wins applied (verify B's version is current)
- ✅ Audit log shows both attempts
- ✅ User gets clear message

**Dependencies**:
- Task 1.3.1 (Concurrent edit support)
- Task 1.3.3 (Edit tracking)

**Effort**: 15 engineering hours

**Owner**: Backend engineer

---

### Task 1.3.3: Edit Timestamp & Author Tracking

**Objective**: Log who edited content and when (for audit and version history).

**Acceptance Criteria**:
- ✅ Audit table: `edits(id, content_id, edited_by_session, edited_at, version, change_summary)`
- ✅ Tracking: Every save logs editor's session, timestamp, version
- ✅ Change summary: Optional note of what changed (e.g., "Updated chapter 3")
- ✅ Queryable: Get edit history for content (who, when, which version)
- ✅ Immutable: Audit records cannot be deleted
- ✅ Privacy: Don't log content diff (too large); just log fact of edit

**Testing**:
- ✅ Every save logged
- ✅ Timestamps accurate
- ✅ Query history works
- ✅ Audit records immutable

**Dependencies**:
- Spec 006.5 session tracking
- Database audit schema

**Effort**: 15 engineering hours

**Owner**: Backend engineer

---

### Task 1.3.4: Version History Snapshots

**Objective**: Store read-only snapshots of content at each version for rollback.

**Acceptance Criteria**:
- ✅ Snapshot table: `content_versions(id, content_id, version, content_snapshot, created_by, created_at)`
- ✅ Snapshots: Save full content on each edit (immutable copy)
- ✅ Queryable: Get specific version or list all versions
- ✅ Rollback API: `POST /api/contents/{id}/rollback?version=5` (Admin only)
- ✅ Retention: Keep versions for 90 days (configurable)
- ✅ Storage: Archive old versions if storage becomes issue

**Testing**:
- ✅ Snapshots created on each edit
- ✅ Retrieve specific version
- ✅ Rollback works (restore content to old version)
- ✅ Rollback creates new version (not rewrite history)

**Dependencies**:
- Task 1.3.1 (Versioning)
- Task 1.3.3 (Edit tracking)

**Effort**: 20 engineering hours

**Owner**: Backend engineer

---

### Task 1.3.5: Editor UI Updates

**Objective**: Update editor UI to handle concurrent editing and version conflicts (frontend).

**Acceptance Criteria**:
- ✅ Conflict warning: Display message if content changed since load
- ✅ Reload button: "Reload to see latest changes"
- ✅ Unsaved changes: Warn before leaving if editor has unsaved edits
- ✅ Save feedback: Show save status (Saving... → Saved ✓ or Error ✗)
- ✅ Author info: Show "Last edited by X at Y time" (from audit)
- ✅ Read-only indicator: If state is Published/Scheduled, disable edit (read-only)

**Testing**:
- ✅ Conflict message shown
- ✅ Reload works
- ✅ Save feedback displays correctly
- ✅ Read-only state prevents edits

**Dependencies**:
- Tasks 1.3.1–1.3.4 (backend APIs)
- Design system (warning, loading spinners)

**Effort**: 15 engineering hours

**Owner**: Frontend engineer

---

## Milestone 1.4: Manual Collaborator Discovery & UI (1.5 weeks, 80 hours)

### Task 1.4.1: Collaborator Search (Email Input)

**Objective**: Allow content owner to search for verified readers to invite as co-authors.

**Acceptance Criteria**:
- ✅ Search endpoint: `GET /api/users/search?email=ash@example.com` → list verified readers matching email
- ✅ Access control: Only verified readers are searchable (not all users)
- ✅ Privacy: Don't reveal email addresses in results (show display name or initials only)
- ✅ Partial search: Support prefix search (e.g., "ash" finds "ashley@...")
- ✅ Rate limiting: Max 10 searches per minute per user (prevent abuse)
- ✅ Empty results: "No readers found" message

**Testing**:
- ✅ Search returns verified readers
- ✅ Partial match works
- ✅ Unverified users not shown
- ✅ Rate limit enforced (11th search rejected)

**Dependencies**:
- Spec 005 reader database (verified emails)
- Task 1.1.1 (Invite system)

**Effort**: 15 engineering hours

**Owner**: Backend engineer

---

### Task 1.4.2: Invite Confirmation UI

**Objective**: Display confirmation before sending invite.

**Acceptance Criteria**:
- ✅ Modal: "Invite X to collaborate on this content?"
- ✅ Details: Show invitee email, role (Editor), expiry (48h)
- ✅ Buttons: "Send Invite" and "Cancel"
- ✅ Error display: If invite fails (already invited), show why
- ✅ Success: Confirmation message "Invite sent to X"
- ✅ Toast: Brief notification invite sent (auto-dismiss)

**Testing**:
- ✅ Modal displays correctly
- ✅ Send button invokes API
- ✅ Error shown if already invited
- ✅ Success message displays

**Dependencies**:
- Task 1.1.2 (Invite API)
- Design system (modal, toast)

**Effort**: 10 engineering hours

**Owner**: Frontend engineer

---

### Task 1.4.3: Co-Author Settings (Revoke Access)

**Objective**: Allow owner to manage and revoke co-author access.

**Acceptance Criteria**:
- ✅ Settings panel: List all co-authors on content (name, email, joined date, status)
- ✅ Pending invites: Show separately (email, sent date, expiry, resend button)
- ✅ Revoke button: Remove co-author access immediately
- ✅ Confirmation: "Are you sure?" before revoke
- ✅ Revocation effect: Co-author loses edit rights (read-only after revoke)
- ✅ Audit log: Revocation logged (who revoked, when)

**Testing**:
- ✅ Co-authors listed correctly
- ✅ Revoke removes access
- ✅ Revoked user can still read but not edit

**Dependencies**:
- Task 1.1.3 (Role management)
- Task 1.4.2 (Confirm dialog pattern)

**Effort**: 15 engineering hours

**Owner**: Frontend engineer

---

### Task 1.4.4: Accept/Decline Flow (Invitee UX)

**Objective**: Implement flow for invitee to accept or decline collaboration invite.

**Acceptance Criteria**:
- ✅ Invite email: Contains accept link (token in URL)
- ✅ Accept page: "X invited you to collaborate on [Content]. Accept?"
- ✅ Accept button: Creates co-author session, redirects to content
- ✅ Decline button: Marks invite as declined, redirects to home
- ✅ Expired invite link: Show "Invite link expired. Request a new one."
- ✅ Already accepted: Show "You've already accepted this invite."
- ✅ Flow: Accept → session created → content page loads → can edit

**Testing**:
- ✅ Accept link works
- ✅ Accept creates session
- ✅ Decline marks invite declined
- ✅ Expired token shows error
- ✅ Can edit after accepting

**Dependencies**:
- Task 1.1.2 (Invite acceptance API)
- Task 1.1.4 (Session creation)

**Effort**: 10 engineering hours

**Owner**: Frontend engineer

---

## Milestone 1.5: Testing & Validation (1 week, 60 hours)

### Task 1.5.1: E2E Test Suite (Invite → Accept → Edit → Publish)

**Objective**: End-to-end testing of complete collaboration workflow.

**Acceptance Criteria**:
- ✅ Test scenario: Owner A invites Editor B → B accepts → A & B both edit → A publishes
- ✅ Test case 1: Invite sent, accepted, session created
- ✅ Test case 2: Both A & B can edit content after acceptance
- ✅ Test case 3: State transitions work (Draft → Review → Scheduled → Published)
- ✅ Test case 4: Published content is read-only for all
- ✅ Test coverage: 5+ scenarios (success path + error paths)
- ✅ Automation: Playwright/Cypress tests, run in CI

**Testing**:
- ✅ All scenarios pass
- ✅ CI integration successful

**Dependencies**:
- All tasks 1.1–1.4 complete
- E2E test framework (Playwright, Cypress)

**Effort**: 25 engineering hours

**Owner**: QA engineer

---

### Task 1.5.2: Concurrent Editing Tests

**Objective**: Stress-test concurrent editing scenarios.

**Acceptance Criteria**:
- ✅ Test case 1: Two users edit same section simultaneously → conflict detected
- ✅ Test case 2: User A saves, User B reloads and continues editing → no data loss
- ✅ Test case 3: 5 concurrent edits on different sections → all saved
- ✅ Test case 4: Edit during session expiry → access revoked, save fails
- ✅ Automated: Run as performance/load test
- ✅ Metrics: Latency, error rate, data integrity

**Testing**:
- ✅ All concurrent scenarios pass
- ✅ No data loss in any scenario
- ✅ Performance acceptable (<1s save latency)

**Dependencies**:
- Tasks 1.3.1–1.3.3 (Concurrent editing backend)
- Load testing framework

**Effort**: 15 engineering hours

**Owner**: QA engineer

---

### Task 1.5.3: Session Expiry Tests

**Objective**: Verify session-based access revocation works correctly.

**Acceptance Criteria**:
- ✅ Test case 1: Co-author session expires → edit rights lost
- ✅ Test case 2: Co-author signs out → session terminated, edit rights lost immediately
- ✅ Test case 3: Owner revokes co-author → session terminated, access revoked
- ✅ Test case 4: Session expiry during edit → save fails with "session expired"
- ✅ Automated: Use mock time to simulate 30-day window
- ✅ Verification: Audit log shows access revocation

**Testing**:
- ✅ All session lifecycle scenarios pass
- ✅ Audit trail confirms revocation

**Dependencies**:
- Task 1.1.4 (Session integration)
- Spec 006.1 session termination API

**Effort**: 10 engineering hours

**Owner**: QA engineer

---

### Task 1.5.4: Performance Tests (Load, Latency)

**Objective**: Validate performance under realistic load.

**Acceptance Criteria**:
- ✅ Latency target: Edit save <1 second (p99)
- ✅ State transition <500ms (p99)
- ✅ Load test: 10 concurrent users editing same content → no errors
- ✅ Database: No N+1 queries or slow queries
- ✅ Tools: Use Apache JMeter or Locust for load testing
- ✅ Baseline: Document baseline metrics for regression testing

**Testing**:
- ✅ All latency targets met
- ✅ No errors under load
- ✅ Database queries optimized

**Dependencies**:
- All tasks 1.1–1.4 complete
- Load testing tools

**Effort**: 10 engineering hours

**Owner**: Backend engineer (performance review)

---

### Task 1.5.5: Security Audit & Tests

**Objective**: Audit security of collaboration system.

**Acceptance Criteria**:
- ✅ Security checklist:
  - [x] Invite token not stored in plaintext
  - [x] RBAC enforced on all state transitions
  - [x] Session expiry revokes access
  - [x] Rate limiting on search/invite
  - [x] CSRF protection on state change API
  - [x] No SQL injection in search
  - [x] Audit trail immutable
- ✅ Penetration test: Attempt to edit without permission, skip state transitions, etc.
- ✅ Bug bounty: Review external security findings (if applicable)

**Testing**:
- ✅ All security checks pass
- ✅ Pen test findings documented and resolved

**Dependencies**:
- All tasks 1.1–1.4 complete
- Security expertise

**Effort**: 15 engineering hours

**Owner**: Backend engineer (security focus)

---

### Task 1.5.6: User Testing & Feedback

**Objective**: Get real-world feedback from beta testers.

**Acceptance Criteria**:
- ✅ Beta cohort: 3+ collaborators test invite → accept → edit workflow
- ✅ Testing scenarios:
  - Invitee receives invite, accepts, edits content
  - Multiple users editing simultaneously
  - Conflict scenario (save conflict message shown)
  - State transitions (request review, publish)
- ✅ Feedback collection: Post-test survey (Figma form, Typeform, etc.)
- ✅ Issues: Document bugs/UX issues found
- ✅ Iteration: Prioritize fixes, plan Phase 2 UX improvements

**Testing**:
- ✅ Feedback collected
- ✅ Bugs triaged
- ✅ Phase 2 recommendations documented

**Dependencies**:
- All tasks 1.1–1.5 complete
- Beta testers available

**Effort**: 5 engineering hours (facilitation) + tester time

**Owner**: Product/Design + QA

---

## Task Sequencing & Parallelization

**Critical Path** (sequential, blocks other work):
```text
1.1.1 → 1.1.2 → 1.1.3 → 1.1.4 → (1.2.1–1.2.5 start)
                                  → (1.3.1–1.3.5 start)
                                  → (1.4.1–1.4.4 start)
                                  → (1.5.1–1.5.6)
```text

**Parallelizable** (can run simultaneously):
- 1.1.1 & 1.2.1 (independent schemas)
- 1.1.5 & 1.2.4 & 1.3.5 & 1.4.2–1.4.4 (all frontend)
- 1.5.1–1.5.6 (after all backend complete)

**Suggested Sprint Distribution** (2-week sprints):
- **Sprint 1** (Weeks 1–2):
  - 1.1.1, 1.1.2, 1.1.3 (backend)
  - 1.2.1, 1.2.2 (backend)
  - 1.1.5 (frontend, parallelizable)
  
- **Sprint 2** (Weeks 3–4):
  - 1.1.4 (complete invite system)
  - 1.2.3, 1.2.4, 1.2.5 (complete workflow)
  - 1.3.1, 1.3.2, 1.3.3 (concurrent editing)
  
- **Sprint 3** (Weeks 5–6):
  - 1.3.4, 1.3.5 (complete editing + UI)
  - 1.4.1, 1.4.2, 1.4.3, 1.4.4 (UI & discovery)
  
- **Sprint 4** (Weeks 7–8):
  - 1.5.1, 1.5.2, 1.5.3 (critical path testing)
  - Performance review & fixes
  
- **Sprint 5** (Weeks 9–10):
  - 1.5.4, 1.5.5 (perf, security)
  - 1.5.6 (user testing & feedback)
  - Fix & polish

---

## Success Criteria (All Tasks)

✅ **Phase 1 MVP Complete When**:
- All 24 tasks marked "Done"
- All acceptance criteria met
- E2E tests passing
- Performance benchmarks met
- Security audit passed
- User testing feedback collected
- Ready to ship to production staging

---

## Risk Mitigation Per Task

| Task | Risk | Mitigation |
|------|------|-----------|
| 1.1.1–1.1.4 | Session integration complex | Pair with Spec 006 team, early integration test |
| 1.3.1–1.3.3 | Concurrent edit race conditions | Deterministic tests, database locking review |
| 1.3.4 | Version history storage growth | Implement retention policy, archive old versions |
| 1.4.1 | Email search privacy concern | Only search verified readers, rate limit |
| 1.5.1–1.5.6 | Test flakiness | Use deterministic data, explicit ordering |

---

## Total Effort Summary

| Milestone | Phase | Hours | FTE-Weeks | Owners |
|-----------|-------|-------|-----------|--------|
| 1.1 | Invite | 80 | 2 | Backend (3), Frontend (1) |
| 1.2 | Workflow | 100 | 2.5 | Backend (3) |
| 1.3 | Editing | 120 | 3 | Backend (2), Frontend (1) |
| 1.4 | UI | 80 | 2 | Frontend (2) |
| 1.5 | Testing | 60 | 1.5 | QA (2), Backend (1) |
| **TOTAL** | **MVP** | **~440** | **~11** | **2–3 FTE** |

**Note**: Actual duration = 10 weeks (not 11), due to parallelization of frontend/UI tasks.

---

*Task breakdown prepared by Claude Haiku 4.5*  
*Created: 2026-12-04*  
*Status: Ready for sprint planning and task assignment*
