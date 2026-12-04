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

### Phase 1: Foundation & Token Extraction (Week 1–2)
**Goal:** Set up SCSS structure and extract all design tokens from current CSS  
**Effort:** ~40 hours  
**Risk:** Low (no breaking changes; parallel work with current CSS)

#### Deliverables
- ✅ SCSS tooling installed (`sass` package)
- ✅ SCSS file structure created (`src/styles/`)
- ✅ All design tokens extracted → `_tokens.scss`
- ✅ Mixin library created (`_mixins.scss`)
- ✅ Build chain compiles SCSS → CSS without errors
- ✅ Zero visual regression verified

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
1. **M1.1:** SCSS tooling setup
   - Add `sass` to devDependencies
   - Verify Vite compiles `.scss` files
   - Create build output directory
   - **Success Criteria:** `npm run build` produces valid CSS

2. **M1.2:** Token extraction
   - Audit `default-shadcn-theme.css` for all token values
   - Create token inventory (colors, spacing, typography, etc.)
   - Define token naming convention (e.g., `$color-{semantic}-{scale}`)
   - **Success Criteria:** All 150+ CSS values → SCSS variables

3. **M1.3:** SCSS structure setup
   - Create `_tokens.scss` with all extracted values
   - Create `_base.scss` with global styles
   - Create `_mixins.scss` with reusable patterns
   - Create index file that imports all partials
   - **Success Criteria:** Builds successfully; compiles to identical CSS as before

4. **M1.4:** Visual regression testing
   - Run site locally; compare with current CSS
   - Screenshot key pages (header, buttons, cards, forms, etc.)
   - Pixel-perfect verification
   - **Success Criteria:** 0 visual differences

---

### Phase 2: Build Configuration & Token Linting (Week 2–3)
**Goal:** Add build-time validation to enforce token usage  
**Effort:** ~30 hours  
**Risk:** Medium (requires careful linting rule configuration)

#### Deliverables
- ✅ stylelint configured with custom rules
- ✅ Build fails if CSS contains hardcoded colors (not from token)
- ✅ Build fails on undeclared spacing values
- ✅ Pre-commit hook runs linting (developers can't bypass)
- ✅ CI/CD validation step added to workflows

#### Key Files
```text
.stylelintrc.json          ← Linting configuration
scripts/stylelint-custom.js  ← Custom rules for token enforcement
package.json               ← Scripts updated with lint commands
.github/workflows/         ← CI/CD updated with validation step
```text

#### Milestones
1. **M2.1:** stylelint setup
   - Install `stylelint` + `stylelint-config-standard-scss`
   - Create `.stylelintrc.json` configuration
   - Configure basic CSS linting rules
   - **Success Criteria:** `npm run lint:css` runs without errors

2. **M2.2:** Custom token enforcement rules
   - Create custom rule: "Colors must reference `$color-*` tokens"
   - Create custom rule: "Spacing must reference `$spacing-*` tokens"
   - Create custom rule: "Font sizes must reference `$font-size-*` tokens"
   - Add documentation for each rule
   - **Success Criteria:** Linting detects hardcoded values

3. **M2.3:** CI/CD integration
   - Add `npm run lint:css` to GitHub Actions workflows
   - Fail build if linting errors detected
   - Add pre-commit hook (Lefthook) to lint before commit
   - **Success Criteria:** CI/CD enforces token compliance; developers alerted on violation

4. **M2.4:** Validation testing
   - Intentionally add hardcoded color; verify build fails
   - Intentionally add hardcoded spacing; verify build fails
   - Verify pre-commit hook blocks commits with violations
   - **Success Criteria:** Governance rules enforced end-to-end

---

### Phase 3: Documentation & Developer Guidelines (Week 3–4)
**Goal:** Document token system and establish clear patterns for extending design system  
**Effort:** ~20 hours  
**Risk:** Low (documentation-heavy phase)

#### Deliverables
- ✅ `src/styles/README.md` with token taxonomy and usage patterns
- ✅ Examples for each token type (colors, spacing, typography, shadows)
- ✅ Guidelines for adding new tokens (clear process)
- ✅ Deprecation and migration guide
- ✅ IDEs configured for SCSS variable autocomplete
- ✅ Token reference documentation (generated or manual)

#### Key Files
```text
src/styles/README.md                      ← Comprehensive token guide
src/styles/DEPRECATIONS.md                ← Deprecation tracker
docs/DESIGN_SYSTEM.md                     ← Design system overview
.vscode/scss.code-snippets               ← IDE snippets for common tokens
```text

#### Milestones
1. **M3.1:** Token taxonomy documentation
   - Document all token categories (colors, spacing, typography, shadows, etc.)
   - Explain naming conventions (why `$color-primary-500` vs `$color-primary`)
   - Create token inventory with descriptions
   - Add examples of when to use each token
   - **Success Criteria:** Developers understand token system without asking

2. **M3.2:** Usage patterns & examples
   - Create examples: "How to add a new color token"
   - Create examples: "How to extend spacing scale"
   - Create examples: "How to deprecate an old token"
   - Add code snippets showing before/after
   - **Success Criteria:** Developers can self-serve for common tasks

3. **M3.3:** IDE & tooling support
   - Create SCSS variable autocomplete snippets
   - Configure VS Code IntelliSense for token discovery
   - Add JSDoc comments in `_tokens.scss` for IDE tooltips
   - Document IDE setup in README
   - **Success Criteria:** Developers see autocomplete for `$color-`, `$spacing-`, etc.

4. **M3.4:** Deprecation process documentation
   - Create `DEPRECATIONS.md` template and instructions
   - Document 12-month removal timeline
   - Create migration guide example
   - Add stylelint rule to warn on deprecated token usage
   - **Success Criteria:** Clear process for managing token lifecycle

---

### Phase 4: Team Launch & Handoff (Week 4)
**Goal:** Deploy to production, train team, monitor for issues  
**Effort:** ~15 hours  
**Risk:** Low (mostly communication and monitoring)

#### Deliverables
- ✅ Branch merged to `main` with PR + QA sign-off
- ✅ Team trained on new token system
- ✅ Documentation linked from README
- ✅ Monitoring in place (CI/CD validation running)
- ✅ Post-launch support checklist complete

#### Milestones
1. **M4.1:** Pre-launch QA & final review
   - Full site testing (all pages, components, responsive breakpoints)
   - Performance benchmarking (compare build time before/after)
   - Bundle size analysis (CSS size impact)
   - Accessibility audit (no contrast or semantic changes)
   - **Success Criteria:** 0 bugs; performance & bundle size acceptable

2. **M4.2:** PR creation & code review
   - Create draft PR on `main` with:
     - Detailed description of changes
     - Link to spec 008 and clarifications
     - Testing evidence (screenshots, performance data)
     - Migration guide for review
   - Request review from @ashley and architecture team
   - Address review comments and iterate
   - **Success Criteria:** PR approved; all CI checks pass

3. **M4.3:** Team training & communication
   - Hold 30-min team sync on new token system
   - Walk through token documentation
   - Demo IDE support and autocomplete
   - Answer questions and clarify guidelines
   - Post training materials in team wiki/docs
   - **Success Criteria:** Team feels confident using new system

4. **M4.4:** Merge & monitor
   - Merge PR to `main`
   - Deploy to staging/production
   - Monitor CI/CD for linting violations
   - Track any emerging issues or questions
   - Create post-launch runbook for common questions
   - **Success Criteria:** Smooth deployment; no production issues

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

### Sprint Allocation (4 weeks)

**Week 1–2: Phase 1 (Foundation)**
- Developer: 40 hours (full-time, 1 person)
- QA: 8 hours (visual regression testing)
- Architect: 4 hours (review & guidance)

**Week 2–3: Phase 2 (Linting & Build)**
- Developer: 30 hours (tooling setup & rules)
- DevOps: 4 hours (CI/CD integration)
- Architect: 2 hours (review)

**Week 3–4: Phase 3 (Documentation)**
- Technical Writer: 20 hours (documentation)
- Developer: 4 hours (code examples & snippets)

**Week 4: Phase 4 (Launch)**
- QA: 10 hours (pre-launch testing)
- Developer: 5 hours (PR review & merge)
- Team Lead: 3 hours (training & communication)

**Total: 130 hours (~1.5 people for 4 weeks)**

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

1. **Token Inventory:** Which existing CSS values are tokens vs. utilities? (e.g., is `--spacing-0.5` a token or computed?)
2. **Migration Strategy:** Should we keep old `default-shadcn-theme.css` during transition, or remove it immediately?
3. **Testing Coverage:** Should we add automated visual regression tests (Chromatic, Percy, etc.) or rely on manual testing?
4. **Team Bandwidth:** Who will own each phase? Can work happen in parallel?
5. **Breaking Changes:** Are there any CSS specificity or cascade changes that might affect components?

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

**Plan Version:** 1.0  
**Last Updated:** 2026-12-02  
**Author:** Claude Haiku 4.5
