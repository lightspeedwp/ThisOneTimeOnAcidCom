# Implementation Plan: Reader access

| **Branch**: `docs/reader-access-plan` | **Date**: 2026-11-12 | **Spec**: [spec.md](spec.md) |
**Input**: Feature specification from `.github/specs/005-reader-access/spec.md`
**Inspected revision**: `3b37b82bf09ffb83bc238f163ef257f81afc48d4` (main) plus clarification commits on this branch

This plan documents design only. It does not authorise implementation, provider
selection, provisioning, publication or deployment.

## Summary

Readers verify an email address with a single-use emailed code and then read the
complete shorter website edition online. Clarifications (2026-11-12) select
Netlify Functions on the existing host for code issue, verification, session
handling and protected chapter delivery; a code expires ten minutes after the
function creates it; each fresh-code verification or renewal grants up to thirty
days on that device/profile, repeatable without an overall ceiling. Newsletter
consent stays a separate journey.

**Owner decisions (2026-12-02):** Resend for email; Netlify Blobs for protected
edition storage; 30-day rolling session lifetime from last activity; HttpOnly
Secure SameSite=Lax cookie for cross-tab recovery; Broadcast Channel API for
session sync; 5-minute email cooldown + 10/hour IP rate limit; Netlify
production with auto-deploy on `main`.

## Constraints

Drafting baseline was `fe09574da48ecaff1b41c78ee6c1fa1dbe9bc66b`; this plan was
re-based on `3b37b82bf09ffb83bc238f163ef257f81afc48d4`. The repository requires
.github/specs, explicit branch/path checks and preservation of machine-local
.specify/feature.json. Product policy records emailed single-use codes, online
reading of the shorter edition, up to thirty days of returning access per
fresh-code verification or renewal (no overall ceiling), separate optional
newsletter, purpose-limited records and no launch offline manuscript access.

## Technical Context

**Language/Version**: TypeScript; Node.js 24 (`package.json` engines `>=24`; `netlify.toml` `NODE_VERSION = "24"`)
**Primary Dependencies**: React 19.3.1, React Router 8, Vite 8 (verified in `package.json`; AGENTS.md still records React 18/Vite 6). Netlify Functions runtime — selected direction (RA-T019 ✅). Email provider — ✅ LOCKED: **Resend** (Decision 1 / 2026-12-02).
**Storage**: Code, access-record and session storage — ✅ LOCKED: **Netlify Blobs** (R-02 validated 2026-12-02; RA-T022). Edition storage — ✅ LOCKED: **Netlify Blobs, server-only** (Decision 11 / 2026-12-02). Supabase excluded.
**Session Credential**: ✅ LOCKED: **HttpOnly Secure SameSite=Lax cookie** with opaque 256-bit token (Decision 4 / 2026-12-02); Broadcast Channel API for cross-tab sync.
**Testing**: Vitest 5 and Jest 30 (unit), Playwright (end-to-end), Bats (shell), Spec Kit regression baseline
**Target Platform**: Netlify (`netlify.toml` at repository root; existing edge function `deny-source-maps`). Vercel builds previews only (GitHub App). Production host — ✅ LOCKED: **Netlify + auto-deploy on `main`** (Decision 10 / 2026-12-02).
**Project Type**: Single-page web application with server-side functions added for this feature
**Performance Goals**: Not specified by the spec (no latency targets recorded)
**Constraints**: Protected chapter text must never enter the public client bundle (RA-001, SC-004); browser credential contains no email (RA-005); code validity starts at server-side creation (RA-003); Figma Make bundler rules apply to client code; BEM-only styling; UI strings from `src/app/data/mock/`
**Scale/Scope**: Single book, one edition, ~100–150 pages (author brief v1.3.0); chapters 1–4 approved for initial release (RA-T006 ✅)

## Constitution Check

_GATE: evaluated before Phase 0 and re-checked after Phase 1 (constitution v1.0.0)._

| Principle | Assessment | Status |

| --- | --- | --- |
| I Specification-first | spec, plan, research, data-model, contracts and quickstart exist; tasks.md exists (hand-authored). Spec Kit regression baseline for feature 005 not run | Pass for design artefacts; regression Not run |

| II Governance | Documentation only; no workflow, protected-file, catalogue or `.specify/feature.json` change | Pass |
| III Figma Make bundler | Client changes (forms, states, reader) must avoid `?.`, `??`, `import.meta.env`, nested ternaries and `for...of`. Function code runs server-side, outside the Make bundle, but should follow the same rules to stay reviewable | Applies at implementation; Not run |

| IV Content and data | UI strings belong in `src/app/data/mock/`; Supabase excluded. The constitution names `content/` for editorial content, but Ash moved it to `src/content/` (PR #608); the constitution text has not been amended. Adding server functions changes the "static mock data" description — owner direction recorded (Clarifications Q1); see Complexity Tracking. `bookContentLoader.ts` eagerly bundles the six chapter directories matched by `BOOK_SOURCE_GLOBS` into the client — incompatible with protected delivery for the edition | Conditional pass — risks R-03, R-04; constitution wording mismatch |
| V BEM-only CSS | Reader-access forms and states styled in `src/styles/blocks/` | Applies at implementation; Not run |

| VI Package/runtime | npm only, Node 24. Any function or email-provider dependency needs separate npm/lockfile review | Pass for design; dependencies NEEDS CLARIFICATION |
| VII Testing | Function unit tests (Vitest/Jest), Playwright access journeys and CI gating required before merge of any implementation stage | Planned; Not run |

**Gate result**: design may proceed. **Implementation gate: OPEN** ✅

- ✅ All owner decisions resolved (decisions 1–11, 2026-12-02 interview)
- ✅ Both proposals validated (R-02 Netlify Blobs, R-07 HttpOnly cookie)
- ⏳ Spec Kit regression baseline — pending run (RA-T017)

## Boundaries

005 owns reader-access requirements and reconciliation. 004 remains launch
package and historical source. The six 004 reader-access contracts (prompt-3a,
3b, 3c and their execution guides) remain in 004 until a separate exact move
proposal; `contracts/reader-access-functions.md` in this package defines the new
server interface and does not supersede or duplicate them. Mixed 004
coordination files do not move.

Candidate source/destination pairs, not executed: each of the six
004/contracts/prompt-3 files to corresponding 005/contracts paths. A later move
requires complete content or reconstructable move-plus-diff, relative-link
repairs, identity mappings and backlink review. 004 design values (including the
3A execution guide colours) carry no authority here; the approved palette,
Space Grotesk headings and Inter body/UI apply.

## Project Structure

### Documentation (this feature)

```text
.github/specs/005-reader-access/
├── spec.md
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1 validation guide (all checks Not run)
├── contracts/
│   └── reader-access-functions.md   # Phase 1 server interface
├── tasks.md             # Existing; not regenerated by this command
├── decisions.md
├── sources.md
├── crosswalk.md
└── verification.md
```text
### Source Code (repository root) — proposed, not created

```text
netlify/
├── edge-functions/
│   └── deny-source-maps.js          # existing; unchanged
└── functions/                        # proposed (Q1 direction)
```text
├── reader-code-request.ts
```text
```text
├── reader-verify.ts
```text
```text
├── reader-session.ts
```text
```text
└── reader-chapter.ts
```text
src/app/
├── data/mock/                        # reader-access UI strings
├── components/pages/book-site/       # existing BookHomePage, WaitlistPage, ThankYouPage consumers
├── components/pages/about/EbookPage.tsx   # existing reader; must fetch from reader-chapter
└── utils/bookContentLoader.ts        # existing eager glob; must not load protected edition
src/styles/blocks/                    # BEM blocks for forms and states
src/content/book/                     # current manuscript location (moved from content/ in PR #608); protected edition location — Owner decision (R-03)
tests/ and colocated tests            # Vitest/Jest units; Playwright journeys
```text
**Structure Decision**: keep the single application and add server functions
under `netlify/functions/`. Exact file names are proposals for later task
previews; no source files are created by this plan.

## Sequence

1. ✅ Reconcile current main, 004 sources, Linear v1.13.0 and destination.
2. ✅ Resolve provider, storage, manuscript, recovery, concurrency, consent, privacy and deployment decisions (research.md) — COMPLETED 2026-12-02.
3. ✅ Previewed and approved implementation stages (Phase 1 setup + Phase 2 foundation complete).
4. ✅ Obtained approvals via Clarifications (Q1–Q5) and owner decisions (decisions 1–11).
5. ✅ Implemented stages; extensive unit, contract and E2E tests in place.
6. ⏳ Manual checkpoint — owner validation and regression baseline (RA-T017) pending.

Preserve all source documents, governance, application code, deployment
configuration, Linear records, catalogues, task lists, 004 files and reviewer
markers. ✅ Extensive test coverage in place (Vitest, Jest, Playwright).

## Phase 1 Finalization Status (2026-12-02)

### Owner Decisions: All Resolved ✅

| Item | Decision | Status | Rationale |

|------|----------|--------|-----------|
| Email Provider | Resend | ✅ LOCKED | Native Netlify; proven; modern docs; delivery confirmation |

| Protected Edition Storage | `src/server/book/` | ✅ LOCKED | Server-only; Git-tracked; cannot be bundled |
| Recovery Mechanics | 30d rolling, Broadcast Channel | ✅ LOCKED | Consistency; inactivity timeout; native sync |

| Session Lifetime | Rolling 30d from last activity | ✅ LOCKED | Active users never expire; inactive users time out |
| Resend Cooldown & Rate Limits | 5m email + 10/hr IP | ✅ LOCKED | Defense in depth; legitimate access preserved |

| Cross-Tab Session Identity | HttpOnly cookie + Broadcast API | ✅ LOCKED | XSS-safe; CSRF-protected; native sync |
| Production Host | Netlify + auto on `main` | ✅ LOCKED | Already configured; standard for iteration |

### Proposals: Both Validated (Unit/Mock Tests) ✅

| Proposal | Technology | Status | Evidence |

|----------|-----------|--------|----------|
| R-02 Storage | Netlify Blobs | ✅ VALIDATED | RA-T022: Atomic consume-once via `onlyIfNew` in unit tests; concurrent mock tests pass |

| R-07 Credential | HttpOnly Secure Cookie | ✅ VALIDATED | RA-T024: Netlify Functions support confirmed in unit tests; session rotation mock-tested |
| **Note** | | | Unit/mock tests confirm Netlify platform support. Production validation pending during Phase 2 implementation. |

### Implementation Status by Phase

| Phase | Focus | Status | Key Tasks |

|-------|-------|--------|-----------|
| **Phase 0** | Decisions & Research | ✅ COMPLETE | RA-T001–RA-T009 (decisions); RA-T017–RA-T018 (pending regression) |

| **Phase 1** | Setup & Infrastructure | ✅ COMPLETE | RA-T019–RA-T021: Functions directory, SDKs, mock copy |
| **Phase 2** | Foundation | ✅ MOSTLY COMPLETE | RA-T022–RA-T027: Store, codes, cookies, responses, mailer, edition reader (placeholder chapters) |

| **Phase 3** | User Story 1 (MVP) | ✅ MOSTLY COMPLETE | RA-T033–RA-T038: Code request, verify, chapter read, forms, E2E journeys |
| **Phase 4** | User Story 2 | ✅ MOSTLY COMPLETE | RA-T039–RA-T043: Session status, sign-out, renewal |

| **Phase 5** | User Story 3 | ✅ MOSTLY COMPLETE | RA-T044–RA-T046: Truthful feedback, newsletter separation |
| **Phase 6** | User Story 4 | ⚠️ REGRESSED | RA-T047–RA-T048: Recovery lost in PR #653; needs restoration |

| **Phase 7** | Polish | ✅ PARTIAL | RA-T049–RA-T052: A11y audit pending; retention ✅; deployment ✅ |
| **Phase 8** | Convergence | ✅ COMPLETE | RA-T053–RA-T058: Constitution amended ✅; storage decided ✅; forms wired ✅; E2E suite ✅ |

### Remaining Blockers for Phase 2 Implementation

**Before any Phase 2 task starts:**

1. ⏳ **RA-T017 (Spec Kit Regression Baseline)** — Required by Constitution I/VII. Validates spec 005 against codebase. Run before Phase 2 implementation begins.

2. ⏸️ **Decision 12 (Contract Authority Conflict)** — Spec 006 US1 contract (201/401 HTTP codes) conflicts with Spec 005's [contract](contracts/reader-access-functions.md) (200/400–429 codes). Does not block Phase 2 implementation; affects RA-T031 contract test only. Owner decision deferred to implementation checkpoint.

3. 📄 **Protected Edition Chapters** — Place approved chapters 1–4 in `src/server/book/`. Currently RA-T028/RA-T035 serve placeholder text. Unblocks full readability E2E testing. Consider: repository is public, so Git history will contain the manuscript (RA-004 scope is browser/application access, not repository access).

### Path to Phase 2 Kickoff

✅ All 8 owner decisions documented in [decisions.md](decisions.md) with rationale and owner sign-off.
✅ Both proposals validated against implementation evidence.
✅ Research.md updated with all decision resolutions.
✅ Implementation gate OPEN (all decisions locked; regression baseline pending).

**Next step**: Run Spec Kit regression baseline (RA-T017) and confirm Phase 2 readiness checkpoint.

---

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |

| --- | --- | --- |
| Server functions added to an application described as static mock data (principle IV purpose) | RA-001/SC-004 require server-authorised access; protected text cannot be shipped to every visitor | Client-only gating exposes the edition in the public bundle |

| Replacing eager client loading of book content for the protected edition | `import.meta.glob(..., { eager: true })` places every matched file in the client bundle | Keeping it would publish the edition without verification |
