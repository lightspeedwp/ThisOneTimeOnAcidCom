# Specification 008: Actionable Tasks & GitHub Issues

**Generated from:** Implementation Plan (plan.md)
**Timeline:** Dec 10, 2026 – Jan 15, 2027
**Format:** GitHub Issue Template + Tracking
**Status:** 🟢 Ready to Create Issues

---

## Overview

This document breaks down the implementation plan into 20+ actionable tasks organized by phase and team. Each task includes:
- **Title:** GitHub issue title
- **Description:** What needs to be done
- **Acceptance Criteria:** Definition of done
- **Effort:** Estimate in hours
- **Owner:** Team A or Team B lead
- **Deadline:** Target completion date
- **Dependencies:** Blocking/blocked by
- **Files:** Files to modify/create
- **Labels:** GitHub labels (e.g., `phase-1`, `tier-1`, `team-a`)

---

## Phase 1: Foundation (Dec 10–16)

### Task 1.1: CSS Audit & Migration Matrix

**Title:** `[M2.1] CSS Audit: Map existing CSS to design tokens`

**Description:**
Analyze all existing CSS across the codebase and create a mapping of old CSS patterns to new design system tokens. This audit will identify:
- Hardcoded colors → palette tokens
- Font sizes/weights → typography tokens
- Spacing values → spacing tokens
- Other patterns (shadows, borders, etc.) → token equivalents

**Acceptance Criteria:**
- [ ] Audit report created (CSV or Markdown table)
- [ ] Minimum 20 CSS patterns identified and mapped
- [ ] All files in `src/styles/` and `src/pages/` reviewed
- [ ] Edge cases documented (3+ patterns with workarounds)
- [ ] PR ready for code review

**Effort:** 4–5 hours

**Owner:** Team A Lead

**Deadline:** Dec 11, 2026

**Dependencies:** None (independent work)

**Files:**
- `src/styles/*_/_.css`
- `src/styles/*_/_.scss`
- `src/pages/*_/_.css`
- 📄 Create: `docs/CSS-AUDIT-REPORT.md`

**Labels:** `phase-1`, `m2.1`, `team-a`, `audit`

**Acceptance Notes:**
| - Run `find src -name "_.css" -o -name "_.scss" | wc -l` to count files |
- Sample 5–10 files for detailed analysis
- Document 3+ "gotchas" (e.g., MUI theme overrides, Emotion.js usage)

---

### Task 1.2: Create CSS Migration Guide

**Title:** `[M2.1] Documentation: CSS migration patterns & guide`

**Description:**
Write a comprehensive migration guide documenting:
- How to map old CSS → new tokens
- Common patterns (colors, typography, spacing, shadows)
- Anti-patterns to avoid
- MUI override strategy
- Testing approach for migrated pages

**Acceptance Criteria:**
- [ ] Guide written in Markdown (500+ words)
- [ ] 5+ example patterns with before/after code
- [ ] MUI override strategy documented
- [ ] Testing checklist included
- [ ] Team review complete

**Effort:** 2–3 hours

**Owner:** Team A Lead

**Deadline:** Dec 12, 2026

**Dependencies:** Requires Task 1.1 (audit report)

**Files:**
- 📄 Create: `docs/CSS-MIGRATION-GUIDE.md`

**Labels:** `phase-1`, `m2.1`, `team-a`, `documentation`

**Acceptance Notes:**
- Include side-by-side code examples
- Document 3+ "gotchas" from audit
- Provide copy-paste patterns teams can reuse

---

### Task 1.3: Update Global Styles & Tokens

**Title:** `[M2.1] Implementation: Migrate global CSS to tokens`

**Description:**
Update all global CSS files to use design system tokens instead of hardcoded values. This includes:
- `src/styles/global.css` → Replace colors, typography
- `src/styles/index.scss` → Update imports, variable definitions
- `src/styles/_design-tokens.scss` → Ensure all tokens present
- `src/styles/_theme.scss` → Verify light/dark theme variables
- MUI theme customization → Update to use tokens

**Acceptance Criteria:**
- [ ] All global CSS uses design tokens
- [ ] No hardcoded colors (except white/black for anti-patterns)
- [ ] No hardcoded sizing values
- [ ] MUI theme override updated
- [ ] Build passes linting: `npm run lint:css:check` ✅
- [ ] No console errors/warnings
- [ ] All 1169 tests passing

**Effort:** 4–5 hours

**Owner:** Team A Lead

**Deadline:** Dec 13, 2026

**Dependencies:** Requires Task 1.1 (audit) & Task 1.2 (guide)

**Files:**
- `src/styles/global.css`
- `src/styles/index.scss`
- `src/styles/_design-tokens.scss`
- `src/styles/_theme.scss`
- `src/styles/_tokens.scss`
- MUI theme file (if exists)

**Labels:** `phase-1`, `m2.1`, `team-a`, `implementation`

**Verification:**
```bash
npm run lint:css:check  # Must pass
npm test                # 1169 tests passing
npm run build           # Build succeeds
```text
---

### Task 1.4: Component Styles & MUI Overrides

**Title:** `[M2.1] Implementation: Migrate component styles to tokens`

**Description:**
Update component-level styles to use design tokens. Focus on:
- Component base styles (`_*.scss` files)
- Emotion.js component overrides (if used)
- MUI component customizations
- Interactive states (hover, focus, active)
- Responsive breakpoint overrides

**Acceptance Criteria:**
- [ ] All component styles use tokens
- [ ] No hardcoded colors in components
- [ ] Interactive states styled consistently
- [ ] Responsive breakpoints use token values
- [ ] Linting passes: `npm run lint:css:check` ✅
- [ ] Component tests passing
- [ ] Visual regression check (manual spot-check on 5 pages)

**Effort:** 5–6 hours

**Owner:** Team A Lead

**Deadline:** Dec 14, 2026

**Dependencies:** Requires Task 1.3 (global styles)

**Files:**
- `src/styles/_*.scss` (all component files)
- Emotion.js files (if any)
- MUI customization files

**Labels:** `phase-1`, `m2.1`, `team-a`, `implementation`, `components`

---

### Task 1.5: Testing & Validation

**Title:** `[M2.1] QA: CSS audit validation & build check`

**Description:**
Run full test suite and validation to ensure M2.1 work is complete and correct:
- Run all tests: `npm test`
- Run linting: `npm run lint:css:check`
- Build the project: `npm run build`
- Visual regression spot-check (5 key pages)
- Verify no console errors
- Lighthouse CI baseline

**Acceptance Criteria:**
- [ ] All 1169 tests passing (Vitest + Playwright)
- [ ] Linting clean: `npm run lint:css:check` ✅
- [ ] Build succeeds: `npm run build` ✅
- [ ] No console errors/warnings
- [ ] Lighthouse score ≥ 90 (baseline)
- [ ] CSS bundle size tracked (< 5% increase)
- [ ] No visual regressions (spot-check 5 pages)

**Effort:** 1–2 hours

**Owner:** Team A Lead

**Deadline:** Dec 15, 2026

**Dependencies:** Requires Task 1.4 (component styles)

**Commands:**
```bash
npm test                     # All tests
npm run lint:css:check       # Linting
npm run build                # Build
npm run audit:tokens         # Token audit (if exists)
```text
**Labels:** `phase-1`, `m2.1`, `team-a`, `qa`, `validation`

---

### Task 2.1: Audit Legal Pages

**Title:** `[M2.2] Audit: Legal pages CSS & styling`

**Description:**
Review the 5 existing legal pages to understand their current CSS/styling approach:
- PrivacyPage (book-site)
- TermsPage (book-site)
- PrivacyPolicy (legal)
- TermsAndConditions (legal)
- AccessibilityStatementPage (legal)

Document current styling approach and what needs to be migrated to tokens.

**Acceptance Criteria:**
- [ ] All 5 legal pages reviewed
- [ ] Current styling approach documented
- [ ] Styling blockers identified (if any)
- [ ] Migration strategy per page outlined
- [ ] 1–2 page designs captured (screenshot)

**Effort:** 2–3 hours

**Owner:** Team A Lead

**Deadline:** Dec 11, 2026

**Dependencies:** Can run in parallel with Task 1.1

**Files:**
- `src/app/components/pages/book-site/PrivacyPage.tsx`
- `src/app/components/pages/book-site/TermsPage.tsx`
- `src/app/components/pages/legal/PrivacyPolicy.tsx`
- `src/app/components/pages/legal/TermsAndConditions.tsx`
- `src/app/components/pages/legal/AccessibilityStatementPage.tsx`

**Labels:** `phase-1`, `m2.2`, `team-a`, `audit`, `legal`

---

### Task 2.2: Migrate PrivacyPage & TermsPage (book-site)

**Title:** `[M2.2] Implementation: Migrate book-site legal pages`

**Description:**
Migrate the 2 book-site legal pages (PrivacyPage, TermsPage) to use design system tokens:
- Replace all hardcoded colors with palette tokens
- Apply typography tokens (font family, size, weight, line-height)
- Use spacing tokens for margins/padding
- Ensure light/dark theme support
- Validate responsive on all breakpoints
- WCAG 2.2 AA compliance

**Acceptance Criteria:**
- [ ] PrivacyPage migrated + tests passing
- [ ] TermsPage migrated + tests passing
- [ ] All CSS uses tokens
- [ ] Responsive on 4 breakpoints (320px, 768px, 1024px, 1366px)
- [ ] Light/dark theme works
- [ ] WCAG 2.2 AA compliant (axe-core + manual check)
- [ ] No visual regressions from baseline
- [ ] Code review ready

**Effort:** 2–3 hours

**Owner:** Team A Lead

**Deadline:** Dec 12, 2026

**Dependencies:** Requires Task 1.3 (global styles) + Task 2.1 (audit)

**Files:**
- `src/app/components/pages/book-site/PrivacyPage.tsx`
- `src/app/components/pages/book-site/TermsPage.tsx`

**Labels:** `phase-1`, `m2.2`, `team-a`, `implementation`, `legal`

**Verification:**
```bash
npm run lint:css:check
npm test  # Related tests passing
# Manual: Toggle theme, test on 4 breakpoints
# Manual: Run axe DevTools browser extension
```text
---

### Task 2.3: Migrate Legal/* Pages

*_Title:__ `[M2.2] Implementation: Migrate legal/_ pages (3 pages)`

**Description:**
Migrate the 3 pages in `src/app/components/pages/legal/` to use design system tokens:
- PrivacyPolicy
- TermsAndConditions
- AccessibilityStatementPage

Apply same patterns as Task 2.2 (colors → tokens, typography, spacing, theme, responsive, WCAG).

**Acceptance Criteria:**
- [ ] All 3 legal pages migrated
- [ ] All CSS uses tokens
- [ ] Responsive on 4 breakpoints
- [ ] Light/dark theme works
- [ ] WCAG 2.2 AA compliant
- [ ] No visual regressions
- [ ] Code review ready

**Effort:** 2–3 hours

**Owner:** Team A Lead

**Deadline:** Dec 14, 2026

**Dependencies:** Requires Task 2.2 (book-site pages)

**Files:**
- `src/app/components/pages/legal/PrivacyPolicy.tsx`
- `src/app/components/pages/legal/TermsAndConditions.tsx`
- `src/app/components/pages/legal/AccessibilityStatementPage.tsx`

**Labels:** `phase-1`, `m2.2`, `team-a`, `implementation`, `legal`

---

### Task 2.4: QA & Final Polish (Legal Pages)

**Title:** `[M2.2] QA: Legal pages validation & polish`

**Description:**
Final validation for all 5 migrated legal pages:
- Run tests: `npm test`
- Run linting: `npm run lint:css:check`
- Visual regression check (all 5 pages)
- WCAG audit (5-page spot-check)
- Performance check
- Cross-browser test (Chrome, Firefox, Safari)

**Acceptance Criteria:**
- [ ] All 5 pages render without errors
- [ ] Responsive on 4 breakpoints ✅
- [ ] Light/dark theme toggle works ✅
- [ ] WCAG 2.2 AA compliant ✅
- [ ] No visual regressions ✅
- [ ] No console errors/warnings
- [ ] Related tests passing
- [ ] PR ready for merge

**Effort:** 1–2 hours

**Owner:** Team A Lead

**Deadline:** Dec 15, 2026

**Dependencies:** Requires Task 2.3 (legal pages)

**Labels:** `phase-1`, `m2.2`, `team-a`, `qa`, `validation`

---

## Phase 1 Checkpoint

**Milestone:** Dec 15, 2026 (End of Week 1)

**Go/No-Go Checklist:**
- [ ] Task 1.1 complete: CSS audit report ✅
- [ ] Task 1.2 complete: Migration guide ✅
- [ ] Task 1.3 complete: Global styles ✅
- [ ] Task 1.4 complete: Component styles ✅
- [ ] Task 1.5 complete: Validation ✅
- [ ] Task 2.1–2.4 complete: Legal pages ✅
- [ ] All 1169 tests passing ✅
- [ ] Linting clean ✅
- [ ] Build succeeds ✅

**Decision:**
- ✅ **GO** → Proceed to Phase 2 (Team A starts M2.3A, Team B starts M2.3B)
- ❌ **NO-GO** → Fix blockers; delay Phase 2 start

---

## Phase 2A: Tier 1 Pages (Dec 17 – Jan 7)

### Team A Task Breakdown (Weekly)

**Week 2 (Dec 17–23): 4 Tier 1 Pages**

#### Task 3.1: HomePage Migration

**Title:** `[M2.3A] Tier-1: Migrate BookHomePage`

**Description:**
Migrate the book site homepage to design system v2.0:
- Hero section styling (CTA buttons, background gradients)
- Card styling (book preview, features)
- Color palette (backgrounds, text, accents)
- Typography (headings, body text)
- Responsive layout (mobile-first: 320px → 1366px)
- Light/dark theme
- WCAG 2.2 AA

**Acceptance Criteria:**
- [ ] All CSS uses design tokens
- [ ] Responsive on 4 breakpoints ✅
- [ ] Light/dark theme works ✅
- [ ] WCAG 2.2 AA compliant ✅
- [ ] No visual regressions ✅
- [ ] Related tests passing
- [ ] Code review ready

**Effort:** 4–5 hours

**Owner:** Team A Lead

**Deadline:** Dec 19, 2026

**Dependencies:** Requires Phase 1 complete (Tasks 1.1–1.5)

**Files:**
- `src/app/components/pages/book-site/BookHomePage.tsx`

**Labels:** `phase-2a`, `tier-1`, `team-a`, `page`, `week-2`

---

#### Task 3.2: AboutPage Migration

**Title:** `[M2.3A] Tier-1: Migrate AboutAshPage`

**Description:**
Migrate the about page (author bio) to design system v2.0.

**Acceptance Criteria:**
- [ ] All CSS uses tokens
- [ ] Responsive ✅
- [ ] Theme works ✅
- [ ] WCAG AA ✅
- [ ] No regressions ✅
- [ ] Tests passing

**Effort:** 3–4 hours

**Owner:** Team A Lead

**Deadline:** Dec 20, 2026

**Dependencies:** Requires Phase 1 complete

**Files:**
- `src/app/components/pages/book-site/AboutAshPage.tsx`

**Labels:** `phase-2a`, `tier-1`, `team-a`, `page`, `week-2`

---

#### Task 3.3: ContactPage Migration

**Title:** `[M2.3A] Tier-1: Migrate ContactPage (form styling)`

**Description:**
Migrate the contact form page. Focus on:
- Form input styling (borders, focus states, labels)
- Button styles
- Color scheme
- Responsive layout

**Acceptance Criteria:**
- [ ] Form inputs styled with tokens
- [ ] Focus states visible (2:1 contrast) ✅
- [ ] Buttons match design system
- [ ] All criteria met (responsive, theme, WCAG)
- [ ] Tests passing

**Effort:** 3–4 hours

**Owner:** Team A Lead

**Deadline:** Dec 21, 2026

**Dependencies:** Requires Phase 1 complete

**Files:**
- `src/app/components/pages/book-site/ContactPage.tsx`

**Labels:** `phase-2a`, `tier-1`, `team-a`, `page`, `week-2`, `forms`

---

#### Task 3.4: EventsPage Migration

**Title:** `[M2.3A] Tier-1: Migrate EventsPage (event cards)`

**Description:**
Migrate the events/workshops listing page. Focus on:
- Event card styling
- List/grid layout
- Filter UI (if any)
- Color scheme

**Acceptance Criteria:**
- [ ] Event cards styled with tokens
- [ ] Grid/responsive layout works ✅
- [ ] All criteria met
- [ ] Tests passing

**Effort:** 4–5 hours

**Owner:** Team A Lead

**Deadline:** Dec 23, 2026

**Dependencies:** Requires Phase 1 complete

**Files:**
- `src/app/components/pages/book-site/EventsPage.tsx`

**Labels:** `phase-2a`, `tier-1`, `team-a`, `page`, `week-2`, `cards`

---

**Week 2 Checkpoint (Dec 23):** 4/15 Tier 1 pages done (27%) ✅

---

**Week 3 (Dec 24–30): 4 More Tier 1 Pages**

#### Tasks 4.1–4.4 (Template: Same as 3.1–3.4)

**Following the same pattern:**
- Task 4.1: MediaPressPage (portfolio/gallery)
- Task 4.2: ReadDraftPage (CTA page)
- Task 4.3: JournalPage (archive list)
- Task 4.4: JournalSinglePage (single article)

**Effort:** 15–18 hours total (same as Week 2)

**Owner:** Team A Lead

**Deadline:** Dec 30, 2026

**Week 3 Checkpoint (Dec 30):** 8/15 Tier 1 pages done (53%) ✅

---

**Week 4 (Jan 1–7): 7 Remaining Tier 1 Pages + Polish**

#### Tasks 5.1–5.8 (Template: Same pattern)

**Pages:**
- Task 5.1: HomePage (alt home; reuse patterns)
- Task 5.2: AboutPage (alt about)
- Task 5.3: PrivacyPage (book-site revisit)
- Task 5.4: TermsPage (book-site revisit)
- Task 5.5: PrivacyPolicy (legal revisit)
- Task 5.6: TermsAndConditions (legal revisit)
- Task 5.7: AccessibilityStatementPage + 404/500 error pages
- Task 5.8: Final consistency polish (cross-page check)

**Effort:** 20–25 hours total

**Owner:** Team A Lead

**Deadline:** Jan 7, 2026

**Week 4 Checkpoint (Jan 7):** 15/15 Tier 1 pages done ✅

---

### Phase 2B: Tier 2 Pages (Dec 17 – Jan 7)

**[Same structure as 2A, but Team B working on 25–30 Tier 2 pages]**

**Weekly pace:** 5–6 pages/week

**Pages per week:**

**Week 2:** Blog pages (4) + PortfolioMainPage (1–2)
**Week 3:** More Portfolio + Event/Podcast detail pages
**Week 4:** Videos + Other archives + Polish

**Owner:** Team B Lead

**Effort:** 60–75 hours total (same as 2A team)

**Deadline:** Jan 7, 2027

---

## Phase 3: Integration & Validation (Jan 8–15)

### Task 6.1: Consistency Audit

**Title:** `[M2.4] QA: Cross-site consistency audit (Tier 1 + Tier 2)`

**Description:**
Audit all 40+ migrated pages for consistency:
- Spacing: 4px/8px grid consistent
- Colors: All tokens used (no hex)
- Typography: Font scale consistent
- Borders/shadows: Token usage
- Interactive states: Consistent hover/focus
- Responsive: 4 breakpoints all work

**Acceptance Criteria:**
- [ ] Consistency audit completed
- [ ] 10 representative pages spot-checked
- [ ] 0 critical issues found
- [ ] Report generated: `CONSISTENCY-AUDIT.md`
- [ ] All issues documented (or resolved)

**Effort:** 2–3 hours

**Owner:** Team A Lead + Team B Lead (joint)

**Deadline:** Jan 9, 2027

**Dependencies:** Requires Phase 2 complete (M2.3A + M2.3B)

**Files:**
- 📄 Create: `docs/CONSISTENCY-AUDIT.md`

**Labels:** `phase-3`, `m2.4`, `qa`, `audit`

---

### Task 6.2: Theme Validation

**Title:** `[M2.4] QA: Light/dark theme validation (all pages)`

**Description:**
Validate light/dark theme toggle on all 40+ pages:
- Dark theme renders correctly ✅
- Light theme renders correctly ✅
- Contrast ratios: Both themes ≥4.5:1 ✅
- No hardcoded colors in CSS
- Theme persistence works
- All pages tested (automated + spot-check)

**Acceptance Criteria:**
- [ ] All 40+ pages tested for theme support
- [ ] 0 contrast violations (both themes)
- [ ] Theme toggle works on 10 spot-check pages
- [ ] Report generated: `THEME-VALIDATION.md`

**Effort:** 2–3 hours

**Owner:** Team A Lead + Team B Lead (joint)

**Deadline:** Jan 11, 2027

**Dependencies:** Requires Phase 2 complete

**Files:**
- 📄 Create: `docs/THEME-VALIDATION.md`

**Labels:** `phase-3`, `m2.4`, `qa`, `theme`, `accessibility`

---

### Task 6.3: Performance Audit

**Title:** `[M2.4] QA: Core Web Vitals & performance audit`

**Description:**
Measure Core Web Vitals before/after migration:
- LCP (Largest Contentful Paint): < 2.5s
- INP (Interaction to Next Paint): < 100ms
- CLS (Cumulative Layout Shift): < 0.1
- CSS bundle size increase: < 5%
- Build time: < 30s

**Acceptance Criteria:**
- [ ] Baseline metrics collected (pre-migration)
- [ ] Post-migration metrics collected
- [ ] <10% regression on all metrics
- [ ] CSS bundle size tracked
- [ ] Report generated: `PERFORMANCE-REPORT.md`

**Effort:** 1–2 hours

**Owner:** Team A Lead + Team B Lead (joint)

**Deadline:** Jan 12, 2027

**Dependencies:** Requires Phase 2 complete

**Files:**
- 📄 Create: `docs/PERFORMANCE-REPORT.md`

**Labels:** `phase-3`, `m2.4`, `qa`, `performance`

---

### Task 6.4: Accessibility Audit

**Title:** `[M2.4] QA: WCAG 2.2 AA final accessibility audit`

**Description:**
Final accessibility spot-check on 5 representative pages:
- axe-core scan (automated violations)
- Keyboard navigation test
- Screen reader test
- Zoom at 200% (no reflow)
- Color contrast (manual)
- Focus indicators visible

**Acceptance Criteria:**
- [ ] 5 pages spot-checked
- [ ] 0 critical WCAG violations
- [ ] Keyboard navigation works
- [ ] Focus indicators visible (2:1 contrast)
- [ ] Report generated: `ACCESSIBILITY-AUDIT.md`

**Effort:** 1–2 hours

**Owner:** Team A Lead + Team B Lead (joint)

**Deadline:** Jan 13, 2027

**Dependencies:** Requires Phase 2 complete

**Files:**
- 📄 Create: `docs/ACCESSIBILITY-AUDIT.md`

**Labels:** `phase-3`, `m2.4`, `qa`, `accessibility`, `wcag`

---

### Task 6.5: Merge to Main & Release

**Title:** `[M2.4] Release: Merge PR to main & tag v2.0.0`

**Description:**
Final merge of all CSS migration work to main and create release tag:
1. Create PR from `feat/spec-008-css-migration-phase2` → `main`
2. Add release notes to PR description
3. Require code review (Ash + tech lead)
4. Merge via squash commit
5. Create tag: `v2.0.0`
6. Update CHANGELOG.md

**Acceptance Criteria:**
- [ ] All 1169 tests passing ✅
- [ ] Linting clean ✅
- [ ] Build succeeds ✅
- [ ] Consistency audit: 0 critical issues ✅
- [ ] Theme validation: 100% pass ✅
- [ ] Performance: <10% regression ✅
- [ ] Accessibility: 0 critical violations ✅
- [ ] PR reviewed and approved ✅
- [ ] Merged to main ✅
- [ ] Tag v2.0.0 created ✅
- [ ] Release notes published ✅

**Effort:** 1–2 hours

**Owner:** Team A Lead (facilitated)

**Deadline:** Jan 15, 2027

**Dependencies:** Requires all M2.4 tasks complete

**Files:**
- `CHANGELOG.md` (updated)
- Release notes (in PR description)

**Labels:** `phase-3`, `m2.4`, `release`, `v2.0.0`

---

## GitHub Issue Template

Use this template to create issues in GitHub:

```markdown
# [PHASE] WORKSTREAM: Task Title

**Specification:** Spec 008 CSS Migration (Phase 2)
**Team:** Team A / Team B
**Effort:** X–Y hours
**Deadline:** YYYY-MM-DD
**Depends on:** Issue #XXX (if any)
**Blocks:** Issue #XXX (if any)

## Description

[Task description from above]

## Acceptance Criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3
- [ ] Code review ready

## Files Affected

- `path/to/file1.tsx`
- `path/to/file2.scss`

## Verification Commands

\`\`\`bash
npm run lint:css:check
npm test
npm run build
\`\`\`

## Labels

`phase-X`, `m2.Y`, `team-a` / `team-b`, `tier-1` / `tier-2`, `page`, `qa`, etc.
```text
---

## Task Summary

| Phase | Task Count | Hours | Duration | Owner |

|-------|-----------|-------|----------|-------|
| **Phase 1** | 6 | 20–28h | 1 week | Team A |

| **Phase 2A** | 15 | 60–70h | 3 weeks | Team A |
| **Phase 2B** | 15 | 60–75h | 3 weeks | Team B |

| **Phase 3** | 5 | 8–10h | 1 week | A + B |
| **TOTAL** | **41** | **148–183h** | **5 weeks** | — |

---

## Priority & Sequencing

**Critical Path (No Slack):**
1. Phase 1 (Week 1) → Unblocks Phase 2
2. Phase 2A & 2B (Weeks 2–4) → Parallel, independent
3. Phase 3 (Week 5) → Must complete by Jan 15

**Can Be Deferred (If needed):**
- Week 4 "polish" tasks (can extend to Jan 20)
- Tier 2 lesser-used pages (can move to Phase 2b in Feb)

**Cannot Be Deferred:**
- Phase 1 (foundation for everything)
- Phase 3 (merge + release)

---

## Ready to Execute

**Next step:** Create GitHub issues from this task breakdown:

```bash
# Example commands to create issues (use GitHub UI or gh CLI)
gh issue create --title "[M2.1] CSS Audit: Map existing CSS to design tokens" \
  --body "..." \
  --labels "phase-1,m2.1,team-a,audit" \
  --assignee @team-a-lead
```text
**All 41 tasks:** Ready to assign to Team A lead + Team B lead

---

**Task Breakdown Status:** 🟢 **READY FOR GITHUB IMPORT**

