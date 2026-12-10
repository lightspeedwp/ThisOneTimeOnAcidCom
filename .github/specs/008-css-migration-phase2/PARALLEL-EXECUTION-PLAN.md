# Specification 008: Parallel Execution Plan (Tier 1 + Tier 2)

**Decision:** Tier 1 + Tier 2 in parallel  
**Approved by:** Ash Shaw  
**Date:** 2026-12-09  
**Status:** 🟢 Ready for Implementation Planning

---

## Overview

Instead of sequential execution (Option B: 6–7 weeks), **run Tier 1 and Tier 2 in parallel** to compress timeline while maintaining quality. This requires:
- Clear task separation (Tier 1 → primary pages; Tier 2 → secondary/archive pages)
- Shared infrastructure (M2.1 CSS audit, M2.2 legal pages)
- Independent implementation (M2.3 split by tier)
- Coordinated validation (M2.4 unified QA)

---

## Timeline: Parallel Execution

### Phase 1: Shared Foundation (Week 1) — Dec 10–16
**Duration:** 1 week  
**Deliverables:** CSS patterns, tokens, migration guide

| Workstream | Task | Owner | Hours | Deadline |
|-----------|------|-------|-------|----------|
| **M2.1** | CSS Migration Audit + Global Styles | Team A | 20–25h | Dec 15 |
| **M2.2** | Legal Pages (5 pages) Migration | Team B | 12–15h | Dec 15 |

**Parallelization:** ✅ M2.1 & M2.2 run simultaneously  
**Blocking:** M2.1 output (CSS patterns) enables M2.3  
**Checkpoint:** All global CSS tokens ready by Dec 15; both teams unblock M2.3

---

### Phase 2: Parallel Page Updates (Weeks 2–4) — Dec 17–Jan 15
**Duration:** 4 weeks  
**Parallelization:** Tier 1 (Team A) + Tier 2 (Team B) simultaneously

#### Team A: Tier 1 Pages (Primary)

| Task | Pages | Hours | Weekly Pace | Deadline |
|------|-------|-------|-------------|----------|
| **M2.3A** | HomePage, AboutPage, ContactPage, EventsPage, MediaPressPage | 15–18h/week | 4 pages/week | Jan 10 |
| | PrivacyPage, TermsPage, 5 legal pages (migration), 404/500 | | | |
| **Total** | 15 pages | 60–70h | 4 weeks | Jan 10 |

**Team Composition:** 1–2 developers (front-end specialists)

#### Team B: Tier 2 Pages (Secondary)

| Task | Pages | Hours | Weekly Pace | Deadline |
|------|-------|-------|-------------|----------|
| **M2.3B** | Blog pages (BlogPage, BlogPostPage, BlogCategoryPage, BlogTagPage) | 15–18h/week | 5 pages/week | Jan 10 |
| | Portfolio pages (5 pages: detail, category, tag, etc.) | | | |
| | Event/Podcast/Video archive pages (8–10 pages) | | | |
| | Special pages (Gear, Press, FAQ, Feedback, etc.) | | | |
| **Total** | 25–30 pages | 60–75h | 4 weeks | Jan 10 |

**Team Composition:** 1–2 developers (content/archive specialists)

---

### Phase 3: Integration & Unified QA (Week 5) — Jan 13–15
**Duration:** 3–4 days  
**Deliverables:** Cross-site consistency, theme validation, performance audit

| Workstream | Task | Owner | Hours | Deadline |
|-----------|------|-------|-------|----------|
| **M2.4** | Consistency audit (Tier 1 + Tier 2) | Joint | 5–8h | Jan 15 |
| | Theme switching validation (all 40+ pages) | Joint | 2–3h | Jan 15 |
| | Performance audit (Core Web Vitals) | Joint | 2–3h | Jan 15 |
| | Final PR + merge review | Joint | 1–2h | Jan 15 |

**Checkpoint:** All tests passing, no visual regressions, performance stable

---

## Effort & Timeline Comparison

| Metric | Option B (Sequential) | Parallel Execution | Savings |
|--------|----------------------|-------------------|---------|
| **Total Hours** | 135–155h | 135–155h | — (same) |
| **Timeline** | 6–7 weeks (Feb 1) | 5 weeks (Jan 15) | **1–2 weeks** ✅ |
| **Resources** | 1 developer (serial) | 2 developers (parallel) | +1 FTE |
| **Risk** | Low (simple) | Medium (coordination) | Manageable |

**Timeline Compression:** Sequential takes 6–7 weeks; parallel takes **5 weeks** (Dec 10–Jan 15).  
**Cost:** Requires 2 developers instead of 1; total effort stays same.

---

## Team Structure & Responsibilities

### Team A: Tier 1 (Primary Pages)
**Focus:** Homepage, about, contact, events, legal, 404/500  
**Characteristics:** High-visibility pages; home/product flow  
**Developer Profile:** Front-end specialist, accessibility-focused

**Pages (15 total):**
1. BookHomePage
2. AboutAshPage
3. ContactPage
4. EventsPage
5. MediaPressPage
6. ReadDraftPage
7. JournalPage
8. JournalSinglePage
9. HomePage
10. AboutPage
11. PrivacyPage (book-site)
12. TermsPage (book-site)
13. PrivacyPolicy (legal)
14. TermsAndConditions (legal)
15. AccessibilityStatementPage + 404/500

**Weekly Breakdown (4 pages/week):**
- **Week 1 (Dec 17–23):** HomePage, AboutPage, ContactPage, EventsPage
- **Week 2 (Dec 24–30):** MediaPressPage, ReadDraftPage, JournalPage, JournalSinglePage
- **Week 3 (Jan 1–7):** PrivacyPage, TermsPage, 2 legal pages
- **Week 4 (Jan 8–14):** Remaining legal pages, 404/500, final polish

---

### Team B: Tier 2 (Secondary/Archive Pages)
**Focus:** Blog, portfolio, podcasts, videos, event details, galleries  
**Characteristics:** Archive/taxonomy layouts; content collections  
**Developer Profile:** Specializes in repeatable patterns, gallery/grid components

**Pages (25–30 total):**

**Blog (4 pages):**
- BlogPage
- BlogPostPage
- BlogCategoryPage
- BlogTagPage

**Portfolio (5 pages):**
- PortfolioMainPage
- PortfolioDetailPage
- PortfolioCategoryPage
- PortfolioTagPage
- PortfolioResolver

**Events (3 pages):**
- EventsPage
- EventDetailPage
- EventCategoryPage/EventTagPage

**Podcasts (4 pages):**
- PodcastsPage
- PodcastDetailPage
- PodcastCategoryPage
- PodcastTagPage

**Videos (4 pages):**
- VideosPage
- VideoDetailPage
- VideoCategoryPage
- VideoTagPage

**Other Archives (5–8 pages):**
- GearPage
- PressKitPage
- FaqAggregatePage
- SearchResultsPage
- LandingPages (Festival, etc.)

**Weekly Breakdown (5–6 pages/week):**
- **Week 1 (Dec 17–23):** BlogPage, BlogPostPage, BlogCategoryPage, BlogTagPage, PortfolioMainPage
- **Week 2 (Dec 24–30):** PortfolioDetailPage, PortfolioCategoryPage, PortfolioTagPage, EventDetailPage, EventCategoryPage
- **Week 3 (Jan 1–7):** PodcastsPage, PodcastDetailPage, PodcastCategoryPage, PodcastTagPage, VideosPage
- **Week 4 (Jan 8–14):** VideoDetailPage, VideoDetailPage, GearPage, PressKitPage, FaqAggregatePage, SearchResultsPage

---

## Coordination & Risk Management

### Shared Dependencies
✅ **M2.1 CSS Audit** — Both teams depend on this  
- Completed by Dec 15
- Delivers: token mapping, migration patterns, global CSS updates
- Both teams use same patterns/tokens

✅ **M2.2 Legal Pages** — Tier 1 uses directly  
- Completed by Dec 15
- Delivers: legal page migration as reference for Tier 1

### Conflict Prevention
✅ **Code Split:** Tier 1 (pages A–M) vs. Tier 2 (pages N–Z)  
- Minimal merge conflicts (different files)
- Clear separation: primary vs. archive pages

✅ **Token Reuse:** Both teams use same CSS tokens  
- No conflicting decisions
- Consistency enforced by shared _design-tokens.scss

✅ **Testing:** Parallel test runs (GitHub Actions matrix)  
- Each team runs tests independently
- M2.4 runs unified tests on combined code

### Daily Sync & Weekly Checkpoint

**Daily Standup (15 min):**
- Team A: Blockers on Tier 1 pages?
- Team B: Blockers on Tier 2 pages?
- Shared: Any token/pattern questions?

**Weekly Checkpoint (Friday):**
- Review M2.1 audit output (Week 1)
- Compare Tier 1 vs. Tier 2 progress (Weeks 2–4)
- Adjust pace if needed
- Plan for M2.4 integration (Week 5)

### Risk Mitigation

| Risk | Impact | Mitigation |
|------|--------|-----------|
| **Merge conflicts** | Medium | Clear file separation; different pages |
| **Token inconsistency** | High | Single source of truth (M2.1 output); both teams review |
| **Performance regression** | Medium | Lighthouse CI runs in CI/CD; caught immediately |
| **Accessibility issues** | High | Shared axe-core tests; daily sync on violations |
| **Team communication** | Medium | Daily standup + weekly checkpoint |
| **Schedule slip** | Medium | Weekly adjustment; prioritize critical path |

---

## Success Criteria

### Team A (Tier 1) — Jan 10
- ✅ All 15 pages migrated to design system tokens
- ✅ WCAG 2.2 AA compliant (automated + manual audit)
- ✅ Responsive on 4 breakpoints (320px, 768px, 1024px, 1366px)
- ✅ Light/dark theme works on all pages
- ✅ No visual regressions from baseline
- ✅ All 1169 tests passing
- ✅ Ready for M2.4 integration

### Team B (Tier 2) — Jan 10
- ✅ All 25–30 pages migrated to design system tokens
- ✅ WCAG 2.2 AA compliant (critical pages; B+ for archive)
- ✅ Responsive layouts tested
- ✅ Theme support working
- ✅ No visual regressions
- ✅ All page-specific tests passing
- ✅ Ready for M2.4 integration

### Joint (M2.4) — Jan 15
- ✅ Consistency audit complete (spacing, colors, typography)
- ✅ All pages theme-switch correctly
- ✅ Core Web Vitals stable (<10% regression)
- ✅ All 1169 tests passing
- ✅ CI/CD green (linting, build, E2E)
- ✅ PR review-ready
- ✅ Ready to merge to main

---

## Deliverables by Milestone

### Milestone 1: M2.1 + M2.2 Complete (Dec 15)
📦 **Outputs:**
- CSS audit report (old → new token mapping)
- Migration guide (patterns, edge cases, anti-patterns)
- Updated global CSS (`src/styles/global.css`)
- 5 legal pages migrated
- Design token reference (all variables + usage)

**Blocking:** None; enables M2.3

---

### Milestone 2: Team A (Tier 1) Complete (Jan 10)
📦 **Outputs:**
- 15 migrated pages (homepage, about, contact, legal, etc.)
- Consistency audit report (Tier 1 only)
- Accessibility report (WCAG AA audit results)
- Performance baseline (Core Web Vitals)
- PR ready for review

**Ready for:** M2.4 (can proceed in parallel with Team B final push)

---

### Milestone 3: Team B (Tier 2) Complete (Jan 10)
📦 **Outputs:**
- 25–30 migrated pages (blog, portfolio, archives)
- Pattern validation (confirmed token reuse across page types)
- Performance metrics (Tier 2 bundle impact)
- PR ready for review

**Ready for:** M2.4 unified testing

---

### Milestone 4: M2.4 Complete (Jan 15)
📦 **Final Outputs:**
- Cross-site consistency audit (Tier 1 + Tier 2)
- Theme switching validation (all 40+ pages)
- Performance audit (combined Core Web Vitals)
- Release notes (what changed, migration patterns, lessons learned)
- Merged PR to main
- **v2.0.0 release tag ready**

---

## Implementation Schedule

```bash
Dec 10 ─────────────────────────────────────────────────────── Jan 15 (5 weeks)
│
├─ Week 1 (Dec 10–16): Foundation
│  ├─ M2.1: CSS Audit → Migration patterns ✅ Dec 15
│  ├─ M2.2: Legal pages migration ✅ Dec 15
│  └─ Both teams review & sync
│
├─ Week 2 (Dec 17–23): Parallel Tier 1 & 2
│  ├─ Team A: 4 Tier 1 pages (homepage, about, contact, events)
│  ├─ Team B: 5–6 Tier 2 pages (blog, portfolio)
│  └─ Daily sync; weekly checkpoint
│
├─ Week 3 (Dec 24–30): Continue Parallel
│  ├─ Team A: 4 more Tier 1 pages (journal, legal, etc.)
│  ├─ Team B: 5–6 more Tier 2 pages (podcasts, events)
│  └─ Checkpoint: 50% complete on both fronts
│
├─ Week 4 (Jan 1–7): Final Push
│  ├─ Team A: Final Tier 1 pages + polish
│  ├─ Team B: Final Tier 2 pages + polish
│  └─ Begin M2.3 PR prep
│
├─ Week 5 (Jan 8–15): Integration & Merge
│  ├─ Checkpoint 1: Team A done ✅ Jan 10
│  ├─ Checkpoint 2: Team B done ✅ Jan 10
│  ├─ M2.4: Cross-site QA + performance audit (Jan 11–14)
│  ├─ Merge PR → main (Jan 14)
│  └─ Release v2.0.0 (Jan 15)
│
└─ Ready for Spec 005 (Reader Access) planning ✅ Feb 1
```text

---

## GitOps & Branching Strategy

**Primary Branch:** `feat/spec-008-css-migration-phase2` (shared)

**Sub-branches (Optional):**
- `feat/spec-008/tier-1` (Team A work; rebase on primary)
- `feat/spec-008/tier-2` (Team B work; rebase on primary)

**Merge Strategy:**
1. Each team submits separate PR (Tier 1 PR, Tier 2 PR)
2. Joint M2.4 creates final PR combining both
3. Final PR → main as single commit

**CI/CD:**
- Each PR runs full test suite
- Matrix testing (Chrome, Firefox, Safari)
- Lighthouse CI for performance
- Accessibility audit (axe-core)

---

## Resource Allocation

| Resource | Role | Effort | Availability |
|----------|------|--------|--------------|
| **Developer 1** | Team A Lead (Tier 1 primary pages) | 60–70h | Dec 10–Jan 15 ✅ |
| **Developer 2** | Team B Lead (Tier 2 archive pages) | 60–75h | Dec 10–Jan 15 ✅ |
| **Code Reviewer** | PR review (Ash or tech lead) | 5–8h | Throughout, weekly |
| **QA/Accessibility** | M2.4 audit (manual testing) | 5–8h | Jan 8–15 |

**Total:** 2 FTE, 5 weeks, ~135–155 hours

---

## Next Steps

### Immediate (Today)
1. ✅ Approve this parallel execution plan
2. ✅ Assign Team A lead (Tier 1 specialist)
3. ✅ Assign Team B lead (Tier 2/archive specialist)
4. ✅ Schedule kick-off (tomorrow) with both teams

### By Dec 10 (Day 1)
1. Run `/speckit-plan` to generate detailed task breakdown
2. Create GitHub issues per workstream (M2.1, M2.2, M2.3A, M2.3B, M2.4)
3. Assign issues to teams
4. Stand up Slack channel #spec-008-phase2 for coordination
5. First standup (5 min)

### Week of Dec 10
1. Team A starts M2.1 (CSS audit)
2. Team B starts M2.2 (legal pages)
3. Both teams review design tokens
4. Daily standup + weekly checkpoint framework established
5. Kick off M2.3 (Tier 1 & 2) by Dec 17

---

## Success Indicators

✅ **Week 1 (Dec 15):** M2.1 & M2.2 100% complete  
✅ **Week 2 (Dec 23):** 25% of Tier 1 + 25% of Tier 2 done  
✅ **Week 3 (Jan 1):** 50% of Tier 1 + 50% of Tier 2 done  
✅ **Week 4 (Jan 10):** 100% of Tier 1 + 100% of Tier 2 done  
✅ **Week 5 (Jan 15):** M2.4 complete; ready to merge  

---

**Decision:** Tier 1 + Tier 2 in parallel  
**Timeline:** 5 weeks (Dec 10–Jan 15)  
**Effort:** 135–155 hours (same as sequential)  
**Resources:** 2 developers (instead of 1)  
**Risk:** Medium (coordination-heavy, but manageable)  
**Benefit:** 1–2 week timeline savings + complete CSS modernization  

🚀 **Ready to execute. Approve and assign teams?**

