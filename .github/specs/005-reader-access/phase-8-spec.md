# Specification 005 — Phase 8: Remediation & Delivery Completion

**Version:** 1.0.0  
**Status:** Draft  
**Date:** 2026-12-03  
**Author:** Claude Haiku 4.5  
**Branch:** `feat/spec-005-phase-8-remediation`

## Executive Summary

Phase 8 addresses critical gaps and regressions identified in the Phase 7 readback (2026-11-26). The reader access feature is functionally 90% complete but has four blocking issues preventing production readiness:

1. **Constitution alignment violation** (RA-T053) — `content/` vs `src/content/` mismatch
2. **Unsafe chapter bundling** (RA-T054) — Protected chapters exposed in public bundle
3. **Recovery functionality regressed** — RecoveryAttempt no longer persisted since PR #653
4. **Protected delivery incomplete** — Chapter function serves placeholder text, not real content

This phase delivers **remediation** (fix regressions), **alignment** (Constitution compliance), and **completion** (enable actual protected chapter delivery end-to-end).

---

## Feature Goals

### Primary Goal
Restore reader access to production-ready state by:
- Fixing Constitution IV alignment (content location)
- Securing chapter bundling (prevent unauthorized access)
- Restoring recovery workflow (session recovery after interruption)
- Completing protected chapter delivery (serve real content, not placeholders)

### Success Criteria
- ✅ Constitution IV amended and aligned with actual codebase location
- ✅ Chapter bundling restricted — `BOOK_SOURCE_DIRECTORIES = []` during local development
- ✅ RecoveryAttempt entity actively persisted and tested
- ✅ `/api/reader/chapters/{chapterId}` serves real chapter content (not placeholder)
- ✅ All 4 regression issues resolved and tested
- ✅ Full E2E journey recorded and passing

---

## Requirements

### Functional Requirements

**FR-001: Constitution IV Amendment (RA-T053)**
- Amend Constitution v1.0.1 Principle IV to reflect `src/content/` as canonical location
- Include PR #608 reference in amendment
- Update `.specify/memory/constitution.md` with new principle
- Run Spec Kit regression baseline to verify compliance

**FR-002: Restrict Chapter Bundling (RA-T054)**
- Set `BOOK_SOURCE_DIRECTORIES = []` in `src/app/utils/bookContentSource.ts`
- Prevent protected chapters from entering client bundle
- Verify build completes without bundled chapters
- Document temporary restriction and unblock condition (RA-T035/RA-T037 ready)

**FR-003: Restore Recovery Functionality**
- Reinstate `storeRecoveryAttempt()` calls in `reader-verify.ts`
- Verify RecoveryAttempt entity persisted to Netlify Blobs
- Restore 4-hour recovery window from code consumed time
- Re-enable recovery contract tests (currently skipped since PR #653)
- Record E2E journey: browser close → page refresh → auto-recovery

**FR-004: Complete Protected Chapter Delivery**
- Modify `/api/reader/chapters/{chapterId}` to serve real chapter content
- Replace placeholder text with actual markdown/HTML from `netlify/functions/protected-content/`
- Verify session validation enforces authorization check
- Confirm chapters only accessible via authenticated endpoint, not bundled
- Document chapter loading pipeline (fetch → parse → deliver)

### Non-Functional Requirements

**NFR-001: Security**
- Protected chapters never bundled in public bundle
- Chapter access requires valid session token
- Timing attack prevention on token comparison (constant-time)
- No unauthorized chapter access possible via direct URL

**NFR-002: Compliance**
- Constitution IV alignment enforced
- Data retention policies verified (12-month TTL)
- Recovery consent flow preserved (no silent recovery)
- Accessibility maintained (WCAG AA minimum from Phase 7)

**NFR-003: Testing**
- Full recovery E2E journey recorded and passing
- Chapter delivery E2E journey (request → verify → deliver) recorded
- Recovery + chapter delivery integration test (recovery → access chapter)
- 100% test suite passing (no skipped recovery tests)

---

## Acceptance Criteria

| Criterion | Evidence | Status |
|-----------|----------|--------|
| Constitution IV amended | `.specify/memory/constitution.md` updated with PR #608 ref | ⏳ |
| Chapter bundling restricted | `BOOK_SOURCE_DIRECTORIES = []` in source; build passes | ⏳ |
| Recovery contract tests enabled | Tests run (not skipped); 8/8 passing | ⏳ |
| RecoveryAttempt persisted | Blobs storage verified in recovery test | ⏳ |
| Chapter content served (not placeholder) | Real markdown delivered via `/api/reader/chapters/{id}` | ⏳ |
| Full recovery E2E recorded | Playwright journey: close → refresh → recover → read | ⏳ |
| Full delivery E2E recorded | Playwright journey: request → verify → access chapter | ⏳ |
| All 1200+ tests passing | npm test passes, 0 skipped, 0 failed | ⏳ |
| Drift detection ✅ | No governance drift | ⏳ |
| CI checks ✅ | Build, branch validation, changelog validation | ⏳ |

---

## Assumptions

**A-001: Protected Content Available**
- Chapter content already exists in `netlify/functions/protected-content/ch-{01-04}-part-{1-4}/`
- Files are markdown format and ready for delivery
- No additional content migration needed

**A-002: Session Validation Exists**
- `/api/reader/session/info` endpoint working and validates session tokens
- Session validation logic can be reused in chapter delivery function
- Token expiry and device fingerprint checks enforced

**A-003: Recovery Intent is Preservation**
- Recovery should preserve session ID and extend expiry
- Race condition handling (concurrent requests) already solved in Phase 6
- 4-hour recovery window is intentional (not to be extended)

**A-004: Bundling Restriction is Temporary**
- `BOOK_SOURCE_DIRECTORIES = []` is temporary during Phase 8
- Restriction lifts when RA-T035/RA-T037 (server chapter function) confirmed ready
- No architectural dependency on bundled chapters for Phase 8+

**A-005: Constitution Amendment is Approveabl**e
- Ash approves Constitution IV amendment to reflect `src/content/`
- Amendment procedure follows Constitution v1.0.0 amendment rules
- PR #608 is sufficient evidence for amendment rationale

---

## User Stories

### US-1: Reader Returns After Browser Close
**As a** reader with an active session  
**I want to** close my browser and return later without re-verifying  
**So that** I can resume reading uninterrupted within the 4-hour recovery window

**Acceptance Criteria:**
- Close browser → RecoveryAttempt persisted with 4-hour TTL
- Return within 4 hours → Session auto-recovered without code re-entry
- Return after 4 hours → Recovery expired, requires new code verification
- E2E journey recorded and passing

### US-2: Reader Accesses Protected Chapter via API
**As a** reader with valid session  
**I want to** request a chapter via `/api/reader/chapters/{chapterId}`  
**So that** I can read protected content only if my session is valid

**Acceptance Criteria:**
- GET `/api/reader/chapters/ch-01-part-1` with valid session → 200 + real chapter markdown
- GET `/api/reader/chapters/ch-01-part-1` without session → 401 Unauthorized
- Chapter content never bundled in public build
- E2E journey (verify → access chapter) recorded and passing

### US-3: Repository Maintains Constitution Compliance
**As a** maintainer  
**I want to** Constitution IV to reflect actual code structure  
**So that** governance remains verifiable and enforceable

**Acceptance Criteria:**
- Constitution v1.0.1 Principle IV updated to reflect `src/content/`
- Amendment procedure followed per Constitution rules
- PR #608 cited as evidence
- Spec Kit regression baseline passes

---

## Implementation Strategy

### Phase 8 Implementation Phases

**8A: Governance & Security (RA-T053, RA-T054)**
- Amend Constitution IV with `src/content/` as canonical
- Restrict chapter bundling: set `BOOK_SOURCE_DIRECTORIES = []`
- Verify build completes cleanly
- Document restriction and unblock condition
- Estimated: 1-2 hours

**8B: Recovery Restoration (Recovery Regression)**
- Reinstate `storeRecoveryAttempt()` in reader-verify.ts
- Verify Blobs storage integration
- Re-enable skipped recovery contract tests
- Record recovery E2E journey (browser close → auto-recovery)
- Estimated: 2-3 hours

**8C: Protected Chapter Delivery (Real Content)**
- Modify `/api/reader/chapters/{chapterId}` to serve real content
- Verify session validation enforces authorization
- Confirm chapter pipeline works end-to-end
- Record delivery E2E journey (verify → access chapter)
- Estimated: 2-3 hours

**8D: Integration & Validation**
- Run full test suite — 0 failures, 0 skipped
- Record combined E2E: recovery + chapter delivery
- Verify drift detection, build validation, CI
- Final readback against implementation tasks
- Estimated: 1-2 hours

**Total Effort:** ~6-10 hours (single developer, serial phases)

### Quality Gates

1. ✅ All recovery contract tests re-enabled and passing
2. ✅ All chapter delivery tests passing (not placeholder)
3. ✅ Full E2E journey recorded (recovery → access → read)
4. ✅ 1200+ tests passing, 0 skipped, 0 failed
5. ✅ Build validation passing
6. ✅ Drift detection passing
7. ✅ Constitution IV amendment verified
8. ✅ Chapter bundling restricted (empty BOOK_SOURCE_DIRECTORIES)

---

## Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|-----------|
| Recovery integration incomplete | Sessions can't be recovered, users re-verify on each access | Medium | Contract tests cover all recovery scenarios; E2E journey validates end-to-end |
| Chapter delivery regression | Real content not served; placeholder remains | Medium | Verify chapter file location and permissions; test with actual chapter data |
| Constitution amendment not approved | Governance misalignment continues | Low | Use amendment procedure; cite PR #608 as evidence; document rationale |
| Chapter bundling still happens | Public bundle exposes protected content | Low | Verify BOOK_SOURCE_DIRECTORIES is empty string/null; build confirms no chapter assets |
| E2E test flakiness | Playwright tests fail intermittently | Medium | Use fixed timeouts, retry logic; run tests 3x to verify consistency |

---

## Dependencies & Blockers

**No External Blockers** — All implementation resources available:
- Chapter content already in `netlify/functions/protected-content/`
- Session validation endpoint functional
- Recovery infrastructure (Blobs, etc.) operational
- Constitution amendment procedure defined

**Assumptions on External Systems:**
- Netlify Blobs available for recovery persistence
- Vercel builds without issues (rate limit doesn't affect implementation)
- Local E2E test infrastructure working

---

## Success Metrics

**Completion Metrics:**
- ✅ 4 regressions fixed (Constitution, bundling, recovery, chapter delivery)
- ✅ 1200+ unit tests passing
- ✅ 100% recovery E2E journey recorded
- ✅ 100% delivery E2E journey recorded
- ✅ Full integration test: recovery → chapter access → read

**Production Readiness Metrics:**
- 0 known regressions
- 0 test failures
- 0 test skips
- Constitution compliance verified
- Security requirements verified (chapter access control)

---

## Related Documentation

- **Phase 7 Readback**: `.github/specs/005-reader-access/verification.md` (identified regressions)
- **Phase 8 Continuation**: `.github/specs/005-reader-access/PHASE-8-CONTINUATION.md` (original plan)
- **Constitution**: `.specify/memory/constitution.md` (Principle IV)
- **Recovery Plan**: `.github/specs/005-reader-access/phase-6-plan.md` (recovery design)
- **Tasks**: `.github/specs/005-reader-access/tasks.md` (Phase 8 tasks: RA-T053, RA-T054)

---

## Next Steps

1. **Specification Review** — Team review and approval
2. **Implementation Planning** — Use `/speckit-plan` for detailed task breakdown
3. **Task Decomposition** — Use `/speckit-tasks` to create actionable RA-T053 through RA-T057
4. **Implementation** — Execute phases 8A through 8D in serial
5. **Quality Gates** — Verify all gates passed before marking complete
6. **Production Deploy** — Coordinate with release team after all gates pass

---

**Status:** Ready for clarification and planning  
**Approval Needed:** Team consensus on Phase 8 scope and risk mitigation  
**Next Skill:** `/speckit-clarify` (if ambiguities arise) or `/speckit-plan` (to detail implementation)
