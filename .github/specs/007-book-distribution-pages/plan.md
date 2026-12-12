# Implementation Plan — Specification 007: Book Distribution Pages

**Status:** 📋 Planning Phase (Locked)  
**Version:** 2.0.0 (Updated Dec 12, 2026)  
**Branch:** feat/spec-007-book-distribution-pages  
**Owner:** Ash Shaw (ashley@lightspeedwp.agency)

---

## Executive Summary

**Objective:** Implement a unified book distribution landing page (`/distribution`) with 4 distribution channels (Print POD, Digital PDF, Affiliate Links, Mailing List), integrated with Spec 016 (Netlify Forms), styled with Spec 010 (CSS Tokens), and meeting WCAG 2.2 AA accessibility compliance.

**Scope:** Single landing page, 4 form types (via Spec 016), responsive design, 14 acceptance criteria.

**Timeline:** 3–4 weeks estimated implementation (Dec 17 start → Jan 7 completion)

**Effort:** ~80–100 hours (1 developer, full-time)

---

## 2. Phased Implementation Approach

### Phase 1: Foundation & Setup (3–4 days)
**Goal:** Establish page structure, component hierarchy, design token integration.

**Deliverables:**
- Distribution page component scaffold (`/distribution` route)
- Design token imports from Spec 010 (verify all tokens available)
- Responsive grid layout (desktop → tablet → mobile)
- Navigation breadcrumbs component
- CSS module structure aligned with design tokens

**Dependencies:** Spec 010 (✅ available), Spec 004 (✅ available)

**Effort:** ~15 hours | **Timeline:** Dec 17–19

---

### Phase 2: Content & Components (4–5 days)
**Goal:** Build reusable channel card, product preview, and static content sections.

**Deliverables:**
- ChannelCard component (title, description, price, CTA button)
- ProductPreview component (cover image with fallback, book info)
- PageHeader component (hero image, headline)
- PricingDisplay component
- ReviewsSection component (placeholder for Spec 002)
- FAQ component (expandable Q&A)
- SocialLinks component (share buttons)
- Distribution data config (prices, affiliate links with UTM params)

**Effort:** ~20 hours | **Timeline:** Dec 20–24

---

### Phase 3: Form Integration (5–6 days)
**Goal:** Integrate Spec 016 (Netlify Forms) for all 3 form types.

**Deliverables:**
- PODForm component (name, email, quantity, shipping address)
- PDFForm component (email, format preference)
- MailingListForm component (email, name, interests)
- Form state management (React hooks)
- Form validation (client-side, before submission)
- Success/error message handling
- Form reset on successful submission
- Analytics event tracking per form type

**Dependencies:** Spec 016 (Netlify Forms API endpoints)

**Effort:** ~25 hours | **Timeline:** Dec 25–30

---

### Phase 4: Styling & Responsive Design (3–4 days)
**Goal:** Apply design tokens, ensure responsive design across all breakpoints.

**Deliverables:**
- Apply Spec 010 design tokens to all components
- Responsive breakpoints: 320px, 768px, 1024px, 1366px
- Mobile-first CSS structure
- Hover states and focus indicators (WCAG 2.2)
- Dark mode support (if design tokens include)

**Effort:** ~15 hours | **Timeline:** Dec 30–Jan 2

---

### Phase 5: Accessibility & Testing (3–4 days)
**Goal:** Ensure WCAG 2.2 AA compliance and comprehensive test coverage.

**Deliverables:**
- Keyboard navigation (Tab, Enter, Escape)
- Screen reader testing (NVDA, VoiceOver)
- Form label associations
- Focus management and indicators
- Color contrast validation (≥4.5:1)
- Touch target sizing (≥44×44px)
- Jest unit tests (components, validation)
- Vitest integration tests (form submission)
- Playwright E2E tests (user flows)

**Effort:** ~20 hours | **Timeline:** Jan 2–5

---

### Phase 6: Performance & Optimization (2–3 days)
**Goal:** Achieve performance targets and optimize for Core Web Vitals.

**Deliverables:**
- Image lazy loading (below-fold images)
- CSS code splitting
- JS bundle optimization
- Lighthouse audit (target ≥90 score)
- Core Web Vitals testing (LCP < 2.5s, FID < 100ms, CLS < 0.1)
- Mobile performance testing (Moto G5 or similar)

**Effort:** ~12 hours | **Timeline:** Jan 5–6

---

### Phase 7: Review, QA & Merge (2–3 days)
**Goal:** Final validation, code review, and merge to main.

**Deliverables:**
- Final acceptance criteria checklist (14 items)
- Code review (against CLAUDE.md standards)
- QA testing (manual regression)
- Documentation (component README)
- PR review and merge
- CHANGELOG update

**Effort:** ~10 hours | **Timeline:** Jan 6–7

---

**Total Effort:** ~117 hours | **Timeline:** 3–4 weeks (Dec 17 → Jan 7)

---

## 3. Technical Details

### Technology Stack
- **Language:** TypeScript with React (existing)
- **Styling:** Spec 010 CSS Token system (design tokens, no hardcoded colors/spacing)
- **Forms:** Spec 016 (Netlify Forms) for form submissions
- **Testing:** Jest (units), Vitest (integration), Playwright (E2E)
- **Build:** Vite (existing)

### Key Dependencies
- Spec 010 CSS Tokens (✅ available, required)
- Spec 004 Navigation (✅ available, required)
- Spec 016 Netlify Forms (in progress, non-blocking)
- Spec 002 Media Library (optional, use placeholder)

### Performance Targets
- Page load: < 2 seconds (90th percentile)
- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Mobile optimization: Lighthouse ≥90 score
- Form submission response: < 1 second

### Accessibility Requirements
- WCAG 2.2 AA compliance
- Keyboard navigation (Tab, Enter, Escape)
- Screen reader support
- Color contrast ≥4.5:1 for text
- Touch targets ≥44×44px

### Scope Summary
- 1 main page (`/distribution`)
- 3 Netlify Forms (POD, PDF, Mailing List)
- 4 distribution channels
- 7 content sections (header, cards, preview, pricing, reviews, FAQ, social)
- ~1,500–2,000 LOC estimated

---

## 4. Project Structure

### Source Code (repository root)

```text
src/
├── pages/
│   └── Distribution.tsx                # /distribution landing page
│
├── components/
│   ├── Distribution/
│   │   ├── DistributionPage.tsx       # Main page component
│   │   ├── PageHeader.tsx             # Hero section
│   │   ├── ChannelCard.tsx            # Reusable card for each channel
│   │   ├── ProductPreview.tsx         # Book cover, description, quick facts
│   │   ├── PricingDisplay.tsx         # Channel-specific pricing
│   │   ├── ReviewsSection.tsx         # Testimonials (placeholder)
│   │   ├── FAQSection.tsx             # Expandable Q&A
│   │   └── SocialLinks.tsx            # Share buttons
│   │
│   ├── Forms/
│   │   ├── PODForm.tsx                # Netlify Form for print orders
│   │   ├── PDFForm.tsx                # Netlify Form for digital download
│   │   ├── MailingListForm.tsx        # Netlify Form for email subscription
│   │   ├── FormSuccess.tsx            # Success message component
│   │   └── FormError.tsx              # Error message component
│
├── data/
│   └── distributionChannels.ts        # Channel definitions, prices, affiliate links
│
├── utils/
│   ├── validation.ts                  # Form validation logic
│   ├── analytics.ts                   # Event tracking (GA4, etc.)
│   └── constants.ts                   # URL constants, event names
│
└── styles/
    └── distribution.module.css         # Page-specific styles (design tokens)

tests/
├── unit/
│   ├── components/ChannelCard.spec.tsx
│   ├── components/Forms/*.spec.tsx
│   └── utils/validation.spec.ts
│
├── integration/
│   ├── distribution-form-submission.spec.ts
│   └── distribution-navigation.spec.ts
│
└── e2e/
    ├── distribution-pod-flow.spec.ts       # User flow: POD order
    ├── distribution-pdf-flow.spec.ts       # User flow: PDF download
    └── distribution-mailing-list-flow.spec.ts # User flow: Email signup
```

**Structure Decision:** Colocated components with page-specific module CSS. All forms integrated with Spec 016 (Netlify Forms). Testing organized by type (unit, integration, E2E). No backend service needed (Netlify Forms handles submissions).

---

## 5. Milestone Definitions

| Milestone | Phase(s) | Deliverable | Success Criteria | Estimated Date |
|-----------|----------|-------------|-----------------|-----------------|
| **M1: Foundation Ready** | Phase 1 | Page scaffold, layout, design token integration | Route renders, tokens available, responsive grid | Dec 19 |
| **M2: Components Built** | Phase 2 | All content components (cards, preview, sections) | Components render without errors, design matches spec | Dec 23 |
| **M3: Forms Integrated** | Phase 3 | Spec 016 forms working, state managed, validation live | Forms submit to Netlify, success messages show, tracking active | Dec 27 |
| **M4: Styled & Responsive** | Phase 4 | Tokens applied, responsive at all breakpoints | Mobile/tablet/desktop look consistent, design token compliance ✅ | Dec 30 |
| **M5: Accessible & Tested** | Phase 5 | Keyboard navigation, screen reader, test suite | WCAG 2.2 AA validated, 80%+ test coverage, no console errors | Jan 2 |
| **M6: Optimized & Performance** | Phase 6 | Performance metrics met, Lighthouse ≥90 | LCP < 2.5s, FID < 100ms, CLS < 0.1, Lighthouse score ≥90 | Jan 4 |
| **M7: Shipped** | Phase 7 | Merged to main, release notes published | PR merged, all CI checks passing, in production | Jan 7 |

---

## 6. Risk Assessment & Mitigation

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| **Spec 016 delays form endpoints** | Medium | High | Use mock form submissions during Phase 3; integrate actual endpoints when ready |
| **Design token naming conflicts** | Low | Medium | Verify token availability in Phase 1; create token reference doc |
| **Accessibility gaps (WCAG 2.2)** | Medium | High | Allocate Phase 5 testing early; use axe DevTools during development |
| **Performance targets missed** | Low | Medium | Start image optimization & lazy loading in Phase 6; test on Moto G5 early |
| **Form validation complexity** | Low | Medium | Build validation library once; reuse across all 3 forms |
| **Image fallback issues** | Low | Low | Test placeholder rendering; ensure graceful degradation |
| **Mobile touch target sizing** | Low | Low | Use design system button sizing; validate in Phase 5 |

---

## 7. Success Criteria Checklist

### Specification Requirements
- [ ] Single landing page at `/distribution` route
- [ ] 4 distribution channels visible (POD, PDF, Affiliate, Mailing List)
- [ ] Design consistent with Spec 010 (CSS tokens)
- [ ] Navigation from Spec 004 integrated (breadcrumbs)
- [ ] All forms integrated with Spec 016 (Netlify Forms)

### Functional Requirements
- [ ] ChannelCard component renders correctly
- [ ] ProductPreview component with fallback image
- [ ] All 3 forms (POD, PDF, Mailing List) submit successfully
- [ ] Forms validate client-side before submission
- [ ] Success messages display on successful submission
- [ ] Forms reset after successful submission
- [ ] Affiliate links open in new tab
- [ ] External links include UTM parameters

### Non-Functional Requirements
- [ ] Page load time < 2 seconds (90th percentile)
- [ ] Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- [ ] Lighthouse score ≥90
- [ ] WCAG 2.2 AA compliance verified (axe DevTools)
- [ ] Mobile touch targets ≥ 44×44px
- [ ] Keyboard navigation fully functional (Tab, Enter, Escape)
- [ ] Screen reader announces all content and form fields
- [ ] No hardcoded colors (all from Spec 010 tokens)
- [ ] No hardcoded spacing (all from design token scale)

### Testing & Quality
- [ ] Unit test coverage ≥80% (Jest)
- [ ] Integration tests for form submission (Vitest)
- [ ] E2E tests for user flows (Playwright)
- [ ] All tests passing (1,690+ suite)
- [ ] No console errors or warnings
- [ ] No ESLint or Stylelint violations
- [ ] Build validation passing
- [ ] CI/CD checks passing

### Accessibility
- [ ] All form labels associated with inputs
- [ ] Focus indicators visible (≥3:1 contrast)
- [ ] Color contrast ≥4.5:1 for text
- [ ] Heading hierarchy correct (H1, H2, H3)
- [ ] Image alt text present (or placeholder)
- [ ] Form validation messages clear
- [ ] Error messages associated with inputs

---

## 8. Dependencies & Blockers

### Critical Dependencies
- ✅ **Spec 010 (CSS Tokens)** — Required, available, locked
- ✅ **Spec 004 (Navigation)** — Required, available, locked
- ✅ **Spec 016 (Netlify Forms)** — Required, non-blocking (can proceed in parallel)

### Non-Blocking Dependencies
- **Spec 002 (Media Library)** — Optional for book cover image. Use placeholder until available.

### Blockers Identified
- None. All critical dependencies are available or non-blocking.

---

## 9. Timeline & Effort Summary

| Phase | Duration | Effort | Start | End |
|-------|----------|--------|-------|-----|
| **Phase 1: Foundation** | 3–4 days | 15 hrs | Dec 17 | Dec 19 |
| **Phase 2: Components** | 4–5 days | 20 hrs | Dec 20 | Dec 24 |
| **Phase 3: Forms** | 5–6 days | 25 hrs | Dec 25 | Dec 30 |
| **Phase 4: Styling** | 3–4 days | 15 hrs | Dec 30 | Jan 2 |
| **Phase 5: A11y & Testing** | 3–4 days | 20 hrs | Jan 2 | Jan 5 |
| **Phase 6: Performance** | 2–3 days | 12 hrs | Jan 5 | Jan 6 |
| **Phase 7: Review & Merge** | 2–3 days | 10 hrs | Jan 6 | Jan 7 |
| **TOTAL** | **3–4 weeks** | **117 hrs** | **Dec 17** | **Jan 7** |

**Team Size:** 1 developer (full-time)  
**Dependency Risk:** Low (Spec 016 is non-blocking)  
**Timeline Confidence:** High (3-week aggressive, 4-week conservative)

---

## 10. Next Steps

1. ✅ **Specification LOCKED** (Dec 12)
2. ✅ **Clarification COMPLETE** (Dec 13)
3. 🔄 **Planning Phase ACTIVE** (Dec 14–15) → This document
4. 🔄 **Task Breakdown** (`/speckit-tasks`) — Dec 15–16
5. 🔄 **Implementation Ready** (Dec 17 start)

---

## Sign-Off

**Implementation Plan APPROVED** ✅

- **Owner:** Ash Shaw (ashley@lightspeedwp.agency)
- **Date:** 2026-12-12
- **Status:** Ready for `/speckit-tasks` phase

---

**Maintained by:** Ash Shaw  
**Branch:** feat/spec-007-book-distribution-pages  
**Version:** 2.0.0 (Updated Dec 12, 2026)
