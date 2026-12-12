# Specification 007 & 016 Alignment — Form Flow Coordination

**Purpose:** Document the alignment between Spec 007 (Book Distribution Pages) and Spec 016 (Netlify Forms Capture) to ensure form submission flows coordinate without conflicts on email verification, session management, and thank-you page routing.

**Date:** 2026-12-12  
**Branch:** `docs/spec-alignment-007-016`  
**Status:** ✅ Locked decisions (ready for Phase 1 Module 3 page integration)

---

## Context

**Spec 016 (Netlify Forms Capture)** — Merged Dec 12, 2026 (PR #816)
- Implements form submission transport for draft-unlock, waitlist, contact
- Uses Netlify Forms as backend
- Three form identities, five routes, URL-encoded POST transport
- **Explicitly NOT responsible for:** Email verification, session creation, newsletter enrolment

**Spec 007 (Book Distribution Pages)** — Draft, 25% complete
- Defines pages for /newsletter, /read-the-draft, /ebook
- Requires email verification (24hr link validity, /ebook access)
- Requires reader sessions (30-day expiry after verification)
- **Explicitly NOT responsible for:** Form transport, Netlify integration

---

## Form Flow Matrix

| Route | Form Name (Spec 016) | Pages | Fields | Transport | Verification | Session | Thank-You | Purpose |
|-------|---|---|---|---|---|---|---|---|
| **/** | draft-unlock | Homepage | email + source-route | Netlify POST | ✅ Spec 007 | ✅ Spec 007 (30d) | /thank-you | Manuscript preview access |
| **/read-the-draft** | draft-unlock | Book preview page | email + source-route | Netlify POST | ✅ Spec 007 | ✅ Spec 007 (30d) | /thank-you | Full ebook reader access |
| **/read-the-draft/thank-you** | — | Confirmation page | — | — | — | — | — | Verification pending message |
| **/read-the-book** | draft-unlock | Ebook reader | email + source-route | Netlify POST | ✅ Spec 007 | ✅ Spec 007 (30d) | /thank-you | Fallback form location |
| **/ebook** | — | Authenticated reader | — | — | — | ✅ Spec 007 (required) | — | Full chapter access (verified readers only) |
| **/newsletter** | waitlist | Newsletter signup | email + source-route | Netlify POST | ✅ Spec 007 | ✗ No session | /newsletter/thank-you | Email list building |
| **/newsletter/thank-you** | — | Confirmation page | — | — | — | — | — | Newsletter verification pending message |
| **/waitlist** | waitlist | Waitlist page (deprecated) | email + source-route | Netlify POST | ✅ Spec 007 | ✗ No session | /waitlist/thank-you | Legacy form (keep or remove?) |
| **/contact** | contact | Contact page | name, email, organisation, enquiry-type, message, source-route | Netlify POST | ✗ No verification | ✗ No session | /contact/thank-you | General enquiries |

---

## Decision 1: Email Verification Ownership

**Question:** Who is responsible for email verification after form submission?

**Options:**
- A) Spec 016 (Netlify Forms) handles verification
- B) Spec 007 (Book Distribution Pages) handles verification
- C) Separate Epic #374 (email platform, Brevo)

**Decision:** 🔒 **Spec 007 owns email verification for /read-the-draft and /newsletter**

**Rationale:**
1. Spec 016 is a **transport layer** — it moves form data to Netlify, nothing more
2. Spec 007 is a **business logic layer** — it gates access to resources (/ebook chapters)
3. Email verification is a **business concern**, not a transport concern
4. Epic #374 (Brevo) handles **email list management**, not verification tokens
5. Verification logic belongs with the pages/features that use it

**Integration Pattern:**
```text
User fills form on /read-the-draft
  ↓
Spec 016: submitNetlifyForm() → POST to "/" → Netlify receives form data
  ↓
Spec 007: verifyEmail() middleware → Creates 24hr verification link → Sends email
  ↓
User clicks link in email
  ↓
Spec 007: validateToken() → Creates 30-day reader session → Redirect to /ebook
```

---

## Decision 2: Newsletter vs. Waitlist Separation

**Question:** Are /newsletter and /waitlist the same thing, or different?

**Options:**
- A) Same thing — merge into single "waitlist" form
- B) Different things — keep separate form identities and email lists
- C) Deprecate one (which one?)

**Decision:** 🔒 **Keep /newsletter and /waitlist separate identities, different email lists**

**Rationale:**
1. **Spec 016 defines both:** "waitlist" form on /waitlist; "newsletter" behavior on /newsletter
2. **Different purposes:**
   - `/newsletter` = Email list for monthly/quarterly writing updates (Spec 007 scope)
   - `/waitlist` = Book announcement list (separate from newsletter)
3. **Different segments in email platform:** Spec 016 requires "No automatic newsletter enrolment" (Epic #374 Brevo)
4. **Different success messages:**
   - `/newsletter/thank-you` = "Confirm subscription" (Email verification required)
   - `/waitlist/thank-you` = "Waitlist registration not confirmed" (No celebration styling per Spec 016)

**Form Identity Locked (Spec 016):**
- Form name: "newsletter" → email list = "subscribers" (or "newsletter" in Brevo)
- Form name: "waitlist" → email list = "waitlist" (or "book-announcements" in Brevo)

**What Changes in Spec 007:**
- `/newsletter` page uses "newsletter" form identity (Spec 016)
- `/newsletter/thank-you` shows verification pending message
- `/waitlist` page uses "waitlist" form identity (Spec 016)
- `/waitlist/thank-you` shows "registration received" message (no session created)

---

## Decision 3: Reader Session Lifecycle

**Question:** When is a reader session created? After form submission or after verification?

**Options:**
- A) Session created on form submission (immediate access after /thank-you)
- B) Session created after email verification (access gated by verification)
- C) No session at all (stateless, re-verify on every access)

**Decision:** 🔒 **Session created AFTER email verification, 30-day expiry**

**Rationale:**
1. **Spec 007 explicitly requires:** "Email verification link MUST create authenticated session allowing access to `/ebook`"
2. **Business need:** Prevents unauthorized access to manuscript chapters
3. **User experience:** Verification is fast (1 email click), creates smooth access path
4. **Session lifecycle:** 30 days per Spec 007 ("Reading session persists for 30 days after verification")

**Session Attributes (Spec 007):**
- `email`: User's email address
- `verification_token`: Link ID (expires 24hr after generation)
- `session_created_at`: Timestamp of verification
- `session_expires_at`: 30 days after verification
- Storage: Backend (not localStorage)

**What Spec 016 Does NOT Do:**
- ✗ Create sessions on form submission
- ✗ Grant access to /ebook
- ✗ Send verification emails (Spec 007 handles this after Netlify submission)

**Flow:**
```text
1. User submits form on /read-the-draft
2. Spec 016: Netlify receives form submission ✅
3. Spec 007: "Thank you! Check your email for a link to access the manuscript"
4. User clicks link in verification email
5. Spec 007: Validates token → Creates 30-day session → Redirects to /ebook
6. User can read chapters for 30 days
7. After 30 days: Session expires, re-verification required
```

---

## Decision 4: Custom Fields & Form Identity

**Question:** What custom fields does each form capture, and who owns them?

**Forms & Fields (Spec 016 Locked):**

| Form | Required Fields | Optional Fields | Hidden Fields |
|------|---|---|---|
| **draft-unlock** | email | — | source-route, form-name, netlify-honeypot |
| **waitlist** | email | — | source-route, form-name, netlify-honeypot |
| **contact** | name, email, enquiry-type, message | organisation | source-route, form-name, netlify-honeypot |

**Decision:** 🔒 **Each form has its own field set. No cross-form field sharing.**

**Rationale:**
1. **Spec 016 requirements are locked:** Each form has specific fields needed for Netlify processing
2. **Spec 007 adds optional fields:** E.g., first name on /newsletter (Spec 007 scope)
3. **No conflict:** Spec 016 handles transport, Spec 007 handles additional business logic

**What Spec 007 Can Add (Without Conflicting):**

- `/newsletter` form (from Spec 016) + optional first name (Spec 007)
  - Spec 016 transport: `email`, `source-route`, `form-name`, `netlify-honeypot`
  - Spec 007 logic: Optional `first_name` for personalization
  
- `/read-the-draft` form (from Spec 016) = no additional fields
  - Spec 016 transport: `email`, `source-route`, `form-name`, `netlify-honeypot`
  - Spec 007 logic: Verification + session (no extra fields needed)

**What Spec 007 Must NOT Add:**
- ✗ New required fields to Spec 016 forms (breaks Spec 016 contract)
- ✗ Custom validation beyond Spec 016 scope (transport layer doesn't validate business rules)
- ✗ Secondary email fields (Spec 016 defines single email field for each form)

---

## Decision 5: Thank-You Page Routing

**Question:** Where do users go after form submission, and who controls the redirect?

**Decision:** 🔒 **Spec 016 controls form submission → Spec 016-defined thank-you page; Spec 007 controls verification flow → Spec 007-defined /ebook access**

**Routing (Spec 016 Responsibility):**
- After form submit (synchronous POST response):
  - **draft-unlock** → `/thank-you`
  - **waitlist** → `/waitlist/thank-you`
  - **contact** → `/contact/thank-you`
  - **newsletter** → `/newsletter/thank-you`

**Routing (Spec 007 Responsibility):**
- After email verification (asynchronous, user clicks link):
  - **draft-unlock verification link** → `/ebook` (authenticated session)
  - **newsletter verification link** → Newsletter confirmed (session NOT created for newsletter, per Spec 016)
  - **contact/waitlist** → No verification flow (no email verification for these forms)

**Thank-You Page Content (Spec 007):**

| Page | Message | Spec Owner | Session? |
|------|---------|---|---|
| `/thank-you` | "Check your email to access the manuscript" | Spec 007 | Pending verification |
| `/newsletter/thank-you` | "Confirm your subscription by clicking the link in your email" | Spec 007 | No session |
| `/waitlist/thank-you` | "Waitlist registration received. We'll contact you with updates." | Spec 007 | No session |
| `/contact/thank-you` | "Thank you! We'll reply within 2 business days." | Spec 007 | No session |

---

## Integration Checklist

Before Phase 1 Module 3 (Page Integration) starts:

### Form Identity & Schema
- [ ] Spec 016 form names locked: draft-unlock, waitlist, contact, newsletter
- [ ] Spec 007 form pages designed: /read-the-draft, /newsletter, /contact, /waitlist
- [ ] Hidden field contracts validated (source-route, form-name, honeypot all present)
- [ ] No field conflicts between Spec 016 and Spec 007

### Email Verification Flow
- [ ] Spec 007 verification middleware ready (creates 24hr token, sends email)
- [ ] Verification link format defined (URL structure, token validation)
- [ ] Email template approved (clear instructions, security concerns addressed)
- [ ] Error handling for expired/missing tokens documented

### Session Management
- [ ] Spec 007 session storage defined (backend, not localStorage)
- [ ] 30-day expiry logic implemented
- [ ] Session validation on /ebook access working
- [ ] Re-verification after expiry working

### Thank-You Pages
- [ ] /thank-you page (Spec 016 → Spec 007 verification)
- [ ] /newsletter/thank-you page (verification pending)
- [ ] /waitlist/thank-you page (no verification)
- [ ] /contact/thank-you page (no verification)
- [ ] All pages link to email verification instructions or next steps

### Testing
- [ ] Form submission end-to-end: form → Netlify → thank-you page
- [ ] Email verification flow: submit → email arrives → click link → /ebook access
- [ ] Newsletter verification: submit → email arrives → click link → confirmed
- [ ] Session expiry: 30-day countdown tested, re-verification triggered
- [ ] Cross-form field isolation: no data bleeding between forms

---

## Related Documentation

- **[Spec 016: Netlify Forms Capture](./spec.md)** — Form transport, state machine, honeypot
- **[Spec 007: Book Distribution Pages](../007-book-distribution-pages/spec.md)** — Email verification, sessions, reader UI
- **[Epic #374: Reader Verification & Newsletter](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/issues/374)** — Brevo integration, email lists (separate)
- **[Design System Guidelines](../../../.github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md)** — Form styling tokens

---

## Approval

**Decisions Locked:** 🔒 All 5 decisions locked Dec 12, 2026  
**Authors:** Claude Haiku 4.5 + Ash Shaw  
**Ready For:** Phase 1 Module 3 (Page Integration)

**Next Step:** Create Figma mockups for /read-the-draft, /newsletter, /ebook pages with form placement and thank-you routing

---

*This document ensures Spec 007 and Spec 016 coordinate without conflicts. Email verification, session management, and thank-you routing are locked. Ready for implementation.*
