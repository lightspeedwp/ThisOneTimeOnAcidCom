# Specification 008: Implementation Plan
## CSS Migration & Page Design Alignment (Phase 2)

**Specification:** Spec 008 CSS Migration (Tier 1 + Tier 2 Parallel)  
**Timeline:** 5 weeks (Dec 10, 2026 – Jan 15, 2027)  
**Effort:** 135–155 hours (2 developers)  
**Execution Model:** Parallel (Team A + Team B)  
**Status:** 🟢 Ready for Implementation

---

## 1. Implementation Overview

### High-Level Phases

| Phase | Name | Duration | Deliverable | Critical Path |
|-------|------|----------|-------------|---|
| **1** | Foundation | 1 week | CSS audit + legal pages | Unblocks both teams |
| **2** | Parallel Work | 3 weeks | Tier 1 + Tier 2 pages | Main effort (parallelizable) |
| **3** | Integration | 1 week | Merged main branch | Release ready |

### Critical Path
```
M2.1 (CSS Audit) → M2.3A & M2.3B (Parallel) → M2.4 (Integration) → Merge
       Week 1           Weeks 2-4                    Week 5
```

**Key Insight:** M2.1 blocks both M2.3A and M2.3B, but once complete (Dec 15), teams work independently until M2.4 integration.

---

## 2. Phase 1: Foundation (Week 1: Dec 10–16)

### Purpose
Establish CSS migration patterns, tokens, and baseline. Both teams depend on Phase 1 completion before starting M2.3.

### Phase 1a: M2.1 CSS Migration Audit & Global Styles
**Owner:** Team A Lead  
**Duration:** 5 days (Dec 10–15)  
**Effort:** 20–25 hours

#### Tasks

| Task | Description | Files | Hours | Deadline |
|------|-------------|-------|-------|----------|
| **1.1** | Audit existing CSS | `src/**/*.css`, `src/**/*.scss` | 4–5h | Dec 11 |
| **1.2** | Map old CSS → design tokens | Create migration matrix | 3–4h | Dec 12 |
| **1.3** | Update global styles | `src/styles/global.css`, `src/styles/index.scss` | 4–5h | Dec 13 |
| **1.4** | Update component base styles | `src/styles/_*.scss` files | 5–6h | Dec 14 |
| **1.5** | Create migration guide | `MIGRATION.md` (patterns, anti-patterns, gotchas) | 2–3h | Dec 15 |
| **1.6** | Test & validate | Run `npm run lint:css` + visual regression | 1–2h | Dec 15 |

**Deliverables:**
- ✅ CSS audit report (old → new token mapping)
- ✅ Migration guide (`MIGRATION.md`)
- ✅ Updated `src/styles/global.css`
- ✅ Updated token files (`_design-tokens.scss`, `_tokens.scss`, `_theme.scss`)
- ✅ All tests passing (`npm test`)
- ✅ Linting clean (`npm run lint:css:check`)

**Success Criteria:**
- All global CSS uses design tokens (no hardcoded hex values except white/black)
- Migration guide has 5+ patterns documented
- Build passes without CSS errors
- No performance regression (CSS bundle < 5% increase)

**Blockers:** None (independent work)  
**Unblocks:** M2.3A, M2.3B (both teams need this output)

---

### Phase 1b: M2.2 Legal Pages Migration
**Owner:** Team A Lead (can be parallel with 1.1–1.2, needs 1.3 output)  
**Duration:** 5 days (Dec 10–15, parallel with 1a)  
**Effort:** 12–15 hours

#### Tasks

| Task | Description | Files | Hours | Deadline |
|------|-------------|-------|-------|----------|
| **2.1** | Audit legal pages CSS | `src/app/components/pages/book-site/Privacy*.tsx` + others | 2–3h | Dec 11 |
| **2.2** | Migrate PrivacyPage (book-site) | `src/app/components/pages/book-site/PrivacyPage.tsx` | 2–3h | Dec 12 |
| **2.3** | Migrate TermsPage (book-site) | `src/app/components/pages/book-site/TermsPage.tsx` | 2–3h | Dec 13 |
| **2.4** | Migrate legal/* pages | `src/app/components/pages/legal/*.tsx` (3 pages) | 4–5h | Dec 14 |
| **2.5** | Test & validate | Responsive on 4 breakpoints + WCAG audit | 1–2h | Dec 15 |

**Deliverables:**
- ✅ 5 legal pages migrated to design system tokens
- ✅ WCAG 2.2 AA compliance (axe-core + manual audit)
- ✅ Responsive on mobile, tablet, desktop, large
- ✅ Light/dark theme works on all pages
- ✅ All page tests passing

**Success Criteria:**
- All pages render without CSS errors
- Responsive layouts tested (320px, 768px, 1024px, 1366px)
- WCAG AA: contrast 4.5:1 (text), focus indicators visible, keyboard navigable
- Light/dark theme toggle works
- No visual regressions from baseline

**Blockers:** Needs M2.1 output (design tokens, global CSS)  
**Unblocks:** M2.3A team can reference legal page patterns

---

### Phase 1 Checkpoint: Dec 15

**Team A Standup:**
- ✅ M2.1 complete: CSS audit report + migration guide ready
- ✅ M2.2 complete: 5 legal pages migrated + WCAG AA
- ✅ All 1169 tests passing
- ✅ Linting clean

**Go/No-Go Decision:**
- ✅ **GO** → Proceed to Phase 2 (Team A starts M2.3A, Team B starts M2.3B)
- ❌ **NO-GO** → Fix blockers; delay Phase 2 start (contingency: start Dec 17)

**Handoff to Teams:**
- Both teams receive M2.1 deliverables (migration guide, token reference)
- Both teams review legal page patterns as reference for their pages
- Both teams confirm understanding of M2.3 task scope

---

## 3. Phase 2: Parallel Tier 1 & Tier 2 (Weeks 2–4: Dec 17 – Jan 7)

### Purpose
Migrate 15 Tier 1 pages (Team A) and 25–30 Tier 2 pages (Team B) in parallel using established patterns.

### Team A: Tier 1 Pages (Primary Pages)

**Owner:** Team A Lead + 1 FTE Developer  
**Duration:** 4 weeks (Dec 17 – Jan 7)  
**Effort:** 60–70 hours  
**Weekly Pace:** 4 pages/week  
**Definition of "Done" per Page:**
- ✅ All CSS uses design tokens (no hardcoded values)
- ✅ Responsive on 4 breakpoints (tested)
- ✅ Light/dark theme works
- ✅ WCAG 2.2 AA compliant (automated + spot-check)
- ✅ No visual regressions from baseline
- ✅ Related tests passing
- ✅ Code review ready

---

#### Week 2: Tier 1 Pages 1–4 (Dec 17–23)
**Target:** 4 primary pages  
**Effort:** 15–18 hours

| Page | File | Type | Hours | Notes |
|------|------|------|-------|-------|
| **HomePage** | `src/app/components/pages/book-site/BookHomePage.tsx` | Hero/CTA | 4–5h | High visibility; hero section, buttons |
| **AboutPage** | `src/app/components/pages/about/AboutPage.tsx` | Content | 3–4h | Typography, spacing, section breaks |
| **ContactPage** | `src/app/components/pages/book-site/ContactPage.tsx` | Form | 3–4h | Form styling, input focus states |
| **EventsPage** | `src/app/components/pages/book-site/EventsPage.tsx` | Archive | 4–5h | Event cards, filters, layout |

**Deliverables:**
- 4 pages migrated + tests passing
- Code review ready

---

#### Week 3: Tier 1 Pages 5–8 (Dec 24–30)
**Target:** 4 more Tier 1 pages  
**Effort:** 15–18 hours

| Page | File | Type | Hours | Notes |
|------|------|------|-------|-------|
| **MediaPressPage** | `src/app/components/pages/book-site/MediaPressPage.tsx` | Portfolio | 4–5h | Gallery grid, media cards |
| **ReadDraftPage** | `src/app/components/pages/book-site/ReadDraftPage.tsx` | CTA | 3–4h | Call-to-action, button styles |
| **JournalPage** | `src/app/components/pages/book-site/JournalPage.tsx` | Archive | 3–4h | Journal list, date formatting |
| **JournalSinglePage** | `src/app/components/pages/book-site/JournalSinglePage.tsx` | Single | 3–4h | Article styling, breadcrumbs |

**Deliverables:**
- 4 more pages migrated + tests passing
- Running tally: 8/15 Tier 1 pages done (53%)

---

#### Week 4: Tier 1 Pages 9–15 (Jan 1–7)
**Target:** 7 remaining Tier 1 pages + polish  
**Effort:** 20–25 hours

| Page | File | Type | Hours | Notes |
|------|------|------|-------|-------|
| **HomePage (alt)** | `src/app/components/pages/home/HomePage.tsx` | Landing | 2–3h | Alternative home; reuse patterns |
| **AboutAshPage** | `src/app/components/pages/book-site/AboutAshPage.tsx` | Bio | 3–4h | Author bio, photo, layout |
| **PrivacyPage** | `src/app/components/pages/book-site/PrivacyPage.tsx` | Legal | 1–2h | Revisit from M2.2; final polish |
| **TermsPage** | `src/app/components/pages/book-site/TermsPage.tsx` | Legal | 1–2h | Revisit from M2.2; final polish |
| **PrivacyPolicy (legal)** | `src/app/components/pages/legal/PrivacyPolicy.tsx` | Legal | 1–2h | Revisit; alt version |
| **TermsAndConditions (legal)** | `src/app/components/pages/legal/TermsAndConditions.tsx` | Legal | 1–2h | Revisit; alt version |
| **AccessibilityStatementPage** | `src/app/components/pages/legal/AccessibilityStatementPage.tsx` | Legal | 2–3h | Accessibility statement |
| **Error Pages** | `src/app/components/pages/NotFoundPage.tsx` + 500 | Errors | 2–3h | 404, 500 error pages |
| **Final Polish** | All Tier 1 pages | QA/Consistency | 4–5h | Cross-page consistency check |

**Deliverables:**
- All 15 Tier 1 pages migrated + tests passing
- Consistency audit report (Tier 1 only)
- Accessibility report (WCAG AA audit results)
- Performance baseline (Core Web Vitals before M2.4)
- PR ready for code review

---

### Team B: Tier 2 Pages (Secondary/Archive Pages)

**Owner:** Team B Lead + 1 FTE Developer  
**Duration:** 4 weeks (Dec 17 – Jan 7)  
**Effort:** 60–75 hours  
**Weekly Pace:** 5–6 pages/week  
**Definition of "Done" per Page:**
- ✅ All CSS uses design tokens
- ✅ Responsive on 4 breakpoints
- ✅ Light/dark theme works
- ✅ WCAG 2.2 AA compliant (critical pages); B+ for archives
- ✅ No visual regressions
- ✅ Related tests passing
- ✅ Code review ready

---

#### Week 2: Tier 2 Pages 1–6 (Dec 17–23)
**Target:** 5–6 Tier 2 pages  
**Effort:** 15–18 hours

| Page | File | Type | Hours | Notes |
|------|------|------|-------|-------|
| **BlogPage** | `src/app/components/pages/blog/BlogPage.tsx` | Archive | 3–4h | Blog list, filters, pagination |
| **BlogPostPage** | `src/app/components/pages/blog/BlogPostPage.tsx` | Single | 3–4h | Article styling, metadata |
| **BlogCategoryPage** | `src/app/components/pages/blog/BlogCategoryPage.tsx` | Category | 2–3h | Category archive layout |
| **BlogTagPage** | `src/app/components/pages/blog/BlogTagPage.tsx` | Tag | 2–3h | Tag archive layout |
| **PortfolioMainPage** | `src/app/components/pages/portfolio/PortfolioMainPage.tsx` | Archive | 3–4h | Portfolio grid, cards, filters |
| **PortfolioDetailPage** | `src/app/components/pages/portfolio/PortfolioDetailPage.tsx` | Single | 2–3h | Project detail page |

**Deliverables:**
- 5–6 pages migrated + tests passing

---

#### Week 3: Tier 2 Pages 7–12 (Dec 24–30)
**Target:** 5–6 more Tier 2 pages  
**Effort:** 15–18 hours

| Page | File | Type | Hours | Notes |
|------|------|------|-------|-------|
| **PortfolioCategoryPage** | `src/app/components/pages/portfolio/PortfolioCategoryPage.tsx` | Category | 2–3h | Category archive |
| **PortfolioTagPage** | `src/app/components/pages/portfolio/PortfolioTagPage.tsx` | Tag | 2–3h | Tag archive |
| **EventDetailPage** | `src/app/components/pages/events/EventDetailPage.tsx` | Single | 2–3h | Event detail styling |
| **EventCategoryPage** | `src/app/components/pages/events/EventCategoryPage.tsx` | Category | 2–3h | Event category archive |
| **PodcastsPage** | `src/app/components/pages/podcasts/PodcastsPage.tsx` | Archive | 3–4h | Podcast list, episodes |
| **PodcastDetailPage** | `src/app/components/pages/podcasts/PodcastDetailPage.tsx` | Single | 2–3h | Podcast episode styling |

**Deliverables:**
- 5–6 more pages migrated + tests passing
- Running tally: 10–12/25–30 Tier 2 pages done (~45%)

---

#### Week 4: Tier 2 Pages 13–25+ (Jan 1–7)
**Target:** 13–18 remaining Tier 2 pages + polish  
**Effort:** 20–30 hours

| Page Category | Pages | Hours | Notes |
|---|---|---|---|
| **Podcast Archives** | PodcastCategoryPage, PodcastTagPage | 3–4h | Category/tag layouts |
| **Videos** | VideosPage, VideoDetailPage, VideoCategoryPage, VideoTagPage | 5–6h | Video gallery, embeds |
| **Other Archives** | GearPage, PressKitPage, FaqAggregatePage, SearchResultsPage | 5–6h | Various single/archive patterns |
| **Landing Pages** | FestivalLandingPage, StickersPage, StyleGuidePage | 3–4h | Special landing templates |
| **Shared Layouts** | TaxonomyArchiveLayout (refactor) | 2–3h | Reusable archive pattern |
| **Final Polish** | All Tier 2 pages | 5–8h | Cross-page consistency, final QA |

**Deliverables:**
- All 25–30 Tier 2 pages migrated + tests passing
- Pattern validation report (token reuse across page types)
- Performance metrics (Tier 2 bundle impact)
- PR ready for code review

---

### Phase 2 Weekly Checkpoints (Every Friday)

**Weekly Standup Template:**

| Week | Team A | Team B | Joint |
|------|--------|--------|-------|
| **Week 2 (Dec 23)** | 4/15 pages done (27%) | 5–6/25–30 pages done (20%) | Pace on track? Any blockers? |
| **Week 3 (Dec 30)** | 8/15 pages done (53%) | 10–12/25–30 pages done (45%) | Adjust pace? Consistency checks? |
| **Week 4 (Jan 7)** | 15/15 pages done ✅ | 25–30/25–30 pages done ✅ | Ready for M2.4? |

**Escalation Path:**
- Blocker on CSS token usage? → Consult M2.1 migration guide + team lead
- WCAG AA violation? → Spot-fix + escalate to joint QA
- Performance regression? → Revert + analyze with Lighthouse CI
- Behind schedule? → Prioritize critical pages; defer polish to M2.4

---

## 4. Phase 3: Integration & Validation (Week 5: Jan 8–15)

### Purpose
Cross-site QA, theme validation, performance audit, final merge to main.

**Owner:** Both teams (Team A lead + Team B lead + QA)  
**Duration:** 1 week (Jan 8–15)  
**Effort:** 8–10 hours

### Tasks

| Task | Description | Effort | Days | Deadline |
|------|-------------|--------|------|----------|
| **M2.4.1** | Consistency audit (spacing, colors, typography) | 2–3h | Jan 8–9 | Jan 9 |
| **M2.4.2** | Theme switching validation (all 40+ pages) | 2–3h | Jan 10–11 | Jan 11 |
| **M2.4.3** | Performance audit (Core Web Vitals baseline → now) | 1–2h | Jan 12 | Jan 12 |
| **M2.4.4** | Accessibility final audit (sample pages) | 1–2h | Jan 13 | Jan 13 |
| **M2.4.5** | Merge PR to main + tag v2.0.0 | 1–2h | Jan 14–15 | Jan 15 |

---

### M2.4.1: Consistency Audit (Jan 8–9)

**What:** Verify all 40+ pages follow consistent design patterns.

**Checklist:**
- ✅ Spacing: 4px/8px grid consistent across all pages (use `var(--spacing-*)`)
- ✅ Colors: All colors reference palette tokens (no hex values in CSS)
- ✅ Typography: Font sizes/weights match scale (use `var(--font-*)`)
- ✅ Borders, shadows, border-radius: Consistent token usage
- ✅ Responsive breakpoints: 320px, 768px, 1024px, 1366px all work
- ✅ Interactive states: Hover, focus, active states match design system

**Tool:** Manual spot-check on 10 pages (2 from each section: home, about, contact, legal, blog, portfolio, etc.)

**Output:** `CONSISTENCY-AUDIT.md` report (issues + fixes)

---

### M2.4.2: Theme Switching Validation (Jan 10–11)

**What:** Verify light/dark theme toggle works on all pages without regression.

**Checklist:**
- ✅ Dark theme: Renders correctly (default)
- ✅ Light theme: Renders correctly when `data-theme="light"` set
- ✅ Contrast ratios: Both themes ≥4.5:1 for normal text, ≥3:1 for large text
- ✅ No hardcoded colors: All colors come from CSS variables
- ✅ Theme persistence: User preference saved/restored (via localStorage)
- ✅ All 40+ pages tested (automated + spot-check)

**Tool:** 
- Automated: Vitest snapshot tests (theme variants)
- Manual: Toggle theme on 5 representative pages (home, about, blog, portfolio, legal)

**Output:** `THEME-VALIDATION.md` report (pass/fail per page section)

---

### M2.4.3: Performance Audit (Jan 12)

**What:** Measure Core Web Vitals before/after; ensure <10% regression.

**Metrics to Check:**
- LCP (Largest Contentful Paint): Target < 2.5s
- INP (Interaction to Next Paint): Target < 100ms
- CLS (Cumulative Layout Shift): Target < 0.1
- CSS Bundle Size: Track increase (target <5%)
- Build time: Ensure no slowdown (target <30s)

**Tool:** Lighthouse CI in GitHub Actions

**Output:** `PERFORMANCE-REPORT.md` (before/after metrics, analysis)

---

### M2.4.4: Accessibility Final Audit (Jan 13)

**What:** Spot-check accessibility on sample pages (automated + manual).

**Sample Pages (1 from each section):**
- HomePage (Tier 1)
- AboutPage (Tier 1)
- ContactPage (Tier 1)
- BlogPage (Tier 2)
- PortfolioMainPage (Tier 2)

**Checks:**
- ✅ axe-core scan (automated violations)
- ✅ Keyboard navigation (tab, enter, escape)
- ✅ Screen reader test (NVDA/JAWS simulation)
- ✅ Zoom at 200% (no reflow issues)
- ✅ Color contrast (manual spot-check)
- ✅ Focus indicators (visible, 2:1 contrast)

**Output:** `ACCESSIBILITY-AUDIT.md` (findings + fixes)

---

### M2.4.5: Merge to Main (Jan 14–15)

**Pre-Merge Checklist:**
- ✅ All 1169 tests passing (Vitest + Playwright)
- ✅ Linting clean (`npm run lint:css:check`)
- ✅ Build succeeds (`npm run build`)
- ✅ No console errors/warnings
- ✅ Consistency audit: 0 critical issues
- ✅ Theme validation: All pages work
- ✅ Performance: <10% regression
- ✅ Accessibility: 0 critical violations

**Merge Process:**
1. Create PR from `feat/spec-008-css-migration-phase2` → `main`
2. Add release notes:
   - Summary: "CSS migration to design system v2.0 (Tier 1 + 2)"
   - Breaking changes: None (styling-only)
   - New: 40+ pages migrated to design tokens
   - Improvements: WCAG AA compliance, theme support, consistency
3. Require code review (Ash + tech lead)
4. Merge via squash commit
5. Tag: `v2.0.0`
6. Update CHANGELOG.md

**Output:**
- ✅ Merged to main
- ✅ Tagged v2.0.0
- ✅ Release notes published
- ✅ All 40+ pages live on new design system

---

## 5. Task Dependency Mapping

```
M2.1 (CSS Audit)
  ├─ Unblocks: M2.3A (Tier 1 pages)
  ├─ Unblocks: M2.3B (Tier 2 pages)
  └─ Deliverables: Migration guide, tokens

M2.2 (Legal Pages)
  ├─ Depends on: M2.1
  └─ Reference: M2.3A uses same patterns

M2.3A (Tier 1 Pages) [PARALLEL]
  ├─ Depends on: M2.1
  ├─ 4 pages/week × 4 weeks
  └─ Unblocks: M2.4

M2.3B (Tier 2 Pages) [PARALLEL]
  ├─ Depends on: M2.1
  ├─ 5–6 pages/week × 4 weeks
  └─ Unblocks: M2.4

M2.4 (Integration & QA)
  ├─ Depends on: M2.3A + M2.3B complete
  ├─ Joint effort (both teams)
  └─ Outputs: Merged main, v2.0.0 tag
```

**Critical Path:** M2.1 → M2.3A & M2.3B (parallel) → M2.4 → Merge

---

## 6. Effort & Resource Plan

### By Phase

| Phase | M2.1 | M2.2 | M2.3A | M2.3B | M2.4 | **Total** |
|-------|------|------|-------|-------|------|----------|
| **Hours** | 20–25h | 12–15h | 60–70h | 60–75h | 8–10h | **160–195h** |
| **Team** | A | A | A | B | A+B | — |
| **FTE-Weeks** | 0.5 | 0.3 | 1.5 | 1.5 | 0.3 | **~4.1 FTE-weeks** |

**Note:** Total ~160–195h (est. overestimate from clarification resolutions accounts for unknowns/polish).

### By Week

| Week | Team A Hours | Team B Hours | Joint Hours | Total |
|------|-------|-------|-------|-------|
| **Week 1** | 20–25h (M2.1 + M2.2) | — | — | 20–25h |
| **Week 2** | 15–18h (4 pages) | 15–18h (5–6 pages) | — | 30–36h |
| **Week 3** | 15–18h (4 pages) | 15–18h (5–6 pages) | — | 30–36h |
| **Week 4** | 20–25h (7 pages + polish) | 20–30h (13–18 pages + polish) | — | 40–55h |
| **Week 5** | — | — | 8–10h (integration) | 8–10h |
| **TOTAL** | 70–86h | 50–66h | 8–10h | **128–162h** |

**Resource Plan:**
- **Team A:** 1 developer, 70–86 hours (Tier 1 lead + both M2.1/M2.2)
- **Team B:** 1 developer, 50–66 hours (Tier 2 lead)
- **QA/Integration:** Shared effort (5–8h of each team member's time)

---

## 7. Risk & Mitigation

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| **Schedule slip on M2.1** | Medium | High (blocks both teams) | Assign most experienced dev; daily standup |
| **WCAG AA violations found late** | Medium | High (delays merge) | Automated axe-core in CI; manual spot-checks weekly |
| **Performance regression** | Low | High (can't ship) | Lighthouse CI from day 1; track CSS bundle size |
| **Merge conflicts** | Low | Medium (rework needed) | Clear file separation; merge frequently |
| **Team communication breakdown** | Low | High (duplicated work) | Daily standup + weekly checkpoint; Slack channel |
| **Page complexity underestimated** | Medium | Medium (timeline slip) | Use Week 2 as calibration; adjust pace weekly |
| **CSS tooling issues (Vite/PostCSS)** | Low | High (blocks all work) | Validate build on day 1; keep rollback plan |

---

## 8. Success Criteria & Acceptance

### Milestone 1: M2.1 + M2.2 Complete (Dec 15)
✅ **Go/No-Go:**
- All global CSS uses design tokens
- 5 legal pages migrated
- Build passes linting
- All tests passing
- Migration guide written
- **Decision:** Go to Phase 2 OR fix and retry

### Milestone 2: Team A Done (Jan 10)
✅ **Go/No-Go:**
- All 15 Tier 1 pages migrated
- WCAG 2.2 AA compliant
- Responsive on 4 breakpoints
- Light/dark theme works
- No visual regressions
- All tests passing
- **Decision:** Ready for M2.4

### Milestone 3: Team B Done (Jan 10)
✅ **Go/No-Go:**
- All 25–30 Tier 2 pages migrated
- WCAG 2.2 AA compliant
- Responsive on 4 breakpoints
- Light/dark theme works
- No visual regressions
- All tests passing
- **Decision:** Ready for M2.4

### Milestone 4: M2.4 Complete & Merged (Jan 15)
✅ **Final Acceptance:**
- All 40+ pages on design system v2.0
- Consistency audit: 0 critical issues
- Theme validation: 100% pass
- Performance: <10% regression
- Accessibility: 0 critical violations
- v2.0.0 tagged and released
- **Decision:** ✅ **SHIPPED**

---

## 9. Daily Operations

### Daily Standup (15 min)
**When:** 9:00 AM (adjust as needed)  
**Who:** Team A lead + Team B lead  
**Format:**
- Team A: Yesterday's progress? Today's plan? Blockers?
- Team B: Yesterday's progress? Today's plan? Blockers?
- Joint: Anything to unblock each other?

**Escalation:** Any critical blocker → resolve same day or doc in GitHub issue

### Weekly Checkpoint (Friday, 4:00 PM)
**When:** End of week  
**Who:** Team A lead + Team B lead + QA + Ash  
**Agenda:**
1. Progress review (% complete vs. target)
2. Pace adjustment (ahead/behind?)
3. Risk assessment (new risks identified?)
4. Next week priorities
5. Demo (show 2–3 pages migrated)

**Output:** Update project board; reschedule if needed

---

## 10. Deliverables Summary

### By Milestone

| Milestone | Deliverable | Format | Owner |
|-----------|-------------|--------|-------|
| **M2.1** | CSS audit report | Markdown | Team A |
| **M2.1** | Migration guide | Markdown | Team A |
| **M2.1** | Updated token files | SCSS/CSS | Team A |
| **M2.2** | 5 migrated legal pages | TypeScript/SCSS | Team A |
| **M2.3A** | 15 migrated Tier 1 pages | TypeScript/SCSS | Team A |
| **M2.3B** | 25–30 migrated Tier 2 pages | TypeScript/SCSS | Team B |
| **M2.4** | Consistency audit report | Markdown | Joint |
| **M2.4** | Theme validation report | Markdown | Joint |
| **M2.4** | Performance report | Markdown | Joint |
| **M2.4** | Accessibility audit | Markdown | Joint |
| **M2.4** | Release notes | Markdown | Team A lead |
| **Final** | Merged PR + v2.0.0 tag | Git | Joint |

---

## 11. Files Changed (Expected)

### By Workstream

**M2.1 (Global CSS):**
- `src/styles/global.css`
- `src/styles/index.scss`
- `src/styles/_design-tokens.scss`
- `src/styles/_theme.scss`
- `src/styles/_tokens.scss`
- (Other `src/styles/_*.scss` files as needed)

**M2.2 (Legal Pages):**
- `src/app/components/pages/book-site/PrivacyPage.tsx`
- `src/app/components/pages/book-site/TermsPage.tsx`
- `src/app/components/pages/legal/PrivacyPolicy.tsx`
- `src/app/components/pages/legal/TermsAndConditions.tsx`
- `src/app/components/pages/legal/AccessibilityStatementPage.tsx`

**M2.3A (Tier 1 Pages):**
- 15 pages in `src/app/components/pages/` (book-site, home, about, legal)
- 0 CSS files (pages use inline styles or CSS modules)
- Related test files (`*.test.ts`, `*.spec.ts`)

**M2.3B (Tier 2 Pages):**
- 25–30 pages in `src/app/components/pages/` (blog, portfolio, podcasts, videos, etc.)
- 0 CSS files
- Related test files

**M2.4 (Documentation):**
- `MIGRATION.md` (migration guide)
- `CONSISTENCY-AUDIT.md` (audit report)
- `THEME-VALIDATION.md` (theme report)
- `PERFORMANCE-REPORT.md` (perf report)
- `ACCESSIBILITY-AUDIT.md` (a11y report)
- `CHANGELOG.md` (updated with release notes)

**Expected Total:** ~50–60 files changed (mostly pages + documentation)

---

## 12. Next Steps

### Immediate (Today)
- ✅ Approve implementation plan
- ✅ Assign Team A lead (Tier 1 specialist)
- ✅ Assign Team B lead (Tier 2/archive specialist)

### Tomorrow (Dec 10 — Day 1)
1. **Kick-off meeting** (30 min)
   - Review implementation plan
   - Confirm team assignments
   - Review M2.1 deliverables expectations

2. **Set up GitHub project board**
   - Create issues for M2.1, M2.2, M2.3A, M2.3B, M2.4
   - Assign to team leads
   - Add effort estimates + deadlines

3. **Create Slack channel**
   - `#spec-008-phase2` for daily coordination
   - Pin standup time + checkpoint schedule

4. **Team A starts M2.1**
   - Create branch: `feat/spec-008/css-audit`
   - Begin CSS audit of existing pages
   - Run baseline tests to confirm 1169 tests passing

### Week of Dec 10
- Team A: M2.1 CSS audit + M2.2 legal pages (in parallel)
- Team B: Review M2.1 deliverables, prepare M2.3B plan
- Daily standup at 9:00 AM
- Weekly checkpoint Friday at 4:00 PM

---

**Plan Status:** 🟢 **READY FOR EXECUTION**  
**Approval:** Ash Shaw  
**Start Date:** Dec 10, 2026  
**Target Completion:** Jan 15, 2027  
**Release:** v2.0.0 (Jan 15, 2027)

