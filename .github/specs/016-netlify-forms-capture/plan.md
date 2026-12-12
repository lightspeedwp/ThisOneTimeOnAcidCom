# Specification 016: Implementation Plan — Netlify Forms Capture

**Epic:** #16 — Implement Netlify Forms for draft/waitlist/contact capture  
**Specification:** Spec 016 — Replace Typeform with Production Submission  
**Status:** 📋 Ready for Implementation  
**Branch:** `feat/netlify-forms-capture`  
**Timeline:** Weeks 1–5 (Q4 2026)  
**Developer:** Solo (Ash Shaw)  
**Effort Estimate:** 85–110 hours total (Phase 1: 60 hrs, Phase 2: 25–50 hrs)

---

## Executive Summary

This plan breaks Spec 016 into two implementation phases spanning 5 weeks, with a critical path focused on **shared infrastructure first**, then **page integration**, then **testing & deployment**.

**Key Decisions:**
- Phase 1 (Weeks 1–3): Core infrastructure + all 5 page integrations
- Phase 2 (Weeks 4–5): Testing, documentation, deployment verification
- Critical path: Transport → Hooks → Components → Pages (sequential)
- Parallelizable work: Styling and config can run alongside core implementation

**Success Metric:** All three forms (draft-unlock, waitlist, contact) capturing submissions to Netlify, with 85%+ test coverage and WCAG 2.2 AA compliance.

---

## Phase Overview

### Phase 1: Implementation & Core Functionality (Weeks 1–3, 60 hours)

**Output:** Working Netlify forms on all 5 routes, feature-complete, tested to 80%+ coverage

**Milestones:**
1. **M1.1 — Shared Infrastructure (Days 1–3)**  
   Transport layer, state hook, form data config ready
2. **M1.2 — Rendering Pipeline (Days 4–5)**  
   Components and styling complete, all 5 pages updated
3. **M1.3 — Page Integration (Days 6–10)**  
   Forms live on all routes, happy path verified
4. **M1.4 — Pre-Deployment QA (Days 11–15)**  
   Accessibility audit, error handling, edge cases

### Phase 2: Testing, Documentation & Deployment (Weeks 4–5, 25–50 hours)

**Output:** Full test suite (80%+), documentation, deployment verification

**Milestones:**
1. **M2.1 — Comprehensive Testing (Days 16–19)**  
   Unit tests, integration tests, Playwright e2e
2. **M2.2 — Documentation & Knowledge Transfer (Day 20)**  
   README, troubleshooting, monitoring setup
3. **M2.3 — Deployment Verification (Day 21)**  
   Production smoke tests, Netlify config validation
4. **M2.4 — Post-Launch Monitoring (Ongoing)**  
   Error tracking, submission analytics, support

---

## Critical Path & Dependencies

```text
Phase 1:
┌─────────────────────────────────────────────────────────┐
│ Day 1–3: Infrastructure (CRITICAL PATH)                 │
│ ├─ T1.1: netlifyForms.ts (transport layer)              │
│ ├─ T1.2: useNetlifyForm.ts (state machine)              │
│ └─ T1.3: book-forms.ts (data config)                    │
│                                                          │
│ ↓ (depends on infrastructure complete)                  │
│                                                          │
│ Day 4–5: Components & Styling (PARALLEL TRACKS)        │
│ ├─ Track A: T1.4–T1.5 (form components)                │
│ └─ Track B: T1.6–T1.7 (styling)                        │
│                                                          │
│ ↓ (depends on components & styling)                     │
│                                                          │
│ Day 6–10: Page Integration (5 pages, SEQUENTIAL)       │
│ ├─ T1.8: BookHomePage.tsx (/) — foundation             │
│ ├─ T1.9: ReadDraftPage.tsx (/read-the-draft)           │
│ ├─ T1.10: ReadBookPage.tsx (/read-the-book)            │
│ ├─ T1.11: WaitlistPage.tsx (/waitlist)                 │
│ └─ T1.12: ContactPage.tsx (/contact)                   │
│                                                          │
│ ↓ (all pages must be complete)                          │
│                                                          │
│ Day 11–15: Pre-Deployment QA                            │
│ ├─ T1.18–T1.21: Accessibility, security, performance   │
│ └─ T1.22–T1.28: Final review & sign-off                │
└─────────────────────────────────────────────────────────┘

Phase 2:
┌─────────────────────────────────────────────────────────┐
│ Day 16–19: Testing                                      │
│ ├─ T2.1: Unit tests (utils, hooks)                     │
│ ├─ T2.2: Integration tests (pages + forms)             │
│ └─ T2.3: Playwright e2e (all 3 form flows)             │
│                                                          │
│ ↓ (depends on Phase 1 complete + tests passing)        │
│                                                          │
│ Day 20: Documentation                                   │
│ ├─ T2.4: README + deployment guide                     │
│ └─ T2.5: Troubleshooting & monitoring                  │
│                                                          │
│ ↓ (documentation published)                             │
│                                                          │
│ Day 21: Deployment Verification                         │
│ ├─ T2.6: Netlify config validation                     │
│ ├─ T2.7: Smoke tests (production)                      │
│ └─ T2.8: Post-launch monitoring setup                  │
└─────────────────────────────────────────────────────────┘
```

**Critical Path Items** (longest duration, block other work):
1. Transport layer (T1.1) — must complete before any page integration
2. State hook (T1.2) — must complete before components
3. All page integrations (T1.8–T1.12) — sequential, foundation required
4. Pre-deployment QA (T1.18–T1.28) — blocks Phase 2 start

**Parallelizable Work:**
- Styling (T1.6–T1.7) can run alongside transport/hooks
- Form copy approval (T1.3) can accelerate component build

---

## Detailed Milestone Plan

### Milestone 1.1: Shared Infrastructure (Days 1–3, ~18 hours)

**Objective:** Build reusable form submission infrastructure that all pages depend on.

#### T1.1 — Create netlifyForms.ts Transport Layer
**Effort:** 4 hours | **Owner:** Ash Shaw | **Status:** Ready

**Tasks:**
- [ ] Create `src/app/utils/netlifyForms.ts`
- [ ] Implement FormData synchronous capture with field ordering
- [ ] Implement URLSearchParams encoding (UTF-8, preserve plus-addresses, ampersands, multiline)
- [ ] Implement fetch POST to same-origin "/" with application/x-www-form-urlencoded
- [ ] Handle fetch failures: network errors, non-JSON responses, HTTP error codes
- [ ] Verify no personal-data logging or console.error output
- [ ] Verify no browser persistence (localStorage/sessionStorage)
- [ ] Add type definitions: `submitNetlifyForm(formElement: HTMLFormElement, formName: string): Promise<{ success: boolean; error?: string }>`
- [ ] Add JSDoc comments with examples
- [ ] Create placeholder test file: `src/app/utils/__tests__/netlifyForms.test.ts`

**Definition of Done:**
- [ ] Export `submitNetlifyForm()` with correct signature
- [ ] Handles edge cases: Unicode, plus-addresses, ampersands, multiline text
- [ ] Returns `{ success: boolean, error?: string }`
- [ ] Never disables form controls (caller guards with pending state)
- [ ] Type-safe (TypeScript strict mode)
- [ ] Ready for hook integration

**Success Criteria:**
- Transport layer is framework-agnostic and reusable
- Supports all three form schemas without modification
- Payload encoding matches Netlify expectations exactly

---

#### T1.2 — Create useNetlifyForm.ts State Hook
**Effort:** 5 hours | **Owner:** Ash Shaw | **Status:** Blocked on T1.1

**Tasks:**
- [ ] Create `src/app/hooks/useNetlifyForm.ts`
- [ ] Implement state machine: idle → pending → success/error → retry cycle
- [ ] Implement pending state to prevent duplicate submissions
- [ ] Implement failure behavior: retain field values, announce error via callback
- [ ] Implement success behavior: callback fires once only, never auto-retry
- [ ] Implement explicit retry (manual user click, not auto-trigger)
- [ ] Implement component unmount safety (cancellation handling for in-flight requests)
- [ ] Add validation integration: integrate with HTML5 form.checkValidity()
- [ ] Add aria-busy rendering: expose `isSubmitting` for aria-busy
- [ ] Add type definitions: `useNetlifyForm(formName: string, onSuccess?: () => void, onError?: (err: string) => void): { state: FormState; error?: string; submit: () => Promise<void>; reset: () => void }`
- [ ] Create placeholder test file: `src/app/hooks/__tests__/useNetlifyForm.test.ts`

**Definition of Done:**
- [ ] Export `useNetlifyForm()` with correct signature
- [ ] Returns object with state, error, submit, reset
- [ ] Prevents rapid duplicate submissions (checks pending state)
- [ ] Calls `submitNetlifyForm()` from netlifyForms.ts
- [ ] Safe cleanup on unmount (AbortController for fetch cancellation)
- [ ] Fully typed with TypeScript
- [ ] Ready for component integration

**Success Criteria:**
- Hook is framework-compatible (React 18+ hooks)
- Supports all three form schemas by formName
- State transitions are predictable and testable

---

#### T1.3 — Create book-forms.ts Data Configuration
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Ready

**Tasks:**
- [ ] Create `src/app/data/mock/ui/book-forms.ts`
- [ ] Define `ENQUIRY_TYPES` enum: media, speaking, events, publisher, general
- [ ] Define `FORM_COPY` object with all three forms:
  - draft-unlock: heading, button text, pending message, success message, error message, thank-you text
  - waitlist: heading, button text, pending message, acknowledgement message, error message
  - contact: heading, button text, pending message, success message, error message
- [ ] Define success destinations: { draft: '/thank-you', waitlist: '/thank-you?source=waitlist', contact: '/thank-you?source=contact' }
- [ ] Define form field contracts with validation rules:
  - draft-unlock: { fields: [{ name: 'email', type: 'email', required: true }], ... }
  - waitlist: { fields: [{ name: 'email', type: 'email', required: true }], ... }
  - contact: { fields: [{ name: 'name', required: true }, { name: 'email', required: true }, { name: 'organisation', required: false }, { name: 'enquiry-type', required: true }, { name: 'message', required: true }], ... }
- [ ] Include validation messages per field (e.g., "Email is required", "Invalid email format")
- [ ] Export all constants and types
- [ ] Add JSDoc with examples

**Definition of Done:**
- [ ] All form copy centralized and exported
- [ ] Validation rules match spec requirements exactly
- [ ] No hardcoded copy in components (all sourced from this file)
- [ ] Type-safe enums for enquiry types and form names
- [ ] Ready for component consumption

**Success Criteria:**
- Copy is approved and consistent across all forms
- Validation is consistent with Netlify server-side rules
- Single source of truth for all form metadata

---

**Milestone 1.1 Summary:**
- Transport, hooks, and config complete and tested to unit level
- All three form schemas are defined in contracts
- Ready for component and page integration
- **Blocking items resolved:** None — start immediately
- **Next:** M1.2 (Rendering Pipeline)

---

### Milestone 1.2: Rendering Pipeline (Days 4–5, ~16 hours)

**Objective:** Build reusable form UI components and styling system.

#### T1.4 — Create NetlifyFormFields.tsx Component
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Blocked on T1.3

**Tasks:**
- [ ] Create `src/app/components/common/NetlifyFormFields.tsx`
- [ ] Implement component that renders three hidden input fields:
  - form-name (value: draft-unlock, waitlist, or contact)
  - source-route (value: /, /read-the-draft, /read-the-book, /waitlist, or /contact)
  - netlify-honeypot (name="netlify-honeypot", hidden from visual and keyboard)
- [ ] Add JSDoc comments explaining Netlify form detection requirement
- [ ] Document hidden field purpose (detection, metadata capture, spam protection)
- [ ] Export honeypot field component for reuse in other forms
- [ ] Add type definitions: `NetlifyFormFields(props: { formName: 'draft-unlock' | 'waitlist' | 'contact'; sourceRoute: string }): JSX.Element`

**Definition of Done:**
- [ ] Component accepts formName and sourceRoute props
- [ ] Returns JSX with three hidden input fields
- [ ] netlify-honeypot has correct name and is hidden
- [ ] Can be dropped into any form without side effects
- [ ] Ready for page component integration

**Success Criteria:**
- Hidden fields render correctly in built HTML
- Netlify recognizes forms during build
- No visual or keyboard-accessible rendering of hidden fields

---

#### T1.5 — Create FormSubmissionStatus.tsx Component
**Effort:** 4 hours | **Owner:** Ash Shaw | **Status:** Blocked on T1.3

**Tasks:**
- [ ] Create `src/app/components/common/FormSubmissionStatus.tsx`
- [ ] Implement loading state: render aria-busy="true", update button text to "Sending..."
- [ ] Implement error state: render error message (non-color-only), retry button
- [ ] Implement success state: render truthful acknowledgement message
- [ ] Add aria-live region (role="status") for screen reader announcements
- [ ] Implement focus management: move focus to feedback element on state change
- [ ] Add support for different message text per form type (from book-forms.ts)
- [ ] Implement retry button for error state: calls `submit()` callback
- [ ] Style with design tokens only (no hardcoded colors)
- [ ] Add type definitions: `FormSubmissionStatus(props: { state: FormState; error?: string; message: string; onRetry?: () => void }): JSX.Element`

**Definition of Done:**
- [ ] Component accepts state, error, message, and onRetry props
- [ ] Renders aria-live region for all announcements
- [ ] Updates aria-busy attribute appropriately
- [ ] Error messages are always visible (not color-only)
- [ ] Focus moves to feedback element on state change
- [ ] Styled with design tokens from `_design-tokens.scss`
- [ ] Ready for page component integration

**Success Criteria:**
- WCAG 2.2 AA compliant (focus, contrast, color not sole indicator)
- Accessible announcement on state change
- Retry button works for error recovery

---

#### T1.6 — Create form-submission.css Styling
**Effort:** 5 hours | **Owner:** Ash Shaw | **Status:** Ready (parallel with T1.4–T1.5)

**Tasks:**
- [ ] Create `src/styles/blocks/form-submission.css`
- [ ] Implement BEM naming convention: `.form-submission__*`, `.form-submission--state-*`
- [ ] Use only design tokens: `--color-*`, `--spacing-*`, `--border-*`, `--shadow-*`, etc.
- [ ] Implement loading state styles: spinner/skeleton, button disabled visual
- [ ] Implement error state styles: icon + text, non-color-only indicator (e.g., error icon, border color)
- [ ] Implement success state styles: acknowledgement text, no celebration (truthful message only)
- [ ] Add responsive breakpoints: 320px (mobile), 768px (tablet), 1024px (desktop), 1366px (wide)
- [ ] Add light/dark theme support (via CSS custom properties)
- [ ] Add reduced-motion support (disable animations if prefers-reduced-motion)
- [ ] Set minimum touch target: 44×44px for all buttons
- [ ] Set focus indicator: 6:1 contrast minimum (use --color-focus or similar token)
- [ ] Add comments documenting design token usage

**Definition of Done:**
- [ ] No hardcoded colors (all tokens)
- [ ] Responsive tested at 4 breakpoints
- [ ] Light/dark theme rendering works
- [ ] Reduced motion respected
- [ ] All states visually distinct without color alone
- [ ] Ready for stylesheet inclusion

**Success Criteria:**
- Styling is consistent with existing design system
- Forms render identically across all 5 pages
- Accessibility requirements are met

---

#### T1.7 — Update Global Stylesheet
**Effort:** 1 hour | **Owner:** Ash Shaw | **Status:** Blocked on T1.6

**Tasks:**
- [ ] Update `src/styles/globals.scss` (or main stylesheet)
- [ ] Add `@import './blocks/form-submission.css'`
- [ ] Verify form-submission.css loads after design tokens
- [ ] Verify no style conflicts with existing components
- [ ] Run build and check for CSS errors/warnings

**Definition of Done:**
- [ ] form-submission.css included in build
- [ ] No CSS conflicts detected in tests
- [ ] Build succeeds with no warnings

**Success Criteria:**
- Forms render with correct styling on all pages
- No CSS cascading issues

---

**Milestone 1.2 Summary:**
- All form components built and styled
- Rendering pipeline is complete and tested
- Ready for page component integration
- **Blocking items resolved:** None — start immediately after M1.1
- **Next:** M1.3 (Page Integration)

---

### Milestone 1.3: Page Integration (Days 6–10, ~20 hours)

**Objective:** Integrate Netlify forms into all 5 capture routes.

**Sequence:** Always complete BookHomePage first (foundation), then others (can parallelize after foundation).

#### T1.8 — Update BookHomePage.tsx
**Effort:** 3 hours | **Owner:** Ash Shaw | **Status:** Blocked on M1.2

**Tasks:**
- [ ] Update `src/app/components/pages/book-site/BookHomePage.tsx`
- [ ] Add `useNetlifyForm()` hook with formName="draft-unlock"
- [ ] Add `NetlifyFormFields` component with sourceRoute="/"
- [ ] Add `FormSubmissionStatus` component for feedback
- [ ] Remove navigation-only handler (old flow)
- [ ] Remove special-email bypass logic
- [ ] Add pending/error accessible feedback via FormSubmissionStatus
- [ ] Duplicate protection via pending state (disable submit button when pending)
- [ ] Retain email field value on failure
- [ ] Navigate to /thank-you only after accepted response (success callback)
- [ ] Preserve hero layout, images, and unrelated CTAs
- [ ] Centralize copy from book-forms.ts (use FORM_COPY.draft)
- [ ] Verify form renders correctly on mobile, tablet, desktop

**Definition of Done:**
- [ ] Form submits to Netlify draft-unlock
- [ ] Email field required and validated
- [ ] Navigates to /thank-you on success
- [ ] Retains email on error
- [ ] Accessible feedback provided
- [ ] No special-email bypass
- [ ] Page layout preserved

**Success Criteria:**
- Form submission completes end-to-end
- Email is captured by Netlify
- Error handling works correctly

---

#### T1.9 — Update ReadDraftPage.tsx
**Effort:** 3 hours | **Owner:** Ash Shaw | **Status:** Blocked on M1.2

**Tasks:**
- [ ] Update `src/app/components/pages/book-site/ReadDraftPage.tsx`
- [ ] Add `useNetlifyForm()` hook with formName="draft-unlock"
- [ ] Add `NetlifyFormFields` component with sourceRoute="/read-the-draft"
- [ ] Add `FormSubmissionStatus` component
- [ ] Remove special-email bypass
- [ ] Preserve /read-the-draft alias and pathname
- [ ] Same implementation pattern as BookHomePage
- [ ] Preserve page layout and unrelated CTAs

**Definition of Done:**
- [ ] Form submits to Netlify draft-unlock
- [ ] sourceRoute metadata: /read-the-draft
- [ ] Email field required and validated
- [ ] Navigates to /thank-you on success

**Success Criteria:**
- Form submission completes with correct sourceRoute
- Page layout and content preserved

---

#### T1.10 — Update ReadBookPage.tsx
**Effort:** 3 hours | **Owner:** Ash Shaw | **Status:** Blocked on M1.2

**Tasks:**
- [ ] Update `src/app/components/pages/book-site/ReadBookPage.tsx` (if separate from draft)
- [ ] Add `useNetlifyForm()` hook with formName="draft-unlock"
- [ ] Add `NetlifyFormFields` component with sourceRoute="/read-the-book"
- [ ] Add `FormSubmissionStatus` component
- [ ] Same implementation as ReadDraftPage, with sourceRoute="/read-the-book"

**Definition of Done:**
- [ ] Form submits to Netlify draft-unlock
- [ ] sourceRoute metadata: /read-the-book
- [ ] Email field required and validated
- [ ] Navigates to /thank-you on success

**Success Criteria:**
- Form submission completes with correct sourceRoute
- Book access context preserved

---

#### T1.11 — Update WaitlistPage.tsx
**Effort:** 3 hours | **Owner:** Ash Shaw | **Status:** Blocked on M1.2

**Tasks:**
- [ ] Update `src/app/components/pages/book-site/WaitlistPage.tsx`
- [ ] Add `useNetlifyForm()` hook with formName="waitlist"
- [ ] Add `NetlifyFormFields` component with sourceRoute="/waitlist"
- [ ] Add `FormSubmissionStatus` component with truthful acknowledgement message
- [ ] Email field required and validated
- [ ] Display: "Thank you for joining the waitlist. You'll hear from us when the book is ready."
- [ ] Retain email on error
- [ ] No auto-reset after success (let user dismiss or navigate manually)
- [ ] Preserve page layout and unrelated CTAs

**Definition of Done:**
- [ ] Form submits to Netlify waitlist
- [ ] sourceRoute metadata: /waitlist
- [ ] Email field required and validated
- [ ] Truthful acknowledgement displayed
- [ ] No automatic navigation

**Success Criteria:**
- Waitlist form captures emails correctly
- Acknowledgement is truthful and clear

---

#### T1.12 — Update ContactPage.tsx
**Effort:** 3 hours | **Owner:** Ash Shaw | **Status:** Blocked on M1.2

**Tasks:**
- [ ] Update `src/app/components/pages/book-site/ContactPage.tsx`
- [ ] Add `useNetlifyForm()` hook with formName="contact"
- [ ] Add `NetlifyFormFields` component with sourceRoute="/contact"
- [ ] Add `FormSubmissionStatus` component
- [ ] Implement all required fields: name, email, organisation, enquiry-type, message
- [ ] Make organisation optional (user can skip)
- [ ] Implement enquiry-type select: media, speaking, events, publisher, general
- [ ] Validate: all required fields non-empty, email format, enquiry-type in enum
- [ ] On success: navigate to contact thank-you page (/thank-you?source=contact), acknowledge receipt only
- [ ] On error: retain all field values
- [ ] Preserve page layout and unrelated CTAs
- [ ] Use FORM_COPY.contact for all copy

**Definition of Done:**
- [ ] Form submits to Netlify contact
- [ ] sourceRoute metadata: /contact
- [ ] All required fields validated
- [ ] Enquiry type dropdown works correctly
- [ ] Navigates to thank-you page on success
- [ ] All field values retained on error

**Success Criteria:**
- Contact form captures all enquiry types correctly
- Validation works for all fields
- Thank-you page can distinguish contact submissions

---

**Additional Page Component Tasks:**

#### T1.13 — Create/Update ThankYouPage.tsx
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Blocked on M1.12

**Tasks:**
- [ ] Create or update `src/app/components/pages/book-site/ThankYouPage.tsx`
- [ ] Support ?source=draft, ?source=waitlist, ?source=contact query params
- [ ] Display different messages per source (from book-forms.ts)
- [ ] Default to draft if no source param
- [ ] Include call-to-action for next step (e.g., "Check your email" for draft, "Sign up" link for waitlist)
- [ ] Preserve page layout and branding

**Definition of Done:**
- [ ] Different messages per form type
- [ ] Query param routing works
- [ ] Page is accessible and responsive

**Success Criteria:**
- Users see appropriate message based on form submission source
- CTA drives next action

---

#### T1.14 — Update Forms Configuration (Netlify)
**Effort:** 1 hour | **Owner:** Ash Shaw | **Status:** Blocked on T1.12–T1.13

**Tasks:**
- [ ] Update netlify.toml with form handling configuration
- [ ] Configure form submission notifications if applicable
- [ ] Add custom redirect for honeypot (if needed)
- [ ] Add any custom headers or middleware for form processing
- [ ] Test form detection: `netlify deploy --prod` and check Netlify UI

**Definition of Done:**
- [ ] Forms appear in Netlify dashboard
- [ ] Form detection passes build
- [ ] No errors in Netlify logs

**Success Criteria:**
- Netlify recognizes all three forms
- Form submissions are recorded

---

**Milestone 1.3 Summary:**
- All 5 capture routes updated with Netlify forms
- Forms live and functional on all pages
- ThankYou page routing works
- **Blocking items resolved:** None
- **Next:** M1.4 (Pre-Deployment QA)

---

### Milestone 1.4: Pre-Deployment QA (Days 11–15, ~10 hours)

**Objective:** Verify forms work correctly, accessibility is met, security is enforced, and no edge cases are missed.

#### T1.15 — Accessibility Audit (WCAG 2.2 AA/AAA)
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Blocked on M1.3

**Tasks:**
- [ ] Run axe DevTools on all 5 form pages
- [ ] Verify all form fields have associated labels with matching IDs
- [ ] Verify minimum touch target: 44×44px for all buttons
- [ ] Verify focus indicators: 6:1 contrast ratio minimum
- [ ] Verify reduced-motion: no animations if prefers-reduced-motion
- [ ] Verify color not sole indicator of state (error uses icon + text)
- [ ] Test keyboard navigation: Tab through all fields, Enter submits, Escape closes
- [ ] Test screen reader (NVDA, JAWS, or VoiceOver): announcements for state changes
- [ ] Verify aria-live region announces state changes
- [ ] Verify aria-busy updates during submission

**Definition of Done:**
- [ ] All pages pass axe scan with no violations
- [ ] Keyboard navigation works end-to-end
- [ ] Screen reader announces state changes
- [ ] WCAG 2.2 AA compliant

**Success Criteria:**
- Forms are fully accessible
- No manual accessibility issues found

---

#### T1.16 — Security & Input Validation
**Effort:** 1 hour | **Owner:** Ash Shaw | **Status:** Blocked on M1.3

**Tasks:**
- [ ] Verify no personal-data logging: check console, network tab, localStorage
- [ ] Verify no XSS vulnerabilities: test special characters in email field (< > & " ')
- [ ] Verify no CSRF vulnerabilities: same-origin POST only (no cross-domain)
- [ ] Verify honeypot field is hidden and not keyboard-accessible
- [ ] Verify form validation: empty fields, invalid email, special characters
- [ ] Verify no secret data in Network tab (no API keys, tokens in headers)

**Definition of Done:**
- [ ] No XSS vulnerabilities
- [ ] No personal-data logging
- [ ] No CSRF vulnerabilities
- [ ] Honeypot field works as intended

**Success Criteria:**
- Forms are secure from common attacks
- No sensitive data exposed

---

#### T1.17 — Performance & Responsiveness
**Effort:** 1 hour | **Owner:** Ash Shaw | **Status:** Blocked on M1.3

**Tasks:**
- [ ] Test submission timeout: verify completes within 3 seconds
- [ ] Test responsive breakpoints: 320px, 768px, 1024px, 1366px
- [ ] Test mobile: touch targets, layout, label visibility
- [ ] Test tablet: flex layout, label positioning
- [ ] Test desktop: optimal 2-column layout where appropriate
- [ ] Test light and dark themes: forms render correctly
- [ ] Check Core Web Vitals: LCP, INP, CLS

**Definition of Done:**
- [ ] Submission completes in <3s
- [ ] Responsive tested at 4 breakpoints
- [ ] Light/dark theme works
- [ ] Core Web Vitals acceptable

**Success Criteria:**
- Forms perform well across all devices
- No layout shift during submission

---

#### T1.18 — Error Handling & Edge Cases
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Blocked on M1.3

**Tasks:**
- [ ] Test network error: disconnect and retry, verify error message
- [ ] Test non-JSON response: verify graceful handling
- [ ] Test slow network: timeout after 3s, verify error
- [ ] Test rapid submissions: second submit blocked by pending state
- [ ] Test browser back button: verify form state preserved
- [ ] Test form unmount: cleanup in-flight requests
- [ ] Test field value persistence: values retained on error
- [ ] Test multiline text: preserve newlines in message field

**Definition of Done:**
- [ ] All error scenarios handled gracefully
- [ ] User can recover from errors
- [ ] No data loss on error

**Success Criteria:**
- Edge cases don't break the form
- Error recovery is clear to users

---

#### T1.19 — Copy & Messaging Review
**Effort:** 1 hour | **Owner:** Ash Shaw | **Status:** Blocked on M1.3

**Tasks:**
- [ ] Review all form labels: clear, concise, accessible
- [ ] Review success messages: truthful, no false promises
- [ ] Review error messages: specific, actionable, helpful
- [ ] Review pending messages: "Sending...", "Please wait..."
- [ ] Review thank-you page messages: match form type
- [ ] Verify no auto-enrolment language (e.g., "You'll be subscribed" if not true)
- [ ] Verify markdown is not needed (all copy is plain text)

**Definition of Done:**
- [ ] All copy is truthful and clear
- [ ] No false promises
- [ ] Messages match spec requirements

**Success Criteria:**
- Copy is consistent across all forms
- Users understand what happens on submission

---

#### T1.20 — Browser & Device Testing
**Effort:** 1 hour | **Owner:** Ash Shaw | **Status:** Blocked on M1.3

**Tasks:**
- [ ] Test Chrome (latest): forms work, no errors
- [ ] Test Firefox (latest): forms work, no errors
- [ ] Test Safari (latest): forms work, no errors
- [ ] Test mobile Chrome (iOS Safari, Android Chrome): touch targets, layout
- [ ] Test mobile Safari: submit works, navigation works
- [ ] Check console for errors/warnings

**Definition of Done:**
- [ ] Forms work on all major browsers
- [ ] No console errors
- [ ] Mobile experience works

**Success Criteria:**
- Cross-browser compatibility verified
- No unexpected behavior

---

#### T1.21 — Netlify Form Detection & Configuration
**Effort:** 1 hour | **Owner:** Ash Shaw | **Status:** Blocked on M1.3

**Tasks:**
- [ ] Build and deploy to Netlify preview
- [ ] Verify forms appear in Netlify dashboard: draft-unlock, waitlist, contact
- [ ] Verify form fields are listed correctly
- [ ] Test honeypot: submit with honeypot filled, verify silent rejection
- [ ] Test spam protection: verify Netlify blocks spam
- [ ] Check Netlify logs for form submissions
- [ ] Verify source-route metadata is captured

**Definition of Done:**
- [ ] All 3 forms detected by Netlify
- [ ] Form submissions appear in dashboard
- [ ] Honeypot works as expected

**Success Criteria:**
- Netlify configuration is correct
- Forms are ready for production

---

#### T1.22–T1.28 — Implementation Review & Sign-Off
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Blocked on T1.21

**Tasks:**
- [ ] Self-review: code quality, comments, naming
- [ ] Review spec compliance: all requirements met
- [ ] Review tasks checklist: all items completed
- [ ] Review git history: clean commits, good messages
- [ ] Run build: no errors, no warnings
- [ ] Run tests: 80%+ coverage
- [ ] Create PR with detailed summary
- [ ] Link PR to Epic #16
- [ ] Add CHANGELOG entry

**Definition of Done:**
- [ ] PR created and ready for review
- [ ] All spec requirements verified
- [ ] Code quality meets standards
- [ ] Tests pass with 80%+ coverage

**Success Criteria:**
- Phase 1 complete and merged
- Ready for Phase 2 (testing & deployment)

---

**Milestone 1.4 Summary:**
- All QA checks passed
- Forms verified end-to-end
- Netlify configuration verified
- **Blocking items for Phase 2:** None
- **Next:** Phase 2 (Testing, Documentation, Deployment)

---

## Phase 2: Testing, Documentation & Deployment (Weeks 4–5, 25–50 hours)

**Objective:** Complete test suite (80%+), documentation, and production deployment.

### Milestone 2.1: Comprehensive Testing (Days 16–19, ~15 hours)

#### T2.1 — Unit Tests (Transport & Hooks)
**Effort:** 5 hours | **Owner:** Ash Shaw | **Status:** Blocked on Phase 1 complete

**Tasks:**
- [ ] Write tests for `netlifyForms.ts`: FormData capture, URLSearchParams encoding, fetch POST
- [ ] Write tests for `useNetlifyForm.ts`: state machine, pending state, callbacks
- [ ] Test error scenarios: network error, non-JSON response, timeout
- [ ] Test edge cases: Unicode, plus-addresses, ampersands, multiline text
- [ ] Test all three form schemas: draft-unlock, waitlist, contact
- [ ] Run coverage: aim for 85%+ coverage
- [ ] All tests pass

**Definition of Done:**
- [ ] `netlifyForms.test.ts` complete with 85%+ coverage
- [ ] `useNetlifyForm.test.ts` complete with 85%+ coverage
- [ ] All tests pass without warnings

**Success Criteria:**
- Transport and hooks are thoroughly tested
- Edge cases are covered

---

#### T2.2 — Integration Tests (Components & Pages)
**Effort:** 5 hours | **Owner:** Ash Shaw | **Status:** Blocked on Phase 1 complete

**Tasks:**
- [ ] Write tests for `NetlifyFormFields.tsx`: hidden fields render correctly
- [ ] Write tests for `FormSubmissionStatus.tsx`: state rendering, focus management
- [ ] Write tests for page components: form integration, navigation, field retention
- [ ] Test all 5 pages: BookHomePage, ReadDraftPage, ReadBookPage, WaitlistPage, ContactPage
- [ ] Test error handling: form validation, server errors, retry
- [ ] Test success flow: navigation to thank-you page
- [ ] Run coverage: aim for 80%+ coverage
- [ ] All tests pass

**Definition of Done:**
- [ ] Integration tests cover all pages
- [ ] 80%+ coverage
- [ ] All tests pass without warnings

**Success Criteria:**
- Forms integrate correctly with pages
- All flows are tested

---

#### T2.3 — End-to-End Tests (Playwright)
**Effort:** 5 hours | **Owner:** Ash Shaw | **Status:** Blocked on Phase 1 complete

**Tasks:**
- [ ] Write E2E test for draft-unlock flow: home page → form submission → thank-you
- [ ] Write E2E test for waitlist flow: waitlist page → form submission → acknowledgement
- [ ] Write E2E test for contact flow: contact page → form submission → thank-you
- [ ] Write E2E test for error handling: invalid email, empty fields, network error
- [ ] Write E2E test for accessibility: keyboard navigation, screen reader
- [ ] Run Playwright tests: all pass
- [ ] Test on multiple breakpoints: 320px, 768px, 1024px

**Definition of Done:**
- [ ] E2E tests cover all 3 form flows
- [ ] Error scenarios tested
- [ ] Responsive breakpoints tested
- [ ] All tests pass

**Success Criteria:**
- Forms work end-to-end
- User flows are verified

---

**Milestone 2.1 Summary:**
- 80%+ test coverage across all layers
- All tests passing
- Ready for production deployment
- **Next:** M2.2 (Documentation)

---

### Milestone 2.2: Documentation & Knowledge Transfer (Day 20, ~5 hours)

#### T2.4 — Implementation README & Deployment Guide
**Effort:** 3 hours | **Owner:** Ash Shaw | **Status:** Blocked on Phase 1 complete

**Tasks:**
- [ ] Create `docs/016-netlify-forms-implementation.md` with:
  - Overview of Netlify forms implementation
  - Architecture diagram (transport → hooks → components → pages)
  - File structure and module breakdown
  - Form schemas: draft-unlock, waitlist, contact
  - Configuration: netlify.toml, environment variables
  - Deployment checklist
  - Testing: how to run tests, coverage targets
- [ ] Add troubleshooting section: common issues and solutions
- [ ] Add monitoring section: how to track form submissions
- [ ] Include examples: how to add a new form

**Definition of Done:**
- [ ] Documentation is complete and clear
- [ ] Code examples provided
- [ ] Troubleshooting covers common issues

**Success Criteria:**
- Next developer can understand implementation
- Deployment steps are clear

---

#### T2.5 — Monitoring & Support Setup
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Blocked on Phase 1 complete

**Tasks:**
- [ ] Set up error tracking for form submissions (Sentry, Datadog, or similar)
- [ ] Configure Netlify form submission notifications
- [ ] Document how to access form data: Netlify dashboard, API, exports
- [ ] Create runbook: common issues, debugging, support escalation
- [ ] Add health checks: verify forms are working daily

**Definition of Done:**
- [ ] Error tracking is configured
- [ ] Form notifications are working
- [ ] Runbook is complete

**Success Criteria:**
- Form issues can be detected and debugged
- Support team knows how to help users

---

**Milestone 2.2 Summary:**
- Full documentation complete
- Monitoring and support setup done
- **Next:** M2.3 (Deployment Verification)

---

### Milestone 2.3: Deployment Verification (Day 21, ~5 hours)

#### T2.6 — Production Deployment & Config Validation
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Blocked on M2.2

**Tasks:**
- [ ] Deploy to production: `git push origin feat/netlify-forms-capture`, create PR, review, merge
- [ ] Verify build succeeds on Netlify
- [ ] Verify forms are detected by Netlify during build
- [ ] Verify environment variables are set (if needed)
- [ ] Test all 3 forms on production: submit real email, verify in Netlify dashboard
- [ ] Verify thank-you pages work: redirect from each form
- [ ] Check production logs: no errors

**Definition of Done:**
- [ ] Deployment to production complete
- [ ] Forms work on production
- [ ] No errors in logs

**Success Criteria:**
- Production deployment successful
- Forms are live and working

---

#### T2.7 — Smoke Tests & Production Verification
**Effort:** 2 hours | **Owner:** Ash Shaw | **Status:** Blocked on T2.6

**Tasks:**
- [ ] Run E2E tests against production
- [ ] Submit test emails to all 3 forms
- [ ] Verify submissions appear in Netlify dashboard
- [ ] Verify thank-you pages display correctly
- [ ] Test on production mobile: touch targets, layout
- [ ] Check Core Web Vitals: no regression
- [ ] Monitor error tracking: no new errors

**Definition of Done:**
- [ ] All smoke tests pass
- [ ] No production errors
- [ ] User flow verified end-to-end

**Success Criteria:**
- Production is stable
- Forms are capturing submissions correctly

---

#### T2.8 — Post-Launch Monitoring & Support Handoff
**Effort:** 1 hour | **Owner:** Ash Shaw | **Status:** Blocked on T2.7

**Tasks:**
- [ ] Monitor form submissions for 24 hours: watch for spikes, errors
- [ ] Review first real submissions: verify data quality
- [ ] Update monitoring dashboard: form submission rate, error rate
- [ ] Create support ticket template for form-related issues
- [ ] Send status update: forms live, monitoring active
- [ ] Plan follow-up: Epic #374 (reader access verification, Brevo integration)

**Definition of Done:**
- [ ] 24-hour monitoring complete
- [ ] No critical issues
- [ ] Support is informed
- [ ] Next epic is planned

**Success Criteria:**
- Deployment is stable
- Support team is ready
- Next epic is queued

---

**Milestone 2.3 Summary:**
- Production deployment complete and stable
- All verification checks passed
- Monitoring is active
- **Phase 2 Complete** ✅
- **Next:** Epic #374 (Reader Access Verification)

---

## Risk & Mitigation

### High-Risk Items

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|-----------|
| Netlify form detection fails at build | 🔴 Blocks go-live | Medium | Early integration testing (T1.21), test on preview first |
| Email validation differs from spec | 🔴 Rejects valid emails | Medium | Test edge cases early (T1.1), verify with examples |
| Performance regression on form submit | 🟡 Slower site | Low | Performance testing (T1.17), monitor Core Web Vitals |
| Honeypot field breaks accessibility | 🟡 WCAG violation | Low | Accessibility audit (T1.15), test with NVDA |
| Special characters break submission | 🟡 Lost data | Medium | Edge case testing (T1.18), URLSearchParams verified |

### Mitigation Strategies

1. **Infrastructure First:** Build transport and hooks early, test thoroughly before page integration
2. **Early Integration Testing:** Test Netlify form detection early (T1.21) before full implementation
3. **Accessibility Throughout:** Audit early and often, don't save for end
4. **Edge Case Coverage:** Test special characters, multiline text, and unicode early
5. **Monitoring Setup:** Configure error tracking before launch, monitor 24+ hours after go-live

---

## Resource Allocation

**Developer:** Ash Shaw (Solo)  
**Weekly Hours:** 20–22 hours/week (Phase 1), 12–15 hours/week (Phase 2)  
**Total Effort:** 85–110 hours over 5 weeks

**Calendar:**
- **Week 1:** M1.1 (days 1–3), M1.2 partial (days 4–5) — 22 hours
- **Week 2:** M1.2 complete (days 6–10) — 20 hours
- **Week 3:** M1.3 (days 11–15) — 15 hours
- **Week 4:** M2.1 (days 16–19) — 15 hours
- **Week 5:** M2.2 (day 20) + M2.3 (day 21) — 10 hours

**Buffer:** 2–3 days built into schedule for unexpected issues

---

## Success Criteria & Definition of Done

### Phase 1 Complete When:
- ✅ All 41 tasks completed
- ✅ All 3 forms (draft-unlock, waitlist, contact) live on 5 pages
- ✅ All QA checks passed (accessibility, security, performance)
- ✅ PR created and ready for review
- ✅ No breaking changes to existing pages

### Phase 2 Complete When:
- ✅ 80%+ test coverage
- ✅ All E2E tests passing
- ✅ Documentation complete
- ✅ Deployed to production
- ✅ 24-hour monitoring complete with no critical issues

### Epic #16 Complete When:
- ✅ All 9 linked issues closed
- ✅ Specification requirements met
- ✅ No manual form submissions or Typeform fallback
- ✅ All 3 forms capturing to Netlify
- ✅ Next epic (#374) queued and planned

---

## Next Steps After Implementation

**Immediate (Week 6):**
1. Epic #374: Reader Access Verification (integrate Brevo, verify emails)
2. Monitor form submissions: adjust copy, improve UX based on early data

**Medium-term (Q1 2027):**
1. Analytics: track form abandonment, completion rates
2. Mobile optimization: refine touch targets, loading states
3. A/B testing: different CTAs, copy variations

**Long-term (Q2 2027):**
1. Reader email verification: integrate with reader database
2. Auto-response emails: acknowledge submissions, set expectations
3. Admin dashboard: view form submissions, export data

---

## Glossary

| Term | Definition |
|------|-----------|
| **draft-unlock** | Form identity for unlocking manuscript access (3 routes) |
| **waitlist** | Form identity for book announcement waitlist (1 route) |
| **contact** | Form identity for general enquiries (1 route) |
| **source-route** | Hidden metadata field tracking which page submitted the form |
| **Netlify Forms** | Native Netlify form submission handler (replaces Typeform) |
| **honeypot** | Hidden spam protection field (silent rejection if filled) |
| **WCAG 2.2 AA** | Web accessibility standard (minimum requirement) |
| **BEM** | CSS naming convention (Block Element Modifier) |
| **E2E** | End-to-end testing (full user flow simulation) |
| **Core Web Vitals** | Google performance metrics (LCP, INP, CLS) |

---

## References

- **Specification:** `.github/specs/016-netlify-forms-capture/spec.md`
- **Tasks:** `.github/specs/016-netlify-forms-capture/tasks.md` (41 items, 2 phases)
- **Netlify Forms Docs:** https://docs.netlify.com/forms/setup/
- **WCAG 2.2 Guidelines:** https://www.w3.org/WAI/WCAG22/quickref/
- **Design System:** `.github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md` (use tokens only)

---

**Plan Created:** 2026-12-12  
**Last Updated:** 2026-12-12  
**Status:** ✅ Ready for Implementation  
**Approval:** Specification approved, planning phase complete  
**Next Action:** Begin Phase 1, Milestone 1.1 (Days 1–3)

---

*This plan is a living document. Update it as work progresses, risks emerge, or scope changes.*
