# Specification 008: SASS Design System Migration

**Status:** Draft  
**Owner:** @ashley  
**Created:** 2026-12-02  
**Branch:** `feat/sass-design-system-migration`  
**Spec ID:** 008-sass-design-system-migration

---

## Executive Summary

Migrate ThisOneTimeOnAcidCom's CSS to SASS/SCSS with strict design system governance. Transform the hand-maintained CSS into a programmatically enforced design token system where all styling is generated from SASS variables and mixins. Implement token linting to prevent style drift, preserve visual consistency with shadcn/ui, and add build-time validation to ensure compliance.

---

## Vision & Goals

**Vision:**  
Align the GitHub codebase design with the live production site while establishing a single source of truth for design tokens (colors, spacing, typography, shadows) where the design system is **enforced at build time**, not maintained by hand.

**Goals:**
1. 🎯 Audit live site (https://thisonetimeonacid.com) CSS and design to identify drift from GitHub version
2. 🎯 Create missing pages (/terms, /privacy) and update existing pages to match live design
3. 🎯 Eliminate manual CSS maintenance burden
4. 🎯 Prevent inconsistent token usage across components
5. 🎯 Enable rapid design system updates (single point of change)
6. 🎯 Establish governance rules that fail the build if violated
7. 🎯 Achieve **100% visual parity with live production site** (not just shadcn/ui theme)

---

## Problem Statement

**Current State:**
- **Design Drift:** Live production site (https://thisonetimeonacid.com) has evolved CSS and pages not reflected in GitHub codebase
- **Missing Pages:** Live site includes /terms, /privacy pages that don't exist in GitHub
- **CSS Governance:** CSS is hand-written in `src/styles/default-shadcn-theme.css`
- No programmatic enforcement of design tokens (colors, spacing, typography)
- Magic numbers and undeclared color values scattered across components
- Risk of inconsistent values being introduced by developers
- Difficult to audit whether all colors/spacing follow the design system
- Build chain has no validation of design system compliance
- Design updates require manual edits across multiple files

**Pain Points:**
- GitHub version doesn't match live production (visual/functional drift)
- Pages created on live site not documented or tracked in GitHub
- Developers don't know which colors are "approved" vs. one-off overrides
- No clear token taxonomy or naming conventions
- Shadow definitions, border radii, and other tokens lack governance
- CSS-in-JS and scoped styles make token reuse difficult
- No way to enforce "use the token system or fail CI/CD"
- User flows (read-the-draft, waitlist, newsletter) may differ from live

**Desired State:**
- GitHub codebase reflects live site design and pages (single source of truth)
- All CSS is generated from SASS/SCSS token system
- Design tokens (colors, spacing, typography, shadows) live in a single SCSS file
- Linting rules enforce token usage (e.g., no hardcoded colors)
- Build fails if CSS violates token constraints
- Developers have clear, documented patterns for extending the design system
- Design changes update once, everywhere
- Live site visual parity maintained as development continues

---

## Scope

### In Scope ✅

1. **Live Site Design Audit & Reference**
   - **NEW:** Capture live https://thisonetimeonacid.com as design baseline
   - **NEW:** Audit live site CSS values (colors, spacing, typography, shadows)
   - **NEW:** Document live site design tokens and compare to GitHub version
   - **NEW:** Identify design drift and gaps between live and GitHub
   - **NEW:** Responsive breakpoint analysis (mobile, tablet, desktop)
   - **NEW:** Animation and interaction inspection from live site
   - Create live site design reference document (screenshots, token mapping)

2. **SASS/SCSS Structure**
   - Migrate `src/styles/default-shadcn-theme.css` → SASS structure
   - Create `src/styles/tokens/` directory for centralized token definitions
   - Establish SCSS variable naming conventions (e.g., `$color-primary`, `$spacing-unit`)
   - Create mixin library for common patterns (buttons, cards, responsive layouts)

3. **Design Tokens**
   - **Colors:** Primary, secondary, accent, backgrounds, borders, text (map from live + GitHub values)
   - **Spacing:** Base unit (8px), scale factors (0.5x to 4x)
   - **Typography:** Font sizes, weights, line heights, letter spacing
   - **Shadows:** Box shadows (depth levels 1–4)
   - **Border Radii:** Small, medium, large (rounded corner scales)
   - **Z-index:** Layer system for stacking contexts
   - **Transitions:** Standard easing functions and durations

4. **Page Creation & Design Alignment**
   - **NEW:** Create `/terms` page matching live site design
   - **NEW:** Create `/privacy` page matching live site design
   - **NEW:** Update `/read-the-draft` and `/read-the-draft/thank-you` to match live design
   - **NEW:** Update `/waitlist` and `/waitlist/thank-you` to match live design
   - **NEW:** Update `/newsletter` and fix `/newsletter/thank-you` 404
   - Ensure visual parity with live site (responsive design, animations, spacing)
   - Test all pages across mobile, tablet, desktop breakpoints

5. **Token Governance**
   - Create `src/styles/_tokens.scss` as single source of truth
   - Document token taxonomy (clear naming: color, spacing, typography, shadow, etc.)
   - Establish add/modify/deprecate process for new tokens
   - Create SCSS linter rules (stylelint + custom rules)

6. **Build Validation**
   - Integrate stylelint to enforce token usage
   - Fail build if CSS contains hardcoded colors (not from token)
   - Fail build if CSS uses undeclared spacing values
   - Custom validator to audit generated CSS for compliance

7. **Documentation**
   - `src/styles/README.md` documenting token system and usage patterns
   - Examples for each token type (colors, spacing, typography)
   - Guidelines for extending the design system
   - Live site design reference guide
   - Deprecation and migration guide for future updates

8. **Build Chain Integration**
   - Update `package.json` scripts to compile SCSS → CSS
   - Configure stylelint with design system rules
   - Add pre-commit hook to lint styles
   - CI/CD validation step to ensure all CSS is compliant

### Out of Scope ❌

- Restructuring components or HTML markup
- Changing existing design decisions (colors, spacing values remain identical)
- Updating component tests (CSS is implementation detail)
- Migrating inline styles or CSS-in-JS patterns (focus on global styles)
- Creating new shadcn/ui themes (preserve current theme 1:1)
- Integrating design tokens into Figma or design tools (future work)

---

## Success Criteria

### Functional Criteria

| # | Criterion | Measurement | Pass/Fail |

|---|-----------|-------------|-----------|

| 1 | Live site design captured | Reference screenshots + token mapping for https://thisonetimeonacid.com | ✓ |

| 2 | Missing pages created | `/terms` and `/privacy` pages created and styled | ✓ |

| 3 | Existing pages aligned | `/read-the-draft`, `/waitlist`, `/newsletter` match live design | ✓ |

| 4 | All CSS generated from SASS | No hand-written CSS rules outside token system | ✓ |

| 5 | Zero visual regression | Pixel-perfect visual match with **live production site** | ✓ |

| 6 | Tokens centralized | All design values live in `src/styles/_tokens.scss` | ✓ |

| 7 | Build fails on non-compliance | CI rejects CSS with hardcoded values or missing tokens | ✓ |

| 8 | Linting enforced | Pre-commit hook runs stylelint; developers can't bypass | ✓ |

| 9 | Token taxonomy documented | README explains naming conventions and usage patterns | ✓ |

| 10 | Responsive design verified | All pages tested across mobile (< 768px), tablet (768–1023px), desktop (≥ 1024px) | ✓ |

| 11 | Animations/interactions documented | Live site interactions (transitions, hover states) captured and reproduced | ✓ |

### Non-Functional Criteria

| # | Criterion | Target | Notes |

|---|-----------|--------|-------|

| 7 | Build time impact | ≤ 2% increase | Compilation overhead acceptable |

| 8 | Bundle size | ≤ 2% change | Generated CSS should not bloat |

| 9 | TypeScript integration | Optional; nice-to-have | Allow tokens in JS as `const` exports |

| 10 | Accessibility preserved | WCAG 2.2 AA | No contrast or semantic changes |

### Developer Experience

| # | Criterion | Implementation |

|---|-----------|----------------|

| 11 | Clear guidelines | Docs explain how to use tokens vs. create new ones |

| 12 | Easy to extend | Adding a color takes < 2 minutes (add to `_tokens.scss`, done) |

| 13 | Discoverable tokens | Token list in README or generated docs site |

| 14 | IDE support | SCSS variables autocomplete in editor |

---

## Assumptions & Dependencies

### Assumptions

1. ✅ **Build Tool: Vite 8.3.4**  
   Project uses Vite with native SCSS support via `sass` package (zero config needed).

2. ✅ **CSS Framework: Tailwind CSS 4.1.12**  
   Project uses Tailwind utilities; custom CSS in `default-shadcn-theme.css` overrides/extends Tailwind.

3. ✅ **shadcn/ui theme is canonical:**  
   We'll extract all color values from current `default-shadcn-theme.css` as-is; no redesign.

4. **No breaking changes to component API:**  
   CSS changes are internal; component props, classes, and HTML remain unchanged.

5. **stylelint available:**  
   Project can use stylelint for governance rules (token usage enforcement).

6. ✅ **React 19.3.1 + Radix UI components:**  
   Project uses modern component libraries; CSS is applied via Tailwind + custom CSS variables.

7. **Figma not currently in sync:**  
   Per CLAUDE.md, Figma Make was withdrawn (spec T011); this spec focuses on codebase governance only.

### Dependencies

| Dependency | Type | Status | Notes |

|------------|------|--------|-------|

| Node.js / npm | Infrastructure | ✓ | Already in place |

| SASS compiler | Build | ⚠️ Required | `sass` or `node-sass` package |

| stylelint | Build | ⚠️ Required | CSS linting validation |

| GitHub Actions CI | Infrastructure | ✓ | Needed for build validation |

| shadcn/ui theme values | Data | ✓ | Extract from current CSS |

---

## Technical Approach

### High-Level Architecture

```text
src/styles/
├── _tokens.scss           ← Central token definitions
│   ├── colors
│   ├── spacing
│   ├── typography
│   ├── shadows
│   └── other (z-index, borders, etc.)
├── _mixins.scss           ← Reusable patterns
├── _base.scss             ← Global resets, base styles
├── components/            ← Component-specific styles (future)
├── default-shadcn-theme.scss  ← Compiled from tokens
└── README.md              ← Token documentation
```text

### Token File Example Structure

```scss
// src/styles/_tokens.scss

// Colors
$color-primary: #0070f3;
$color-secondary: #666;
$color-success: #00b341;
// ... (extracted from current theme)

// Spacing (8px base unit)
$spacing-xs: 0.25rem;  // 4px
$spacing-sm: 0.5rem;   // 8px
$spacing-md: 1rem;     // 16px
// ...

// Typography
$font-primary: 'Inter', sans-serif;
$font-size-sm: 0.875rem;
$font-size-base: 1rem;
// ...

// Shadows
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
$shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
// ...
```text

### Implementation Phases

1. **Phase 1: Live Site Audit + Token Extraction & SCSS Structure**
   - **NEW:** Capture live https://thisonetimeonacid.com as design reference
   - **NEW:** Audit live site CSS values (colors, spacing, typography, shadows, animations)
   - **NEW:** Responsive breakpoint analysis and interaction inspection
   - Audit current GitHub CSS to extract all color, spacing, typography values
   - Create token alignment report (live → GitHub mapping, identify gaps)
   - Create `_tokens.scss` with all design values as SASS variables
   - Create mixin library for reusable patterns
   - Set up build to compile SCSS

2. **Phase 2: Gradual Migration + Page Design Alignment**
   - Migrate core styles (base, typography, colors) to SCSS
   - **NEW:** Create missing pages in parallel: `/terms`, `/privacy`
   - **NEW:** Update existing pages in parallel: `/read-the-draft`, `/waitlist`, `/newsletter` (and fix thank-you pages)
   - Ensure all pages match live design (responsive, animations, spacing)
   - Test visual parity against live site (not just current GitHub version)
   - Set up stylelint with initial rules

3. **Phase 3: Governance & Validation**
   - Add strict linting rules (no hardcoded colors, etc.)
   - Configure build validation
   - Add pre-commit hook
   - Validate all pages against responsive breakpoints

4. **Phase 4: Documentation & Rollout**
   - Write token documentation
   - Create examples for developers
   - Write live site design reference guide
   - Merge to `main` with CI/CD validation

---

## Success Metrics & KPIs

| Metric | Target | Measurement |

|--------|--------|-------------|

| **CSS Lines Removed** | > 30% reduction in hand-written CSS | Line count before/after |

| **Build Pass Rate** | 100% | CI/CD enforces token compliance |

| **Visual Regression** | 0 bugs | QA verification + visual testing |

| **Developer Satisfaction** | > 80% find it easier to extend styles | Team survey post-launch |

| **Token Reuse Rate** | > 95% of CSS values come from tokens | Linter audit |

| **Build Time Impact** | ≤ 2% increase | Benchmark before/after |

---

## Risks & Mitigation

| Risk | Impact | Likelihood | Mitigation |

|------|--------|------------|-----------|

| Visual regression during migration | High | Medium | Pixel-perfect QA testing; side-by-side comparison |

| Build tool incompatibility | Medium | Low | Test SCSS compilation with current build setup first |

| Developer resistance to new system | Medium | Low | Clear documentation + examples; pair programming during launch |

| Performance regression | Low | Low | Bundle size analysis; benchmark before/after |

| Token naming conflicts | Low | Medium | Establish clear naming convention early; document |

---

## Decisions (Clarified)

1. ✅ **SASS Compiler:** Use `sass` (Dart implementation)  
   - Vite natively supports SCSS via `sass` package
   - `node-sass` is deprecated; `sass` is official and actively maintained
   - No additional Vite configuration needed
   - See `clarifications.md` for full analysis

2. ✅ **Token Format for JavaScript:** Yes, Phase 2 feature  
   - **MVP (Phase 1):** SCSS variables only; CSS custom properties at runtime
   - **Phase 2+:** Export tokens as TypeScript constants for Figma Make, React, docs
   - Improves developer experience; not critical for initial launch
   - See `clarifications.md` for implementation approach

3. ✅ **Component-Level Styles:** Global SCSS in Phase 1; modularize in Phase 2+  
   - **MVP (Phase 1):** Migrate existing CSS → global `_tokens.scss` and helpers
   - **Phase 2+:** Introduce component-scoped SCSS modules for better organization
   - Simpler initial migration; cleaner architecture follows after stabilization

4. ✅ **Deprecation Process:** Comment-based with migration guide  
   - Mark deprecated tokens with `@deprecated` comment + reason + removal date
   - Provide replacement token name in every deprecation
   - Create `DEPRECATIONS.md` with migration guide for developers
   - Add stylelint rule to warn on deprecated token usage

---

## Related Work & Context

- **Spec 001:** Repository Governance & Agentic Workflows (MERGED)
- **Spec 002:** Media Library Strategy (DRAFT)
- **Spec 003:** Guidelines Refactor (IMPLEMENTED)
- **CLAUDE.md:** Specifies UK English, ESLint + Prettier, shadcn/ui conventions
- **Current Theme:** `src/styles/default-shadcn-theme.css` (baseline for extraction)

---

## Next Steps

1. ✅ **Specification Approved:** Review this spec.md for completeness
2. ⏭️ **Run `/speckit-clarify`:** Resolve ambiguities and open questions
3. ⏭️ **Run `/speckit-plan`:** Create detailed implementation plan with phases
4. ⏭️ **Run `/speckit-tasks`:** Break into actionable tasks for dev team
5. ⏭️ **Implementation:** Follow plan and execute tasks
6. ⏭️ **Merge to main:** Create PR, QA verification, merge

---

## Appendix

### A. Current CSS File Audit

**Location:** `src/styles/default-shadcn-theme.css`  
**Responsibility:** Extract color, spacing, typography values to `_tokens.scss`  
**Output:** Token inventory with all current values

### B. SASS Compiler Compatibility

**Check:** Ensure selected compiler supports:
- SCSS syntax (nested selectors, variables, mixins)
- CSS4 custom properties (CSS variables) in output
- Sourcemaps for debugging
- Watch mode for development

### C. Styling Linting Rules

**To Define in plan.md:**
- No hexadecimal colors except in `_tokens.scss`
- No hardcoded spacing (px values) except in tokens
- Font sizes must use token variables
- Shadow definitions must reference `$shadow-*` variables

---

**Specification Version:** 1.0  
**Last Updated:** 2026-12-02  
**Next Review:** After `/speckit-clarify` completion
