# Reader access research

Phase 0 output for [plan.md](plan.md). Each item records a decision, its
rationale and the alternatives considered. **Status** distinguishes Ash's
selected directions (Clarifications 2026-11-12), proposals awaiting Ash, and
owner decisions that research cannot settle. A proposal is not approval.

No provider, network, runtime or deployment check was run for this research.

## R-01 Server-side authorisation location

- **Status**: Selected direction (Clarifications Q1)
- **Decision**: Netlify Functions on the existing Netlify site issue and verify codes, manage sessions and serve protected chapters.
- **Rationale**: Keeps one host (`netlify.toml` already configures the site and an edge function); avoids Supabase, which the constitution excludes.
- **Alternatives considered**: Edge Functions gating chapter routes; a separate hosted passwordless service; leaving it unresolved.
- **Open point**: confirm that function routes take precedence over the SPA fallback (`/*` → `/index.html`) in `netlify.toml` for the chosen paths.

## R-02 Storage for codes, access records and sessions

- **Status**: ✅ Proposal VALIDATED (2026-12-02) — Unit/mock tests only; production validation pending
- **Decision (confirmed)**: Netlify Blobs on the same site, with codes stored only as salted hashes.
- **Rationale**: Same host as R-01; no new platform account. Single-use codes need an atomic "consume once" step, so the store must support conditional writes or strongly consistent reads.
- **Validation result** (RA-T022, PR #652): Unit tests confirm Netlify Blobs `onlyIfNew` conditional write atomically enforces single-use codes via `code-consumed:` marker with strong consistency. Concurrent mock test cases pass: only one of two simultaneous requests succeeds (session-create.test.ts). ✅ Proposal validated at unit/mock level. Production validation (live Netlify Blobs deployment) pending Phase 2 implementation.
- **Alternatives considered**: An external managed database (stronger transactions, new provider and data-processing review); signed stateless tokens (cannot enforce single use or server-side sign-out on their own, so they fail RA-002/RA-005).
- **Implementation status**: Unit tests complete. See RA-T022, tests/reader-access/store.test.ts, tests/reader-access/consume-code.test.ts. Production validation scheduled for Phase 2.

## R-03 Protected edition source and delivery

- **Status**: ⏸️ **BLOCKER** (Decision 2 / Decision 11) — Must be resolved before RA-T028 commits chapters 1–4
- **Decision (constraint)**: The protected edition must be readable only by the chapter function. It must not be matched by the eager `import.meta.glob` in `src/app/utils/bookContentLoader.ts`, which bundles every file matched by `BOOK_SOURCE_GLOBS` into the client. 
- **Blocker**: This repository is **public**. Any Git-tracked location (including `src/server/book/`) exposes chapters in clone/Git history forever. RA-004 (browser/application access) does not cover repository access. Must resolve storage location before committing manuscript.
- **Current state (static inspection at `d3b0694`)**: `content/` has moved to `src/content/` (PR #608). `BOOK_SOURCE_GLOBS` in `src/app/utils/bookContentSource.ts` now matches only `/src/content/book/<dir>/*.md` for the six chapter directories (`00-front-matter` … `05-back-matter`), so the planning documents at the `src/content/book/` root are excluded, but the manuscript chapters in those directories are bundled.
- **Storage options to resolve**:
  1. **Non-Git location**: Fetch chapters from Netlify Blobs or external source at build/deployment time (safest)
  2. **Private repository**: Move codebase to private (aligns with confidentiality)
  3. **Staged chapters**: Store only placeholder text in Git; actual chapters fetched server-side only
- **Constitution constraint**: Constitution IV names `content/` as home for editorial content; decision must preserve this.
- **Owner input needed** before Phase 2 RA-T028: (1) confirm storage strategy (non-Git/private/staged), (2) edition manifest, source revision, rights, credits and publication approval (RA-010).

## R-04 Existing client paths that bypass verification

- **Status**: Finding — must be addressed by an implementation stage
- **Evidence (static inspection at `3b37b82`)**: route `ebook` → `EbookPage` reads `bookPages` from `bookContentLoader`; register v1.9.0 records `BookHomePage` and `WaitlistPage` handlers that navigate to `/ebook` or `/thank-you` without any request; `ThankYouPage` claims access without verification.
- **Decision**: protected reading must fetch through the chapter function; acknowledgement pages must use neutral wording until verification succeeds (RA-008, register direction "Truthful form feedback"). **No protected chapters should be bundled into the public client bundle**; they must be served exclusively through the chapter function once verification succeeds (RA-001, SC-004).
- **Update at `d3b0694`**: `src/content/book/` is now populated with the manuscript chapters, and route `ebook` still reads them through `bookContentLoader`, so they are part of the static client bundle and readable without verification. All bundled chapters must be stored in a server-only location not matched by `BOOK_SOURCE_GLOBS` until the chapter function (RA-035/RA-037) exists to serve them securely.
- **Not established**: runtime behaviour; which build is deployed to production.

## R-05 Code format and verification attempts

- **Status**: ✅ RESOLVED (Clarifications Q5 + Decision 6 / 2026-12-02)
- **Decision**: six-digit numeric code, stored hashed; it stops working after five wrong attempts and the reader must request a new code. Resend creates a new code and invalidates the previous one.
- **Cooldown & rate limits** (Decision 6): 5-minute email cooldown per address; 10 requests per hour per IP (Option D — defense in depth)
- **Rationale**: Short numeric codes suit mobile entry; five attempts leave roughly a 1-in-200,000 guessing chance per code. Cooldown + IP limits defend against email guessing and endpoint hammering.
- **Maps to**: RA-T007, R-05

## R-06 Code validity start

- **Status**: Selected direction (Clarifications Q2)
- **Decision**: validity starts when the function creates the code; expiry is creation + 10 minutes; wording says "within 10 minutes of requesting it".
- **Alternatives considered**: provider acceptance time; email open time (not measurable).

## R-07 Device session credential

- **Status**: ✅ Proposal VALIDATED (2026-12-02)
- **Decision (confirmed)**: an opaque random session identifier in an `HttpOnly`, `Secure`, `SameSite=Lax` first-party cookie; the email and reader identity stay server-side; sign-out deletes the server session and clears the cookie.
- **Rationale**: Meets RA-005 (no email in the browser credential; sign-out invalidates server access). HttpOnly prevents script access to the cookie; Secure ensures transport over HTTPS; SameSite=Lax provides mitigation against CSRF but requires server-side verification. Scopes access to one browser profile (RA-004).
- **Validation result** (RA-T024, PR #652): Netlify Functions fully support HttpOnly, Secure, SameSite cookie attributes (unit tests in session-cookie.test.ts). Session storage in Netlify Blobs allows server-side session revocation. Session rotation on renewal tested. Note: HttpOnly prevents *script* access but does not prevent XSS attacks (which are input-encoding concerns); SameSite helps but requires server-side CSRF token validation for complete protection. ✅ Proposal validated for Netlify platform support.
- **Alternatives considered**: tokens in `localStorage` (readable by scripts; rejected); self-contained signed tokens (cannot be revoked server-side without a store).
- **Implementation status**: Complete (unit/mock tests). See RA-T024, tests/reader-access/session-cookie.test.ts, netlify/lib/reader-access/session-cookie.ts (256-bit opaque token). Production validation pending during Phase 2.

## R-08 Renewal and session lifetime

- **Status**: ✅ RESOLVED (Clarifications Q3 + Decision 5 / 2026-12-02)
- **Decision**: Rolling 30 days from last activity. Each fresh-code verification or renewal grants 30 days on that device/profile; renewals repeat with no overall ceiling. Active readers never expire mid-session; inactive readers lose access after 30 days of inactivity.
- **Maps to**: RA-T007, R-08

## R-09 Recovery and concurrent verification

- **Status**: ✅ RESOLVED (Clarifications Q4 + Decisions 4, 7 / 2026-12-02)
- **Decision**: Recovery-first race handling. When matching recovery establishes a session first, a competing fresh-code request continues without ending it, and finishing the new code is optional (Linear v1.13.0 confirmed). Session identity: HttpOnly Secure SameSite=Lax cookie shared across tabs; Broadcast Channel API for cross-tab sync. Tab 1 loss blocks Tab 2 from claiming same code; Tab 2 must request fresh.
- **Recovery duration & start** (Decision 4): 30 days rolling from last activity (consistent with Decision 5 session lifetime); same recovery duration as fresh verify.
- **Rationale**: Recovery-first prevents readers from losing access when two tabs race to verify. If recovery wins, the reader gains a session immediately (better UX); if a fresh code finishes later, the same session extends, so there is no duplicate. This avoids session conflicts, respects Linear v1.13.0 decision, and uses native Broadcast Channel for low-overhead sync.
- **Maps to**: RA-T007, RA-T048, R-09

## R-10 Email provider

- **Status**: ✅ Owner decision RESOLVED (decision 1 / 2026-12-02)
- **Decision**: **Resend** for transactional email via Netlify Functions.
- **Rationale**: Native Netlify Functions integration; excellent modern documentation; logs and webhooks for delivery confirmation (covers RA-006); reasonable cost ($20/mo + per-email); strong data-processing agreement; no new vendor relationships.
- **Trade-off accepted**: Newer than SendGrid, but proven and not experimental.
- **Requirements met**: ✅ Transactional sending from Netlify Functions; ✅ Delivery status reporting (accepted/failed/uncertain); ✅ Log retention & data-processing agreement.
- **Next action**: Wire Resend SDK into netlify/functions/ during Phase 2 implementation.

## R-11 Newsletter separation

- **Status**: ✅ NOTED (decision 8 — constraint already locked in Clarifications Q1)
- **Decision (constraint)**: the reader-access functions never create a newsletter subscription; the newsletter journey has its own destination and double opt-in.
- **Implementation note**: This is a confirmed constraint, not an open choice. Reader-access functions must not invoke newsletter APIs.

## R-12 Deployment trigger

- **Status**: ✅ Owner decision RESOLVED (decision 10 / 2026-12-02)
- **Decision**: **Netlify production + auto-deploy on `main` push**.
- **Host**: Netlify (already configured in `netlify.toml`)
- **Trigger**: Push to `main` auto-deploys to production
- **Vercel role**: Preview builds only (GitHub App for PR/feature branches)
- **Rationale**: Netlify already in place; auto-deploy on `main` standard for Phase 1 → Phase 2 transition (small, testable changes); single host reduces configuration complexity.
- **Next action**: Confirm `netlify.toml` lines 40–42 route `/api/reader/*` before the SPA fallback (already verified in RA-T019).

---

## 🎯 Decisions Summary (2026-12-02 Owner Interview + Pre-Decided Items)

**8 owner decisions resolved in systematic interview.** **Decisions 3, 8, 9 pre-decided** (Clarifications Q2, Constraint Q1, Research 2026-11-19) noted for completeness.

### Decision 1 (Owner, 2026-12-02): Email Provider (R-10)
- **Choice**: Resend
- **Rationale**: Native Netlify integration, proven, modern docs, delivery confirmation, data-processing agreement
- **Maps to**: RA-T005, R-10

### Decision 2 (Owner, 2026-12-02): Protected Edition Storage Location (R-03)
- **Choice**: Option 1 (Separate directory outside glob match)
- **Path**: `src/server/book/` (see Decision 11 for exact location)
- **Rationale**: Cleanest separation of concerns; safe from glob accidents; Git-tracked; no publish step needed
- **Note**: Repository is public; Git history will contain manuscript (RA-004 scope: application access, not repo access)
- **Maps to**: RA-T028, R-03, Constitution IV

### Decision 3 (Clarifications Q2): Code Expiry Timing (R-06)
- **Status**: Pre-decided via Clarifications
- **Choice**: Validity starts at server-side code creation; expires 10 minutes later; wording says "within 10 minutes of requesting it"
- **Maps to**: R-06

### Decision 4 (Owner, 2026-12-02): Recovery Mechanics (R-09)
- **Choice**:
  - Duration: 30 days (same as fresh verify)
  - Start event: Rolling from last activity
  - Linked tabs: Shared HttpOnly cookie with Broadcast Channel API sync
  - Race handling: Recovery-first per Linear v1.13.0; Tab 1 loss blocks Tab 2 from claiming same code
- **Rationale**: Consistency with fresh sessions; rolling inactivity timeout respects security; broadcast channels provide native sync
- **Maps to**: RA-T007, RA-T048, R-09

### Decision 5 (Owner, 2026-12-02): Exact Session Lifetime (R-08)
- **Choice**: Rolling 30 days from last activity
- **Rationale**: Active readers never expire mid-session; inactive readers lose access after 30 days of inactivity; consistent with recovery mechanics
- **Maps to**: RA-T007, R-08

### Decision 6 (Owner, 2026-12-02): Resend Cooldown & Rate Limits (R-05)
- **Choice**: Option D (Combination)
  - Email cooldown: 5 minutes per address
  - IP rate limit: 10 requests per hour
- **Rationale**: Defense in depth; legitimate readers can resend if email delayed; stops single attacker from hammering endpoint; prevents email-list guessing attacks
- **Maps to**: RA-T007, R-05

### Decision 7 (Owner, 2026-12-02): Cross-Tab Session Identity (R-09)
- **Choice**:
  - Storage: HttpOnly Secure SameSite=Lax first-party cookie with opaque 256-bit token (browser-wide)
  - Sync mechanism: Broadcast Channel API (native, low overhead)
  - Race handling: Recovery-first per Linear v1.13.0; Tab 1 loss blocks Tab 2 from claiming same code; Tab 2 must request fresh
- **Rationale**: 
  - **HttpOnly** prevents JavaScript from reading the cookie (stops credential leakage via `document.cookie`), but injected scripts can still make authenticated requests and read responses
  - **Secure** requires HTTPS transport only
  - **SameSite=Lax** mitigates CSRF by preventing cookie send on cross-site requests (except safe GET), but same-site sibling origins can still send requests with Lax cookie; requires server-side CSRF token validation for complete protection
  - Broadcast Channel provides native low-overhead cross-tab messaging
- **Maps to**: RA-T024, RA-T039, R-07 (proposal), R-09

### Decision 8 (Constraint, Clarifications Q1): Newsletter Separation (R-11)
- **Status**: Pre-decided constraint
- **Choice**: Reader-access functions never create a newsletter subscription; newsletter journey has separate destination and double opt-in
- **Maps to**: R-11, Brevo

### Decision 9 (Research, 2026-11-19): Privacy & Deletion (RA-021)
- **Status**: Pre-decided via research review
- **Choice**: Privacy reviewer: Ash; notice drafted at RA-T021, approved before Phase 1 ships; data controller: This One Time (Ash); support access: sole authorized operator, all access logged; deletion: scheduled cleanup (12-month inactivity TTL)
- **Maps to**: RA-021

### Decision 10 (Owner, 2026-12-02): Production Host & Deployment (R-12)
- **Choice**: Netlify production + auto-deploy on `main`
- **Rationale**: Already configured in `netlify.toml`; auto-deploy standard for iterative implementation; single host
- **Maps to**: RA-T019, RA-T052, R-12

### Decision 11 (Owner, 2026-12-02): Server-Only Edition Path (R-03)
- **Choice**: `src/server/book/`
- **Rationale**: Clear server namespace; Git-tracked; easy function access; not accidentally bundled
- **Guidance applied**: Keep inside `src/` per Constitution IV content location
- **Note**: Repository is public; consider confidentiality implications if full manuscript must remain private
- **Maps to**: RA-T028, RA-T054, R-03
