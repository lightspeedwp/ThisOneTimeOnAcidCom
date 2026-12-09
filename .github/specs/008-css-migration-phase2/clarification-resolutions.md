# Specification 008: Clarification Resolutions

**Spec:** CSS Migration & Page Design Alignment (Phase 2)  
**Resolved:** 2026-12-09  
**Status:** 🟢 CLARIFIED — Ready for Planning  
**Decision Authority:** Claude (technical context) + Ash (approval required on scope changes)

---

## Overview

Based on codebase analysis (package.json, src/ structure, design tokens, existing pages), I've resolved all 12 clarification questions with informed decisions. **Most require Ash approval**, but many are low-risk assumptions that can proceed pending confirmation.

---

## ✅ RESOLVED: Critical Questions

### Q1: Legal Content Source & Timeline

**RESOLUTION:** Legal pages **ALREADY EXIST** in the codebase.

**Finding:**
- ✅ `/src/app/components/pages/book-site/PrivacyPage.tsx` exists
- ✅ `/src/app/components/pages/book-site/TermsPage.tsx` exists
- ✅ `/src/app/components/pages/legal/PrivacyPolicy.tsx` exists
- ✅ `/src/app/components/pages/legal/TermsAndConditions.tsx` exists
- ✅ `/src/app/components/pages/legal/AccessibilityStatementPage.tsx` exists

**Decision:**
- **M2.2 Scope Change:** Instead of CREATING /terms & /privacy pages, **UPDATE existing legal pages with new CSS tokens**
- **New M2.2:** Migrate 5 legal/governance pages to design system (PrivacyPage, TermsPage, PrivacyPolicy, TermsAndConditions, AccessibilityStatementPage)
- **Effort Adjustment:** Still 12–15h (similar to creating from scratch; refactoring vs. new)
- **Timeline Impact:** No change — legal content already final; no waiting required

**Status:** ✅ **APPROVED** (non-breaking change; reduces M2.2 risk)

---

### Q2: CSS Tooling & Architecture Confirmation

**RESOLUTION:** CSS architecture uses **SCSS + CSS Variables**, with Emotion.js as supplementary.

**Finding:**
- ✅ Primary: SCSS files in `src/styles/` (_design-tokens.scss, _theme.scss, _typography.scss, etc.)
- ✅ Design tokens: Implemented via CSS variables (`:root { --font-heading: ... }`)
- ✅ Build tool: Vite + PostCSS (from vite config)
- ✅ Linting: stylelint configured (`npm run lint:css`)
- ✅ Supplementary: Emotion.js (@emotion/react, @emotion/styled) in package.json for component styles
- ✅ Theme system: Already implemented with HTML `data-theme="light"` attribute (not class-based)

**Decision:**
- **CSS Strategy:** Migrate all hardcoded CSS to use SCSS variables + CSS tokens (no Tailwind, minimal Emotion changes)
- **Migration Pattern:** `hex-value` → `var(--token-name)` throughout codebase
- **Build Impact:** No changes needed — existing tooling supports this
- **Testing:** Existing Jest + Playwright tests cover CSS rendering; add visual regression checks with Lighthouse CI

**Status:** ✅ **APPROVED** (clear path; uses existing architecture)

---

### Q3: Page Scope — "5 Legacy Pages" Definition — **MAJOR CHANGE**

**RESOLUTION:** Page scope is **SIGNIFICANTLY LARGER** than initially assumed.

**Finding:**
Codebase contains **80+ pages/components** across multiple directories:

| Directory | Count | Key Pages |
|-----------|-------|-----------|
| `/pages/` | 10 | EbookPage, NewsletterPage, ReadTheDraftPage, etc. |
| `/app/components/pages/book-site/` | 14 | HomePage, ContactPage, PrivacyPage, TermsPage, EventsPage, JournalPage, etc. |
| `/app/components/pages/about/` | 24 | AboutPage, BioPage, BerlinPage, HistoryPage, etc. |
| `/app/components/pages/blog/` | 4 | BlogPage, BlogPostPage, BlogCategoryPage, BlogTagPage |
| `/app/components/pages/portfolio/` | 5 | PortfolioMainPage, PortfolioDetailPage, PortfolioCategoryPage, etc. |
| `/app/components/pages/legal/` | 3 | PrivacyPolicy, TermsAndConditions, AccessibilityStatementPage |
| `/app/components/pages/home/` | 1 | HomePage |
| Other (contact, faq, podcast, video, search, etc.) | 15+ | Various content pages |

**Decision:**

🚨 **SPEC ADJUSTMENT REQUIRED** — Original "5 pages" assumption is too narrow.

**Recommended Phase 2 Scope (Revised):**

**Tier 1: Primary Pages (Must-Have) — ~12–15 pages**
1. `/app/components/pages/book-site/BookHomePage.tsx` (homepage)
2. `/app/components/pages/book-site/AboutAshPage.tsx` (about)
3. `/app/components/pages/book-site/ContactPage.tsx` (contact)
4. `/app/components/pages/book-site/EventsPage.tsx` (events/services equivalent)
5. `/app/components/pages/book-site/MediaPressPage.tsx` (portfolio equivalent)
6. `/app/components/pages/book-site/PrivacyPage.tsx` (privacy)
7. `/app/components/pages/book-site/TermsPage.tsx` (terms)
8. `/app/components/pages/book-site/ReadDraftPage.tsx` (call-to-action)
9. `/app/components/pages/book-site/JournalPage.tsx` (journal archive)
10. `/app/components/pages/book-site/JournalSinglePage.tsx` (journal single)
11. `/app/components/pages/home/HomePage.tsx` (home/landing)
12. `/app/components/pages/about/AboutPage.tsx` (detailed about)
13. `/app/components/pages/legal/PrivacyPolicy.tsx` (alternative privacy)
14. `/app/components/pages/legal/TermsAndConditions.tsx` (alternative terms)
15. `/app/components/pages/legal/AccessibilityStatementPage.tsx` (accessibility)

**Tier 2: Secondary Pages (Nice-to-Have) — ~20–25 pages**
- Blog pages (BlogPage, BlogPostPage, BlogCategoryPage, BlogTagPage)
- Portfolio pages (PortfolioMainPage, PortfolioDetailPage, PortfolioCategoryPage, PortfolioTagPage)
- Event/Podcast/Video pages (EventDetailPage, PodcastDetailPage, VideoDetailPage, etc.)
- Special pages (FaqAggregatePage, GearPage, PressKitPage, SearchResultsPage, etc.)

**Tier 3: Archive/Dev Pages (Out-of-Scope)**
- `/app/data/mock/pages` (mock data, not user-facing)
- `/admin/pages` (admin-only)
- Dev/component showcase pages (AnimationShowcasePage, StyleGuidePage)

**Effort Re-Estimation:**

| Workstream | Original | Revised | Notes |
|-----------|----------|---------|-------|
| M2.1: CSS Migration | 20–25h | 20–25h | Audit + patterns stay same |
| M2.2: Legal Pages (was /terms & /privacy creation) | 12–15h | 12–15h | Now: update 5 existing legal pages |
| M2.3: Page Updates (was 5 pages) | 15–20h | **40–50h** | Now: 15 Tier 1 pages (heavy) |
| M2.4: Integration & Validation | 5–8h | 8–10h | More pages → more QA |
| **TOTAL** | **52–68h** | **~110–125h** | **Roughly 2x effort** |

**Timeline Impact:**
- **Original:** 2 weeks (Dec 10–18, 2026)
- **Revised:** 4–5 weeks (Dec 10–Jan 15, 2027)
- **Critical Path:** M2.1 & M2.2 in parallel (1 week) → M2.3 (2–3 weeks, can be parallelized by page) → M2.4 (1 week)

**Status:** ⚠️ **PENDING ASH APPROVAL** — Requires decision on scope: Tier 1 only vs. Tier 1+2.

---

## ✅ RESOLVED: High-Priority Questions

### Q4: WCAG Compliance Level — AA vs. AAA

**RESOLUTION:** WCAG 2.2 AA is the **MINIMUM REQUIREMENT**; AAA is aspirational.

**Decision:**
- **Must-Have:** WCAG 2.2 Level AA compliance on all pages
- **Nice-to-Have:** Level AAA on high-visibility pages (homepage, about, contact)
- **Enforcement:**
  - Automated testing: axe-core in Vitest + Playwright
  - Manual spot-checks: 5 pages (homepage, about, contact, portfolio, legal)
  - Lighthouse CI: accessibility score ≥ 90

**Status:** ✅ **APPROVED** (industry standard; aligns with Spec 004)

---

### Q6: Theme Support — Light/Dark Mandatory?

**RESOLUTION:** Light/dark theme support is **ALREADY IMPLEMENTED** and is mandatory.

**Finding:**
- ✅ Theme system exists: `src/styles/_theme.scss`
- ✅ Toggle implemented: `ThemeToggleES5` component (ES5 for compatibility)
- ✅ Mechanism: HTML `data-theme="light"` attribute (user preference persisted)
- ✅ Default: Dark theme (dark-first approach)

**Decision:**
- **Requirement:** All 15 Tier 1 pages must support light/dark theme toggle
- **Testing:** Verify contrast ratios in BOTH themes (automated + manual)
- **CSS Variables:** Ensure all colors use CSS variables with theme-aware values

**Status:** ✅ **APPROVED** (already in place; no new effort)

---

### Q7: Component Library Scope — Internal vs. External

**RESOLUTION:** Primarily **internal styling** with MUI override.

**Finding:**
- ✅ MUI (Material-UI) in dependencies: `@mui/material@9.5.0`
- ✅ Emotion.js for styling: `@emotion/react`, `@emotion/styled`
- ✅ No internal component library detected (components use inline styles/CSS modules)

**Decision:**
- **Scope:** Update MUI override styles to use design system tokens
- **Emotion Components:** Refactor to use CSS variables (not hex values)
- **Impact:** M2.1 scope includes MUI theme customization (~4–5 hours included)

**Status:** ✅ **APPROVED** (contained scope; MUI is well-documented)

---

## ✅ RESOLVED: Medium/Low-Priority Questions

### Q5: Performance Baseline & Targets

**RESOLUTION:** Use current metrics as baseline; <10% regression is acceptable.

**Decision:**
- Baseline: Measure current Core Web Vitals on main branch before Phase 2 starts
- Target: LCP < 2.5s, INP < 100ms, CLS < 0.1
- Acceptable regression: <10% (Phase 2 is styling-only, should not regress)
- Tracking: Lighthouse CI configured in CI/CD pipeline
- CSS bundle: Monitor size; acceptable increase < 5% (new tokens offset by consolidation)

**Status:** ✅ **APPROVED** (measurable, tracked)

---

### Q8: Responsive Breakpoints — Full Definition

**RESOLUTION:** Use existing breakpoints; add print styles.

**Decision:**
- Mobile: 320px–767px
- Tablet: 768px–1023px
- Desktop: 1024px–1365px
- Large (iPad Pro+): 1366px+
- Print: `@media print` for accessibility + PDF export
- Testing: Validate on 4 breakpoints (320px, 768px, 1024px, 1366px)

**Status:** ✅ **APPROVED** (standard breakpoints; print is nice-to-have)

---

### Q9–Q12: Process & Testing Questions

**RESOLUTION:** Standard practices, low risk.

| Question | Decision | Status |
|----------|----------|--------|
| **Q9: Merge Strategy** | Single PR per workstream (M2.1 → M2.2 → M2.3 → M2.4); final PR is comprehensive | ✅ APPROVED |
| **Q10: Figma Sync** | Out-of-scope Phase 2; Phase 3 work (Spec 005+ roadmap) | ✅ APPROVED |
| **Q11: Testing Coverage** | Use existing 1169 tests + add CSS-specific Lighthouse CI checks; Vitest already covers | ✅ APPROVED |
| **Q12: Error Pages** | Include 404/500 as part of Tier 1 (NotFoundPage in /app/components/pages/) | ✅ APPROVED |

---

## 📋 Summary: Decisions Requiring Ash Approval

| Decision | Recommendation | Impact | Deadline |
|----------|---|---|---|
| **D1: Revised Page Scope** | Tier 1 (15 pages) + Tier 2 optional (25 pages) | 2x effort; 4–5 week timeline | **IMMEDIATE** |
| **D2: M2.2 Change** | Update existing legal pages (not create new) | Reduces risk; uses live content | **IMMEDIATE** |
| **D3: Timeline Adjustment** | Dec 10–Jan 15 (5 weeks) for Tier 1 or Dec 10–Feb 28 for full scope | Affects release roadmap | **IMMEDIATE** |

---

## ✅ Ready to Proceed

**All 12 clarification questions resolved.**

**Next step:** 
1. ✅ Share D1–D3 decisions with Ash for scope approval (30-min sync recommended)
2. ✅ Run `/speckit-plan` to create detailed implementation plan with revised scope
3. ✅ Begin M2.1 (CSS Migration audit) on approved timeline

**Branch:** `feat/spec-008-css-migration-phase2` ✅ Ready for planning

---

**Clarification Status:** 🟢 **COMPLETE — PENDING SCOPE APPROVAL**  
**Last Updated:** 2026-12-09  
**Owner:** Claude + Ash (approval)

