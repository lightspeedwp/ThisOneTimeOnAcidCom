# Specification 008: Clarification Questions

**Spec:** CSS Migration & Page Design Alignment (Phase 2)  
**Created:** 2026-12-09  
**Status:** 🔵 Awaiting Stakeholder Clarification  
**Owner:** Ash (product/design decision) + Team (technical feasibility)

---

## High-Priority Clarifications (MUST RESOLVE BEFORE PLANNING)

### Q1: Legal Content Source & Timeline ⚠️

**Ambiguity:** Spec assumes legal team provides /terms & /privacy content, but no timeline specified.

**Current Assumption:**
- Placeholder content marked for legal review (M2.2 deliverable)
- Content sign-off by Dec 15 (Section 10, Decision Points)

**Questions:**
1. Who is the "legal team" and are they available during Phase 2 (Dec 10–18)?
2. What is the LATEST we can proceed without legal content being final? (Can we ship with placeholders?)
3. Should /terms & /privacy pages be gated/published, or live from day one?
4. Do we need legal team sign-off BEFORE merging, or can it happen post-launch?

**Impact:** Critical — M2.2 depends on content availability.

**Decision Needed By:** Dec 10 (before M2.2 starts)

---

### Q2: CSS Tooling & Architecture Confirmation ⚠️

**Ambiguity:** Spec lists "PostCSS, Tailwind (or CSS-in-JS)" but doesn't confirm which one is actually used.

**Current Assumption:**
- Spec 004 uses CSS variables + design tokens
- PostCSS/Tailwind/CSS-in-JS are all compatible

**Questions:**
1. Which CSS tool is currently in use? (PostCSS + vanilla CSS? Tailwind CSS? CSS-in-JS like styled-components?)
2. How are design tokens exposed? (CSS variables? JavaScript objects? Both?)
3. What's the preferred approach for token usage on legacy pages?
4. Are there any third-party component libraries that also need CSS migration?

**Impact:** High — Affects M2.1 migration patterns, testing strategy, and effort estimates.

**Decision Needed By:** Dec 10 (before M2.1 starts)

---

### Q3: Page Scope — "5 Legacy Pages" Definition ⚠️

**Ambiguity:** Spec lists 5 pages (homepage, /about, /contact, /portfolio, /services) but doesn't confirm if these are the ONLY pages to update.

**Current Assumption:**
- These 5 are the primary pages to migrate
- Sub-pages, special pages (404, 500, etc.), and other content pages are out of scope

**Questions:**
1. Are there other primary pages we should include? (e.g., blog, case studies, blog post templates)
2. Should sub-pages follow the same migration pattern? (If /portfolio has case study sub-pages, do they migrate too?)
3. What about template pages (404 error page, 500 error page, maintenance page)?
4. Are there draft/staging pages or admin pages that need CSS updates?

**Impact:** Medium — Affects scope, effort estimates, and M2.3 timeline.

**Decision Needed By:** Dec 10

---

### Q4: WCAG Compliance Level — AA vs. AAA ⚠️

**Ambiguity:** Goal says "WCAG 2.2 AA/AAA" but doesn't clarify which is mandatory vs. aspirational.

**Current Assumption:**
- Must-have: WCAG 2.2 AA (Section 4, Primary)
- Nice-to-have: WCAG 2.2 AAA (implied but not explicit)

**Questions:**
1. Is WCAG 2.2 AA the minimum requirement for all pages?
2. Are there specific pages that should aim for AAA? (e.g., /about could be more accessible)
3. What is the enforcement mechanism? (Automated tools + manual testing?)
4. Should we exclude specific criteria (e.g., keyboard-only navigation if not critical)?

**Impact:** Medium — Affects testing strategy, accessibility audit depth, and QA effort.

**Decision Needed By:** Dec 13 (can proceed with AA assumption)

---

## Medium-Priority Clarifications (SHOULD RESOLVE BEFORE PLANNING)

### Q5: Performance Baseline & Targets

**Ambiguity:** Spec says "Core Web Vitals maintained" but doesn't define the baseline or acceptable regression threshold.

**Current Assumption:**
- Baseline: Current metrics on main branch
- Acceptable regression: <10% (Section M2.4)
- Target: LCP < 2.5s, INP < 100ms, CLS < 0.1

**Questions:**
1. What are the current baseline Core Web Vitals for each page?
2. Is the <10% regression threshold acceptable, or should we aim for no regression?
3. Should CSS bundle size reduction be a priority in this phase?
4. Do we have Lighthouse CI configured to track metrics?

**Impact:** Medium — Affects M2.4 acceptance criteria and QA validation.

**Decision Needed By:** Dec 13

---

### Q6: Theme Support — Light/Dark Mandatory?

**Ambiguity:** Spec requires "light/dark theme switching works" but doesn't clarify if this is mandatory for all pages or optional.

**Current Assumption:**
- Theme support is a must-have (Section F5)
- Applies to all 7 pages (5 existing + 2 new)

**Questions:**
1. Is light/dark theme support mandatory for ALL pages, or selected ones?
2. What is the default theme preference? (System, user preference, hardcoded?)
3. Should theme preference persist across sessions? (localStorage, cookies?)
4. Are there pages that should NOT have theme switching? (e.g., /privacy might need a legal/formal aesthetic)

**Impact:** Medium — Affects styling approach, testing, and M2.4 effort.

**Decision Needed By:** Dec 13

---

### Q7: Component Library Scope — Internal vs. External

**Ambiguity:** Blockers mention "Hardcoded colors in component libraries" but don't clarify which libraries or scope.

**Current Assumption:**
- Applies to internal component library (if exists)
- May require updates to third-party UI libraries

**Questions:**
1. Do we have an internal component library that needs CSS migration?
2. Are there third-party UI libraries being used? (shadcn/ui, Material, Bootstrap, etc.)
3. Should we update third-party library overrides, or just use our tokens on top?
4. What's the expected effort for library updates beyond the 5 pages?

**Impact:** Medium-High — Affects M2.1 scope and effort estimates.

**Decision Needed By:** Dec 13

---

### Q8: Responsive Breakpoints — Full Definition

**Ambiguity:** Spec lists 320px, 768px, 1024px+ but doesn't specify all breakpoints used by the design system.

**Current Assumption:**
- Mobile: 320px–767px
- Tablet: 768px–1023px
- Desktop: 1024px+

**Questions:**
1. Are these the ONLY breakpoints, or are there intermediate breakpoints? (e.g., 480px, 640px, 992px?)
2. How do we handle tablets with notches or iPad Pro (1366px+)?
3. Should we add print styles (@media print)?
4. Are there landscape-specific adjustments?

**Impact:** Low-Medium — Affects testing strategy and M2.3 effort.

**Decision Needed By:** Dec 15

---

## Low-Priority Clarifications (CAN RESOLVE DURING IMPLEMENTATION)

### Q9: Merge Strategy — Single PR vs. Multiple?

**Ambiguity:** Spec doesn't specify whether to merge as one large PR or separate PRs per workstream.

**Questions:**
1. Should we merge all M2.1–M2.4 work as a single PR?
2. Or merge M2.1 → M2.2 → M2.3 → M2.4 progressively?
3. What's the review/approval process? (CodeRabbit + Ash sign-off?)

**Impact:** Low — Process question; doesn't affect scope.

---

### Q10: Figma Component Library — Parallel Updates?

**Ambiguity:** Spec doesn't mention Figma component library or design token sync.

**Questions:**
1. Should Figma components also be updated to reflect new CSS tokens?
2. Is this in-scope for Phase 2 or Phase 3?
3. How do we ensure Figma & code tokens stay in sync?

**Impact:** Low — Might be Phase 3 work; can be deferred.

---

### Q11: Testing Coverage — New Tests Required?

**Ambiguity:** Spec says "All 1169 tests passing" but doesn't clarify if new CSS-specific tests are needed.

**Questions:**
1. Are the existing 1169 tests sufficient, or should we add CSS-specific tests?
2. Should visual regression testing be added? (Percy, Chromatic, etc.)
3. What about CSS performance tests? (Lighthouse CI?)

**Impact:** Low-Medium — Affects QA effort and M2.4 timeline.

---

### Q12: Error Pages & Special Pages

**Ambiguity:** Spec focuses on 5 main pages but doesn't mention 404, 500, maintenance pages, etc.

**Questions:**
1. Should error pages (404, 500) be updated with new CSS?
2. What about maintenance/coming-soon pages?
3. Are these in-scope for M2.3, or separate?

**Impact:** Low — Can be added to M2.3 if needed; minor effort increase.

---

## Summary: Critical Path to Clarification

**To unlock Phase 2 start (Dec 10):**

| Priority | Question | Owner | Deadline | Decision |
|----------|----------|-------|----------|----------|
| 🔴 CRITICAL | Q1: Legal content source & timeline | Ash | Dec 10 | Go/no-go for M2.2 |
| 🔴 CRITICAL | Q2: CSS tooling confirmation | Ash + Tech Lead | Dec 10 | Affects M2.1 patterns |
| 🔴 CRITICAL | Q3: Page scope definition | Ash | Dec 10 | Affects M2.3 effort |
| 🟡 HIGH | Q4: WCAG AA vs. AAA | Ash | Dec 13 | Affects QA depth |
| 🟡 HIGH | Q6: Theme support mandatory? | Ash | Dec 13 | Affects all pages |
| 🟡 HIGH | Q7: Component library scope | Tech Lead | Dec 13 | Affects M2.1 effort |

**Recommendation:**
1. Schedule 30-min sync with Ash (Dec 10 morning) to lock Q1–Q3
2. Tech lead reviews Q7 independently
3. Proceed with Phase 2 start (Dec 10) using assumptions from spec
4. Resolve Q4–Q6 by Dec 13 without blocking work

---

**Next Step:** Share this document with Ash for decision + tech lead for feasibility review.

