# Specification 016: Tasks — Netlify Forms Capture Implementation

**Epic:** #16 — Implement Netlify Forms for draft/waitlist/contact capture  
**Branch:** `feat/netlify-forms-capture`  
**Total Tasks:** 41 (Phase 1: 28, Phase 2: 13)  
**Status:** 📋 Ready for Implementation

---

## Phase 1: Implementation & Core Functionality (Weeks 1–3)

### Module 1: Shared Transport & State Management

**Goal:** Build reusable form submission infrastructure

#### T1.1 — Create netlifyForms.ts utility
- [ ] Create `src/app/utils/netlifyForms.ts`
- [ ] Implement FormData synchronous capture
- [ ] Implement URLSearchParams encoding (UTF-8, multiline preserved)
- [ ] Implement fetch POST to same-origin "/" with application/x-www-form-urlencoded
- [ ] Handle fetch failures gracefully (network errors, non-JSON response)
- [ ] Add error handling for HTTP error codes
- [ ] Verify no personal-data logging
- [ ] Verify no browser persistence (localStorage/sessionStorage)
- [ ] Add inline unit tests or placeholder comments for test file

**Definition of Done:**
- [ ] Exports `submitNetlifyForm(formElement, formName)` function
- [ ] Handles all payload edge cases (Unicode, plus-addresses, ampersands, multiline)
- [ ] Returns `{ success: boolean, error?: string }` on completion
- [ ] Never disables form controls (caller guards with pending state)

#### T1.2 — Create useNetlifyForm.ts hook
- [ ] Create `src/app/hooks/useNetlifyForm.ts`
- [ ] Implement state machine: idle → pending → success/error
- [ ] Implement pending state to prevent duplicate submissions
- [ ] Implement failure behavior: retain field values, announce error
- [ ] Implement success behavior: callback fires once only
- [ ] Implement explicit retry (user click, not auto-retry)
- [ ] Handle component unmount (cancellation safety)
- [ ] Add validation integration with native HTML validation
- [ ] Implement aria-busy rendering during submission
- [ ] Add inline unit tests or placeholder comments

**Definition of Done:**
- [ ] Exports `useNetlifyForm(formName, onSuccess?, onError?)` hook
- [ ] Returns `{ state: 'idle'|'pending'|'success'|'error', error?: string, submit: () => Promise<void>, reset: () => void }`
- [ ] Prevents rapid duplicate submissions
- [ ] Calls `submitNetlifyForm()` from netlifyForms.ts
- [ ] Safe cleanup on unmount

---

### Module 2: Form Data & Configuration

**Goal:** Centralize form contracts, copy, and options

#### T1.3 — Create book-forms.ts data file
- [ ] Create `src/app/data/mock/ui/book-forms.ts`
- [ ] Define ENQUIRY_TYPES enum (media, speaking, events, publisher, general)
- [ ] Define FORM_COPY constants for all three forms:
  - draft: heading, button text, pending message, error message
  - waitlist: heading, button text, pending message, acknowledgement message, error message
  - contact: heading, button text, pending message, thank-you message, error message
- [ ] Define success destinations (thank-you page routes)
- [ ] Include validation messages
- [ ] Export form contracts (field names, types, validation rules)
- [ ] Include organization field documentation (optional on contact form)

**Definition of Done:**
- [ ] All three forms defined with complete copy (approved 11 Nov 2026)
- [ ] Enquiry types documented and exported
- [ ] Form destinations mapped to routes
- [ ] Validation messages included
- [ ] No hardcoded copy in components (all from this file)

---

### Module 3: Components & Rendering

**Goal:** Build form UI components with accessibility

#### T1.4 — Create NetlifyFormFields.tsx component
- [ ] Create `src/app/components/common/NetlifyFormFields.tsx`
- [ ] Implement hidden form declarations (outside React mount concept, documented)
- [ ] Add hidden fields for each form:
  - form-name (value: draft-unlock, waitlist, or contact)
  - source-route (value: /, /read-the-draft, /read-the-book, /waitlist, or /contact)
  - netlify-honeypot (name="netlify-honeypot", hidden)
- [ ] Export honeypot field component for reuse
- [ ] Add comments explaining Netlify form detection requirement
- [ ] Document hidden field purpose (detection, metadata capture)

**Definition of Done:**
- [ ] Component accepts formName prop
- [ ] Returns JSX with three hidden input fields
- [ ] netlify-honeypot field has correct name attribute
- [ ] Can be dropped into any form without side effects

#### T1.5 — Create FormSubmissionStatus.tsx component
- [ ] Create `src/app/components/common/FormSubmissionStatus.tsx`
- [ ] Implement loading state with aria-busy="true"
- [ ] Implement error state with accessible error display (non-color-only)
- [ ] Implement success state with truthful acknowledgement
- [ ] Add aria-live region for screen reader announcements
- [ ] Implement focus management on state change
- [ ] Add support for different message text per form type
- [ ] Implement retry button for error state
- [ ] Style with design tokens (no hardcoded colors)

**Definition of Done:**
- [ ] Accepts `state`, `error`, and `message` props
- [ ] Renders aria-live region for announcements
- [ ] Updates aria-busy attribute appropriately
- [ ] Error messages are always visible (not color-only)
- [ ] Focus moves to feedback element on state change

---

### Module 4: Styling & Design

**Goal:** Implement accessible, responsive form styling

#### T1.6 — Create form-submission.css styling
- [ ] Create `src/styles/blocks/form-submission.css`
- [ ] Implement BEM naming convention (`.form-submission__*`, `.form-submission--state-*`)
- [ ] Use only design tokens (--color-*, --spacing-*, --border-*, --shadow-*, etc.)
- [ ] Implement loading state styles (spinner or loading indicator)
- [ ] Implement error state styles (icon + text, non-color-only)
- [ ] Implement success state styles (truthful, no celebration)
- [ ] Add responsive breakpoints (320px, 768px, 1024px, 1366px)
- [ ] Add light/dark theme support
- [ ] Add reduced-motion support (no animations if prefers-reduced-motion)
- [ ] Minimum touch target: 44×44px
- [ ] Focus indicator: 6:1 contrast minimum

**Definition of Done:**
- [ ] No hardcoded colors (all tokens)
- [ ] Responsive tested at 4 breakpoints
- [ ] Light/dark theme rendering works
- [ ] Reduced motion respected
- [ ] All states visually distinct without color alone

#### T1.7 — Update global stylesheet
- [ ] Update `src/styles/globals.scss` or main stylesheet
- [ ] Add @import for `form-submission.css`
- [ ] Verify form-submission.css loads after design tokens
- [ ] Verify no style conflicts with existing components

**Definition of Done:**
- [ ] form-submission.css included in build
- [ ] No CSS conflicts detected in tests

---

### Module 5: Page Components — Form Integration

**Goal:** Add Netlify forms to five capture routes

#### T1.8 — Update BookHomePage.tsx
- [ ] Update `src/app/components/pages/book-site/BookHomePage.tsx`
- [ ] Add `useNetlifyForm` hook with formName="draft-unlock"
- [ ] Add NetlifyFormFields component with source-route="/"
- [ ] Add FormSubmissionStatus component for feedback
- [ ] Remove navigation-only handler
- [ ] Remove special-email bypass logic
- [ ] Add pending/error accessible feedback
- [ ] Duplicate protection via pending state (disable submit button)
- [ ] Retain email on failure
- [ ] Navigate only after accepted response (success callback)
- [ ] Preserve hero layout, images, unrelated CTAs
- [ ] Centralize copy from book-forms.ts

**Definition of Done:**
- [ ] Form submits to Netlify draft-unlock
- [ ] Email field required and validated
- [ ] Navigates to /thank-you on success
- [ ] Retains email on error
- [ ] Accessible feedback provided
- [ ] No special-email bypass

#### T1.9 — Update ReadDraftPage.tsx
- [ ] Update `src/app/components/pages/book-site/ReadDraftPage.tsx`
- [ ] Add `useNetlifyForm` hook with formName="draft-unlock"
- [ ] Add NetlifyFormFields component with source-route="/read-the-draft"
- [ ] Add FormSubmissionStatus component
- [ ] Remove special-email bypass
- [ ] Preserve /read-the-draft alias and pathname
- [ ] Same implementation as BookHomePage
- [ ] Preserve page layout and unrelated CTAs

**Definition of Done:**
- [ ] Form submits to Netlify draft-unlock
- [ ] source-route metadata: /read-the-draft
- [ ] Email field required and validated
- [ ] Navigates to /thank-you on success

#### T1.10 — Update ReadBookPage.tsx
- [ ] Update `src/app/components/pages/book-site/ReadBookPage.tsx` (if separate)
- [ ] Add `useNetlifyForm` hook with formName="draft-unlock"
- [ ] Add NetlifyFormFields component with source-route="/read-the-book"
- [ ] Add FormSubmissionStatus component
- [ ] Preserve /read-the-book alias and pathname
- [ ] Same implementation as ReadDraftPage

**Definition of Done:**
- [ ] Form submits to Netlify draft-unlock
- [ ] source-route metadata: /read-the-book
- [ ] Email field required and validated

#### T1.11 — Update WaitlistPage.tsx
- [ ] Update `src/app/components/pages/book-site/WaitlistPage.tsx`
- [ ] Add `useNetlifyForm` hook with formName="waitlist"
- [ ] Add NetlifyFormFields component with source-route="/waitlist"
- [ ] Add FormSubmissionStatus component
- [ ] Remove mock handler
- [ ] Required email field
- [ ] Distinguish unverified acknowledgement from evidenced receipt
- [ ] Failure retains email, explicit retry only
- [ ] No success styling, confetti, or celebratory wording
- [ ] Truthful neutral acknowledgement: "Waitlist registration not confirmed"
- [ ] Preserve mobile/theme rendering
- [ ] Preserve reduced-motion support

**Definition of Done:**
- [ ] Form submits to Netlify waitlist
- [ ] Email field required and validated
- [ ] Displays truthful acknowledgement copy
- [ ] No celebration styling or animations
- [ ] Email retained on failure

#### T1.12 — Update ContactPage.tsx
- [ ] Update `src/app/components/pages/book-site/ContactPage.tsx`
- [ ] Add `useNetlifyForm` hook with formName="contact"
- [ ] Add NetlifyFormFields component with source-route="/contact"
- [ ] Add FormSubmissionStatus component
- [ ] Replace inline-only capture with Netlify submission
- [ ] Required fields: name, email, enquiry-type, message
- [ ] Optional field: organisation
- [ ] Enquiry-type select: media, speaking, events, publisher, general
- [ ] All fields with label associations and IDs
- [ ] Autocomplete hints (email, name)
- [ ] Pending duplicate guard
- [ ] Failure retains all field values
- [ ] Success navigates to dedicated contact thank-you
- [ ] Preserve About contact section visibility
- [ ] Remove alert component; use accessible feedback

**Definition of Done:**
- [ ] Form submits to Netlify contact
- [ ] All 5 required + 1 optional fields captured
- [ ] Enquiry types correct enum
- [ ] Navigates to /contact/thank-you on success
- [ ] All fields retained on failure

---

### Module 6: Configuration & Routing

**Goal:** Set up Netlify and routing infrastructure

#### T1.13 — Verify routes.ts
- [ ] Update `src/app/routes.ts`
- [ ] Verify existing route aliases preserved (/read-the-draft, /read-the-book)
- [ ] Confirm /read-the-draft and /read-the-book both use draft-unlock capture
- [ ] Add /contact thank-you route mapping (if not present)
- [ ] Verify SPA fallback routing preserved (no forced catch-all)
- [ ] Document source-route values for each form

**Definition of Done:**
- [ ] All five routes properly mapped
- [ ] Aliases preserved
- [ ] SPA fallback working

#### T1.14 — Update public/index.html
- [ ] Update `public/index.html`
- [ ] Add three hidden Netlify form declarations OUTSIDE React mount (#root)
- [ ] **draft-unlock form:**
  ```html
  <form name="draft-unlock" method="POST" data-netlify="true" netlify-honeypot="bot-field" style="display:none;">
    <input type="email" name="email" />
    <input type="hidden" name="source-route" value="/" />
    <input type="hidden" name="netlify-honeypot" />
  </form>
  ```
- [ ] **waitlist form:**
  ```html
  <form name="waitlist" method="POST" data-netlify="true" netlify-honeypot="bot-field" style="display:none;">
    <input type="email" name="email" />
    <input type="hidden" name="source-route" value="/waitlist" />
    <input type="hidden" name="netlify-honeypot" />
  </form>
  ```
- [ ] **contact form:**
  ```html
  <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" style="display:none;">
    <input type="text" name="name" />
    <input type="email" name="email" />
    <input type="text" name="organisation" />
    <select name="enquiry-type">
      <option value="media">Media</option>
      <option value="speaking">Speaking</option>
      <option value="events">Events</option>
      <option value="publisher">Publisher</option>
      <option value="general">General</option>
    </select>
    <textarea name="message"></textarea>
    <input type="hidden" name="source-route" value="/contact" />
    <input type="hidden" name="netlify-honeypot" />
  </form>
  ```
- [ ] Verify all form names match runtime form identities
- [ ] Verify all fields present and correctly named

**Definition of Done:**
- [ ] Three forms declared outside React mount
- [ ] All fields match runtime submission schema
- [ ] Form names: draft-unlock, waitlist, contact
- [ ] Hidden fields present and correctly named

#### T1.15 — Verify public/_redirects
- [ ] Review `public/_redirects` file
- [ ] Verify regular extensionless format
- [ ] Verify SPA fallback present (usually `/* /index.html 200`)
- [ ] Verify specific redirects preserved (not overwritten)
- [ ] Verify real assets/static files NOT caught by fallback
- [ ] Do NOT use forced catch-all override

**Definition of Done:**
- [ ] SPA fallback working
- [ ] Specific redirects preserved
- [ ] No unintended catches

#### T1.16 — Verify netlify.toml
- [ ] Review or create `netlify.toml`
- [ ] Verify build command correct (npm run build or equiv.)
- [ ] Verify publish directory correct (dist or equiv.)
- [ ] Document Node.js version
- [ ] Document package manager (npm vs pnpm)
- [ ] Verify SPA fallback configured (redirects handling)
- [ ] Note form detection must be enabled before deployment
- [ ] No incidental wholesale migration of config

**Definition of Done:**
- [ ] Build command verified
- [ ] Publish directory verified
- [ ] Node version documented
- [ ] Form detection noted in comments

#### T1.17 — Verify design tokens in _design-tokens.scss
- [ ] Update `src/styles/_design-tokens.scss` or equivalent
- [ ] Confirm all form-submission.css tokens defined:
  - --color-* (error, success, text, background)
  - --spacing-* (padding, margin, gap)
  - --border-* (radius, width, color)
  - --shadow-* (focus, hover)
  - --z-index-* (modal, overlay)
  - --transition-* (duration, easing)
  - --easing-* (ease-in-out, etc.)
- [ ] No hardcoded colors in form submission styles
- [ ] Add any missing tokens for form-specific needs

**Definition of Done:**
- [ ] All tokens used in form-submission.css are defined
- [ ] No hardcoded values
- [ ] Light/dark theme tokens present

---

## Phase 2: Testing, Documentation & Deployment (Weeks 4–5)

### Module 7: Testing

**Goal:** Comprehensive test coverage (80%+ target)

#### T2.1 — Create netlifyForms.test.ts
- [ ] Create `tests/netlify-forms.test.ts`
- [ ] **Encoding Tests:**
  - [ ] Unicode characters preserved
  - [ ] Plus-addresses (a+b@example.com) preserved
  - [ ] Ampersands (&) preserved
  - [ ] Multiline text (newlines) preserved
  - [ ] Empty optional fields (organisation) preserved
- [ ] **Transport Tests:**
  - [ ] FormData collected synchronously
  - [ ] URLSearchParams serialization correct
  - [ ] POST to "/" with correct Content-Type
  - [ ] Form element passed to function
- [ ] **Failure Mode Tests:**
  - [ ] Network errors handled (fetch failures)
  - [ ] Non-JSON response handled
  - [ ] Missing Content-Type handled
  - [ ] HTTP error codes (4xx, 5xx) handled
- [ ] **State Tests:**
  - [ ] idle → pending → success cycle
  - [ ] pending → error → retry cycle
  - [ ] Success callback fires once only
  - [ ] Error state allows retry
- [ ] **Deduplication Tests:**
  - [ ] Rapid submissions blocked during pending
  - [ ] Only first submission processed
  - [ ] Second submission rejected or queued
- [ ] **Unmount/Cleanup Tests:**
  - [ ] In-flight request handled on unmount
  - [ ] No memory leaks

**Definition of Done:**
- [ ] All test cases passing
- [ ] 80%+ coverage for netlifyForms.ts
- [ ] Edge cases covered (Unicode, multiline, special chars)

#### T2.2 — Create book-site-forms.test.tsx
- [ ] Create `tests/book-site-forms.test.tsx`
- [ ] **Route Tests (all five routes):**
  - [ ] / (homepage draft-unlock)
  - [ ] /read-the-draft
  - [ ] /read-the-book
  - [ ] /waitlist
  - [ ] /contact
- [ ] **Form Identity Tests (three forms):**
  - [ ] draft-unlock form renders
  - [ ] waitlist form renders
  - [ ] contact form renders
- [ ] **Field Preservation Tests:**
  - [ ] All required fields captured (email, name, message, etc.)
  - [ ] Optional fields preserved (organisation)
  - [ ] Enquiry types: media, speaking, events, publisher, general
  - [ ] Values retained on failure
  - [ ] Form cleared on success
- [ ] **Validation Tests:**
  - [ ] Required fields enforced (HTML5 validation)
  - [ ] Email format validated
  - [ ] Non-empty name and message required
  - [ ] Organisation optional
  - [ ] Enquiry-type required (enum)
- [ ] **Accessibility Tests:**
  - [ ] Label associations (htmlFor ↔ id)
  - [ ] aria-busy updates during submission
  - [ ] Error announcements via aria-live
  - [ ] Focus moves on state change
- [ ] **Keyboard/Navigation Tests:**
  - [ ] Tab through all fields
  - [ ] Enter submits form
  - [ ] Escape closes modal (if applicable)
  - [ ] Focus trap in modal (if applicable)
- [ ] **Mobile/Responsive Tests:**
  - [ ] 320px: mobile layout, full-width inputs
  - [ ] 768px: tablet layout
  - [ ] 1024px: desktop layout
  - [ ] 1366px: large desktop layout
- [ ] **Theme Tests:**
  - [ ] Light mode rendering
  - [ ] Dark mode rendering
  - [ ] Color contrast 6:1+ focus indicator
- [ ] **Reduced Motion Tests:**
  - [ ] No animations if prefers-reduced-motion
  - [ ] Loading state visible without animation
  - [ ] Success/error visible without animation
- [ ] **Thank-You Navigation Tests:**
  - [ ] Success navigates to /thank-you (draft forms)
  - [ ] Success navigates to /contact/thank-you (contact form)
  - [ ] No navigation on failure
  - [ ] Failure retains all values

**Definition of Done:**
- [ ] All test cases passing
- [ ] 80%+ coverage for form components
- [ ] All five routes tested
- [ ] All accessibility requirements verified

#### T2.3 — Create netlify-form-detection.test.mjs
- [ ] Create `tests/netlify-form-detection.test.mjs`
- [ ] **Declaration Tests:**
  - [ ] Three forms found in dist/index.html
  - [ ] Form names correct (draft-unlock, waitlist, contact)
  - [ ] All forms have data-netlify="true"
  - [ ] All forms have netlify-honeypot
- [ ] **Schema Parity Tests:**
  - [ ] Static fields match runtime submission schema
  - [ ] Field names exact match
  - [ ] Field count matches
  - [ ] Hidden fields present (form-name, source-route, honeypot)
- [ ] **Pathname Accuracy Tests:**
  - [ ] source-route values correct for each form
  - [ ] No normalization or substitution
  - [ ] No query strings or fragments
  - [ ] No full URLs
- [ ] **Detection Tests:**
  - [ ] Netlify form detection would trigger on these declarations
  - [ ] Post-processing would create form handlers

**Definition of Done:**
- [ ] All detection tests passing
- [ ] Schema parity verified
- [ ] Can be run against dist/index.html post-build

---

### Module 8: Documentation

**Goal:** Complete operations and deployment guide

#### T2.4 — Create docs/netlify-forms.md
- [ ] Create `docs/netlify-forms.md`
- [ ] **Overview Section:**
  - [ ] Three form schemas documented
  - [ ] Five capture routes listed
  - [ ] Pathname preservation explained
- [ ] **Build/Toolchain Section:**
  - [ ] Node.js version documented
  - [ ] Build command documented
  - [ ] Publish directory documented
  - [ ] Package manager (npm vs pnpm) documented
- [ ] **Detection Section:**
  - [ ] How to enable form detection on Netlify
  - [ ] Redeployment steps
  - [ ] Post-processing notes
- [ ] **Testing Section:**
  - [ ] Test commands documented (`npm test`)
  - [ ] Coverage target (80%)
  - [ ] Deployed evidence (how to verify post-deploy)
- [ ] **Troubleshooting Section:**
  - [ ] Verified vs Spam filtering
  - [ ] Honeypot rejection distinct from validation
  - [ ] Detection issues and fixes
- [ ] **Operational Section:**
  - [ ] Submission limits on Netlify Free tier
  - [ ] Billing information
  - [ ] Email notification setup (contact, waitlist)
  - [ ] Avoid notifications on draft-unlock (high volume)
- [ ] **Retention/Export Section:**
  - [ ] Data handling policy (DEC-003 reconciliation)
  - [ ] Secure CSV/email procedures
  - [ ] Deletion authority and process
- [ ] **Key Sections:**
  - [ ] ⚠️ **Reader access remains UNRESOLVED** (DEC-001–003)
  - [ ] ⚠️ **Newsletter is separate** (Brevo, Epic #374)
  - [ ] ⚠️ **No automatic enrolment**
  - [ ] ⚠️ **No fourth detector or Function bridge**

**Definition of Done:**
- [ ] Comprehensive, no broken links
- [ ] All operational requirements documented
- [ ] Key limitations clearly noted
- [ ] Deployment steps clear and testable

#### T2.5 — Update CHANGELOG.md
- [ ] Update `CHANGELOG.md`
- [ ] Add Unreleased section (if not present):
  ```markdown
  ## [Unreleased]

  ### Added
  - Netlify Forms capture for draft requests, waitlist registrations, and contact enquiries
  - Shared form transport with URL-encoded POST and accessible feedback
  - Form submission state machine with pending guard and failure recovery
  - Comprehensive tests for encoding, validation, and routing
  - Operations documentation for monitoring, retention, and consent handling

  ### Changed
  - Homepage, draft reader, waitlist, and contact pages now use Netlify Forms instead of mock handlers
  - Thank-you pages updated with truthful acknowledgement copy
  - Form validation now handles Unicode, multiline text, plus-addresses, and optional fields

  ### Removed
  - Special-email bypass addresses (now use ordinary capture)
  - Typeform references and fallback handlers
  ```
- [ ] Verify CONTRIBUTING.md references CHANGELOG.md correctly

**Definition of Done:**
- [ ] CHANGELOG.md updated with all changes
- [ ] Entry follows Keep a Changelog format
- [ ] Ready for release notes generation

---

### Module 9: Thank-You Pages & Copy

**Goal:** Repair links and align truth in acknowledgements

#### T2.6 — Update ThankYouPage.tsx
- [ ] Update `src/app/components/pages/book-site/ThankYouPage.tsx`
- [ ] Repair draft acknowledgement links (replace /draft-viewer with final destination)
- [ ] Align acknowledgement copy with actual capture status:
  - [ ] Distinguish draft receipt from verified manuscript access
  - [ ] Distinguish from newsletter enrolment
  - [ ] Distinguish from confirmed email delivery
- [ ] Use recorded neutral copy (11 Nov 2026):
  - [ ] Heading: "Registration not confirmed"
  - [ ] Body: "This page does not confirm that your details were received or that reading access has been granted."
  - [ ] Supporting: "Email delivery and newsletter enrolment are not confirmed."
- [ ] Add contact thank-you variant (if separate page):
  - [ ] Heading: "Thank you. We've received your enquiry."
  - [ ] Body: Acknowledge receipt only (no promises)
  - [ ] Link to About contact section
- [ ] Preserve images, mobile/theme rendering
- [ ] Support keyboard/focus navigation
- [ ] Support fresh page loads and reloads (no reload-time errors)

**Definition of Done:**
- [ ] All links point to correct destinations
- [ ] Copy is truthful and matches approved text
- [ ] No broken images or styling
- [ ] Accessible with keyboard navigation

---

### Module 10: Pre-Deployment Checklist

**Goal:** Verify readiness for Netlify deployment

#### T2.7 — Pre-Deployment Validation
- [ ] **Netlify Project Access:**
  - [ ] Project ID recorded
  - [ ] Production branch configured
  - [ ] Deployed SHA documented
  - [ ] Authorized operator access confirmed
- [ ] **Build Configuration:**
  - [ ] Effective base/publish/package directories documented
  - [ ] Build command tested locally
  - [ ] Node/package-manager versions documented and consistent
- [ ] **Existing Forms:**
  - [ ] Netlify submission history inspected
  - [ ] No existing forms to delete (never delete to reach count)
- [ ] **Build Success:**
  - [ ] Clean install: `npm ci` (not npm install)
  - [ ] Clean build: `npm run build` (zero errors, zero warnings)
  - [ ] Build succeeds locally
  - [ ] Build succeeds on Netlify preview
- [ ] **SPA Fallback:**
  - [ ] _redirects file verified or netlify.toml fallback configured
  - [ ] Fresh deep links work (no 404)
  - [ ] `/* /index.html 200` present (or equivalent)
- [ ] **Package Manager:**
  - [ ] npm vs pnpm inconsistency resolved
  - [ ] Lockfile tracked and consistent
- [ ] **Form Detection:**
  - [ ] Netlify form detection NOT yet enabled (enable AFTER first deployment)
  - [ ] Three form declarations in public/index.html verified
  - [ ] dist/index.html contains all three after build
- [ ] **Schema Verification:**
  - [ ] dist/index.html form schemas match runtime submission
  - [ ] Field names exact match
  - [ ] Hidden fields present
- [ ] **Testing:**
  - [ ] All tests pass locally: `npm test`
  - [ ] Coverage ≥80%
- [ ] **Build Validation:**
  - [ ] Build succeeds: `npm run build` (zero errors, zero warnings)
  - [ ] No configuration drift detected
  - [ ] No environment-specific secrets in build output

**Definition of Done:**
- [ ] All checklist items completed
- [ ] Ready to merge to main
- [ ] Ready for Netlify deployment

---

### Module 11: Post-Deployment Verification

**Goal:** Confirm forms working in production

#### T2.8 — Post-Deployment Testing
- [ ] **Submission Recording:**
  - [ ] Submit test entry from /
  - [ ] Verify entry in Netlify dashboard (Forms section)
  - [ ] Repeat for /read-the-draft, /read-the-book, /waitlist, /contact
- [ ] **Pathname Preservation:**
  - [ ] source-route metadata matches visited route
  - [ ] No normalization or substitution occurred
- [ ] **Field Preservation:**
  - [ ] All submitted fields stored correctly
  - [ ] Unicode characters preserved
  - [ ] Multiline text preserved
  - [ ] Plus-addresses preserved
  - [ ] Organisation field (contact form) stored
- [ ] **Spam Filter:**
  - [ ] Inspect Verified folder (legitimate submissions)
  - [ ] Inspect Spam folder (honeypot rejections)
  - [ ] Verify honeypot rejection is silent (separate from validation)
- [ ] **Fresh Deployments:**
  - [ ] Test after each redeployment with form detection enabled
  - [ ] No schema changes lost in redeploy
- [ ] **Redirects & Assets:**
  - [ ] Specific redirects still served (not caught by SPA fallback)
  - [ ] Static assets loaded correctly
  - [ ] CSS, JS, images served from correct paths
- [ ] **Failure Handling:**
  - [ ] Network error: form retains values, displays error
  - [ ] Invalid submission: validation messages shown
  - [ ] Manual retry works (button click resubmits)
  - [ ] No auto-navigation on failure

**Definition of Done:**
- [ ] All five routes accepting submissions
- [ ] Netlify dashboard showing entries
- [ ] No errors in browser console
- [ ] All fields correctly stored and retrievable

---

## Task Summary by Phase

### Phase 1: 28 Tasks
- **Transport & State Management:** 2 tasks
- **Form Data & Config:** 1 task
- **Components:** 3 tasks
- **Styling:** 2 tasks
- **Page Integration:** 5 tasks
- **Configuration & Routing:** 7 tasks
- **Core Testing Setup:** 1 task (placeholder)

**Deliverables:** Branch ready for review, all files created/modified, tests framework in place

### Phase 2: 13 Tasks
- **Testing:** 3 task modules (41 test cases)
- **Documentation:** 2 tasks
- **Thank-You Pages:** 1 task
- **Pre-Deployment:** 1 task
- **Post-Deployment:** 1 task

**Deliverables:** PR ready to merge, full test coverage, complete documentation, production verification

---

## Dependencies & Blockers to Resolve

Before starting implementation:

1. **Monitoring Owner Approval** ✅ (must resolve)
   - Who receives email notifications for contact/waitlist?
   - Configuration settings for Netlify notifications?

2. **Retention Policy Approval** ✅ (must resolve)
   - Data handling agreement (DEC-003 reconciliation)
   - Deletion authority and process
   - Secure export procedures

3. **Consent Wording Approval** ✅ (must resolve)
   - Privacy statement for forms
   - Consent language for email capture
   - GDPR/privacy compliance review

4. **Contact Confirmation Method** ✅ (must resolve)
   - Email confirmation via what system (Brevo, manual, automated)?
   - Confirmation-email provider and integration

---

## Success Criteria Checklist

- [ ] All 41 tasks completed
- [ ] All tests passing (1,690+ suite, 80%+ coverage)
- [ ] Build validation passing (zero errors/warnings)
- [ ] Five routes accepting submissions
- [ ] Netlify dashboard showing entries
- [ ] All documentation complete and accurate
- [ ] CHANGELOG.md updated
- [ ] No personal-data logging
- [ ] No browser persistence
- [ ] WCAG 2.2 AA/AAA compliance verified
- [ ] Mobile/responsive tested (4 breakpoints)
- [ ] Light/dark theme rendering works
- [ ] Reduced motion respected
- [ ] All linked issues (#205–215) addressed

---

**Status:** ✅ **READY FOR IMPLEMENTATION**  
**Last Updated:** 2026-12-12  
**Next Step:** `/speckit-clarify` to resolve ambiguities, then `/speckit-plan` for detailed implementation roadmap

