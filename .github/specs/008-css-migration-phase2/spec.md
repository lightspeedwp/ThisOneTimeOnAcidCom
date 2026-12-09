# Specification 008: CSS Migration & Page Design Alignment (Phase 2)

**Specification ID:** 008  
**Title:** CSS Migration & Page Design Alignment — Phase 2  
**Branch:** `feat/spec-008-css-migration-phase2`  
**Status:** 📋 Specification Phase  
**Created:** 2026-12-09  
**Version:** 1.0.0-draft

---

## 1. Feature Overview

Phase 2 completes the design system migration by updating all legacy pages to use the new CSS architecture (v2.0) established in Spec 004, and by implementing missing governance pages (/terms, /privacy). This phase aligns the entire site visually and technically with the new design tokens, accessibility standards, and responsive patterns.

**Context:**
- Spec 004 (Book Website Navigation) established design system v2.0 with 116 CSS variables, 9-color palette, and typography tokens.
- Design system is live and tested on the navigation component.
- 5 legacy pages still use old CSS patterns.
- /terms and /privacy pages are missing (legal requirement).

**Goal:** 100% design system compliance across all pages with WCAG 2.2 AA/AAA accessibility.

---

## 2. Requirements

### 2.1 Functional Requirements

#### F1: CSS Migration Audit
- Analyze current CSS usage across all pages
- Identify CSS properties that map to design tokens
- Document migration patterns and edge cases
- Create migration checklist per page

#### F2: Legacy CSS Replacement
- Replace hardcoded colors with design system palette
- Replace hardcoded font sizes/weights with typography tokens
- Replace hardcoded spacing values with spacing tokens
- Update component styles to new patterns

#### F3: Governance Page Creation
- Create /terms page with legal structure
- Create /privacy page with legal structure
- Apply design system styling (layout, typography, spacing)
- Integrate breadcrumbs and navigation

#### F4: Existing Page Updates
- Update 5 pages: homepage, /about, /contact, /portfolio, /services
- Apply consistent typography and spacing
- Update color usage (backgrounds, text, accents)
- Ensure responsive layouts work with new CSS

#### F5: Theme Support
- Ensure light/dark theme switching works
- Validate CSS variables resolve correctly in both themes
- Test contrast ratios in both themes

### 2.2 Non-Functional Requirements

#### N1: Accessibility (WCAG 2.2 AA/AAA)
- Minimum contrast ratios: 4.5:1 for normal text, 3:1 for large text
- Focus indicators: 2px solid, 2:1 contrast minimum
- Keyboard navigation: fully navigable without mouse
- Color independence: not the only means of communication
- No reflow issues at 200% zoom

#### N2: Performance
- Core Web Vitals maintained (LCP < 2.5s, INP < 100ms, CLS < 0.1)
- CSS file size does not increase >15%
- No new render-blocking resources
- Asset preloading optimized

#### N3: Browser Compatibility
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

#### N4: Code Quality
- CSS follows project conventions (PostCSS, variables, nesting)
- No duplicate styles or dead code
- Comments explain non-obvious patterns
- Maintainability: future updates simplified by consistent patterns

---

## 3. Detailed Scope: Four Workstreams

### M2.1: Gradual CSS Migration (20–25 hours)

**What:** Migrate core CSS infrastructure from old patterns to design system tokens.

**Deliverables:**
1. CSS audit report (mapping old → new tokens)
2. Migration guide (patterns, edge cases, gotchas)
3. Updated global styles (`src/styles/global.css`)
4. Component style updates (spacing, colors, typography)
5. Migration checklist per page

**Effort:** 20–25 hours
- Audit & analysis: 4–5 hours
- Global style updates: 6–8 hours
- Component pattern fixes: 8–10 hours
- Documentation & checklist: 2–3 hours

**Acceptance Criteria:**
- ✅ All global CSS uses design tokens
- ✅ No hardcoded colors (except white/black for anti-patterns)
- ✅ No hardcoded sizing values (all use token-based spacing)
- ✅ Migration guide complete and reviewed
- ✅ Build passes linting (no CSS errors)

---

### M2.2: Create /terms & /privacy Pages (12–15 hours)

**What:** Build legal/governance pages with design system styling.

**Deliverables:**
1. /terms page template and content structure
2. /privacy page template and content structure
3. Styled layouts (responsive, accessible)
4. Navigation integration (breadcrumbs, links)
5. Placeholder content for legal review

**Effort:** 12–15 hours
- Page template design: 3–4 hours
- Responsive layout: 3–4 hours
- Styling & theming: 3–4 hours
- Navigation & breadcrumbs: 2–3 hours

**Acceptance Criteria:**
- ✅ Both pages render without errors
- ✅ Responsive on mobile, tablet, desktop
- ✅ WCAG 2.2 AA compliant (contrast, focus, keyboard)
- ✅ Breadcrumbs navigate correctly
- ✅ Placeholder content marked for legal team review

---

### M2.3: Update 5 Existing Pages (15–20 hours)

**What:** Migrate homepage, /about, /contact, /portfolio, /services to design system.

**Pages & Focus Areas:**

| Page | Key Updates | Est. Hours |
|------|-------------|-----------|
| **Homepage** | Hero section, CTA buttons, card styling, color palette | 4–5h |
| **/about** | Typography, spacing, color accents, section breaks | 3–4h |
| **/contact** | Form styling, input focus states, button styles | 3–4h |
| **/portfolio** | Gallery grid, card design, hover states, filters | 3–4h |
| **/services** | Service cards, pricing table, feature lists | 3–4h |

**Effort:** 15–20 hours (all 5 pages)

**Acceptance Criteria:**
- ✅ All 5 pages use design system tokens
- ✅ Responsive layouts tested (320px, 768px, 1024px+)
- ✅ Interactive elements (buttons, forms) styled correctly
- ✅ No visual regressions from baseline
- ✅ All pages pass accessibility audit

---

### M2.4: Integration & Validation (5–8 hours)

**What:** Cross-page consistency checks, theme testing, QA sign-off.

**Deliverables:**
1. Consistency audit report (spacing, colors, typography across pages)
2. Theme switching validation (light/dark, all pages)
3. Performance report (Core Web Vitals, CSS metrics)
4. QA checklist completion
5. Ready-to-merge code review

**Effort:** 5–8 hours
- Consistency checks: 2–3 hours
- Theme validation: 1–2 hours
- Performance audit: 1–2 hours
- QA & sign-off: 1–2 hours

**Acceptance Criteria:**
- ✅ All 1169 tests passing
- ✅ No CSS linting errors
- ✅ Core Web Vitals stable (no regression >10%)
- ✅ All pages theme-switch correctly
- ✅ PR review-ready

---

## 4. Success Criteria

### Primary (Must-Have)
- ✅ All 5 pages + 2 new pages use design system v2.0 tokens
- ✅ WCAG 2.2 AA/AAA compliance on all pages
- ✅ No breaking changes to existing functionality
- ✅ All 1169 tests passing
- ✅ Build validation passing

### Secondary (Should-Have)
- ✅ Performance maintained (Core Web Vitals stable)
- ✅ Responsive layouts validated on 3+ breakpoints
- ✅ Light/dark theme toggle working consistently
- ✅ Code review approved (CodeRabbit, human review)

### Tertiary (Nice-to-Have)
- ✅ Performance improved (LCP, INP, CLS optimized)
- ✅ CSS bundle size reduced through consolidation
- ✅ Documentation updated (design token reference)

---

## 5. Assumptions & Dependencies

### Assumptions
- Design system v2.0 (Spec 004) is stable and tested ✅
- No major design changes during Phase 2
- Legal team will provide /terms & /privacy content by end of phase
- All 5 pages have consistent structure (no unique one-offs)

### Dependencies
- **Spec 004 (Design System v2.0):** Must be merged and live
- **Build tools:** PostCSS, Tailwind (or CSS-in-JS) must support custom properties
- **Testing framework:** Jest + Playwright for QA validation
- **Browser support:** Modern evergreen browsers (no IE11)
- **Legal approval:** /terms & /privacy content sign-off required before launch

### Blockers / Risks
1. **Hardcoded colors in component libraries:** May require library updates
2. **Performance regression:** CSS changes could impact LCP if not optimized
3. **Theme switching edge cases:** Dark mode may expose contrast issues
4. **Cross-browser compatibility:** Some CSS features may need fallbacks

---

## 6. Out of Scope

- Database or backend changes
- New features or functionality (styling only)
- SEO content optimization
- Analytics instrumentation
- Form submission workflow changes
- Payment/checkout flow updates

---

## 7. Timeline & Effort

| Workstream | Effort | Duration | Start | End |
|-----------|--------|----------|-------|-----|
| M2.1: CSS Migration | 20–25h | 3–4 days | Dec 10 | Dec 13 |
| M2.2: Legal Pages | 12–15h | 2–3 days | Dec 10 | Dec 13 |
| M2.3: Page Updates | 15–20h | 3–4 days | Dec 13 | Dec 16 |
| M2.4: Integration | 5–8h | 1–2 days | Dec 16 | Dec 18 |
| **Total** | **52–68h** | **~2 weeks** | Dec 10 | Dec 18 |

**Critical Path:** M2.1 & M2.2 can run in parallel; M2.3 depends on M2.1 completion; M2.4 is final validation.

---

## 8. Acceptance & Quality Checkpoints

### Checkpoint 1: CSS Migration Complete (M2.1)
- [ ] Audit report approved
- [ ] Global styles refactored
- [ ] Component patterns documented
- [ ] Build passes linting
- [ ] PR review ready

### Checkpoint 2: Legal Pages Ready (M2.2)
- [ ] Pages render without errors
- [ ] Responsive on 3+ breakpoints
- [ ] WCAG AA compliant
- [ ] Navigation integrated
- [ ] Placeholder content marked

### Checkpoint 3: Page Updates Done (M2.3)
- [ ] All 5 pages updated
- [ ] No visual regressions
- [ ] Interactive elements working
- [ ] Responsive tested
- [ ] Tests passing

### Checkpoint 4: Final Integration (M2.4)
- [ ] Consistency audit complete
- [ ] Theme switching validated
- [ ] Performance metrics acceptable
- [ ] All tests passing
- [ ] Ready to merge

---

## 9. Implementation Notes

### CSS Patterns to Establish
1. **Color usage:** Always reference palette tokens (not hex values)
2. **Typography:** Use defined font scales and line heights
3. **Spacing:** Use 4px/8px grid tokens consistently
4. **Responsive:** Mobile-first (320px) → tablet (768px) → desktop (1024px+)
5. **Accessibility:** Always test focus states, keyboard navigation, contrast

### Testing Strategy
- **Unit tests:** Component styling (Jest + CSS-in-JS or Tailwind)
- **E2E tests:** Page rendering, theme switching (Playwright)
- **Accessibility tests:** axe-core or similar (automated + manual)
- **Performance tests:** Lighthouse CI, Core Web Vitals

### Documentation
- Migration guide (old → new patterns)
- Design token reference (all variables + usage)
- Page-by-page update checklist
- Theme switching validation guide

---

## 10. Related Issues & Decisions

**Related to:**
- Spec 004: Book Website Navigation (design system v2.0) ✅
- Spec 002: Media Library (asset handling in migrated pages)
- Spec 005: Reader Access (eventual styling for reader UI)

**Decision Points:**
- D1: Merge Spec 004 to main before Phase 2 starts ✅ (locked Dec 3)
- D2: Approve Phase 2 scope and timeline (pending this spec review)
- D3: Legal content sign-off for /terms & /privacy (by Dec 15)

---

## 11. Next Steps

1. **Review & Clarify** → Run `/speckit-clarify` to resolve ambiguities
2. **Create Implementation Plan** → Run `/speckit-plan` to break down tasks
3. **Decompose Tasks** → Run `/speckit-tasks` for actionable work items
4. **Begin M2.1** → Start CSS migration audit (Dec 10)

---

**Specification Status:** 🟡 Ready for Clarification  
**Last Updated:** 2026-12-09  
**Owner:** Claude Haiku 4.5 + Team  
**Approval Required:** Ash (product/design), Team (implementation feasibility)
