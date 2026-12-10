# Design System Migration Roadmap

**Consolidated timeline for Specs 008, 009, and 010 — CSS & token modernization.**

**Version:** 1.0
**Status:** Specs 008 & 010 Active, Spec 009 Planned
**Last Updated:** 2026-12-10

---

## Overview

Three major design system initiatives work together to modernize CSS token usage:

| Spec | Title | Status | Timeline | Impact |

|------|-------|--------|----------|--------|
| **010** | CSS Token Modernization | ✅ COMPLETE | Completed Dec 10 | 128 files, 4,096+ variables, semantic naming |

| **008** | CSS Migration Phase 2 | ⏳ IN PROGRESS | Dec 11–14 | 105 files, 1,312 hardcoded colors → tokens |
| **009** | SASS Design System Migration | 🔜 PLANNED | Q1 2027 | Extend SASS patterns, component integration |

---

## Spec 010: CSS Token Modernization ✅ COMPLETE

**Branch:** `main` (merged Dec 10, 2026)
**PRs:** #784 (Phase 3), #788 (Phase 4), #789 (Phase 5)
**Spec Directory:** `.github/specs/010-css-token-modernization/`

### What Was Done

**Phase 1–2: Naming Convention & Aliases**
- Developed semantic three-tier naming pattern: `{category}-{semantic}[-{variant}]`
- Created backward-compatible alias layer in `_globals.scss`
- 116+ tokens defined with clear use cases

**Phase 3: CSS/SCSS Migration**
- Migrated 128 CSS/SCSS files (4,096+ variables)
- Removed brutalist theme entirely
- Updated all token categories: colors, spacing, typography, shadows, borders, z-index, gradients

**Phase 4: React/TypeScript Components**
- Updated 8 key React components (38 hardcoded references → semantic tokens)
- Components: ThemeProvider, ThemeSwitcher, SectionCard, NeonPulseWrapper, SocialLinks, BlogMegaMenu, PortfolioMegaMenu, StyleGuidePage

**Phase 5: Testing & Validation**
- 1,690+ unit tests passing
- 8 key pages visual regression tested
- Performance baseline documented (2–3s build time)
- WCAG 2.2 AA accessibility compliance verified

### Key Decisions Locked

✅ **Semantic naming** – Purpose-first, not appearance (e.g., `--color-accent-pink` not `--pink-color`)
✅ **Theme-aware variables** – Dark/light support via theme switching
✅ **9-color palette** – deepest-dark, dark-purple, lighter-dark, warm-cream, warm-tan, warm-brown, accent-pink, accent-yellow, accent-purple
✅ **116+ tokens** – All mapped to semantic roles (text, background, accent, status, border)
✅ **Zero breaking changes** – Backward-compatible via aliases

### Quality Gates Passed

- ✅ Build validation (2–3s, zero errors/warnings)
- ✅ All tests passing (1,690+ suite)
- ✅ Pre-commit/pre-push hooks validated
- ✅ CI/CD workflows passing
- ✅ No configuration drift
- ✅ WCAG 2.2 AA/AAA compliance

---

## Spec 008: CSS Migration Phase 2 ⏳ IN PROGRESS

**Branch:** `feat/spec-008-hard-coded-audit`
**PR:** #792 (draft, audit & tokens ready)
**Spec Directory:** `.github/specs/008-css-migration-phase2/`
**Timeline:** Dec 11–14, 2026 (4 days, 11–17 hours total)

### What's Being Done

**Phase 1: Safe Hex Replacements (227 instances, Dec 11–12)**

Migrate hardcoded hex colors → design tokens:
- `#fff`, `#FFF`, `#FFFFFF` → `var(--color-warm-cream)`
- `#f6f2eb`, `#F6F2EB` → `var(--color-warm-cream)`
- `#cfc7bb`, `#CFC7BB` → `var(--color-warm-tan)`

**High-impact files (5 files, 375 total instances):**
1. book-dark-mode.css — 171 instances ✅ STARTED
2. ebook-enhanced-contrast.css — 72 instances
3. search.css — 55 instances
4. stickers-page.css — 43 instances
5. mobile-menu.css — 34 instances

**Remaining files (100 files, ~937 instances):**
- Tier 2: 20 medium-impact files
- Tier 3: 60 low-impact files

**Phase 2: RGB Opacity Variants (88 instances, Dec 12–13)**

Migrate RGB opacity patterns → tokens:
- `rgb(255 255 255 / X%)` → `var(--rgb-warm-cream-X%)`
- `rgb(0 0 0 / X%)` → `var(--rgb-deepest-dark-X%)`
- 37 new RGB token variants with opacity support

**Phase 3: Custom Color Review (71 instances, Dec 13–14)**

Categorize & document remaining colors:
- Custom blacks (rgb(15 15 15 / X%)) → Review for mapping or approval
- Decorative neons (#FF10F0, #39FF14, etc.) → Approve as intentional design
- Brand colors (Facebook, Spotify, etc.) → Approve as third-party branding
- Gradient/shadow effects → Approve as intentional design effects

### Key Decisions

✅ **In-system colors only** – Map pure white/black to design tokens
✅ **Preserve decorative neons** – Keep out-of-system colors (design intent)
✅ **Maintain opacity values** – RGB token variants with opacity support
✅ **Zero hardcoded colors** – Target 100% token coverage (1,312/1,312)
✅ **1,690 tests must pass** – No regressions allowed

### Success Criteria

- ✅ All 1,312 hardcoded colors identified & categorized
- ✅ 227 hex colors → tokens (Phase 1)
- ✅ 88 opacity patterns → tokens (Phase 2)
- ✅ 71 custom colors → documented (Phase 3)
- ✅ 1,690 unit tests passing
- ✅ CSS linting clean; no visual regressions
- ✅ 4 responsive breakpoints verified (320px, 768px, 1024px, 1366px)
- ✅ WCAG 2.2 AA compliance verified
- ✅ Merge PR #792 to main (Dec 15)

### Documentation Created

- ✅ HARDCODED-COLOR-AUDIT.md (1,312 instances categorized)
- ✅ REMEDIATION-STRATEGY.md (3-phase approach)
- ✅ CLARIFICATION-AUDIT-FINDINGS.md (decisions locked)
- ✅ IMPLEMENTATION-PLAN-PHASE-123.md (11 detailed milestones)
- ✅ TASK-BREAKDOWN-PHASES-1-3.md (41 actionable tasks)
- ✅ PHASE-1-REMAPPING.md (hex-to-token reference)
- ✅ PHASE-1-CHECKLIST.md (track progress on 105 files)

---

## Spec 009: SASS Design System Migration 🔜 PLANNED

**Status:** Q1 2027 (after Spec 008 completes)
**Estimated Timeline:** 2–3 weeks
**Spec Directory:** `.github/specs/009-sass-design-system-migration/`

### What Will Be Done

**Phase 1: SASS Variable Migration**
- Convert all SCSS variables to semantic naming
- Ensure consistency with CSS custom properties
- Remove legacy/brutalist theme remnants

**Phase 2: Component Token Patterns**
- Document reusable component token patterns
- Create SASS mixins for common design patterns
- Build theme-switching utilities

**Phase 3: Integration & Testing**
- Component library updates
- Full test suite validation
- Performance profiling & optimization

---

## Consolidated Timeline

### December 2026

```text
Dec 1-10:   Spec 010 ✅ COMPLETE
              └─ CSS token modernization merged to main

Dec 11-14:  Spec 008 ⏳ IN PROGRESS
              ├─ Phase 1: Hex replacements (Dec 11-12)
              ├─ Phase 2: Opacity variants (Dec 12-13)
              └─ Phase 3: Custom color review (Dec 13-14)

Dec 15:     Spec 008 Merge PR #792 to main
              └─ All 1,312 colors → tokens
```text
### January 2027

```text
Jan 1-27:   Spec 002 (Media Library) Evaluation
              └─ Provider evaluation (Git LFS vs Netlify vs Cloudinary)

Jan 25:     Spec 002 Decision Locked
              └─ Primary: Git LFS + CDN ($1-2K/year)
```text
### February–March 2027

```text
Feb 1-28:   Spec 005 (Reader Access) Research & Planning
              └─ Spec 005 draft ready by Feb 28

Mar 1+:     Spec 009 (SASS Migration) Implementation
              ├─ Phase 1: SASS variable migration
              ├─ Phase 2: Component patterns
              └─ Phase 3: Integration & testing
```text
---

## Dependency Graph

```text
Spec 010 (Token Modernization) ✅
```text
↓
```text
```text
└→ Spec 008 (Color Remediation) ⏳
```text
         ├→ Spec 009 (SASS Migration) 🔜
         └→ All future feature work (must use tokens)

Spec 004 (Navigation) ✅ ← Foundation for Specs 008/009/010
```text
↓
```text
```text
└→ Design System v2.0.0 (Specs 008/009/010 build on this)
```text
```text
---

## Decision History

### Spec 010 Decisions (Complete)

| Decision | Status | Date | Rationale |

|----------|--------|------|-----------|
| Semantic naming convention | ✅ LOCKED | Dec 2 | Stability through design evolution |

| 9-color palette | ✅ LOCKED | Dec 2 | Consistency, brand identity |
| Theme-aware variables | ✅ LOCKED | Dec 3 | Dark/light mode support |

| Backward-compatible aliases | ✅ LOCKED | Dec 5 | Zero breaking changes |

### Spec 008 Decisions (In Progress)

| Decision | Status | Date | Rationale |

|----------|--------|------|-----------|
| In-system colors only | ✅ LOCKED | Dec 10 | Safe token mapping |

| Preserve decorative neons | ✅ LOCKED | Dec 10 | Intentional design elements |
| Phase 1–3 approach | ✅ LOCKED | Dec 10 | Risk mitigation, iterative validation |

| Zero hardcoded colors target | ✅ LOCKED | Dec 11 | 100% token coverage |

### Spec 009 Decisions (Planned)

| Decision | Status | Date | Rationale |

|----------|--------|------|-----------|
| SASS variable migration | 🔜 PENDING | Q1 2027 | Consistency with CSS custom properties |

| Component token patterns | 🔜 PENDING | Q1 2027 | Reusable patterns, maintainability |

---

## Success Metrics

### Spec 010 ✅ Achieved

| Metric | Target | Actual | Status |

|--------|--------|--------|--------|
| Test Coverage | 1,690+ tests | 1,690+ | ✅ |

| Semantic Token Coverage | 100% | 100% | ✅ |
| Visual Regression | Zero | Zero | ✅ |

| WCAG Compliance | AA minimum | AA/AAA | ✅ |
| Build Time | <5s | 2–3s | ✅ |

### Spec 008 🎯 In Progress

| Metric | Target | Current | Status |

|--------|--------|---------|--------|
| Color Instances Migrated | 1,312 | 227 (Phase 1) | ⏳ 17% |

| Test Coverage | 1,690+ tests | 1,690+ | ✅ |
| Visual Regression | Zero | Zero (so far) | ✅ |

| WCAG Compliance | AA minimum | AA | ✅ |
| File Coverage | 105 CSS files | 1 file (1%) | ⏳ 1% |

---

## Related Documentation

- **Master Guidelines:** `.github/specs/DESIGN-SYSTEM-GUIDELINES.md` (single source of truth)
- **Token Inventory:** `.github/specs/DESIGN-TOKEN-INVENTORY.md` (180+ token reference)
- **Spec 010 Results:** `.github/specs/010-css-token-modernization/` (modernization spec & tests)
- **Spec 008 Audit:** `.github/specs/008-css-migration-phase2/` (color audit & strategy)
- **Developer Workflow:** `src/styles/DEVELOPER-WORKFLOW.md` (discovery, IDE snippets)

---

**Last Consolidated:** 2026-12-10
**Next Review:** Dec 15, 2026 (after Spec 008 completes)
**Maintenance:** Update when specs change or new decisions locked

🎯 **Unified roadmap for CSS & design system modernization. Single reference for all three initiatives.**
