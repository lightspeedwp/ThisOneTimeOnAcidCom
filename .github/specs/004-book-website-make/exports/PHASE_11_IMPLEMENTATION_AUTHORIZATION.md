# Phase 11: Implementation Authorization — Book Website Make (SC-004)

**Date**: 2026-12-01  
**Authorization**: Formal Phase 11 implementation work clearance  
**Status**: ✅ AUTHORIZED

---

## Authorization Summary

**All prerequisite approvals obtained. Phase 11 implementation work is authorized to proceed immediately.**

### Approval Checklist

- ✅ **SC-004 Execution Model Pivot** (T152): Claude direct execution approved
- ✅ **Gate 2 Design Baseline** (T153): Design tokens v2.0.0 locked and approved
- ✅ **Owner Decision Confirmations** (T154): All 6 color/contrast decisions finalized
- ✅ **Artifact Consistency Verification** (T156): All specification artifacts locked and consistent
- ✅ **Codebase Readiness Assessment** (T155): Implementation gaps identified and documented

---

## Implementation Readiness

### What's Ready to Build

1. **Design Tokens v2.0.0** (locked)
   - 116 CSS variables (space, colors, typography)
   - 9-color palette (primary, secondary, accent, error, success, warning, info, neutral, purple)
   - Space Grotesk + Inter typography
   - Both light and dark themes
   - File: `.github/specs/004-book-website-make/exports/design-tokens.css` and `.json`

2. **Header Component Specifications** (locked)
   - Responsive navigation (row ≥768px, drawer <768px)
   - 8-item menu with #FF3AAE hover/active colors
   - TypeScript types and CSS framework
   - File: `.github/specs/004-book-website-make/exports/prompt-2b-navigation-design-output.md`

3. **Navigation Exposure Rules** (locked)
   - 8-item visible menu (hide /speaking, /events, /media)
   - Sitemap exclusions documented
   - X-Robots-Tag header configuration
   - File: `.github/specs/004-book-website-make/exports/navigation-exposure-rules.json`

---

## Critical Implementation Gaps

**3 blocking gaps identified. Estimated total effort: 40–60 hours.**

### Gap 1: Design Tokens Import (4–6 hours)

**Current State:**
- Design tokens v2.0.0 exist in `.github/specs/004-book-website-make/exports/`
- **NOT imported** into `src/styles/`
- Existing theme still uses old shadcn/ui defaults

**Work to Do:**
1. Copy design-tokens.css and design-tokens.json to src/styles/
2. Import design-tokens.css in main app entry point
3. Reconcile with existing theme files
4. Build validation; confirm CSS parses correctly
5. Test: verify 9-color palette + typography applied across app

**Owner Assignment**: 1 dev (frontend/CSS specialist)  
**Start Condition**: Can begin immediately  
**Parallelizable**: YES (can run in parallel with Gap 3)

---

### Gap 2: Header Component Build (20–30 hours)

**Current State:**
- Prompt 2B specs exist (navigation design output)
- TypeScript types generated
- **NOT implemented** in src/app/components
- Existing Header.tsx does NOT follow Prompt 2B design

**Work to Do:**
1. Create new HeaderV2 component per Prompt 2B specs
2. Implement responsive nav (row ≥768px, drawer <768px)
3. Apply 8-item menu + #FF3AAE hover/active colors
4. Build Vitest unit tests (26 behavior assertions)
5. Build Playwright e2e tests (responsive, interaction, accessibility)

**Owner Assignment**: 2 devs (frontend + accessibility specialist)  
**Start Condition**: After Gap 1 (design tokens must be imported first)  
**Parallelizable**: NO (depends on Gap 1 completion)

---

### Gap 3: Navigation Exposure Rules Application (6–10 hours)

**Current State:**
- Navigation exposure rules exist in `navigation-exposure-rules.json`
- **NOT applied** to router or sitemap
- Routes /speaking, /events, /media currently exposed

**Work to Do:**
1. Apply navigation rules to router configuration
2. Update sitemap generation to exclude hidden routes
3. Configure X-Robots-Tag header in netlify.toml
4. Test: verify sitemap excludes hidden routes
5. Test: verify noindex header present on protected pages

**Owner Assignment**: 1 dev (backend/routing specialist)  
**Start Condition**: Can begin immediately  
**Parallelizable**: YES (can run in parallel with Gap 1)

---

## Execution Strategy

### Recommended Team Assignment

| Role | Time | Focus |
|------|------|-------|
| **Dev 1** (Frontend/CSS) | 4-6h | Gap 1: Design token import |
| **Dev 2** (Backend/Routing) | 6-10h | Gap 3: Navigation rules |
| **Dev 3** (Frontend Senior) | 20-30h | Gap 2: Header component |

### Parallel Execution Plan

**Phase A (Weeks 1-2):**
- **Gap 1** (Dev 1): Design tokens import → 4-6 hours
- **Gap 3** (Dev 2): Navigation rules → 6-10 hours
- Both run in parallel; Expected completion: 10 hours total

**Phase B (Weeks 2-3):**
- **Gap 2** (Dev 3): Header component → 20-30 hours
- Begins after Gap 1 completes (design tokens must be in src/styles/)
- Parallel work: Dev 1 & 2 can begin code review / testing setup

**Phase C (Week 3):**
- Integration testing across all 3 gaps
- Responsive testing (mobile, tablet, desktop)
- Accessibility validation (WCAG 2.2 AAA minimum)
- Performance baseline

### Total Estimated Delivery

- **Best case**: 40 hours (10 hours Phase A + 30 hours Phase B/C overlapped)
- **Most likely**: 50 hours (10 hours Phase A + 40 hours Phase B/C)
- **Worst case**: 60 hours (10 hours Phase A + 50 hours Phase B/C + rework)

**Timeline**: 2-3 weeks (assuming full-time developer allocation)

---

## Success Criteria (Gap Completion)

### Gap 1: Design Tokens Imported ✅
- [ ] design-tokens.css imported in src/styles/
- [ ] design-tokens.json available at build time
- [ ] 9-color palette rendered correctly across app
- [ ] Typography (Space Grotesk, Inter) applied
- [ ] No build errors or CSS parse failures
- [ ] Light/dark theme switching works

### Gap 2: Header Component Built ✅
- [ ] HeaderV2 component implements Prompt 2B specs
- [ ] Responsive breakpoint logic (768px) working
- [ ] 8-item menu displays correctly
- [ ] #FF3AAE hover/active states working
- [ ] All 26 unit test assertions pass
- [ ] Playwright e2e tests pass (responsive, interaction, a11y)
- [ ] No accessibility violations (WCAG 2.2 AA)

### Gap 3: Navigation Rules Applied ✅
- [ ] Router excludes /speaking, /events, /media from sitemap
- [ ] Public sitemap.xml excludes hidden routes
- [ ] netlify.toml X-Robots-Tag header configured
- [ ] Hidden routes return noindex header
- [ ] Verification tests pass
- [ ] No broken links or 404s for internal navigation

---

## Blocking Dependencies

### Must be in place before Gap 2 begins:
- ✅ Gap 1 (design tokens) complete
- ✅ Design system imported into src/styles/
- ✅ Build system validates CSS correctly

### Must be in place before testing:
- ✅ All 3 gaps implemented
- ✅ No merge conflicts
- ✅ All tests passing locally

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Design token conflicts with existing theme | Medium | High | Pre-review existing theme for incompatibilities |
| Responsive breakpoint not matching Figma spec | Low | Medium | Reference Prompt 2B §6-7 during implementation |
| Navigation test coverage gaps | Low | Medium | Use 26-assertion checklist from spec |
| Performance regression from new component | Low | Medium | Baseline performance before/after build |

---

## Next Actions

1. **[Immediate]** Merge PR #676 (convergence work complete)
2. **[Today]** Assign Devs 1-3 to Gaps 1-3
3. **[Tomorrow]** Begin Gap 1 & 3 implementation (parallel)
4. **[After Gap 1]** Begin Gap 2 implementation
5. **[Week 3]** Integration testing & deployment to staging

---

## Sign-Off

**Authorization Issued:** 2026-12-01 at 22:50 UTC  
**Authorized By**: Convergence Phase (all approvals met)  
**Authority**: Phase 10 Convergence Complete ✅

**Phase 11 implementation work is AUTHORIZED AND READY TO BEGIN.**

Tasks T158–T175 appended to `tasks.md` with full implementation breakdown.

---

**Next Step**: Assign implementation team and begin Gap 1 & 3 work immediately.
