# Specification 016: Implementation Guide — Netlify Forms Capture

**Epic:** #16 — Implement Netlify Forms for draft/waitlist/contact capture  
**Status:** 🚀 **READY TO IMPLEMENT** — Phase 1 Starting Now  
**Branch:** `feat/netlify-forms-capture`  
**Timeline:** 5 weeks (Phase 1: Weeks 1–3, Phase 2: Weeks 4–5)  
**Developer:** Ash Shaw (Solo)

---

## 🎯 Implementation Overview

This guide walks you through implementing Specification 016 from start to finish. All specification, planning, and clarification work is complete. Time to build.

**Current State:**
- ✅ Specification complete and unambiguous (spec.md)
- ✅ Implementation plan defined (plan.md, 8 milestones)
- ✅ 41 actionable tasks documented (tasks.md)
- ✅ All quality gates passed (VALIDATION-CHECKLIST.md)
- ✅ All ambiguities resolved (CLARIFICATIONS.md)
- ✅ Ready for execution

**Phase 1 Deliverable:** Netlify forms live on all 5 routes, feature-complete, 80%+ tested

---

## 📋 Before You Start: Pre-Implementation Checklist

### Environment Setup
- [ ] Development environment ready (Node 18+, npm/yarn)
- [ ] React/Vite project running locally (`npm run dev`)
- [ ] Git branch created: `git checkout -b feat/netlify-forms-capture`
- [ ] All 41 tasks visible in task list (reference tasks.md)
- [ ] Netlify account access confirmed (can view dashboard)

### Knowledge Prerequisites
- [ ] Read spec.md completely
- [ ] Reviewed plan.md critical path
- [ ] Understood CLARIFICATIONS.md (14 key decisions)
- [ ] Familiar with React hooks, TypeScript
- [ ] Understand WCAG 2.2 accessibility basics

### Design System Ready
- [ ] Spec 010 (CSS tokens) complete and in use
- [ ] Design tokens available in `_design-tokens.scss`
- [ ] Design system v2.0 in codebase
- [ ] Light/dark theme infrastructure working

### Blockers Addressed (Pre-Implementation)
- [ ] Monitoring owner approved (contact/waitlist notifications)
- [ ] Retention/export policy approved
- [ ] Consent/privacy wording approved
- [ ] Contact confirmation method approved

**Before proceeding:** Confirm all checklist items. If any are blocked, resolve before starting.

---

## 🏗️ Phase 1 Implementation Path

### Milestone 1.1: Shared Infrastructure (Days 1–3, ~18 hours)

**Goal:** Build reusable form submission infrastructure

#### Step 1: Create Transport Layer (T1.1)

**File:** `src/app/utils/netlifyForms.ts`

**What to build:**
```typescript
// Core function signature
export async function submitNetlifyForm(
  formElement: HTMLFormElement,
  formName: string
): Promise<{ success: boolean; error?: string }>

// Key implementation:
// 1. Capture FormData synchronously
// 2. Convert to URLSearchParams (UTF-8, multiline preserved)
// 3. POST to same-origin "/" with application/x-www-form-urlencoded
// 4. Handle errors: network, timeout (3s), non-JSON response
// 5. Return { success: true } or { success: false, error: "..." }
// 6. Never log personal data or use localStorage
```

**Success Criteria:**
- ✅ Handles all payload edge cases (Unicode, plus-addresses, ampersands, multiline)
- ✅ No personal-data logging
- ✅ 3s timeout implemented
- ✅ Type-safe (TypeScript strict mode)
- ✅ Ready for hook integration

**Testing:**
- Write unit tests: edge cases, error handling, encoding
- Test locally with mock form
- Verify payload matches Netlify expectations

**Definition of Done:**
- [ ] Function exports correctly
- [ ] All error scenarios handled
- [ ] Edge cases tested (Unicode, special chars)
- [ ] No PII in logs
- [ ] Ready for T1.2

---

#### Step 2: Create State Hook (T1.2)

**File:** `src/app/hooks/useNetlifyForm.ts`

**What to build:**
```typescript
// Core hook signature
export function useNetlifyForm(
  formName: string,
  onSuccess?: () => void,
  onError?: (error: string) => void
): {
  state: 'idle' | 'pending' | 'success' | 'error';
  error?: string;
  submit: () => Promise<void>;
  reset: () => void;
}

// Key implementation:
// 1. State machine: idle → pending → success/error → retry
// 2. Pending state prevents duplicate submissions
// 3. Field value retention on error
// 4. AbortController for cleanup on unmount
// 5. Callback fires once on success
```

**Success Criteria:**
- ✅ State machine works predictably
- ✅ Prevents rapid duplicate submissions
- ✅ Safe cleanup on unmount
- ✅ Retains field values on error
- ✅ Integrates with submitNetlifyForm()

**Testing:**
- Unit tests: state transitions, cleanup
- Test rapid submissions (verify pending blocks)
- Test unmount (verify no hanging requests)

**Definition of Done:**
- [ ] Hook exports with correct signature
- [ ] State transitions work
- [ ] No duplicate submissions
- [ ] Unmount cleanup works
- [ ] Ready for T1.3

---

#### Step 3: Create Form Config (T1.3)

**File:** `src/app/data/mock/ui/book-forms.ts`

**What to build:**
```typescript
// Core exports
export const ENQUIRY_TYPES = {
  media: 'media',
  speaking: 'speaking',
  events: 'events',
  publisher: 'publisher',
  general: 'general'
} as const;

export const FORM_COPY = {
  draft: { heading, buttonText, pendingMessage, errorMessage, successMessage },
  waitlist: { heading, buttonText, pendingMessage, acknowledgement, errorMessage },
  contact: { heading, buttonText, pendingMessage, successMessage, errorMessage }
};

export const FORM_DESTINATIONS = {
  draft: '/thank-you',
  waitlist: '/thank-you?source=waitlist',
  contact: '/thank-you?source=contact'
};

// Field contracts with validation rules
export const FORM_SCHEMAS = { ... };
```

**Success Criteria:**
- ✅ All form copy centralized
- ✅ No hardcoded strings in components
- ✅ Validation messages included
- ✅ Field contracts match spec

**Testing:**
- Verify all forms have copy
- Check no missing translations/labels
- Validate enum values match spec

**Definition of Done:**
- [ ] All constants exported
- [ ] Type-safe enums and objects
- [ ] Copy review-ready
- [ ] Ready for T1.4–T1.5

---

**Milestone 1.1 Completion Criteria:**
- ✅ All 3 files created and tested to unit level
- ✅ T1.1 transport layer fully functional
- ✅ T1.2 state hook ready for page integration
- ✅ T1.3 form config complete with no hardcoded copy
- ✅ No breaking changes to existing code

---

### Milestone 1.2: Components & Styling (Days 4–5, ~16 hours)

**Parallel Tracks:** T1.4–T1.5 and T1.6–T1.7 can run simultaneously

#### Track A: Components (T1.4–T1.5)

**Files:**
- `src/app/components/common/NetlifyFormFields.tsx`
- `src/app/components/common/FormSubmissionStatus.tsx`

**Key implementation:**
- Hidden form fields (form-name, source-route, netlify-honeypot)
- Submission status display (pending, error, success)
- Aria-live region for screen reader announcements
- Focus management on state change

**Success Criteria:**
- ✅ All hidden fields render correctly
- ✅ Status component displays all states
- ✅ Aria-live announcements work
- ✅ Accessible (WCAG 2.2 AA ready)

#### Track B: Styling (T1.6–T1.7)

**Files:**
- `src/styles/blocks/form-submission.css`
- Update `src/styles/globals.scss`

**Key implementation:**
- BEM naming convention
- Design tokens only (no hardcoded colors)
- Responsive breakpoints (320px, 768px, 1024px, 1366px)
- Light/dark theme support
- Reduced motion support

**Success Criteria:**
- ✅ No hardcoded colors
- ✅ Responsive at all breakpoints
- ✅ Light/dark theme works
- ✅ Reduced motion respected

---

**Milestone 1.2 Completion Criteria:**
- ✅ All 4 components/styles complete
- ✅ No hardcoded colors (all tokens)
- ✅ Responsive tested at 4 breakpoints
- ✅ Ready for page integration

---

### Milestone 1.3: Page Integration (Days 6–10, ~20 hours)

**Sequence:** Always complete BookHomePage first (foundation), then others

#### Step 1: Update BookHomePage.tsx (T1.8)

**Pattern to follow:**
```typescript
export function BookHomePage() {
  const form = useNetlifyForm('draft-unlock', () => {
    navigate('/thank-you');
  });

  return (
    <form onSubmit={form.submit}>
      <input type="email" name="email" required />
      <NetlifyFormFields formName="draft-unlock" sourceRoute="/" />
      <button disabled={form.state === 'pending'}>
        {form.state === 'pending' ? 'Sending...' : 'Request Access'}
      </button>
      <FormSubmissionStatus state={form.state} error={form.error} />
    </form>
  );
}
```

**Checklist:**
- [ ] Form submits to Netlify draft-unlock
- [ ] Email field required and validated
- [ ] Navigates to /thank-you on success
- [ ] Retains email on error
- [ ] Accessible feedback provided

#### Step 2–5: Update Other Pages (T1.9–T1.12)

Apply same pattern to:
- ReadDraftPage.tsx (sourceRoute="/read-the-draft")
- ReadBookPage.tsx (sourceRoute="/read-the-book")
- WaitlistPage.tsx (formName="waitlist", no navigation)
- ContactPage.tsx (formName="contact", all fields)

---

**Milestone 1.3 Completion Criteria:**
- ✅ All 5 pages updated with forms
- ✅ Forms live and functional
- ✅ Happy path verified (manual testing)
- ✅ No breaking changes to pages

---

### Milestone 1.4: Pre-Deployment QA (Days 11–15, ~10 hours)

**Key QA Tasks:**

#### T1.15: Accessibility Audit
- Run axe DevTools on all 5 form pages
- Verify WCAG 2.2 AA compliance
- Test keyboard navigation (Tab, Enter, Escape)
- Test screen reader (NVDA, JAWS, VoiceOver)
- Verify aria-live announcements

**Success:** All pages pass axe scan with no violations

#### T1.16: Security & Input Validation
- Verify no PII logging (console, network tab, localStorage)
- Test special characters in email (< > & " ')
- Verify same-origin POST only
- Test honeypot field (hidden, not keyboard-accessible)
- Test form validation (empty fields, invalid email)

**Success:** No XSS, CSRF, or data exposure vulnerabilities

#### T1.17: Performance & Responsiveness
- Test submission timeout (3s)
- Test responsive breakpoints (320px, 768px, 1024px, 1366px)
- Test mobile touch targets (44×44px minimum)
- Verify light/dark theme works
- Check Core Web Vitals

**Success:** Submission <3s, responsive at all breakpoints

#### T1.18: Error Handling & Edge Cases
- Test network error (disconnect, retry)
- Test slow network (timeout scenario)
- Test rapid submissions (pending state blocks)
- Test multiline text (preserve newlines)
- Test special characters (ampersands, plus-addresses)

**Success:** All error scenarios handled gracefully

#### T1.19: Copy & Messaging Review
- Verify all labels are clear and accessible
- Verify success messages are truthful (no false promises)
- Verify error messages are specific and actionable
- Verify no auto-enrolment language

**Success:** All copy is accurate and matches spec

#### T1.20: Browser & Device Testing
- Test Chrome, Firefox, Safari (latest versions)
- Test mobile Chrome (Android), Safari (iOS)
- Verify no console errors/warnings

**Success:** Forms work across all major browsers

#### T1.21: Netlify Form Detection & Configuration
- Build and deploy to Netlify preview
- Verify forms appear in Netlify dashboard
- Test honeypot (submit with field filled, verify silent rejection)
- Verify form submissions recorded

**Success:** Netlify recognizes all 3 forms, submissions recorded

---

**Milestone 1.4 Completion Criteria:**
- ✅ All QA checks passed
- ✅ WCAG 2.2 AA compliant
- ✅ No security vulnerabilities
- ✅ Netlify forms detected and working
- ✅ Ready for Phase 2

---

## 🧪 Phase 2 Implementation Path (High-Level)

**Phase 2 Timeline:** Weeks 4–5 (25–50 hours)

### Milestone 2.1: Comprehensive Testing
- Unit tests (netlifyForms.ts, useNetlifyForm.ts): 85%+ coverage
- Integration tests (components, pages): 80%+ coverage
- E2E tests (Playwright): all 3 form flows + error scenarios
- **Success:** All tests passing, 80%+ coverage

### Milestone 2.2: Documentation & Monitoring
- Implementation README (architecture, files, usage)
- Troubleshooting guide (common issues, debugging)
- Monitoring setup (error tracking, submission tracking)
- **Success:** Knowledge transfer ready

### Milestone 2.3: Deployment & Verification
- Deploy to production
- Run smoke tests (all 3 forms working)
- Monitor 24+ hours for errors
- **Success:** Live and stable in production

---

## 🎯 Success Criteria Checklist

### Phase 1 Complete When:
- [ ] All 28 tasks completed
- [ ] All 3 forms live on 5 pages
- [ ] All QA checks passed (accessibility, security, performance)
- [ ] No breaking changes to existing pages
- [ ] Ready to merge to main

### Phase 2 Complete When:
- [ ] 80%+ test coverage
- [ ] All E2E tests passing
- [ ] Documentation complete
- [ ] Deployed to production
- [ ] 24-hour monitoring complete with no critical issues

### Epic #16 Complete When:
- [ ] All 9 linked issues closed
- [ ] Specification requirements met
- [ ] No manual form submissions or Typeform fallback
- [ ] All 3 forms capturing to Netlify
- [ ] Next epic (#374) ready to start

---

## 📊 Tracking & Monitoring

### Daily Progress Tracking
- Track time spent on each task
- Update task status (not started → in progress → complete)
- Note any blockers
- Document decisions made

### Weekly Checkpoints
- **Week 1 (M1.1):** Infrastructure complete, ready for components
- **Week 2 (M1.2–M1.3):** Components and pages integrated
- **Week 3 (M1.4):** QA complete, ready for Phase 2
- **Week 4 (M2.1):** Testing complete
- **Week 5 (M2.2–M2.3):** Deployed and monitoring

### Blocking Issues Protocol
1. Document the blocker clearly
2. Try to resolve within 1 day
3. If unresolved, escalate (ask for help)
4. Record impact on timeline
5. Continue with other tasks if possible

---

## 🤝 Communication & Code Review

### Commits
- One commit per task (or logical grouping)
- Commit message format: `feat(spec-016): {task} — {description}`
- Example: `feat(spec-016): Create netlifyForms.ts transport layer with error handling`
- Link to spec in commit description

### Pull Request
- Create PR after M1.4 (Phase 1 complete)
- Title: `feat: Implement Netlify Forms Capture (Spec 016)`
- Description: Summarize Phase 1 work, link to epic #16
- Request review from project maintainers

### Documentation
- Update README.md if implementation differs from spec
- Add comments for non-obvious code
- Document any trade-offs made

---

## ⚠️ Common Pitfalls to Avoid

| Pitfall | Impact | How to Avoid |
|---------|--------|-------------|
| Hardcoded colors instead of tokens | 🔴 CI failure | Always use --color-* tokens (see _design-tokens.scss) |
| Logging PII | 🔴 Security risk | Never console.log(formData) or response body |
| Browser localStorage | 🔴 Spec violation | Never use localStorage; use state only |
| Duplicate prevention across pages | 🟡 Unnecessary complexity | Each page form is independent (clarification Q1.1) |
| Routing per enquiry type | 🟡 Out of scope | Enquiry types captured only (Phase 2 work) |
| Auto-retry on failure | 🟡 Frustrating UX | Explicit retry only (user click) |
| AAA accessibility when AA sufficient | 🟡 Scope creep | AA mandatory, AAA optional |
| Missing error message text | 🟡 Accessibility issue | Always display text, not color-only |
| Forgetting about honeypot | 🟡 Spam vulnerability | Hidden input name="netlify-honeypot" |
| Not testing on Netlify preview | 🔴 Production surprise | Test form detection early (T1.21) |

---

## 🚀 Starting Now: First Steps

**Right now:**
1. Create git branch: `git checkout -b feat/netlify-forms-capture`
2. Open tasks.md and start T1.1 (transport layer)
3. Create file: `src/app/utils/netlifyForms.ts`
4. Write function signature and JSDoc
5. Implement FormData → URLSearchParams → fetch POST
6. Write unit tests for edge cases

**By end of Day 1:**
- T1.1 transport layer complete and tested

**By end of Day 3 (M1.1):**
- T1.1 transport ready
- T1.2 hook ready
- T1.3 config ready
- Ready to start T1.4–T1.5 (components)

---

## 📚 Quick Reference

| Resource | Location | Purpose |
|----------|----------|---------|
| **Spec** | spec.md | Requirements & acceptance criteria |
| **Plan** | plan.md | Timeline, milestones, dependencies |
| **Tasks** | tasks.md | 41 actionable tasks with checklists |
| **Clarifications** | CLARIFICATIONS.md | 14 key decisions explained |
| **Design Tokens** | Spec 010 / _design-tokens.scss | Available tokens for styling |
| **Form Copy** | book-forms.ts | Centralized form labels & messages |
| **Netlify Docs** | https://docs.netlify.com/forms/setup/ | Official Netlify forms documentation |

---

## ✨ You're Ready to Build

**Current Status:**
- ✅ Specification complete and unambiguous
- ✅ Implementation plan clear (8 milestones)
- ✅ All 41 tasks documented and ready
- ✅ All ambiguities clarified
- ✅ All QA gates passed

**Next Step:** Start Phase 1, Milestone 1.1 (Days 1–3) with T1.1 (transport layer)

**Timeline:** 5 weeks to production deployment with all three forms live

**Branch:** `feat/netlify-forms-capture` → PR #816 (ready for review after Phase 1)

---

**Good luck! You've got this. 🚀**

---

*Implementation guide for Specification 016 — Netlify Forms Capture. Last updated: 2026-12-12*
