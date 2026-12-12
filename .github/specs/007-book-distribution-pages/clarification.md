# Specification 007 Clarification — Book Distribution Pages

**Status:** 🔄 Clarification Phase (In Progress)  
**Version:** 1.0.0  
**Last Updated:** 2026-12-12  
**Branch:** feat/spec-007-book-distribution-pages

---

## Overview

This document resolves ambiguities and gaps identified in the Spec 007 specification after the locked decisions phase. All items below are addressed and confirmed before moving to Planning Phase.

---

## Clarification Items (Resolved)

### C1: Form Architecture — Resolved ✅

**Ambiguity:** Are the three forms (POD, PDF, Mailing List) three separate Netlify Forms, or one conditional form with branching logic?

**Decision:** ✅ **Three separate Netlify Forms**
- Each channel has its own form submission handler
- Cleaner separation of concerns
- Each form validates only relevant fields
- Easier to track metrics per channel in Netlify Analytics
- Mailing list form is simplest (email only); POD is most complex (address + quantity)

**Implementation:** Each channel card includes its own form in the React component tree, triggering a specific Netlify Form submission.

---

### C2: PDF Delivery Mechanism — Resolved ✅

**Ambiguity:** "Email link or direct download trigger" — which approach? Can a user download immediately, or must they verify email first?

**Decision:** ✅ **Email delivery with verified link**
- User submits PDF form with email
- Form submission triggers Netlify Function
- Function generates a secure, time-limited download link (24-hour expiry)
- Link is emailed to user's address
- User clicks link to download (no additional authentication needed)
- Prevents unauthorized mass downloads
- Aligns with Spec 002 (Media Library) security model

**Security:** PDF stored in Netlify Blobs or secure CDN; link contains a signed token (JWT or similar) to prevent URL guessing.

---

### C3: Affiliate Links Implementation — Resolved ✅

**Ambiguity:** Are affiliate links hardcoded URLs, or fetched from a data source? How are click metrics tracked?

**Decision:** ✅ **Hardcoded in component configuration**
- Affiliate links (Amazon, B&N, Goodreads) are stored in a simple configuration object
- URLs are static; no API fetch needed (simpler, faster)
- UTM parameters added to track source (`utm_source=thisonetimeonacid&utm_medium=distribution&utm_campaign=book`)
- Click tracking via analytics event (GA4 or similar)
- No server-side redirect needed; direct external links

**Configuration:** Stored in `src/data/affiliateLinks.ts` or similar; easy to update without code changes.

---

### C4: Pricing Display — Resolved ✅

**Ambiguity:** Where do prices come from? Hardcoded, API, or database?

**Decision:** ✅ **Hardcoded with editorial override capability**
- Base prices hardcoded in configuration (e.g., Print: $24.99, PDF: $12.99, etc.)
- Prices updated manually in code when changed (infrequent)
- No real-time price fetching from external vendor APIs
- If external vendor prices need sync in future, add data source then
- For now: configuration simplicity > real-time accuracy

**Configuration:** Stored alongside affiliate links in `src/data/distributionChannels.ts` or similar.

---

### C5: Book Cover Image Fallback — Resolved ✅

**Ambiguity:** Spec 002 (Media Library) is optional. What if book cover isn't available?

**Decision:** ✅ **Use placeholder image with graceful degradation**
- Primary: Fetch book cover from Spec 002 Media Library (when available)
- Fallback: Use a styled placeholder SVG or color block with book icon
- No broken images or missing assets in UI
- Text always present alongside image

**Implementation:** React component checks for image URL; renders placeholder if not available. Spec 002 integration is non-blocking.

---

### C6: React Component Pattern — Resolved ✅

**Ambiguity:** "Single-page app pattern (not SSG/SSR initially)" — client-side rendering only? Or partial server components?

**Decision:** ✅ **Client-side React component with server-side data loading**
- Page is a React component rendered on client
- Book data (title, description, price, cover) loaded server-side or via API
- Forms are client-side React components (no SSR needed)
- CSS tokens available to both server and client
- Future optimization: Can convert to SSG if data doesn't change frequently

**Architecture:** Standard React SPA pattern; no Next.js App Router or server components initially. Vite + React.

---

### C7: Spec 016 (Netlify Forms) Status — Resolved ✅

**Ambiguity:** Is Spec 016 already implemented and ready for integration, or is this dependent on its completion?

**Decision:** ✅ **Spec 016 is not a blocking dependency**
- Spec 007 (this spec) can proceed in parallel with Spec 016 development
- Both specs reference each other but don't block each other
- Form configuration details (field names, submission endpoints) will be finalized when Spec 016 is ready
- Placeholder form submissions can be tested locally before Spec 016 integration

**Timeline:** Spec 007 planning and implementation can start while Spec 016 is in progress.

---

### C8: Email Verification Flow (Mailing List) — Resolved ✅

**Ambiguity:** What's the email verification flow? Single opt-in or double opt-in?

**Decision:** ✅ **Double opt-in with confirmation email**
- User submits email to mailing list form
- Form submission triggers Netlify Function
- Function sends confirmation email with single-click verification link
- User clicks link to confirm subscription
- Only confirmed emails added to mailing list (CRM or email service provider)
- Complies with GDPR and best practices for list hygiene

**Integration:** Mailing list integration via Netlify Forms webhook → email service (Mailchimp, ConvertKit, or similar).

---

### C9: Post-Submission Behavior — Resolved ✅

**Ambiguity:** After form submission, should there be a redirect, modal, or inline confirmation message?

**Decision:** ✅ **Inline success message with form reset**
- After successful form submission:
  1. Form fields clear/reset
  2. Success message displays inline (green banner, 5-second timeout)
  3. No page redirect (stays on `/distribution`)
  4. No modal overlay (maintains context)
  5. User can submit another form or navigate away
- POD orders: After success, prominent CTA to visit external vendor
- PDF orders: After success, message: "Check your email for download link"
- Mailing list: After success, message: "Check your email to confirm subscription"

**UX Rationale:** Inline feedback is non-disruptive; user can browse other channels without leaving page.

---

### C10: Mobile UX for External Links (Affiliate & POD) — Resolved ✅

**Ambiguity:** How should mobile UX be handled for external redirects?

**Decision:** ✅ **Consistent experience; external links open in new tab (mobile & desktop)**
- Affiliate links: Open in new tab (`target="_blank" rel="noopener noreferrer"`)
- POD form submission: After success, prominent CTA to vendor site (opens new tab)
- Preserves user's ability to stay on distribution page
- No special mobile handling needed; works consistently

**Mobile Testing:** Test on iOS Safari, Android Chrome, and native apps where applicable.

---

## Summary of Clarifications

| Item | Ambiguity | Decision | Impact |
|------|-----------|----------|--------|
| **C1** | Form architecture | 3 separate Netlify Forms | Cleaner submission flow |
| **C2** | PDF delivery | Email with time-limited link | Secure & user-friendly |
| **C3** | Affiliate links | Hardcoded + UTM tracking | Simple, trackable |
| **C4** | Pricing | Hardcoded in config | Easy editorial control |
| **C5** | Image fallback | Placeholder + text | Graceful degradation |
| **C6** | React pattern | Client-side SPA | Standard pattern, future-proof |
| **C7** | Spec 016 status | Non-blocking dependency | Can proceed in parallel |
| **C8** | Email verification | Double opt-in flow | GDPR-compliant |
| **C9** | Post-submission UX | Inline message, no redirect | Non-disruptive feedback |
| **C10** | Mobile external links | New tab on all devices | Consistent experience |

---

## Technical Clarifications (Additional)

### Authentication & Authorization

- **No authentication required** to view `/distribution` page
- Forms can be submitted by any visitor (no login needed)
- POD orders routed to external vendor (they handle authentication)
- PDF verification link contains token; no user login required

### Analytics & Tracking

- **Page view:** Google Analytics or similar on page load
- **Form submission:** Event tracking per form type (POD, PDF, Mailing List)
- **External redirects:** UTM parameters on affiliate links; Netlify Analytics on form success rates
- **Performance:** Core Web Vitals tracked via Google Analytics or similar

### Internationalization (i18n)

- **Not in scope for Spec 007 Phase 1**
- All content in English initially
- Future: Plan i18n separately if needed

### A/B Testing

- **Not in scope for Spec 007 Phase 1**
- Future: Can A/B test channel order, messaging, pricing display

---

## Next Steps

1. ✅ **Clarification phase complete** (all 10 items resolved)
2. 🔄 **Planning Phase** (`/speckit-plan`) — Dec 14–15
   - Create implementation timeline
   - Identify technical approach (component architecture, state management)
   - Define testing strategy
3. 🔄 **Task Breakdown** (`/speckit-tasks`) — Dec 15–16
   - Decompose into actionable tasks
   - Estimate effort per task
4. 🔄 **Implementation ready** (Dec 17+)

---

## Sign-Off

**Specification + Clarifications APPROVED** ✅

- **Owner:** Ash Shaw (ashley@lightspeedwp.agency)
- **Date:** Dec 12, 2026
- **Status:** Ready for Planning Phase

---

**Maintained by:** Ash Shaw  
**Branch:** feat/spec-007-book-distribution-pages  
**Version:** 1.0.0
