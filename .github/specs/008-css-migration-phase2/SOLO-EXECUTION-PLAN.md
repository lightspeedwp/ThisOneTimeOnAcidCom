# Specification 008: Solo Execution Plan

**Developer:** Ash Shaw (Solo)
**Timeline:** 10 weeks (Dec 10, 2026 – Feb 15, 2027)
**Effort:** 108–135 hours total
**Pace:** 10–15 hours/week (flexible, self-paced)
**Release (Tier 1):** Jan 15, 2027 (v2.0.0)
**Bonus (Tier 2):** As time permits through Feb 15

---

## Overview

This plan is designed for **solo development**. No team coordination, no daily standups, no parallel work. Just you, working at your own pace, with built-in flexibility to pause/resume as needed.

**Key Principle:** Tier 1 (critical path) is the must-complete; Tier 2 (secondary pages) is bonus work if time permits.

---

## 10-Week Solo Timeline

```bash
Week 1 (Dec 10-16):        FOUNDATION — M2.1 + M2.2
                           CSS audit + legal pages
                           Effort: 20-25h

Weeks 2-5 (Dec 17-Jan 15):  TIER 1 PAGES (Critical Path)
                           15 primary pages migrated
                           Effort: 60-70h
                           RELEASE: v2.0.0 by Jan 15 ✅

Weeks 6-8 (Jan 16-Feb 5):   TIER 2 PAGES (Bonus)
                           25-30 secondary pages
                           Effort: 20-30h (do as time permits)

Weeks 9-10 (Feb 6-15):     INTEGRATION & POLISH
                           Cross-site QA, merge to main
                           Effort: 8-10h

TOTAL: 108-135 hours over 10 weeks (10-15 hours/week average)
```text
---

## Phase 1: Foundation (Week 1: Dec 10–16)

**Goal:** Establish CSS migration patterns. Everything else depends on this.

**Effort:** 20–25 hours (Mon–Fri, full week)

### Tasks

| Task | Effort | Deadline |

|------|--------|----------|
| **1.1: CSS Audit** | 4–5h | Dec 11 |

| **1.2: Migration Guide** | 2–3h | Dec 12 |
| **1.3: Global Styles Update** | 4–5h | Dec 13 |

| **1.4: Component Styles** | 5–6h | Dec 14 |
| **1.5: Testing & Validation** | 1–2h | Dec 15 |

| **2.1–2.4: Legal Pages** | 12–15h | Dec 15 |

**Weekly Schedule:**
- **Mon (Dec 10):** Tasks 1.1 + 2.1 (audit both CSS and legal pages) — 6–8h
- **Tue (Dec 11):** Tasks 1.2 + 2.2 (migration guide + PrivacyPage) — 5–6h
- **Wed (Dec 12):** Tasks 1.3 + 2.3 (global styles + TermsPage) — 6–8h
- **Thu (Dec 13):** Tasks 1.4 + 2.4 (component styles + legal pages polish) — 5–6h
- **Fri (Dec 14-15):** Task 1.5 (validation + final testing) — 2–3h

**Checkpoint (Dec 15):** ✅ All global CSS updated, 5 legal pages migrated, all tests passing

---

## Phase 2: Tier 1 Pages (Weeks 2–5: Dec 17 – Jan 15)

**Goal:** Migrate 15 primary pages. This is the critical path for v2.0.0 release.

**Effort:** 60–70 hours (3–4 pages/week)

**Weekly Pace:** 15–20 hours/week × 4 weeks

### Week 2: 3 Pages (Dec 17–23)
**Target Pages:**
1. BookHomePage (hero + buttons) — 4–5h
2. AboutAshPage (typography + layout) — 3–4h
3. ContactPage (form styling) — 3–4h

| **Effort:** 10–13h | **Checkpoint:** 3/15 done (20%) |

### Week 3: 4 Pages (Dec 24–30)
**Target Pages:**
1. EventsPage (cards + grid) — 4–5h
2. MediaPressPage (gallery) — 4–5h
3. ReadDraftPage (CTA) — 3–4h
4. JournalPage (archive list) — 3–4h

| **Effort:** 14–18h | **Checkpoint:** 7/15 done (47%) |

### Week 4: 4 Pages (Jan 1–7)
**Target Pages:**
1. JournalSinglePage (article) — 3–4h
2. HomePage (alt home) — 2–3h
3. AboutPage (alt about) — 2–3h
4. PrivacyPage + TermsPage (revisit/polish) — 2–3h

| **Effort:** 9–13h | **Checkpoint:** 11/15 done (73%) |

### Week 5: 4 Pages + Final Polish (Jan 8–15)
**Target Pages:**
1. PrivacyPolicy (legal) — 1–2h
2. TermsAndConditions (legal) — 1–2h
3. AccessibilityStatementPage + 404/500 — 2–3h
4. Final consistency polish — 4–5h

| **Effort:** 8–12h | **Checkpoint:** 15/15 done ✅ |

---

### Tier 1 Definition of Done (Per Page)
- ✅ All CSS uses design tokens
- ✅ Responsive on 4 breakpoints (320px, 768px, 1024px, 1366px)
- ✅ Light/dark theme works
- ✅ WCAG 2.2 AA compliant
- ✅ No visual regressions
- ✅ Related tests passing
- ✅ Ready for merge

---

## Phase 2b: Tier 2 Pages (Weeks 6–8: Jan 16 – Feb 5) — OPTIONAL

**Goal:** Migrate 25–30 secondary/archive pages (bonus work, do if time permits)

**Effort:** 20–30 hours (5–10 pages/week × 3 weeks)

**Pages by Category:**

### Week 6: Blog + Portfolio Start (5–6 pages)
- BlogPage, BlogPostPage, BlogCategoryPage, BlogTagPage
- PortfolioMainPage, PortfolioDetailPage
- **Effort:** 8–10h

### Week 7: Portfolio + Event/Podcast (5–6 pages)
- PortfolioCategoryPage, PortfolioTagPage
- EventDetailPage, EventCategoryPage
- PodcastsPage, PodcastDetailPage
- **Effort:** 8–10h

### Week 8: Videos + Other Archives (5–8 pages)
- VideosPage, VideoDetailPage, VideoCategoryPage, VideoTagPage
- GearPage, PressKitPage, FaqAggregatePage, SearchResultsPage
- **Effort:** 6–10h

**Note:** Tier 2 is "do if you have time" work. If you finish Tier 1 by Jan 15 with energy left, start Tier 2. If not, that's OK — Tier 1 is what matters for v2.0.0 release.

---

## Phase 3: Integration & Merge (Weeks 9–10: Feb 6–15)

**Goal:** Cross-site QA, final validation, merge to main

**Effort:** 8–10 hours (1–2 hours/week × 2 weeks)

### Week 9: Consistency & Theme Validation (4–5h)
- Consistency audit (spacing, colors, typography across pages)
- Theme switching validation (light/dark on all pages)
- Performance check (Core Web Vitals)
- 📄 Generate: `CONSISTENCY-AUDIT.md`, `THEME-VALIDATION.md`, `PERFORMANCE-REPORT.md`

### Week 10: Accessibility & Merge (4–5h)
- WCAG accessibility audit (spot-check 5 pages)
- Final tests run: `npm test` (all 1169 passing)
- Merge to main: Create PR, review, merge
- Tag v2.0.0
- Update CHANGELOG.md
- 📄 Generate: `ACCESSIBILITY-AUDIT.md`

---

## Solo Work Rhythm

### Weekly Routine

**Monday (Start):**
- Pick 3–4 pages for the week from the prioritized task list
- Run baseline: `npm test` (should be 1169 passing)
- Start Task 1 (most complex page first, while fresh)

**Tuesday–Thursday (Middle):**
- Complete 1 page/day (3–5 hours each)
- Run tests after each page: `npm run lint:css:check && npm test`
- Commit daily (small, incremental commits)

**Friday (Checkpoint):**
- Review weekly progress (did you hit your 3–4 pages?)
- Run full validation: `npm test` + `npm run build`
- Note: What went faster? What was harder? Adjust next week
- Brief pause/reflection

**Saturday–Sunday (Optional):**
- Usually off; can do light work if motivated (review code, polish)
- Or just rest and come back fresh Monday

### Flexibility

**If you're ahead of pace:**
- Do extra pages early or start Tier 2 sooner
- Take a week off when you hit a milestone (after Tier 1 complete)

**If you're behind pace:**
- Adjust next week's plan (do 2–3 pages instead of 4)
- Skip the "polish" work, focus on core pages
- Push Phase 3 timeline as needed

**Life happens:**
- Paused for 2 weeks? No problem, restart where you left off
- One week only had 5 hours? Adjust the next week's target
- This is flexible; there's no team waiting on you

---

## Prioritization (If You Run Out of Time)

**MUST DO (Critical Path):**
1. ✅ Phase 1: CSS audit + legal pages (foundation)
2. ✅ Tier 1 Weeks 2–4: HomePage, AboutPage, ContactPage, EventsPage, MediaPressPage, etc. (primary user journey)

**SHOULD DO (High Impact):**
3. ⏱️ Tier 1 Week 5: Polish remaining pages
4. ⏱️ Phase 3: Integration & merge (get to v2.0.0)

**NICE TO HAVE (Bonus):**
5. 🎁 Tier 2: Secondary pages (blog, portfolio, archives)

**Decision Tree:**
- If you finish Tier 1 by Jan 15 → Merge to main, tag v2.0.0, celebrate ✅
- If you have extra energy → Start Tier 2 (do as much as you can through Feb 15)
- If you're struggling → Focus Tier 1 only, deliver high-quality v2.0.0

---

## Tools & Commands

### Daily Use

```bash
# Check what broke
npm run lint:css:check    # CSS linting

# Run all tests
npm test                  # 1169 tests

# Build to verify
npm run build             # Ensure build succeeds

# Quick check
npm run lint:css:check && npm test && echo "✅ All good"
```text
### Weekly Review

```bash
# Full validation
npm test
npm run lint:css:check
npm run build
npm run audit:tokens      # If exists

# Check performance
npm run build  # Note build time

# Review what changed
git status
git log --oneline -10    # Recent commits
```text
### Before Merge

```bash
# Final checklist
npm test                  # All 1169 passing?
npm run lint:css:check    # Linting clean?
npm run build             # Build succeeds?
git status                # Working tree clean?
```text
---

## Weekly Self-Check (Friday Routine)

**Every Friday, 5-min check-in:**

```bash
Week X (Dec 17-23):
- Target: 3-4 Tier 1 pages
- Actual: 3 pages (HomePage, AboutPage, ContactPage)
- Status: ✅ On pace
- Notes: ContactPage took longer (form complexity)
- Next week: Do EventsPage early (simpler), adjust pace

Week X+1:
- Target: 4 pages
- Actual: 4 pages done
- Status: ✅ On pace
- Notes: Reused button/spacing patterns from Week 1 (faster)
- Next week: Try 5 pages?
```text
---

## Realistic Assumptions

- **10–15 hours/week** (not full-time; adjust as life happens)
- **3–4 pages/week** after you hit a rhythm (might be 2–3 first week, then 4–5)
- **Tier 1 critical:** Must-do for v2.0.0 by Jan 15
- **Tier 2 optional:** Do if you finish Tier 1 with time left
- **Quality over speed:** A well-tested page is better than 5 rushed pages

---

## Success Criteria

### Minimum (Must-Have)
- ✅ Phase 1 complete (Dec 15)
- ✅ Tier 1 (15 pages) complete (Jan 15)
- ✅ All 1169 tests passing
- ✅ Linting clean
- ✅ Merged to main
- ✅ v2.0.0 tagged

### Ideal (Nice-to-Have)
- ✅ Tier 2 (25–30 pages) complete (Feb 15)
- ✅ Consistency audit done
- ✅ Performance report positive
- ✅ CHANGELOG.md updated
- ✅ All audits (accessibility, theme, performance) complete

---

## Next Steps

### Today (Dec 9)
- ✅ Read this plan
- ✅ Confirm it makes sense for your pace
- ✅ Update CLAUDE.md (done ✅)

### Tomorrow (Dec 10 — Day 1)
1. Create a simple task tracker (todo list, GitHub project, or paper)
2. Run baseline: `npm test` (verify 1169 tests pass)
3. Start Task 1.1 (CSS audit)
4. First commit by EOD

### Weekly
- Mon–Fri: Migrate 3–4 pages/week
- Fri: 5-min check-in (progress vs. plan)
- Adjust pace if needed

### Key Dates
- **Dec 15:** Phase 1 complete ✅ (foundation solid)
- **Jan 7:** Tier 1 50% done (~7–8 pages)
- **Jan 15:** Tier 1 100% done, v2.0.0 released ✅
- **Feb 1:** Spec 005 (Reader Access) planning starts
- **Feb 15:** Tier 2 bonus work done (if you have time)

---

**Timeline:** 🟢 **READY FOR SOLO EXECUTION**

**Start:** Dec 10 (Day 1, Task 1.1: CSS audit)
**Release:** Jan 15 (v2.0.0)
**Bonus:** Feb 15 (Tier 2 if time permits)

Good luck! 🚀

