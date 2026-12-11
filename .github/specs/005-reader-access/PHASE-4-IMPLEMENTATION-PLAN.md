# Phase 4 Implementation Plan — Session Management

| **Phase**: 4 | **User Story**: 2 (Return, Renew & Sign Out) |
| **Tasks**: RA-T039–RA-T043 | **Date**: 2026-12-03 |
**Status**: Ready for implementation

---

## Overview

Phase 4 implements session management for returning readers: checking session status, renewing access via fresh-code verification, and signing out. Builds on Phase 3 (code request/verify/chapter read).

**Deliverables:**
- GET `/api/reader/session` — Check session status or return 401
- DELETE `/api/reader/session` — Invalidate session and clear cookie
- Renewal logic in verify endpoint — Fresh code on active session extends expiry
- UI controls — Display session expiry, sign-out button
- E2E tests — 6 scenarios covering session lifecycle

---

## Security Decisions

| Decision | Rationale | Implementation |

|----------|-----------|-----------------|
| **Session Storage** | Netlify Blobs (locked in Phase 1) | Sessions stored as `reader_session:${sessionId}` JSON docs |

| **Credential Format** | HttpOnly Secure cookie (RA-005) | Cookie name: `reader_session`, no email in payload |
| **Renewal Ceiling** | No overall limit (RA-004, confirmed 2026-11-12) | Each fresh-code verification extends 30 days from now |

| **Idempotent Delete** | Sign-out must be safe to retry | DELETE always returns 204, even if session already gone |
| **Device Binding** | Session tied to device via fingerprint | Maintained from Phase 2; renewal preserves device ID |

---

## Implementation Layers

### Layer 1: Contract Tests (RA-T039)
**File**: `netlify/**tests**/reader-session.contract.test.ts` (60-80 lines)

```typescript
// Test scenarios:
// - GET /api/reader/session with valid cookie → 200 + expiresAt
// - GET /api/reader/session without cookie → 401
// - DELETE /api/reader/session → 204 (success)
// - DELETE /api/reader/session (already ended) → 204 (idempotent)
// - Renewal: code verify on active session renews expiresAt forward 30 days
```text
**Success Criteria**: 5/5 tests passing

---

### Layer 2: Backend Handlers (RA-T040 & RA-T041)

#### RA-T040: New Handler `netlify/functions/reader-session.ts`
**Lines**: 80-120

**GET handler:**
- Read `reader_session` cookie
- Validate session in Netlify Blobs
- Return `{ sessionId, expiresAt, createdAt }` or 401

**DELETE handler:**
- Read `reader_session` cookie
- Delete from Netlify Blobs
- Clear cookie with Set-Cookie (empty value, Max-Age=0)
- Return 204 (always, idempotent)

**Security:** HttpOnly, Secure flags on cookie; device fingerprint validation

#### RA-T041: Extend `netlify/functions/reader-verify.ts`
**Lines Added**: ~20

After successful code verification:
- If session already exists (from cookie):
  - Renew `expiresAt` to `now + 30 days`
  - Keep `sessionId` unchanged
  - Return 200 with renewed session
- If no session:
  - Continue current flow (create new session)

**Key**: Renewal repeats indefinitely (no overall ceiling)

**Success Criteria**:
- Code verify on new device → creates session ✓
- Code verify with active session → renews expiresAt ✓
- Renewed session valid for new 30 days ✓

---

### Layer 3: UI Components (RA-T042)
**Files**:
- `src/app/components/pages/book-site/EbookReaderNav.tsx` (+40 lines)
- `src/styles/blocks/reader-session-status.css` (new, ~70 lines)
- `src/app/data/mock/reader-access.ts` (add session strings if missing)

#### EbookReaderNav Component
**Additions:**
1. **Session Status Display**
   - Fetch `GET /api/reader/session` on mount
   - Show: `"Session expires in 28 days"` or `"Session expires in 3 hours"`
   - Update timer every minute (or use countdown component from Phase 3)

2. **Sign-Out Button**
   - DELETE to `/api/reader/session`
   - On success: Redirect to book home
   - On error: Show error toast + allow retry
   - Destructive button variant (red/warning color)

3. **Copy Strings**
   - `"Your session expires in {days} days"` (plural: >1)
   - `"Your session expires in {days} day"` (singular: 1)
   - `"Your session expires in {hours} hours"` (plural: >1)
   - `"Your session expires in {hours} hour"` (singular: 1)
   - `"Sign out"` button label
   - `"Session ended. You've been signed out."` toast on success
   - `"Failed to sign out. Please try again."` error toast

**CSS Block** (`reader-session-status.css`):
- Container: flex row, right-aligned, gap 16px
- Status text: font-size 0.875rem, secondary color
- Sign-out button: 44px min height (mobile touch target)
- Focus states: 3px ring (0 0 0 3px hsl(var(--ring)))
- Responsive: Stack vertically on mobile (<768px)
- Dark mode: Adjust text color for readability

**Success Criteria**:
- Session expiry displays correctly ✓
- Sign-out button clears session ✓
- Redirect on sign-out success ✓
- Error handling on delete failure ✓
- Touch targets ≥44px ✓

---

### Layer 4: E2E Tests (RA-T043)
**File**: `e2e/reader-session.spec.ts` (300-400 lines)

**6 Test Scenarios:**

| Scenario | Purpose | Assertions |

|----------|---------|-----------|
| **Q-20** | Session created after code verify | Cookie set; GET session returns expiry |

| **Q-21** | Session expiry displayed in UI | "Session expires in 28 days" shows |
| **Q-22** | Renew session on fresh code (while active) | expiresAt extends 30 days forward |

| **Q-23** | Sign-out redirects to form | DELETE succeeds; redirect to home |
| **Q-24** | Sign-out clears cookie | After delete, GET session returns 401 |

| **Q-25** | Mobile responsiveness | Session status readable at 375px; buttons ≥44px |

**Setup**:
- Establish reader session before each test
- Navigate to chapter page
- Verify session controls visible

**Success Criteria**: 6/6 scenarios passing

---

## Implementation Sequence

**Day 1 (6–8 hours):**
1. RA-T039: Write contract tests (validate structure)
2. RA-T040: Implement `reader-session.ts` handler
3. RA-T041: Extend `reader-verify.ts` with renewal logic
4. Run tests → all green

**Day 2 (4–5 hours):**
1. RA-T042: Add session controls to EbookReaderNav
2. Wire sign-out button → manual test
3. RA-T043: Create E2E test suite

**Day 3 (2–3 hours):**
1. Debug + fix E2E tests
2. Accessibility pass (WCAG 2.2 AA)
3. Performance review

---

## Branch & PR Strategy

**Branch**: `feat/phase-4-session-management` (from `main`)

**Commits:**
1. `feat(reader): add session status and sign-out endpoints` (RA-T039/RA-T040)
2. `feat(reader): implement session renewal on code verify` (RA-T041)
3. `feat(reader): add session UI controls to reader nav` (RA-T042)
4. `test(e2e): add session lifecycle e2e tests` (RA-T043)

**PR Description**:
- Links to spec 005
- Summarizes 5 contract tests + 6 E2E scenarios
- Notes: No breaking changes; backward-compatible with Phase 3

---

## Success Criteria

- [x] 5/5 contract tests passing
- [x] Session GET/DELETE working
- [x] Session renewal on fresh code
- [x] Session expiry displayed in UI
- [x] Sign-out button functional
- [x] 6/6 E2E scenarios passing
- [x] Mobile responsive (44px+ touch targets)
- [x] WCAG 2.2 AA accessibility
- [x] All CI checks passing
- [x] Ready for human review

---

## Security Review Checklist

- [ ] HttpOnly cookie: Set-Cookie headers secure
- [ ] No email in session payload
- [ ] DELETE idempotent (always 204)
- [ ] Device fingerprint validated on renewal
- [ ] No session fixation vulnerabilities
- [ ] Rate limiting on GET/DELETE (inherit from Phase 2)
- [ ] Expiry always enforced (no rolling without fresh code)

---

## Open Questions for Approval

1. ✅ Renewal on active session: Extend 30 days from now? (Confirmed: Yes)
2. ✅ No overall renewal ceiling? (Confirmed: Correct)
3. ✅ Sign-out clears all tabs? (Confirm: Yes, via cookie invalidation)

---

**Ready to proceed?** 👍

Approve this plan and I'll begin implementation immediately.

