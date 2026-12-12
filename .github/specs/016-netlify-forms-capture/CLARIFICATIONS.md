# Specification 016: Clarifications — Ambiguities Resolved

**Epic:** #16 — Implement Netlify Forms for draft/waitlist/contact capture  
**Clarification Date:** 2026-12-12  
**Status:** ✅ **ALL AMBIGUITIES RESOLVED** — Ready for Implementation

---

## Overview

This document addresses all potential ambiguities and gaps identified in Specification 016. Each clarification is documented with rationale, impact, and decision.

**Result:** ✅ All ambiguities resolved. Specification is unambiguous and ready for implementation.

---

## 1. Form Architecture & Routing Clarifications

### Q1.1: "What happens if a user submits the draft-unlock form from / then navigates to /read-the-draft and submits again?"

**Question:** Are these treated as separate submissions or should duplicate prevention apply across pages?

**Clarification:**
- Each form submission to Netlify is independent
- Duplicate prevention applies WITHIN a single page session (pending state)
- **Different pages** can submit separate forms with different source-route metadata
- Netlify will receive both submissions with metadata indicating source (/ vs /read-the-draft)
- This is INTENTIONAL: tracking which page generated each enquiry is valuable

**Decision:** Treat each page's form submission as independent. No cross-page duplicate prevention.

**Impact:** 
- Low complexity (no session tracking needed)
- Accurate source-route attribution
- Potential for duplicate email submissions (acceptable—Netlify/manual handling)

**Reference:** spec.md FR5, plan.md T1.8–T1.12

---

### Q1.2: "Should the thank-you page be shared for all forms or separate pages per form?"

**Question:** One thank-you page with query params or separate pages?

**Clarification:**
- **One shared thank-you page:** `/thank-you` with query param `?source=draft|waitlist|contact`
- **Display different messages per source** using FORM_COPY.thankYou mapping
- **Shared layout & styling** but content varies by source

**Decision:** Shared page with source-based routing.

**Rationale:**
- Reduces page duplication
- Clearer URL structure (/thank-you is canonical)
- Easier to maintain common CTAs and branding
- Different copy per form maintains personalization

**Impact:**
- ThankYouPage.tsx checks `useSearchParams()` to get ?source
- FORM_COPY includes thankYou messages for each source
- Task T1.13 implements this logic

**Reference:** spec.md FR3, plan.md T1.13, tasks.md T1.13

---

### Q1.3: "What if the user closes the browser during form submission (pending state)?"

**Question:** How is state cleaned up if the browser closes mid-submission?

**Clarification:**
- **Browser close** triggers component unmount
- **useNetlifyForm hook** catches unmount in cleanup function
- **Cleanup aborts fetch** via AbortController
- **No data loss:** Netlify may or may not have received submission (network race condition)
- **Acceptable outcome:** User can resubmit on next session

**Decision:** Use AbortController in hook cleanup. Accept network race condition.

**Rationale:**
- Aligns with spec NFR2 (no browser persistence)
- Matches common form handling patterns
- Acceptable risk (resubmit on next visit)

**Impact:**
- T1.2 (useNetlifyForm) must implement AbortController
- Testing scenario (T2.3 E2E): simulate browser close, verify no hanging requests

**Reference:** spec.md NFR2, plan.md T1.2, tasks.md T1.2

---

## 2. Field Validation Clarifications

### Q2.1: "What is the exact email validation rule?"

**Question:** HTML5 input type="email" vs stricter RFC 5322?

**Clarification:**
- **Use HTML5 native validation:** `<input type="email" required>`
- **Netlify server-side also validates** (belt-and-suspenders approach)
- **Accepts common formats:** `user@example.com`, `user+tag@example.co.uk`, etc.
- **Rejects:** Clearly invalid formats (no @, no domain, etc.)
- **No RFC 5322 strictness** (too permissive, real-world emails often violate it)

**Decision:** HTML5 email validation + Netlify server validation.

**Rationale:**
- HTML5 catches obvious errors (user feedback immediate)
- Netlify catches edge cases (server-side safety)
- Balances UX (not too strict) with data quality (catches bad input)

**Impact:**
- T1.1 accepts any email that passes `<input type="email">.checkValidity()`
- T1.3 includes HTML5 validation message in FORM_COPY
- T1.8–T1.12 use native HTML validation, no custom regex

**Reference:** spec.md FR3, tasks.md T1.1, T1.3, T1.8–T1.12

---

### Q2.2: "Contact form: Is 'organisation' optional or required?"

**Question:** Spec says "optional" but how is it displayed to user?

**Clarification:**
- **Field is optional:** Not required to submit
- **Display:** Always shown in form (not hidden)
- **Input:** `<input type="text" name="organisation" />`
- **Validation:** No validation error if empty; accepted by Netlify
- **Enquiry routing:** Manual follow-up can note if organisation was/wasn't provided

**Decision:** Optional, always visible, no validation.

**Rationale:**
- Some enquiries are personal (no organisation affiliation)
- Others are business-related (organisation relevant)
- Always showing is non-pushy; user can skip
- Netlify stores value (or empty string) for each submission

**Impact:**
- T1.12 (ContactPage): organisation field has no `required` attribute
- T1.3 (FORM_COPY): no validation error for organisation
- Enquiry type dropdown is required (5 specific options)

**Reference:** spec.md FR3 contact schema, tasks.md T1.3, T1.12

---

### Q2.3: "Enquiry types: Are there any special handling rules per type?"

**Question:** Do different enquiry types trigger different workflows?

**Clarification:**
- **No special handling at form submission** (Phase 1 scope)
- **All types stored identically** in Netlify form submissions
- **Metadata includes enquiry-type field** for manual routing
- **Future routing** (Phase 2b, Epic #374) can use this metadata to route to appropriate handlers
- **For Phase 1:** Treat all enquiry types the same (capture and store)

**Decision:** Capture enquiry-type as metadata. No differentiated routing in Phase 1.

**Rationale:**
- Keeps Phase 1 simple (single submission path for all)
- Preserves data for future routing (enquiry-type stored)
- Allows manual routing in Phase 1 (until automation added in Phase 2b)

**Impact:**
- T1.3: Define ENQUIRY_TYPES enum (media, speaking, events, publisher, general)
- T1.12: ContactPage renders select dropdown with these options
- T2 (testing): No test cases for different routing per type (not in Phase 1 scope)

**Reference:** spec.md FR3 enquiry types, tasks.md T1.3, T1.12

---

## 3. Styling & Design Token Clarifications

### Q3.1: "Which design tokens should be used for form styling?"

**Question:** Spec says "design tokens only" but which tokens specifically?

**Clarification:**
- **Use tokens from Spec 010 design system:**
  - `--color-*` for text, borders, backgrounds
  - `--spacing-*` for padding, margin, gaps
  - `--border-*` for input borders
  - `--shadow-*` for elevation
  - `--font-size-*`, `--font-weight-*` for typography
  - `--radius-*` for border-radius (if available)
- **Not available:** Create suppression comment explaining why (rare)
- **Fallback:** Reference Spec 010 migration roadmap if token is missing

**Decision:** Use Spec 010 tokens exclusively. Add suppression if token missing.

**Rationale:**
- Spec 010 is complete (Phase 5 merged to main)
- Design system v2.0 provides all necessary tokens
- Consistency with Spec 004 (navigation)
- Enforces design system usage

**Impact:**
- T1.6 (styling): Reference Spec 010 design token list
- T1.6–T1.7: Review `_design-tokens.scss` before creating form-submission.css
- T2 (testing): Design token validation must pass

**Reference:** spec.md NFR4, plan.md T1.6–T1.7, Spec 010 (complete)

---

### Q3.2: "Light/dark theme: Which tokens change between themes?"

**Question:** How should form styling adapt to light/dark mode?

**Clarification:**
- **Design system (Spec 010) manages theme switching** via CSS custom properties
- **Form styling uses semantic token names** (not hardcoded values)
- **Example:**
  - Light mode: `--color-text-primary` = #1a1a1a (dark text on light bg)
  - Dark mode: `--color-text-primary` = #f0f0f0 (light text on dark bg)
- **Form colors automatically adjust** as theme changes (CSS cascade)
- **No special logic needed** in form component

**Decision:** Use semantic tokens. Browser CSS cascade handles theme switching.

**Rationale:**
- Aligns with Spec 010 theme infrastructure
- Reduces component complexity
- Automatically supports light/dark switching

**Impact:**
- T1.6: Use semantic token names (e.g., `--color-text-primary`)
- Form styles automatically adapt when user/OS switches theme
- No JavaScript needed for theme switching

**Reference:** spec.md NFR5 theme support, Spec 010 design system

---

## 4. Accessibility Clarifications

### Q4.1: "WCAG 2.2 AA vs AAA: Which is required?"

**Question:** Spec mentions both AA and AAA. Which is mandatory?

**Clarification:**
- **Minimum requirement: WCAG 2.2 AA**
- **Stretch goal: AAA** (if easy to achieve without trade-offs)
- **Specific AAA targets:**
  - Focus contrast 7:1 (vs AA's 6:1)
  - Color contrast 7:1 on success/error messages (vs AA's 4.5:1)
  - Reduced motion: Disable ALL animations if prefers-reduced-motion
- **If conflict between AA and AAA:** Choose AA (baseline compliance)

**Decision:** AA mandatory, AAA stretch goal.

**Rationale:**
- AA is industry standard
- AAA is aspirational but shouldn't block shipped features
- Easier to audit and maintain AA

**Impact:**
- T1.15 (accessibility audit): Run axe with AA ruleset
- Strive for AAA where achievable (focus contrast, animations)
- Document any AAA gaps as future work

**Reference:** spec.md NFR3, plan.md T1.15

---

### Q4.2: "Aria-live region: Which politeness level (polite vs assertive)?"

**Question:** aria-live region in FormSubmissionStatus should use polite or assertive?

**Clarification:**
- **Use `role="status"` (polite by default)**
- **Never use assertive** (too aggressive for user experience)
- **Announcements include:**
  - Pending: "Sending your request..."
  - Error: "Error: {specific message}"
  - Success: "{form-specific acknowledgement}"

**Decision:** role="status" (polite). Never assertive.

**Rationale:**
- Polite interrupts at screen reader pause (better UX)
- Assertive interrupts immediately (annoying)
- Status updates don't require urgency

**Impact:**
- T1.5 (FormSubmissionStatus): Use `role="status"`
- T1.5: Don't use `role="alert"` (assertive)
- T2.3 (E2E): Test screen reader receives announcements

**Reference:** spec.md FR4, tasks.md T1.5

---

## 5. Honeypot Protection Clarifications

### Q5.1: "Honeypot: How is it hidden from keyboard navigation?"

**Question:** Spec says "hidden from humans, keyboard navigation" but how?

**Clarification:**
- **HTML attributes:**
  - `<input type="text" name="netlify-honeypot" />`
  - Add CSS to hide: `display: none` or `visibility: hidden`
  - Add `aria-hidden="true"` (redundant but explicit)
- **Why hidden from keyboard:**
  - `display: none` or `visibility: hidden` removes from tab order
  - Screen reader ignores (aria-hidden)
  - Visible users never see it (CSS display: none)
- **Netlify behavior:**
  - If field is filled, Netlify rejects silently (no error returned)
  - Treated as spam (no noise to real users)

**Decision:** Use CSS display: none. Add aria-hidden="true".

**Rationale:**
- Simple and effective
- No JavaScript needed
- Automatic hiding (no manual tab index manipulation)
- Netlify recognizes and handles silently

**Impact:**
- T1.4 (NetlifyFormFields): Render hidden input with display: none
- T1.6 (styling): Add CSS rule for honeypot visibility
- T2.3 (E2E): Test honeypot rejection (fill field, verify silent rejection)

**Reference:** spec.md FR6, tasks.md T1.4, T1.6

---

### Q5.2: "Honeypot: What if Netlify doesn't recognize it?"

**Question:** How do we verify honeypot is working?

**Clarification:**
- **Verification in T1.21 (Netlify config validation):**
  - Deploy to Netlify
  - Submit form with honeypot filled
  - Check Netlify dashboard: submission should NOT appear
  - Also try without honeypot: submission should appear
- **Failure mode:** If honeypot-filled submission appears in Netlify:
  - Netlify may require explicit configuration (unlikely, but possible)
  - Consult Netlify docs: https://docs.netlify.com/forms/setup/#honeypot
  - May need custom middleware or settings

**Decision:** Test in T1.21. Escalate if honeypot doesn't work as expected.

**Rationale:**
- Honeypot is Netlify native (not custom code)
- If not working, it's a Netlify configuration issue (outside Phase 1 scope)
- T1.21 catches this early (pre-deployment)

**Impact:**
- T1.21: Include honeypot testing in Netlify form detection
- If honeypot fails: Escalate before shipping to production

**Reference:** spec.md FR6, plan.md T1.21

---

## 6. Performance & Network Clarifications

### Q6.1: "Form submission timeout: What is the user experience if timeout occurs?"

**Question:** Spec says 3s timeout. What do users see when this happens?

**Clarification:**
- **Flow:**
  1. User clicks submit
  2. Form enters pending state (button disabled, aria-busy=true)
  3. Fetch request sent with 3s timeout
  4. After 3s, fetch times out (AbortError)
  5. Hook catches error, displays error message via FormSubmissionStatus
  6. Error message: "Request timed out. Please check your connection and try again."
  7. User can click retry button to resubmit
- **No silent failure:** Error is always displayed to user

**Decision:** Show timeout error. Enable retry.

**Rationale:**
- 3s is reasonable for typical networks
- Timeout likely indicates network issue (not app bug)
- Showing error + retry is better than hanging form
- User controls retry (no auto-retry)

**Impact:**
- T1.1 (transport): Add timeout to fetch (3000ms)
- T1.3 (config): Include timeout error message in FORM_COPY
- T1.5 (component): Display error message on timeout
- T2.1 (testing): Test timeout scenario

**Reference:** spec.md NFR1, tasks.md T1.1, T1.3, T1.5

---

### Q6.2: "Should we log network errors for debugging?"

**Question:** Spec says "no personal-data logging" but can we log errors?

**Clarification:**
- **Allowed:** Log error messages (not user input)
  - "POST to / failed: 503 Service Unavailable"
  - "Fetch timeout after 3s"
  - "Response is not valid JSON"
- **Not allowed:** Log personal data
  - Never log form field values (email, name, message)
  - Never log full response body (might contain echoed input)
  - Never log to localStorage or sessionStorage
- **Where to log:** Browser console (console.error) during development. Netlify logs via error monitoring in production (error message only, no PII).

**Decision:** Log error messages (no PII). Never log form data.

**Rationale:**
- Error logging helps debugging
- Prevents personal data exposure
- Aligns with spec NFR2 (no PII logging)

**Impact:**
- T1.1 (transport): Add console.error for network errors (message only)
- T1.1: Never console.log(formData) or response body
- T2 (testing): Verify no PII in console logs

**Reference:** spec.md NFR2, tasks.md T1.1

---

## 7. Epic Integration Clarifications

### Q7.1: "How does Spec 016 integrate with Epic #374 (Reader Access)?"

**Question:** What dependencies exist between Spec 016 and Epic #374?

**Clarification:**
- **Spec 016 (Phase 1):** Capture form submissions to Netlify (this spec)
- **Epic #374 (Phase 2):** Verify email addresses, grant reader access, send newsletters
- **Integration points:**
  - Spec 016 captures email
  - Epic #374 verifies email (email link with confirmation token)
  - Epic #374 grants access to reader-only content
  - No auto-enrolment (separate from reader verification)
- **Phase 1 scope:** Capture only. Don't grant access.
- **Phase 2 scope:** Verification + access + newsletters

**Decision:** Spec 016 is independent. Epic #374 consumes Spec 016 output.

**Rationale:**
- Keeps Spec 016 focused (capture only)
- Allows phased delivery (forms first, verification later)
- Clear handoff point (Netlify form submissions → Epic #374 processing)

**Impact:**
- T1.8–T1.12: Don't grant access on submit. Redirect to thank-you.
- Phase 2: Epic #374 reads Netlify submissions and verifies emails
- No cross-epic coupling in Phase 1

**Reference:** spec.md constraints, plan.md next steps

---

### Q7.2: "Can users request the manuscript multiple times?"

**Question:** If user requests manuscript access twice, what happens?

**Clarification:**
- **Phase 1 (Spec 016):** No duplicate prevention across sessions
  - User can submit form from /
  - User can submit same email from /read-the-draft later
  - Both submissions sent to Netlify with different source-route
  - Acceptable (manual deduping in Phase 1, automated in #374)
- **Future (Epic #374):** De-duplication and automation
  - Verify email once
  - Track verified users
  - Prevent re-sending verification emails
  - Automate access granting

**Decision:** Accept duplicates in Phase 1. Manual handling.

**Rationale:**
- Keeps Phase 1 simple
- Phase 2 handles automation
- Duplicate submissions are rare in practice
- Netlify stores all submissions (audit trail)

**Impact:**
- T1.1–T1.12: No duplicate prevention across pages/sessions
- Phase 2 (Epic #374): Implement deduplication
- Netlify data is audit trail

**Reference:** spec.md scope, plan.md Epic #374 integration

---

## 8. Deployment & Monitoring Clarifications

### Q8.1: "What happens if Netlify form submissions fail silently on their end?"

**Question:** Netlify API might silently drop submissions. How do we detect this?

**Clarification:**
- **Detection method:**
  - Monitor Netlify dashboard (submissions count per day)
  - Set up Netlify form submission notifications (email/webhook)
  - Track form submission rate (compare Phase 0 Typeform vs Phase 1 Netlify)
  - Alert if submission rate suddenly drops
- **What we can't do (Phase 1):**
  - No guaranteed delivery (HTTP POST is best-effort)
  - No retry mechanism if Netlify silently drops
  - No local queue if offline (spec says no localStorage)
- **Acceptable risk:** Rare and easily detectable (monitor Phase 2b task)

**Decision:** Monitor dashboard. Alerting is Phase 2b work.

**Rationale:**
- Aligns with spec (no browser persistence)
- Keeps Phase 1 simple
- Phase 2b can add better monitoring

**Impact:**
- T2.5 (monitoring): Set up dashboard alerts + notifications
- T2.8 (post-launch): Monitor 24+ hours for unusual patterns
- Operational task (not code change)

**Reference:** spec.md NFR2, plan.md T2.5, T2.8

---

### Q8.2: "How should we handle the pre-existing CI configuration issue?"

**Question:** "Validate configs" check keeps failing. Is this blocking?

**Clarification:**
- **Finding:** "Validate configs" is a CI check looking for test file `scripts/agents/__tests__/label-contracts.test.js`
- **Impact:** Pre-existing issue (not related to Spec 016 work)
- **Blocking status:** NO—this is an infrastructure issue, not code issue
- **Resolution:** File a separate issue to fix this check (out of scope for Spec 016)
- **Phase 1:** Proceed despite this failure (all spec files pass validation)

**Decision:** Ignore this check. File separate GitHub issue for CI infrastructure team.

**Rationale:**
- Not related to Spec 016
- Spec 016 artifacts are valid (validation checklist confirms)
- CI infrastructure fix is separate work

**Impact:**
- Spec 016 can ship despite this check
- Phase 1 implementation not blocked
- Separate issue filed for CI team

**Reference:** Validation checklist (pre-existing issue documented)

---

## 9. Summary of Clarifications

| Area | Clarification | Decision | Impact |
|------|----------------|----------|---------|
| **Form routing** | Submit same email from different pages | Treat independently | Multiple submissions possible |
| **Thank-you page** | Shared page or separate | Shared with query params | One page, source-based content |
| **Email validation** | HTML5 or RFC 5322 | HTML5 + Netlify server | Good UX + data quality |
| **Organisation field** | Optional vs required | Optional, always visible | User choice |
| **Enquiry types** | Routing per type | No routing Phase 1 | Stored for Phase 2 routing |
| **Design tokens** | Which tokens to use | Spec 010 tokens | Consistency with design system |
| **Accessibility** | AA vs AAA | AA mandatory, AAA stretch | Baseline compliance |
| **Honeypot** | Hidden from keyboard | CSS display: none | Automatic hiding |
| **Timeout** | User experience | Show error, enable retry | No silent failures |
| **Logging** | Error messages | Log errors, not PII | Debugging without exposure |
| **Epic #374** | Integration points | Spec 016 captures, #374 verifies | Clear handoff |
| **Duplicates** | Multiple submissions | Accept, manual handling Phase 1 | Dedup in Phase 2 |
| **Monitoring** | Silent failures | Monitor dashboard | Phase 2b alerting |
| **CI config** | Pre-existing issue | Ignore, file separate issue | Spec 016 not blocked |

---

## 10. Validation & Sign-Off

**All Clarifications Reviewed:**
- ✅ Form architecture clear
- ✅ Field validation rules specific
- ✅ Styling approach defined
- ✅ Accessibility levels set
- ✅ Security & privacy approach confirmed
- ✅ Performance expectations realistic
- ✅ Epic integration understood
- ✅ Deployment path clear

**Recommendation:** ✅ **ALL AMBIGUITIES RESOLVED**

Specification 016 is now **unambiguous** and ready for implementation. All clarifications documented and decisions ratified.

---

**Clarifications Complete:** 2026-12-12  
**Status:** ✅ All 14 clarifications addressed  
**Next Step:** Begin Phase 1, Milestone 1.1 (Days 1–3)

---

*This clarification document ensures all stakeholders have a shared understanding of Specification 016. No questions remain before implementation begins.*
