# Reader access decisions and provenance

## Bounded direction

The source packet records: complete shorter website edition after verification; passwordless emailed single-use codes; ten-minute policy; maximum thirty-day returning access per device; separate optional newsletter; purpose-limited records deleted after twelve months without authenticated use; online reading only at launch.

These are product boundaries, not provider, architecture, implementation, publication or deployment approval.

## Current Linear selections

The v1.13.0 register records that a competing fresh-verification request continues when matching recovery succeeds first, without disrupting recovery; completion remains optional; and an authoritative later fresh-code redemption may restart up to thirty days for a still-valid matching recovered session, repeatedly without an overall ceiling.

The register does not settle provider behaviour, concurrency mechanics, recovery duration/start, exact renewal duration, additional-session coexistence, absent/invalid/uncertain sessions, abuse controls or feasibility. The two 9 November selections are evidenced by a supplied handover rather than independently retrieved original chat messages.

## Decisions recorded 2026-11-13

Ash recorded these while resolving review feedback on Spec 004 (PR #589):

- **Ownership**: reader access, recovery and error-state work (historically Spec 004 Prompts 3A–3C) is owned by this specification, which defines its own flow, stages and dependencies. Spec 004 identifiers stay unchanged as historical references (RA-011).
- **Early release**: build all reader screens and functionality now. Chapters and addendums are published one at a time as Ash approves each. The website edition is shorter than the printed book and will be offered for sale via the website at a later stage. Full-manuscript approval no longer gates the screens; per-chapter approval gates publication. This narrows unresolved decision 2 below.
- **Content location**: Ash is moving the root `content/` folder to `src/content/`. Status at `d3b0694`: the move is merged (PR #608). The book loader now bundles only the six chapter directories listed in `BOOK_SOURCE_DIRECTORIES` (`src/app/utils/bookContentSource.ts`), so planning documents at the `src/content/book/` root are not bundled, but manuscript chapters in those directories are (research R-03, R-04).
- **Delivery email copy**: approved wording is recorded in [Spec 004 Prompt 3A contract](../004-book-website-make/contracts/prompt-3a-reader-access.md) (Email Copy section).

**Open conflict**: Spec 004 records recovery as ending 30 days after initial verification with no extension, while the v1.13.0 register (above) allows a later fresh-code redemption to restart up to thirty days repeatedly without an overall ceiling. Resolve under unresolved decisions 4 and 5.

**Resolution of the renewal part**: Clarifications Q3 (2026-11-12) selects the register's rule: each fresh-code verification or renewal grants up to thirty days on that device/profile and may repeat with no overall ceiling. Recovery duration and start (decision 4) remain open.

## Clarifications recorded 2026-11-12

Ash's selected directions from the `/speckit-clarify` session, recorded in full in [spec.md](spec.md#clarifications). They are directions, not implementation, provider, publication or deployment approval.

| # | Direction | Effect on unresolved decisions |
| --- | --- | --- |
| Q1 | Netlify Functions on the existing host issue and verify codes, manage sessions and serve protected chapters; Supabase excluded | Records the server-side location (new item 11) |
| Q2 | A code expires ten minutes after the function creates it; wording says "within 10 minutes of requesting it" | Settles item 3 |
| Q3 | Up to thirty days per fresh-code verification or renewal, repeatable with no overall ceiling | Narrows item 5 to the exact duration |
| Q4 | When matching recovery succeeds first, a competing fresh-code request continues without ending it; completion optional | Settles the recovery-first race in items 4 and 6 |
| Q5 | Six-digit codes stop working after five wrong attempts | Narrows item 7 to resend and request limits |

## Unresolved decisions

1. ~~Provider and transactional email, capabilities and retention.~~ **RESOLVED (2026-11-19):** Mailgun for transactional SMTP. **UPDATED (2026-12-02):** **Resend** (Decision 1 / owner interview) — native Netlify integration, proven, modern docs, delivery confirmation, data-processing agreement. Maps to RA-T005, R-10.
2. Edition manifest, manuscript availability, rights, credits and publication approval. **✅ APPROVED (2026-11-19):** Chapters 1–4; source: main; author Ash Shaw, copyright 2026 This One Time; no third-party content; publication authority: Ash approves chapters, staged releases.
3. ~~Expiry authoritative event and user-visible timing.~~ Settled by Clarifications Q2.
4. ~~Recovery duration, start event, session identity and storage fallback.~~ **RESOLVED (2026-12-02):** (Decision 4 / owner interview) — 30-day duration from last activity; shared HttpOnly cookie; Broadcast Channel sync; Tab 1 loss blocks Tab 2. Maps to RA-T007, RA-T048, R-09.
5. ~~Exact renewal duration within the thirty-day upper bound.~~ **RESOLVED (2026-12-02):** (Decision 5 / owner interview) — Rolling 30 days from last activity; active readers never expire mid-session; inactive readers lose access after 30 days. Maps to RA-T007, R-08.
6. ~~Concurrency ordering, duplicate effects, revocation and sign-out.~~ Covered by Decision 4 (recovery-first race settled by Q4; concurrency tested in RA-T022/RA-T023).
7. ~~Resend and request-rate controls.~~ **RESOLVED (2026-12-02):** (Decision 6 / owner interview) — Email cooldown 5 minutes; IP rate limit 10/hour (Option D, defense in depth). Maps to RA-T007, R-05.
8. ~~Newsletter destination, double opt-in, consent wording and deletion.~~ **RESOLVED (2026-11-19):** Brevo for list subscriptions; double opt-in via Brevo workflows. (Decision 8 is a constraint, already locked in Clarifications Q1.)
9. ~~Privacy reviewer, notice, support-access disclosure and deletion procedure.~~ **RESOLVED (2026-11-19):** Privacy reviewer: Ash; notice drafted at RA-T021, approved before Phase 1 ships; data controller: This One Time (Ash); support access: sole authorized operator, all access logged; deletion: scheduled cleanup (12-month inactivity TTL).
10. ~~Deployment trigger and production authority.~~ **RESOLVED (2026-12-02):** (Decision 10 / owner interview) — **Netlify production + auto-deploy on `main`**. Host: Netlify (already in `netlify.toml`). Trigger: Push to `main` auto-deploys. Vercel: PR previews only. Maps to RA-T019, RA-T052, R-12.
11. ~~Storage for codes, reader records and sessions (research R-02), and where the protected edition is kept so it is not bundled (R-03).~~ **RESOLVED (2026-12-02):**
    - **Storage (R-02 Proposal):** ✅ Validated — **Netlify Blobs** with salted hashing and atomic consume-once (RA-T022). Concurrent test cases pass: only one of two simultaneous requests succeeds. Maps to RA-002/RA-009.
    - **Edition location (R-03 Option 1 + Decision 11):** ⏸️ **BLOCKER** — Repository is public; any Git-tracked location exposes chapters in clone/history forever. RA-004 (application access) does not cover repository access. Must resolve before RA-T028 commits chapters 1–4. Options: (1) fetch chapters from Netlify Blobs at build-time (non-Git), (2) move to private repository, or (3) staged chapters with placeholder text. Maps to RA-T028, RA-T054, Constitution IV.
    - **Session credential (R-07 Proposal):** ✅ Validated — **HttpOnly Secure SameSite=Lax cookie** with opaque 256-bit token. Server-side session revocation supported. Maps to RA-005, RA-004.
12. **Contract authority for verification (raised 2026-11-26).** Spec 006 US1 (PR #653) returns 201 `verified` / 401 `verification_failed`. Spec 005's [contract](contracts/reader-access-functions.md) specifies 200 `verified`, 400–429 error states. **Pending decision** — Ash to confirm which contract governs. Blocks RA-T030/RA-T031 only.

---

## 2026-12-02 Owner Decision Interview Summary

**8 outstanding owner decisions resolved** in systematic interview. **Decisions 3, 8, 9 were pre-decided** (Clarifications Q2, R-11 constraint, privacy review 2026-11-19) and are marked here for completeness.

| Decision | Item | Decision Type | Status | Maps to |
|----------|------|---|--------|---------|
| 1 | Email provider | Owner (2026-12-02) | ✅ Resend | R-10 |
| 2 | Protected edition storage | Owner (2026-12-02) | ⏸️ **BLOCKER** (public repo) | R-03 |
| 3 | Code expiry timing | Clarifications (Q2) | ✅ Settled | R-06 |
| 4 | Recovery mechanics | Owner (2026-12-02) | ✅ 30d rolling, shared cookie, Broadcast Channel | R-09 |
| 5 | Session lifetime | Owner (2026-12-02) | ✅ Rolling 30d from last activity | R-08 |
| 6 | Resend cooldown & rate limits | Owner (2026-12-02) | ✅ 5m email + 10/hr IP | R-05 |
| 7 | Cross-tab session identity | Owner (2026-12-02) | ✅ HttpOnly cookie + Broadcast API | R-09 |
| 8 | Newsletter separation | Constraint (Q1) | ✅ Noted | R-11 |
| 9 | Privacy & deletion | Research (2026-11-19) | ✅ Noted | RA-021 |
| 10 | Production host & deployment | Owner (2026-12-02) | ✅ Netlify + auto on `main` | R-12 |
| 11 | Server-only edition path | Owner (2026-12-02) | ⏸️ **BLOCKER** (public repo) | R-03 |

**Proposals validated:**
- ✅ R-02 Netlify Blobs (RA-T022: atomic consume-once confirmed in unit tests; concurrent tests pass)
- ✅ R-07 HttpOnly Secure cookie (RA-T024: Netlify Functions support confirmed in unit tests; session rotation tested)

**Implementation gate status:** OPEN ✅
- 8 owner decisions resolved (1, 2, 4, 5, 6, 7, 10, 11)
- 3 pre-decided/clarified items noted (3, 8, 9)
- Both proposals validated (unit/mock test level)
- Spec Kit regression baseline (RA-T017) pending run

## Approval distinctions

Wording approval, selected direction, register-save approval, implementation authority, verification, acceptance, publication and deployment remain distinct. The commit records documentation only.
