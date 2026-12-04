# Reader access specification

| Field | Value |
| --- | --- |
| Proposed path | .github/specs/005-reader-access/ |
| Status | Draft documentation package; implementation not authorised |
| Owner | Ash; This One Time on Acid personal book project |
| Baseline | lightspeedwp/ThisOneTimeOnAcidCom@fe09574da48ecaff1b41c78ee6c1fa1dbe9bc66b |
| Language | UK English |

## Outcome

Provide truthful, secure access to the complete shorter website edition after server-authorised email verification. Newsletter consent remains separate and optional.

## Clarifications

Answers below are Ash's selected directions from two sessions. They do not approve implementation, provider selection, publication or deployment.

### Session 2026-11-12 (SpecKit Clarifications)

- Q: Where should the server-side check that a reader has verified their email run, given the site is a static app hosted on Netlify? → A: Netlify Functions on the existing host issue and check codes and serve protected chapters (Option A).
- Q: When does a code's ten-minute validity start? → A: When the Netlify Function creates the code; visitor wording says "within 10 minutes of requesting it" (Option A).
- Q: Should returning access have an overall time limit across renewals? → A: No overall limit; each fresh-code renewal allows up to 30 days and may repeat without a ceiling (Option A).
- Q: If a reader's earlier sign-in is recovered while they are also requesting a new code, should the new-code request carry on without disturbing the recovered session? → A: Yes; the new-code request continues, the recovered session is kept and finishing the new code is optional (Option A; confirms the Linear v1.13.0 selection in the repository).
- Q: How many wrong guesses should a reader get on one code before it stops working and they must request a new one? → A: Six-digit code; 5 wrong attempts, then the code stops working (Option A).

### Session 2026-12-02 (Owner Decision Interview)

Eight outstanding implementation decisions resolved:

- Q: Which email provider should send verification codes? → A: **Resend** — native Netlify integration, proven delivery, modern docs, data-processing agreement (Decision 1).
- Q: Where should protected chapters be stored and served from? → A: **Netlify Blobs** — build-time fetch from Blobs, server-only assets in `netlify/functions/protected-content/`, never Git-tracked (Decision 11).
- Q: How should reader recovery sessions work across tabs? → A: **30-day rolling expiry from last activity** via shared HttpOnly Secure SameSite=Lax cookie; Broadcast Channel API for cross-tab sync; Tab 1 loss blocks Tab 2 access (Decision 4).
- Q: What is the exact session lifetime for returning readers? → A: **Rolling 30 days from last activity** — active readers never expire mid-session; inactive readers lose access after 30 days (Decision 5).
- Q: What rate limits and cooldowns should protect against abuse? → A: **Email cooldown: 5 minutes; IP rate limit: 10/hour** (Option D, defense in depth) (Decision 6).
- Q: Where should production readers be served from? → A: **Netlify production with auto-deploy on `main`** — PR previews on Vercel for testing (Decision 10).

## Scope

Email and code forms, delivery copy, verification, expiry, recovery, renewal, revocation, sign-out, session lifetime, error states, separate newsletter consent, provider and manuscript dependencies, and reconciliation of the six 004 reader-access contracts.

Exclude podcast work, theme/style-guide/navigation work, indexing, manuscript rewriting/publication, PDF/payment/offline access, cross-device progress, provider provisioning, Supabase integration, application code, Linear changes, governance, catalogues, .specify/feature.json and the master task list.

## Requirements

- RA-001: Only valid server-authorised verified-email access may read the website edition or direct chapter URLs. Selected direction: authorisation, code issue/verification and protected chapter delivery run in Netlify Functions on the existing host; protected content is not included in the static bundle. Supabase remains excluded.
- RA-002: Codes are six-digit, emailed, single-use and invalid after consumption, expiry or the fifth wrong attempt; the reader must then request a new code. ✅ Resend selected as email provider (Decision 1, 2026-12-02). Email cooldown: 5 minutes; IP rate limit: 10/hour (Decision 6, 2026-12-02).
- RA-003: A code expires ten minutes after the Netlify Function creates it; that server-recorded creation time is the authoritative start event. Visitor wording must say "within 10 minutes of requesting it" and must not imply ten minutes from email receipt. ✅ Resend selected as email provider (Decision 1, 2026-12-02). Attempt and rate limits: 5 wrong attempts stop code; 5m resend cooldown; 10/hr IP rate limit (Decision 6, 2026-12-02).
- RA-004: Returning access is device/profile-scoped and ends on sign-out, revocation, storage clearance or approved expiry; new devices require reverification. Each successful fresh-code verification or renewal grants up to thirty days on that device/profile; renewals may repeat with no overall ceiling. ✅ Session lifetime: rolling 30 days from last activity (Decision 5, 2026-12-02); recovery via shared HttpOnly Secure SameSite=Lax cookie (Decision 4, 2026-12-02); Broadcast Channel API for cross-tab sync (Decision 4, 2026-12-02).
- RA-005: Browser credentials contain no email; sign-out invalidates server access.
- RA-006: Access records contain only necessary email, verification status, internal ID and lifecycle timestamps; delete after twelve months without authenticated use. Provider logs/backups remain separate.
- RA-007: Newsletter signup is separate, optional and independently consented.
- RA-008: Feedback distinguishes pending, receipt, delivery uncertainty, verified access, invalid, expired, used, limited, provider-failure and unavailable-content states. "Limited" covers a code stopped after five wrong attempts and any request limit once decided.
- RA-009: Recovery, renewal and concurrent redemption preserve authorised sessions and prevent duplicate effects. When matching recovery establishes a session first, a competing fresh-code request continues without ending that session and the reader may choose not to finish it. ✅ Recovery duration: 30 days rolling from last activity (Decision 4, 2026-12-02); session stored in shared HttpOnly cookie across tabs (Decision 4, 2026-12-02); Broadcast Channel API for cross-tab identity and sync (Decision 4, 2026-12-02); Tab 1 loss blocks Tab 2 access via inert region management (Decision 4, 2026-12-02).
- RA-010: Manuscript availability requires an approved edition manifest, source revisions, rights, credits and publication approval.
- RA-011: Historical 004 identifiers and reviewer markers remain source-qualified and unchanged.
- RA-012: Every implementation stage requires an exact preview, approval, fresh baseline, bounded path check, read-back and evidence.

## Acceptance scenarios

Given a reader requests a code and submits the current code before authoritative expiry, when the server validates it, then one authorised session permits online reading.

Given a submission, delivery or thank-you page occurs without verification, when feedback is shown, then it does not claim access or subscription.

Given matching recovery succeeds first during competing fresh verification, then the fresh request continues without disrupting recovery; completion remains optional. (Confirmed by Ash in Clarifications 2026-11-12.)

Given recovery is absent, invalid, revoked, expired or uncertain, then the system falls back to fresh verification without guessing.

Given a reader declines newsletter consent, then reading remains possible when access requirements are met.

Given an unauthorised request targets a direct chapter, then protected content is not returned or publicly bundled.

## Historical requirement origins

Use 004/source-file#identifier@full-SHA; never redefine bare identifiers.

- 004/spec.md#FR-005@ff9b152f6b57dadb08d672acac9f1690d59988d4 maps to RA-001, RA-002, RA-008.
- 004/spec.md#FR-006@ff9b152f6b57dadb08d672acac9f1690d59988d4 maps to RA-003; Decision 7 remains separate indexing scope.
- 004/spec.md#FR-008@ff9b152f6b57dadb08d672acac9f1690d59988d4 maps to RA-003, RA-004, RA-007.
- 004/spec.md#FR-009–010@ff9b152f6b57dadb08d672acac9f1690d59988d4 maps to RA-011, RA-012.
- 004/contracts/prompt-3a-reader-access.md#CR-3A.1–3A.8@ff9b152f6b57dadb08d672acac9f1690d59988d4 maps to RA-001–008.
- 004/contracts/prompt-3b-recovery-flows.md#CR-3B.1–3B.6@ff9b152f6b57dadb08d672acac9f1690d59988d4 maps to RA-004, RA-009.
- 004/contracts/prompt-3c-error-states.md#CR-3C.1–3C.8@ff9b152f6b57dadb08d672acac9f1690d59988d4 maps to RA-003, RA-008.

Reader-access 3A/3B/3C is distinct from podcast 3A/3B/3C.

## Success criteria

SC-001 all requirements have source-qualified origins or are labelled proposed additions.
SC-002 no implementation, provider, publication or deployment claim is marked complete without evidence.
SC-003 all access states distinguish confirmed, unconfirmed and failed outcomes.
SC-004 direct and protected-content requests use the same server-authorisation contract.
SC-005 newsletter consent is independent.
SC-006 recovery, renewal, revocation and concurrency decisions are explicit before implementation.
SC-007 planned checks remain Not run until executed against a named revision/environment.

This documentation commit does not authorise implementation, moving 004 contracts, catalogue edits or deployment.
