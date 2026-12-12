# Specification 007: Book Distribution Pages

**Status:** 🔒 Specification Phase (Locked)  
**Version:** 1.0.0  
**Last Updated:** 2026-12-12  
**Branch:** feat/spec-007-book-distribution-pages  
**Owner:** Ash Shaw (ashley@lightspeedwp.agency)

---

## 1. Feature Overview

**Book Distribution Pages** provides a unified interface for readers to access and purchase "This One Time on Acid" across multiple distribution channels (print, digital, direct sales). Pages integrate with Spec 016 (Netlify Forms) to handle distribution requests, inquiries, and purchase flows.

### Goals
- 🎯 Centralize all book distribution options in one discoverable location
- 🎯 Streamline reader journey from browsing → selecting distribution method → completing purchase
- 🎯 Leverage Spec 016 (Netlify Forms) for seamless form submissions
- 🎯 Maintain design consistency with Spec 010 (CSS Token Modernization)
- 🎯 Achieve WCAG 2.2 AA accessibility compliance

---

## 2. Scope Clarification (Locked Decisions)

### 2.1 Page Scope & Purpose ✅ LOCKED

**Distribution Channels:**
- ✅ Print-on-demand (POD) via BookBaby/IngramSpark
- ✅ Direct sales (PDF download from site)
- ✅ Affiliate links (Amazon, B&N, Goodreads)
- ✅ Email subscription (mailing list signup)

**Page Structure:**
- ✅ **Single landing page** (`/distribution`) with all channels visible
- ✅ Channel cards with individual CTAs
- ✅ Not a multi-step flow—each channel is independent
- ✅ Type: Sales/distribution landing page (not fulfillment flow)

### 2.2 Content & Design ✅ LOCKED

**Required Content Sections:**
1. **Page Header** — Hero image + headline ("Get Your Copy")
2. **Channel Cards Grid** (4 columns on desktop, 1 on mobile):
   - Print edition (POD)
   - Digital edition (PDF)
   - Affiliate links (Amazon, B&N)
   - Mailing list signup
3. **Product Preview** — Book cover, excerpt, key info
4. **Pricing Display** — Price ranges per channel
5. **User Reviews/Testimonials** (if Media Library available)
6. **FAQ Section** (common distribution questions)
7. **Social Links** — Share buttons

**Design System:**
- ✅ Design tokens from Spec 010 (CSS Token Modernization)
- ✅ Navigation from Spec 004 (Book Website Navigation)
- ✅ Color palette: 9-color palette from Spec 010
- ✅ Responsive: 320px, 768px, 1024px, 1366px breakpoints

**Forms Integration:**
- ✅ Powered by Spec 016 (Netlify Forms)
- ✅ Form types: POD order, PDF download request, mailing list signup

### 2.3 User Flows ✅ LOCKED

**Primary Flow:**
```txt
Landing (/distribution) 
  → View channel cards
  → Select distribution method
  → Click CTA
  → Form submission (Netlify Forms)
  → Confirmation page or message
```

**Post-Submission:**
- POD orders → Redirect to external vendor (BookBaby/Ingram)
- PDF downloads → Email link or direct download trigger
- Affiliate links → Open in new tab (external site)
- Mailing list → Confirmation message, email verification

**No multi-page flow.** All channels on one page.

### 2.4 Technical Integration ✅ LOCKED

**Integrations:**
- ✅ **Spec 016 (Netlify Forms)** — Form submissions for POD, PDF, mailing list
- ✅ **Spec 010 (CSS Tokens)** — All styling uses design token variables
- ✅ **Spec 004 (Navigation)** — Site header + footer navigation
- ✅ **Spec 002 (Media Library)** — Book cover image, testimonial assets (if available)
- ✅ **React components** — Single-page app pattern (not SSG/SSR initially)

**No dependencies on:**
- Spec 005 (Reader Access) — This is distribution, not authentication
- Spec 008 Phase 2b — Can proceed in parallel, not blocked

### 2.5 Success Metrics ✅ LOCKED

**Performance Targets:**
- Page load: < 2 seconds (90th percentile)
- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Mobile optimization: 90+ Lighthouse score

**Business Metrics:**
- Form submission success rate: > 95%
- Click-through rate per channel: Track separately
- Conversion rate: Baseline in first month

**Compliance:**
- ✅ WCAG 2.2 AA compliance
- ✅ All buttons ≥ 44×44px touch targets
- ✅ Keyboard navigation fully functional
- ✅ Screen reader support

---

## 3. Detailed Requirements

### 3.1 Functional Requirements

**F1: Distribution Channel Display**
- Display 4 distribution channels in responsive card grid
- Each card shows channel name, description, price, CTA button
- Cards responsive: 1 column (mobile), 2 columns (tablet), 4 columns (desktop)

**F2: Form Integration (Spec 016)**
- POD form: Name, email, quantity, shipping address
- PDF form: Email, format preference (single-sided, double-sided)
- Mailing list form: Email, name, interests (optional)

**F3: Product Preview**
- Book cover image (Spec 002 Media Library)
- Book title, author, brief description
- Price range display
- Quick facts (pages, publication date, ISBN if available)

**F4: User Navigation**
- Link from main navigation to `/distribution` page
- Breadcrumb navigation showing current page
- Link back to book detail page

**F5: Confirmation & Success**
- Form submission success message
- Order tracking info (if applicable)
- Next steps messaging

### 3.2 Non-Functional Requirements

**NF1: Performance**
- Initial page load: < 2 seconds
- Form submission response: < 1 second
- Image optimization: Lazy loading for below-fold content

**NF2: Accessibility (WCAG 2.2 AA)**
- All interactive elements keyboard navigable
- Form labels properly associated
- Color contrast ≥ 4.5:1 for text
- Touch targets ≥ 44×44px

**NF3: Design System Compliance**
- All colors use Spec 010 tokens
- All spacing uses design token scale
- All typography uses design token fonts
- All animations use design token transitions

**NF4: Security**
- Form submissions handled by Spec 016 (secure Netlify Forms)
- No sensitive data stored on client
- HTTPS enforced

---

## 4. Acceptance Criteria

- [ ] Page loads in < 2 seconds (90th percentile, test on Moto G5)
- [ ] All 4 distribution channels visible and functional
- [ ] Forms submit successfully to Spec 016 (Netlify Forms)
- [ ] WCAG 2.2 AA compliance verified (axe DevTools)
- [ ] Responsive at all 4 breakpoints (320px, 768px, 1024px, 1366px)
- [ ] All design tokens from Spec 010 used (zero hardcoded colors/spacing)
- [ ] Navigation breadcrumbs display correctly
- [ ] Form confirmation messages show on success
- [ ] Mobile touch targets ≥ 44×44px
- [ ] Keyboard navigation fully functional (Tab, Enter, Escape)
- [ ] Screen reader announces all content and form fields
- [ ] No console errors or warnings
- [ ] All tests passing (jest + Vitest)
- [ ] Build validation passing

---

## 5. Assumptions & Dependencies

### Dependencies
- ✅ **Spec 016 (Netlify Forms)** — Required for form submissions
- ✅ **Spec 010 (CSS Tokens)** — Required for design consistency
- ✅ **Spec 004 (Navigation)** — Required for header/footer
- 🔶 **Spec 002 (Media Library)** — Optional (use placeholder until available)

### Assumptions
- POD fulfillment handled by external vendor (BookBaby/IngramSpark)
- PDF downloads triggered via Netlify Form submission
- Mailing list integration via Netlify Forms webhook
- No real-time inventory tracking needed
- Forms will not require custom backend logic

### Technical Assumptions
- React component library available from existing codebase
- Spec 010 CSS tokens fully available and imported
- Spec 016 Netlify Forms ready for integration
- Build system (Vite/Next.js) configured and working

---

## 6. Out of Scope

- ❌ Inventory management system
- ❌ Real-time order tracking dashboard
- ❌ Author royalty reports
- ❌ Multi-currency pricing
- ❌ Subscription/recurring billing
- ❌ Advanced analytics dashboard
- ❌ Email automation (beyond form submission)

---

## 7. Timeline & Phases

**Specification Phase:** Dec 12–13 (LOCKED Dec 13) ✅  
**Planning Phase:** Dec 14–15 (Plan + Task breakdown)  
**Implementation Phase:** Dec 17+ (Ready for development)

**Expected Duration:** 3–4 weeks implementation (pending resource allocation)

---

## 8. Success Definition

**Specification is LOCKED when:**
- ✅ All 5 scope clarification questions answered
- ✅ All requirements documented
- ✅ All acceptance criteria defined
- ✅ All dependencies identified
- ✅ Timeline estimated

**Implementation is COMPLETE when:**
- ✅ All acceptance criteria met
- ✅ WCAG 2.2 AA compliance verified
- ✅ All tests passing
- ✅ Performance targets met
- ✅ Design token compliance verified
- ✅ PR reviewed and merged to main

---

## 9. Decisions Locked

| Decision | Locked | Rationale |
|----------|--------|-----------|
| Single landing page (not multi-page flow) | ✅ Yes (Dec 12) | Simpler UX, all channels discoverable |
| 4 distribution channels | ✅ Yes (Dec 12) | Covers print, digital, affiliate, email |
| Netlify Forms for submission | ✅ Yes (Dec 12) | Native integration via Spec 016 |
| Design tokens from Spec 010 | ✅ Yes (Dec 12) | Consistency with design system |
| WCAG 2.2 AA compliance | ✅ Yes (Dec 12) | Standard for all site pages |

---

## 10. Next Steps

1. ✅ **Specification LOCKED** (Dec 12)
2. 🔄 **Clarification Phase** (`/speckit-clarify`) — Dec 13
3. 🔄 **Planning Phase** (`/speckit-plan`) — Dec 14–15
4. 🔄 **Task Breakdown** (`/speckit-tasks`) — Dec 15–16
5. 🔄 **Implementation Ready** (Dec 17)

---

**Specification Status:** 🔒 LOCKED — Ready for `/speckit-clarify` phase

**Maintained by:** Ash Shaw (ashley@lightspeedwp.agency)  
**Branch:** feat/spec-007-book-distribution-pages  
**Version:** 1.0.0
