# Specification 008: SASS Design System Migration — Implementation Plan

**Status:** Draft  
**Owner:** @ashley  
**Created:** 2026-12-02  
**Branch:** `feat/sass-design-system-migration`

---

## Executive Summary

Migrate ThisOneTimeOnAcidCom's CSS to SASS/SCSS with strict design system governance over **4 phases spanning 6–8 weeks**. Build a programmatically enforced token system where all styling is generated from SCSS variables, with build-time validation and clear developer guidelines.

**Key Outcomes:**
- ✅ All CSS generated from SASS with zero visual regressions
- ✅ Design tokens (colors, spacing, typography, shadows) centralized in `_tokens.scss`
- ✅ Build fails if CSS violates token constraints
- ✅ Clear developer guidelines and token documentation

---

## Phased Approach

### Phase 1: Live Site Audit + Token Extraction & SCSS Structure (Week 1–2)
**Goal:** Capture live site design as baseline; set up SCSS structure; extract all design tokens  
**Effort:** ~50 hours  
**Risk:** Low (audit is read-only; SCSS setup has zero breaking changes)

#### Deliverables
- ✅ Live site design captured (responsive screenshots at 3 breakpoints)
- ✅ Live site CSS audit complete (colors, spacing, typography, shadows, animations)
- ✅ Design token mapping report (live → GitHub naming convention, gaps identified)
- ✅ SCSS tooling installed (`sass` package)
- ✅ SCSS file structure created (`src/styles/`)
- ✅ All design tokens extracted → `_tokens.scss`
- ✅ Mixin library created (`_mixins.scss`)
- ✅ Build chain compiles SCSS → CSS without errors
- ✅ Zero visual regression verified against live site

#### Key Files
```text
src/styles/
├── _tokens.scss           ← Colors, spacing, typography, shadows, etc.
├── _mixins.scss           ← Utility mixins (buttons, cards, responsive, etc.)
├── _base.scss             ← Global resets and base styles
├── _typography.scss       ← Font definitions and text utilities
├── _utilities.scss        ← CSS utility classes
├── default-shadcn-theme.scss  ← Compiled from above (replaces .css)
├── index.scss             ← Import orchestration
└── README.md              ← Token documentation (draft)
```text

#### Milestones
1. **M1.1:** Live site design audit (NEW)
   - Capture responsive screenshots of live https://thisonetimeonacid.com (desktop, tablet, mobile)
   - Audit live CSS values: colors, spacing, typography, shadows, animations
   - Document all hover states, transitions, and animations with timings
   - Create design token mapping report (live values → proposed SCSS naming)
   - **Success Criteria:** Live site design fully captured; token mapping complete with zero gaps

2. **M1.2:** SCSS tooling setup
   - Add `sass` to devDependencies
   - Verify Vite compiles `.scss` files
   - Create build output directory
   - **Success Criteria:** `npm run build` produces valid CSS

3. **M1.3:** Token extraction & naming
   - Audit `default-shadcn-theme.css` for all token values
   - Merge token values from live site audit (M1.1) with GitHub values
   - Create unified token inventory (colors, spacing, typography, shadows, animations)
   - Define token naming convention (e.g., `$color-{semantic}-{scale}`)
   - **Success Criteria:** All 150+ CSS values + live site values → SCSS variables

4. **M1.4:** SCSS structure setup
   - Create `_tokens.scss` with all extracted values
   - Create `_base.scss` with global styles
   - Create `_mixins.scss` with reusable patterns (including responsive breakpoint mixin)
   - Create index file that imports all partials
   - **Success Criteria:** Builds successfully; compiles to match live site design

5. **M1.5:** Visual regression testing
   - Run site locally; compare compiled SCSS output with live site (not just current GitHub)
   - Screenshot key pages at 3 breakpoints (desktop, tablet, mobile)
   - Pixel-perfect verification against live site
   - **Success Criteria:** 0 visual differences from live production site

---

### Phase 2: Gradual Migration + Page Design Alignment (Week 2–3)
**Goal:** Migrate CSS to SCSS; create missing pages; update existing pages to match live site design  
**Effort:** ~60 hours  
**Risk:** Medium (parallel page work requires coordination; visual regressions possible)

#### Deliverables
- ✅ CSS fully migrated from `default-shadcn-theme.css` to `default-shadcn-theme.scss`
- ✅ `/terms` page created matching live site design
- ✅ `/privacy` page created matching live site design
- ✅ `/read-the-draft` and `/read-the-draft/thank-you` updated to match live design
- ✅ `/waitlist` and `/waitlist/thank-you` updated to match live design
- ✅ `/newsletter` and fixed `/newsletter/thank-you` routing
- ✅ All pages styled with SCSS tokens (zero hardcoded values)
- ✅ All 897 token violations identified and tracked (for Spec 009)

#### Key Files
```text
src/styles/default-shadcn-theme.scss  ← CSS migrated to SCSS
src/pages/TermsPage.tsx               ← New terms page
src/pages/PrivacyPage.tsx             ← New privacy page
src/pages/ReadTheDraftPage.tsx        ← Updated with live design
src/pages/WaitlistPage.tsx            ← Updated with live design
src/pages/NewsletterPage.tsx          ← Updated with live design
```text

#### Milestones
1. **M2.1:** Gradual CSS migration (Track A)
   - Create `default-shadcn-theme.scss` from `.css`
   - Migrate color styles → use `$color-*` tokens (zero hardcoded colors)
   - Migrate typography styles → use token variables
   - Migrate spacing & layout styles → use `$spacing-*` tokens
   - Migrate component-specific styles (buttons, cards, forms)
   - **Success Criteria:** All CSS migrated; zero hardcoded values outside tokens

2. **M2.2:** Create new pages (Track B — Parallel)
   - Create `/terms` page matching live site design and styling
   - Create `/privacy` page matching live site design and styling
   - Responsive testing (mobile, tablet, desktop)
   - **Success Criteria:** Both pages created; visual parity with live site at all breakpoints

3. **M2.3:** Update existing pages (Track C — Parallel)
   - Update `/read-the-draft` and thank-you page to match live design
   - Update `/waitlist` and thank-you page to match live design
   - Fix `/newsletter/thank-you` routing (currently 404)
   - Update `/newsletter` page to match live design
   - Responsive testing (mobile, tablet, desktop)
   - **Success Criteria:** All 5 pages updated; visual parity with live site at all breakpoints

4. **M2.4:** Integration & validation
   - Build verification: zero SCSS compilation errors
   - Visual regression testing: all pages match live site at 3 breakpoints
   - Performance validation: bundle size ≤ 2% increase
   - Token violation audit: document all 897 violations (Spec 009 input)
   - **Success Criteria:** All tracks integrated; zero regressions; build passes

---

### Phase 3: Governance & Validation (Week 3–4)
**Goal:** Enforce design system compliance; prevent style drift; set up pre-commit hooks  
**Effort:** ~25 hours  
**Risk:** Medium (linting rules must be carefully balanced to avoid false positives)

#### Deliverables
- ✅ stylelint configured with custom rules
- ✅ Build fails if CSS contains hardcoded colors (not from token)
- ✅ Build fails on undeclared spacing values
- ✅ Pre-commit hook runs linting (developers can't bypass)
- ✅ CI/CD validation step added to workflows
- ✅ All 897 token violations documented and tracked

#### Key Files
```text
.stylelintrc.json                 ← Linting configuration
scripts/validate-css-tokens.ts    ← Custom token enforcement rules
.lefthook.yml                     ← Pre-commit hook configuration
.github/workflows/                ← CI/CD updated with validation step
```text

#### Milestones
1. **M3.1:** stylelint setup
   - Install `stylelint` + `stylelint-config-standard-scss`
   - Create `.stylelintrc.json` with standard SCSS rules
   - Configure basic CSS linting (selector nesting, declarations, etc.)
   - **Success Criteria:** `npm run lint:css` runs without errors on current codebase

2. **M3.2:** Custom token enforcement rules
   - Create rule: "Colors must reference `$color-*` tokens (or use in _tokens.scss)"
   - Create rule: "Spacing must reference `$spacing-*` tokens (or use in _tokens.scss)"
   - Create rule: "Font sizes must reference `$font-size-*` tokens (or use in _tokens.scss)"
   - Audit generated CSS for 897 token violations (input for Spec 009)
   - Add documentation for each rule
   - **Success Criteria:** Linter detects hardcoded values; 897 violations catalogued

3. **M3.3:** Pre-commit hook & CI/CD integration
   - Add `npm run lint:css` to pre-commit hook (Lefthook)
   - Add validation to GitHub Actions workflows
   - Fail build if linting errors detected
   - **Success Criteria:** Pre-commit blocks commits with violations; CI/CD enforces compliance

4. **M3.4:** Validation testing
   - Intentionally add hardcoded color; verify linter catches it
   - Intentionally add hardcoded spacing; verify linter catches it
   - Verify pre-commit hook blocks commits with violations
   - **Success Criteria:** Governance rules enforced end-to-end

---

### Phase 4: Documentation & Rollout (Week 4)
**Goal:** Create comprehensive documentation; merge to main; tag release  
**Effort:** ~20 hours  
**Risk:** Low (documentation and final validation before merge)

#### Deliverables
- ✅ Comprehensive token documentation (`src/styles/README.md` + `TOKENS.md`)
- ✅ Live site design reference guide (`.github/specs/.../LIVE-SITE-DESIGN-REFERENCE.md`)
- ✅ CHANGELOG.md updated with Spec 008 release notes
- ✅ Pull request created on `main` with QA + code review sign-off
- ✅ Branch merged to `main`
- ✅ Release tag created (v1.0.0 or appropriate version)
- ✅ CLAUDE.md updated with completion status

#### Key Files
```text
src/styles/README.md              ← Comprehensive token guide + examples
src/styles/TOKENS.md              ← Token catalog (colors, spacing, typography, etc.)
.github/specs/009-sass-design-system-migration/LIVE-SITE-DESIGN-REFERENCE.md
                                  ← Live site design decisions and audit results
CHANGELOG.md                       ← Release notes for Spec 008
CLAUDE.md                          ← Updated Active Initiatives
```text

#### Milestones
1. **M4.1:** Documentation finalization
   - Write comprehensive token documentation (catalog all tokens with usage examples)
   - Create live site design reference guide (audit results + design decisions)
   - Update CHANGELOG.md with Spec 008 completion and version bump
   - **Success Criteria:** All tokens documented; rationale clear; documentation is helpful

2. **M4.2:** Final QA & validation
   - Full site visual regression testing (all pages at 3 breakpoints)
   - Performance validation: build time, bundle size, CSS delivery
   - Accessibility audit: no contrast or semantic regressions
   - 897 token violations final audit (input for Spec 009)
   - **Success Criteria:** 0 bugs; performance acceptable; all metrics within targets

3. **M4.3:** PR creation & merge
   - Create draft PR from `feat/sass-design-system-migration` → `main`
   - Detailed description: spec link, changes summary, testing evidence
   - Request code review from lead
   - Address all feedback; mark ready for merge
   - Merge to `main` (squash or rebase)
   - **Success Criteria:** PR reviewed + approved; CI checks all green; merged

4. **M4.4:** Release & documentation
   - Create Git tag (e.g., v1.0.0)
   - Publish GitHub Release with notes
   - Update CLAUDE.md Active Initiatives (mark Spec 008 as Complete)
   - **Success Criteria:** Release published; CLAUDE.md updated; handoff complete

---

## Technical Architecture

### SCSS File Structure & Imports

```scss
/* src/styles/index.scss - Entry point */
@import 'tokens';        // All design token variables
@import 'mixins';        // Utility functions and mixins
@import 'base';          // Global resets and base styles
@import 'typography';    // Font definitions and text utilities
@import 'utilities';     // CSS utility classes (if used)
/* Additional imports as needed */
```text

### Token Naming Convention

**Pattern:** `$<category>-<semantic>-<scale>`

**Examples:**
```scss
// Colors
$color-primary-50:      #f0f9ff;    // Lightest
$color-primary-500:     #0070f3;    // Standard
$color-primary-900:     #001a4d;    // Darkest

// Spacing (8px base unit)
$spacing-xs:            0.25rem;    // 4px
$spacing-sm:            0.5rem;     // 8px
$spacing-md:            1rem;       // 16px
$spacing-lg:            1.5rem;     // 24px
$spacing-xl:            2rem;       // 32px

// Typography
$font-primary:          'Inter', sans-serif;
$font-size-sm:          0.875rem;   // 14px
$font-size-base:        1rem;       // 16px
$font-size-lg:          1.125rem;   // 18px

// Shadows
$shadow-sm:             0 1px 2px rgba(0, 0, 0, 0.05);
$shadow-md:             0 4px 6px rgba(0, 0, 0, 0.1);
$shadow-lg:             0 10px 15px rgba(0, 0, 0, 0.1);

// Border radius
$radius-sm:             0.375rem;   // 6px
$radius-md:             0.5rem;     // 8px
$radius-lg:             0.75rem;    // 12px
```text

### Mixin Library (`_mixins.scss`)

```scss
// Responsive utilities
@mixin respond-to($breakpoint) {
  @if $breakpoint == 'sm' {
    @media (min-width: 640px) { @content; }
  }
  @else if $breakpoint == 'md' {
    @media (min-width: 768px) { @content; }
  }
  @else if $breakpoint == 'lg' {
    @media (min-width: 1024px) { @content; }
  }
}

// Flexbox utilities
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

// Text truncation
@mixin truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// Elevation/shadow
@mixin elevation($level: 1) {
  box-shadow: map-get($shadows, $level);
}
```text

### Build Output

```bash
npm run build
# Produces:
# dist/index.css  (compiled from src/styles/index.scss)
# dist/app.js     (React app)
# dist/assets/    (static assets)
```text

---

## Dependencies & Prerequisites

### Must-Have (Phase 1)
- ✅ Vite 8.3.4 (already in project)
- 🔲 `sass` package (install in Phase 1, M1.1)
- ✅ Node.js ≥24 (already required)

### Must-Have (Phase 2)
- 🔲 `stylelint` package
- 🔲 `stylelint-config-standard-scss` package
- 🔲 Custom linting rules (create in Phase 2, M2.2)

### Must-Have (Phase 3+)
- 🔲 VS Code SCSS IntelliSense (optional; improves DX)
- 🔲 JSDoc comments in `_tokens.scss` (improves IDE tooltips)

### Nice-to-Have (Future)
- 🔲 Token documentation generator (Phase 2 feature)
- 🔲 JavaScript token export (Phase 2 feature; requires build script)
- 🔲 Component-scoped SCSS modules (Phase 2+; architecture refactor)

---

## Risk Assessment & Mitigation

| Risk | Impact | Likelihood | Mitigation |

|------|--------|------------|-----------|

| **Visual regression during SCSS migration** | High | Medium | Pixel-perfect QA testing (M1.4); side-by-side comparison of all pages |

| **Build time increase due to SCSS compilation** | Medium | Low | Benchmark before/after; optimize if needed; acceptable if ≤2% |

| **Linting rules too strict (blocks legitimate CSS)** | Medium | Medium | Carefully test custom rules (M2.2); collect dev feedback; refine |

| **Developer confusion about token usage** | Low | Medium | Clear documentation (Phase 3); team training (M4.3); runbook for FAQs |

| **Deprecation warnings spam CI/CD** | Low | Low | Implement deprecation carefully; set clear timelines; migrate gradually |

| **Performance regression in generated CSS** | Low | Low | Bundle size analysis (M4.1); CSS minification validation |

---

## Success Criteria & KPIs

### Phase 1 Completion Criteria
- [ ] SCSS builds successfully without errors
- [ ] Generated CSS byte-for-byte matches current `default-shadcn-theme.css`
- [ ] All 150+ design tokens extracted to `_tokens.scss`
- [ ] Zero visual regressions on key pages
- [ ] `npm run build` succeeds locally and in CI/CD

### Phase 2 Completion Criteria
- [ ] stylelint installed and configured
- [ ] Custom token rules prevent hardcoded colors
- [ ] Custom token rules prevent hardcoded spacing
- [ ] Pre-commit hook blocks non-compliant CSS
- [ ] CI/CD validation passes with clean linting

### Phase 3 Completion Criteria
- [ ] `src/styles/README.md` comprehensive and clear
- [ ] Examples cover all common token usage patterns
- [ ] IDE autocomplete working for token variables
- [ ] Deprecation process documented with examples
- [ ] Team can extend design system without asking

### Phase 4 Completion Criteria
- [ ] PR merged to `main` with QA sign-off
- [ ] 0 visual regressions in production
- [ ] 0 build failures or CI/CD issues
- [ ] Team trained and confident with new system
- [ ] Post-launch runbook created for FAQs

### Performance KPIs
- [ ] Build time impact ≤2%
- [ ] CSS bundle size change ≤2%
- [ ] No runtime performance regression
- [ ] CI/CD validation runs in <30s

---

## Timeline & Resource Allocation

### Sprint Allocation (6–8 weeks)

**Week 1–2: Phase 1 (Live Site Audit + Token Setup)**
- Designer/QA: 12 hours (live site audit, screenshots, animation inspection)
- Developer: 35 hours (token extraction, SCSS setup, build config)
- Architect: 3 hours (review & guidance)

**Week 2–3: Phase 2 (Migration + Page Alignment)**
- Developer: 40 hours (CSS migration, page updates, styling)
- Designer/QA: 8 hours (live site comparison, page design audit)
- QA: 10 hours (visual regression testing at 3 breakpoints)
- Architect: 2 hours (review & coordination)

**Week 3–4: Phase 3 (Governance & Validation)**
- Developer: 20 hours (stylelint setup, custom rules, CI/CD integration)
- QA: 2 hours (rule validation testing)
- Architect: 1 hour (review)

**Week 4: Phase 4 (Documentation & Rollout)**
- Developer: 10 hours (documentation, CHANGELOG, token guide)
- Designer/QA: 2 hours (live site reference doc)
- QA: 5 hours (final validation, performance testing)
- Lead: 3 hours (PR review, merge, release tag)

**Total: ~153 hours over 6–8 weeks**
- Developer: ~105 hours (primary contributor)
- Designer/QA: ~22 hours (audit + page alignment)
- QA Lead: ~17 hours (testing + validation)
- Architect/Lead: ~9 hours (review + coordination)

---

## Dependency Map & Critical Path

```text
┌─────────────────────────────────────────┐
│ Phase 1: Token Extraction (Week 1-2)    │
│ - M1.1: SCSS setup                      │
│ - M1.2: Token extraction                │
│ - M1.3: SCSS structure                  │
│ - M1.4: Visual regression testing       │
│ [CRITICAL PATH]                         │
└───────────────────┬─────────────────────┘
                    │
┌───────────────────▼─────────────────────┐
│ Phase 2: Linting & Build (Week 2-3)     │
│ - M2.1: stylelint setup                 │
│ - M2.2: Custom rules                    │
│ - M2.3: CI/CD integration               │
│ - M2.4: Validation testing              │
│ [CRITICAL PATH]                         │
└───────────────────┬─────────────────────┘
                    │
┌───────────────────▼─────────────────────┐
│ Phase 3: Documentation (Week 3-4)       │
│ - M3.1: Token taxonomy docs             │
│ - M3.2: Usage patterns                  │
│ - M3.3: IDE support                     │
│ - M3.4: Deprecation docs                │
└───────────────────┬─────────────────────┘
                    │
┌───────────────────▼─────────────────────┐
│ Phase 4: Launch & Handoff (Week 4)      │
│ - M4.1: Pre-launch QA                   │
│ - M4.2: PR & code review                │
│ - M4.3: Team training                   │
│ - M4.4: Merge & monitor                 │
│ [CRITICAL PATH]                         │
└─────────────────────────────────────────┘
```text

**Critical Path:** Phase 1 → Phase 2 → Phase 4  
**Parallel Track:** Phase 3 (docs) can start during Phase 2

---

## Open Questions for /speckit-tasks

After planning, these questions move to **tasks.md** for detailed task breakdown:

1. **Live Site Audit Tooling:** Browser-based tool (Playwright + visual diff) or manual screenshot + CSS DevTools inspection?
2. **Page Content Capture:** Should page content be copied from live site, or only styling? How to handle markdown/data-driven content?
3. **Newsletter `/thank-you` Issue:** Is this a routing problem or missing page? Requires investigation in Phase 2.1.
4. **Migration Path:** Keep old `default-shadcn-theme.css` during Phase 2.1, or delete immediately after migration?
5. **Token Violation Audit:** How to systematically audit and document all 897 violations for Spec 009 input (Phase 2.4)?
6. **Testing Strategy:** Manual visual testing at 3 breakpoints, or add automated visual regression (Playwright snapshots)?
7. **Linting Rule Balance:** How strict should token rules be? Allow some exceptions (e.g., in `_tokens.scss`, `_mixins.scss`)?

---

## Assumptions & Constraints

✅ **Assumptions (from spec.md):**
- Vite natively supports SCSS (confirmed)
- Current CSS values extracted without redesign (confirmed)
- No breaking changes to component API (confirmed)
- Build chain available for tooling setup (confirmed)

**Constraints:**
- Must maintain 100% visual parity (zero regressions)
- Must not block other development work
- Must integrate with existing CI/CD (Lefthook, GitHub Actions)
- Team has SASS/SCSS knowledge (or can learn)

---

## Success Metrics (from Spec 008)

| Metric | Target | Measurement |

|--------|--------|-------------|

| **CSS Lines Removed** | > 30% reduction | Line count before/after |

| **Build Pass Rate** | 100% | CI/CD enforces compliance |

| **Visual Regression** | 0 bugs | QA verification |

| **Developer Satisfaction** | > 80% find it easier | Team survey post-launch |

| **Token Reuse Rate** | > 95% of CSS from tokens | Linter audit |

| **Build Time Impact** | ≤ 2% increase | Benchmark |

---

## Related Documentation

- **Spec 008:** `.github/specs/008-sass-design-system-migration/spec.md`
- **Clarifications:** `.github/specs/008-sass-design-system-migration/clarifications.md`
- **Tasks:** To be generated by `/speckit-tasks`
- **Build Config:** `vite.config.ts`, `package.json`
- **Current CSS:** `src/styles/default-shadcn-theme.css`

---

## Next Steps

✅ **Plan Complete** — All phases, milestones, and dependencies defined  
⏭️ **Next:** Run `/speckit-tasks` to break plan into actionable tasks

---

**Plan Version:** 2.0 (Extended with Live Site Design Alignment)
**Last Updated:** 2026-12-09  
**Author:** Claude Haiku 4.5
