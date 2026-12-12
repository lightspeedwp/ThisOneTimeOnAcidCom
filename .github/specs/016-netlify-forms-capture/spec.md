# Specification 016: Netlify Forms Capture — Replace Typeform with Production Submission

**Epic:** #16 — Implement Netlify Forms for draft/waitlist/contact capture  
**Status:** 📋 Specification Phase (Ready for Implementation)  
**Linked Issues:** #205, #206, #207, #208, #210, #211, #212, #214, #215  
**Branch Pattern:** `feat/netlify-forms-capture`  
**Target Date:** Q4 2026 (Staggered phases)

---

## Overview

Replace mock Typeform submissions and manual handlers with reliable Netlify Forms capture across the ThisOneTimeOnAcidCom React/Vite site. This epic consolidates 9 linked implementation, test, and documentation issues spanning three form identities, five capture routes, shared transport architecture, accessible state handling, and comprehensive testing.

**Core Goal:** Provide verified capture of draft requests, waitlist registrations, and contact enquiries without automatic newsletter enrolment or unresolved reader-access promises.

---

## Scope & Scale

### Forms & Routes

| Form Identity | Routes | Purpose | Fields |
|---|---|---|---|
| **draft-unlock** | /, /read-the-draft, /read-the-book | Unlock manuscript access request | email (required) + source-route (hidden) |
| **waitlist** | /waitlist | Join book announcement waitlist | email (required) + source-route (hidden) |
| **contact** | /contact | General enquiry submission | name, email, organisation (opt), enquiry-type, message + source-route (hidden) |

### Enquiry Types (Contact Form)

```text
media, speaking, events, publisher, general
```

### Key Constraints

- ✅ No automatic newsletter enrolment (separate Epic #374 via Brevo)
- ✅ No manuscript access granted on receipt (separate Epic #374 — reader verification)
- ✅ Honeypot spam protection via Netlify
- ✅ Pathname preservation (source-route metadata for each form)
- ✅ WCAG 2.2 AA/AAA accessibility compliance
- ✅ Truthful acknowledgement copy (no false promises)

---

## Functional Requirements

### FR1: Shared Transport Layer

- **What:** URL-encoded POST to same-origin "/" with application/x-www-form-urlencoded Content-Type
- **How:** FormData collected synchronously before submit button disables
- **Handling:** Fetch failures, non-JSON responses, network errors handled gracefully
- **No Logging:** Never log personal data or persist to browser localStorage
- **Payload Encoding:** Preserve Unicode, multiline text, plus-addresses, ampersands, optional fields

**File:** `src/app/utils/netlifyForms.ts`

### FR2: Form State Machine

- **States:** idle → pending → success/error → retry cycle
- **Duplicate Prevention:** Pending state prevents simultaneous submissions
- **Failure Behavior:** Retain all field values, announce error via aria-live, allow explicit retry
- **Success Behavior:** Callback fires once, optional navigation to thank-you page
- **Unmount Safety:** Cancellation handling for component unmounts

**File:** `src/app/hooks/useNetlifyForm.ts`

### FR3: Three Form Schemas

#### draft-unlock
- **Fields:** email (text, required) + hidden fields
- **Hidden:** source-route (/, /read-the-draft, /read-the-book), form-name="draft-unlock", netlify-honeypot
- **Validation:** Email required + format check
- **Success:** Navigate to /thank-you
- **Error:** Retain email, display accessible error message

#### waitlist
- **Fields:** email (text, required) + hidden fields
- **Hidden:** source-route=/waitlist, form-name="waitlist", netlify-honeypot
- **Validation:** Email required + format check
- **Success Display:** Truthful acknowledgement: "Waitlist registration not confirmed"
- **Error:** Retain email, no auto-reset

#### contact
- **Fields:** name (required), email (required), organisation (optional), enquiry-type (required, select), message (required), + hidden fields
- **Hidden:** source-route=/contact, form-name="contact", netlify-honeypot
- **Validation:** All required fields non-empty, email format, enquiry-type in enum
- **Success:** Navigate to contact thank-you page, acknowledge receipt only
- **Error:** Retain all field values

### FR4: Accessible Feedback

- **Loading State:** aria-busy="true" during submission, button text updates (e.g., "Sending...")
- **Error Messages:** Non-color-only display, accessible announcement via aria-live region
- **Focus Management:** Move focus to error/success message on state change
- **Keyboard Navigation:** Tab through form fields, Enter submits, Escape closes any overlay
- **Screen Reader Support:** Live region announcements for state changes

**File:** `src/app/components/common/FormSubmissionStatus.tsx`

### FR5: Hidden Form Declarations

- **Location:** Outside React mount in `/public/index.html`
- **Purpose:** Enable Netlify form detection during build
- **Fields:** All three schemas with matching field names and options
- **Detection Test:** Verify dist/index.html contains three declarations with schema parity

**File:** `public/index.html`

### FR6: Honeypot Protection

- **Field Name:** netlify-honeypot (hidden from humans, keyboard navigation)
- **Behavior:** If filled, Netlify rejects silently; separate from ordinary validation
- **Testing:** Verify honeypot rejection distinct from form validation failure

---

## Non-Functional Requirements

### NFR1: Performance

- Form submission completes within 3s (timeout on network error)
- No blocking network requests during render
- Lazy-load form components only when route is active

### NFR2: Security

- No personal-data logging or analytics on submission
- No browser persistence (no localStorage, no sessionStorage)
- Escape all output for display
- Validate all input at boundary (never trust user input)
- CSRF protection: Same-origin POST only

### NFR3: Accessibility (WCAG 2.2 AA/AAA)

- All form fields have associated labels with matching IDs
- Minimum touch target size: 44×44px
- Focus indicators: 6:1 contrast ratio minimum
- Reduced motion: No animations if prefers-reduced-motion
- Color not sole indicator of state (error styling uses icon + text)

### NFR4: Responsive Design

- Mobile (<768px): Stacked layout, full-width inputs, 16px font minimum
- Tablet (768–1023px): Flexible grid, 14px font minimum
- Desktop (≥1024px): Optimal 2-column layout where appropriate
- Tested at: 320px, 768px, 1024px, 1366px breakpoints

### NFR5: Theme Support

- Light and dark mode rendering
- CSS design tokens only (no hardcoded colors)
- Consistent with Spec 008 (CSS Migration)

---

## Acceptance Criteria

### AC1: Shared Transport Implemented
- ✅ `netlifyForms.ts` encodes all payloads as URL-encoded POST
- ✅ Handles network errors, non-JSON responses gracefully
- ✅ No personal-data logging
- ✅ Preserves Unicode, multiline text, plus-addresses

### AC2: Form State Machine Implemented
- ✅ `useNetlifyForm.ts` enforces idle → pending → success/error cycle
- ✅ Pending state prevents duplicate rapid submissions
- ✅ Failure retains field values and allows explicit retry
- ✅ Success callback fires exactly once
- ✅ Cancellation on unmount handled safely

### AC3: Three Forms Fully Functional
- ✅ **draft-unlock:** Works on /, /read-the-draft, /read-the-book
  - Email validation enforced
  - Navigates to /thank-you on success
  - Source-route metadata captured correctly
- ✅ **waitlist:** Works on /waitlist
  - Displays truthful acknowledgement ("registration not confirmed")
  - No celebration styling or animations
  - Email retained on failure
- ✅ **contact:** Works on /contact
  - All 5 required + 1 optional fields captured
  - Enquiry types: media, speaking, events, publisher, general
  - Navigates to contact thank-you on success
  - All fields retained on failure

### AC4: Accessible Feedback Provided
- ✅ aria-busy updates during submission
- ✅ Error messages announced via aria-live
- ✅ Focus moves to feedback on state change
- ✅ Tab navigation works through all fields
- ✅ No color-only state indicators
- ✅ Keyboard shortcut support (Escape to close modals)

### AC5: Hidden Form Declarations Present
- ✅ Three form declarations in public/index.html
- ✅ All fields match runtime submission schema
- ✅ Form detection works post-deployment
- ✅ Schema parity test passes (dist/index.html verification)

### AC6: Testing Complete
- ✅ **Unit Tests** (netlifyForms.test.ts):
  - Encoding: Unicode, plus-addresses, ampersands, multiline, empty optionals
  - Transport: FormData capture, URLSearchParams serialization
  - Failure modes: network errors, non-JSON response, HTTP errors
  - Deduplication: rapid submissions blocked during pending
  - Success callback: fires once only
  
- ✅ **Component Tests** (book-site-forms.test.tsx):
  - All five routes: /, /read-the-draft, /read-the-book, /waitlist, /contact
  - Three form identities tested across all routes
  - Field preservation: all required + optional fields
  - Enquiry types: media, speaking, events, publisher, general
  - Validation: required fields, email format, non-empty name/message
  - Accessibility: label associations, aria-busy, error announcements
  - Keyboard/focus: Tab navigation, Enter submit, Escape cancel
  - Mobile/responsive: tested at 320px, 768px, 1024px, 1366px
  - Themes: light/dark mode rendering
  - Reduced motion: no animations if prefers-reduced-motion
  - Thank-you navigation: success routes correct, failure retains values
  
- ✅ **Detection Tests** (netlify-form-detection.test.mjs):
  - Three declarations in dist/index.html
  - Schema parity: static ↔ runtime match
  - Pathname accuracy: source-route values correct
  - Hidden fields: honeypot name, form-name values, field count

### AC7: Documentation Complete
- ✅ `docs/netlify-forms.md` includes:
  - Overview: three schemas, five routes, pathname preservation
  - Build/toolchain: Node version, build command, publish directory
  - Detection: enabling form detection, redeployment steps
  - Testing: test commands, coverage, deployed evidence
  - Troubleshooting: Verified/Spam filtering, honeypot rejection
  - Submission limits & billing (Netlify Free tier)
  - Monitoring scopes (contact, waitlist) and recipients
  - Retention/export policy and secure CSV handling
  - **Key section:** Reader access remains UNRESOLVED
  - **Key section:** Newsletter is separate (Brevo, Issue #374)

### AC8: Deployment-Ready
- ✅ All 1,690+ tests passing
- ✅ Build validation passing (no errors/warnings)
- ✅ No hardcoded colors (design tokens only)
- ✅ Honeypot protection implemented and tested
- ✅ Pathname preservation verified
- ✅ Newsletter separation confirmed
- ✅ No personal-data logging
- ✅ CHANGELOG.md updated with Unreleased entry

---

## Assumptions

### A1: Netlify Project Access
- Authorized operator has production Netlify project access
- Production branch configured and deployed
- Existing form submission history will NOT be deleted

### A2: Build Configuration
- Build succeeds locally with current Node/npm/pnpm
- Effective build command and publish directory documented
- SPA fallback (_redirects) working correctly

### A3: Reader Access (UNRESOLVED)
- Receipt alone does NOT grant manuscript access
- Separate DEC-001–003 approval required (not in this epic)
- Verification mechanism belongs to Epic #374

### A4: Newsletter (INDEPENDENT)
- Newsletter uses Brevo DOI (separate Epic #374)
- No fourth Netlify detector or Function bridge in this epic
- Contact/waitlist forms do NOT auto-enrol

### A5: Copy Approval
- Acknowledgement copy approved (11 Nov 2026 record)
- Thank-you destinations locked
- Failure messages finalized

### A6: Honeypot Field Name
- Netlify standard: `netlify-honeypot`
- Never erase bot-filled content
- Rejection is silent (no user-facing error)

---

## Implementation Blockers & Dependencies

### Pre-Implementation Gates (LOCKED)
- ✅ Netlify project authorized (production branch + deployed SHA)
- ✅ Build configuration effective (clean builds verified)
- ✅ Copy approved (11 Nov 2026 record)
- ✅ Reader access unresolved (noted in docs)
- ✅ Newsletter separate (Epic #374)

### Implementation Blockers to Resolve
1. **Monitoring & Notifications Owner** — Approve scoped recipients (contact, waitlist) before enabling
2. **Retention/Export Policy** — Approve data handling, deletion authority, secure CSV procedures
3. **Consent/Privacy Wording** — Approve form consent text and privacy references
4. **Contact Confirmation Method** — Approve mechanism (email, Brevo, manual) and provider

---

## Linked Child Issues & Estimates

| Issue | Title | Type | Size | Phase |
|-------|-------|------|------|-------|
| #205 | feat: draft-form | Feature | S | 1 |
| #206 | build: netlify-forms | Build | L | 1 |
| #207 | feat: netlify-forms | Feature | XL | 1 |
| #208 | task: thank-you | Task | XS | 2 |
| #210 | feat: contact-form | Feature | M | 1 |
| #211 | feat: homepage-form | Feature | S | 1 |
| #212 | feat: waitlist-form | Feature | M | 1 |
| #214 | test: book-forms | Test | XL | 2 |
| #215 | docs: book-forms | Docs | M | 2 |

**Total Story Points:** ~25 (S=1, M=3, L=5, XL=8, XS=0.5)

---

## Files to Create

| Path | Purpose | Phase |
|------|---------|-------|
| `src/app/utils/netlifyForms.ts` | Transport layer | 1 |
| `src/app/hooks/useNetlifyForm.ts` | State machine | 1 |
| `src/app/data/mock/ui/book-forms.ts` | Form contracts & copy | 1 |
| `src/app/components/common/NetlifyFormFields.tsx` | Hidden fields & honeypot | 1 |
| `src/app/components/common/FormSubmissionStatus.tsx` | Accessible feedback | 1 |
| `src/styles/blocks/form-submission.css` | Form styling (BEM, tokens) | 1 |
| `tests/netlify-forms.test.ts` | Unit tests | 2 |
| `tests/book-site-forms.test.tsx` | Component tests | 2 |
| `tests/netlify-form-detection.test.mjs` | Detection tests | 2 |
| `docs/netlify-forms.md` | Operations guide | 2 |

---

## Files to Modify

| Path | Changes | Phase |
|------|---------|-------|
| `src/app/components/pages/book-site/BookHomePage.tsx` | Add draft-unlock capture | 1 |
| `src/app/components/pages/book-site/ReadDraftPage.tsx` | Add draft-unlock capture | 1 |
| `src/app/components/pages/book-site/ReadBookPage.tsx` | Add draft-unlock capture | 1 |
| `src/app/components/pages/book-site/WaitlistPage.tsx` | Replace mock with capture | 1 |
| `src/app/components/pages/book-site/ContactPage.tsx` | Replace inline with capture | 1 |
| `src/app/components/pages/book-site/ThankYouPage.tsx` | Repair links, align copy | 2 |
| `src/app/routes.ts` | Verify aliases & routing | 1 |
| `public/index.html` | Add three form declarations | 1 |
| `public/_redirects` | Verify SPA fallback | 1 |
| `netlify.toml` | Verify config, enable detection | 1 |
| `src/styles/_design-tokens.scss` | Confirm form-submission tokens | 1 |
| `src/styles/globals.scss` | Include form-submission.css | 1 |
| `CHANGELOG.md` | Add Unreleased entry | 2 |

---

## Success Metrics

| Metric | Target | Verification |
|--------|--------|---------------|
| **Test Coverage** | 80%+ statements/branches/lines | Jest coverage report |
| **All Tests Passing** | 100% (1,690+ suite) | npm test output |
| **Build Validation** | 0 errors, 0 warnings | npm run build |
| **Accessibility** | WCAG 2.2 AA/AAA | Manual audit + axe DevTools |
| **Mobile Responsive** | 4 breakpoints verified | Playwright tests |
| **Theme Support** | Light + dark rendering | Visual regression tests |
| **Deployment Success** | Form detection enabled | Netlify dashboard submission |
| **Post-Deploy Verification** | Test entries in all 5 routes | Manual submission testing |
| **Documentation** | Complete, no broken links | Markdown link check |

---

## Timeline & Phases

### Phase 1: Implementation (Weeks 1–3)
**Deliverables:** All 10 files created, 5 pages modified, hidden form declarations, tests for transport & state machine

**Output:** Branch `feat/netlify-forms-capture` with implementation ready for review

**Blockers to resolve before start:**
- Monitoring/notifications owner approved
- Retention/export policy approved

### Phase 2: Testing & Documentation (Weeks 4–5)
**Deliverables:** Component tests, detection tests, full documentation, CHANGELOG update, thank-you page repairs

**Output:** PR #XXX ready for merge (all checks passing)

**Post-Merge Steps:**
1. Enable form detection on Netlify
2. Deploy to production
3. Verify submissions in Netlify dashboard

---

## Decision Locks

| Decision | Status | Rationale |
|----------|--------|-----------|
| **D1: Use Netlify Forms (not Typeform)** | 🔒 LOCKED | Reliability, honeypot protection, no external dependency |
| **D2: Three form identities** | 🔒 LOCKED | Separate concerns, clear success metrics, scalable |
| **D3: Truthful acknowledgement copy** | 🔒 LOCKED | No false promises of access/delivery/enrolment |
| **D4: Newsletter remains separate (Epic #374)** | 🔒 LOCKED | Brevo DOI compliance, consent clarity |
| **D5: Reader access unresolved** | 🔒 LOCKED | Requires separate Epic #374 approval |

---

## Related Documentation

- [Specification Catalog](./../CATALOG.md) — All active specifications
- [Design System Guidelines](./../../../.github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md) — CSS tokens & naming
- [CHANGELOG.md](../../../CHANGELOG.md) — Project changelog (to be updated)
- Epic #16 (GitHub) — Parent issue tracking 9 linked child issues
- Epic #374 (GitHub) — Reader verification & newsletter (separate)

---

## Approval & Sign-Off

**Specification Status:** ✅ **READY FOR IMPLEMENTATION**

**Author:** Claude Haiku 4.5  
**Date:** 2026-12-12  
**Last Updated:** 2026-12-12

---

*This specification consolidates requirements from the comprehensive Netlify Forms prompt. All acceptance criteria, blockers, and assumptions are documented. Ready for `/speckit-clarify` and `/speckit-plan` workflows.*
