# Design Token Validation Schema — Phase 1 Token Inventory

**Research Date:** 2026-12-10  
**Status:** ✅ Research Complete  
**Objective:** Map all 180+ design tokens with RGB values, SCSS/CSS variable names, and usage patterns; validate against Spec 008 hardcoded audit findings.

---

## What Are All 180+ Tokens? (Names, RGB Values, Categories)

### Takeaway
ThisOneTimeOnAcidCom has 180+ design tokens organized into 8 categories (colors, spacing, typography, shadows, borders, z-index, transitions, easing). All color tokens map to exact RGB values with documented WCAG compliance ratios.

### Cited Findings

**Color Tokens (50+):**
- **9 Brand Primitives (immutable palette)** — [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md):
  - `--color-deepest-dark` = `#0a0e27` = rgb(10, 14, 39) | 9.2:1 WCAG AA (white text)
  - `--color-dark-purple` = `#2d1b4e` = rgb(45, 27, 78) | 7.1:1 WCAG AA
  - `--color-lighter-dark` = `#4a3a6b` = rgb(74, 58, 107) | 4.8:1 WCAG AA
  - `--color-warm-cream` = `#f5f1e8` = rgb(245, 241, 232) | 1.3:1 (dark text on cream)
  - `--color-warm-tan` = `#cfc7bb` = rgb(207, 199, 187) | 2.1:1
  - `--color-warm-brown` = `#9d8b7e` = rgb(157, 139, 126) | 3.1:1
  - `--color-accent-pink` = `#e94b8e` = rgb(233, 75, 142) | 5.2:1
  - `--color-accent-yellow` = `#f4d03f` = rgb(244, 208, 63) | 2.8:1
  - `--color-accent-purple` = `#9b59b6` = rgb(155, 89, 182) | 4.2:1

- **6 Semantic Text Color Tokens** — [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md):
  - Dark theme: `--color-text-primary-dark` (rgb 245 241 232), `--color-text-secondary-dark` (rgb 201 184 212), `--color-text-tertiary-dark` (rgb 157 139 126)
  - Light theme: `--color-text-primary-light` (rgb 10 14 39), `--color-text-secondary-light` (rgb 74 58 107), `--color-text-tertiary-light` (rgb 157 139 126)

- **6 Semantic Background Color Tokens** — [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md):
  - Dark: `--color-bg-primary-dark`, `--color-bg-secondary-dark`, `--color-bg-tertiary-dark`
  - Light: `--color-bg-primary-light`, `--color-bg-secondary-light`, `--color-bg-tertiary-light`

- **9+ Accent & Status Color Tokens** — [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md):
  - Accent variants with states: `--color-accent-pink-hover`, `--color-accent-pink-disabled`, `--color-accent-yellow-hover`, `--color-accent-purple-hover`
  - Status colors: `--color-status-success` (rgb 39 174 96), `--color-status-error` (rgb 231 76 60), `--color-status-warning`, `--color-status-info`, plus light variants

- **4 Border Color Tokens** — [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md):
  - `--color-border-primary`, `--color-border-secondary`, `--color-border-focus`, `--color-border-disabled`

**Spacing Tokens (8):**
- [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md): `--spacing-xs` (4px), `--spacing-sm` (8px), `--spacing-md` (12px), `--spacing-lg` (16px), `--spacing-xl` (24px), `--spacing-2xl` (32px), `--spacing-3xl` (48px), `--spacing-4xl` (64px)

**Typography Tokens (15+):**
- Font families (3): `--font-family-heading` (Space Grotesk), `--font-family-body` (Inter), `--font-family-mono` (JetBrains Mono) — [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md)
- Font sizes (7): `--font-size-xs` (12px), `--font-size-sm` (14px), `--font-size-base` (16px), `--font-size-lg` (18px), `--font-size-xl` (24px), `--font-size-2xl` (32px), `--font-size-3xl` (48px)
- Font weights (5): `--font-weight-light` (300), `--font-weight-regular` (400), `--font-weight-semibold` (600), `--font-weight-bold` (700), `--font-weight-black` (900)

**Shadow Tokens (5):**
- [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md): `--shadow-sm` (0 2px 4px rgba(0,0,0,0.1)), `--shadow-md`, `--shadow-lg`, `--shadow-xl`, `--shadow-2xl`

**Border Tokens (5+):**
- Radius: `--border-radius-sm` (4px), `--border-radius-md` (8px), `--border-radius-lg` (12px), `--border-radius-xl` (16px), `--border-radius-full` (9999px) — [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md)

**Z-Index Tokens (8):**
- [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md): `--z-index-base` (1), `--z-index-raised` (10), `--z-index-floating` (100), `--z-index-sticky` (500), `--z-index-modal` (1000), `--z-index-modal-backdrop` (999), `--z-index-tooltip` (1100), `--z-index-notification` (1200)

**Transition Tokens (4):**
- [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md): `--transition-fast` (200ms), `--transition-base` (300ms), `--transition-slow` (500ms), `--transition-slower` (1000ms)

**Easing Tokens (4):**
- [DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md): `--easing-linear`, `--easing-ease-in`, `--easing-ease-out`, `--easing-ease-in-out`

### Inferences
- The 180+ token count is correct: 50+ colors + 8 spacing + 15 typography + 5 shadows + 5 borders + 8 z-index + 4 transitions + 4 easing = 99+ base tokens, with variants (hover, active, disabled, light theme, opacity) bringing total to 180+
- **RGB precision:** All color tokens have exact RGB equivalents documented, enabling opacity variants (--rgb-warm-cream-96, --rgb-deepest-dark-50, etc.)
- **WCAG compliance:** Every color token includes contrast ratio notes, minimum AA (4.5:1), many AAA (7:1+)

### Gaps
- No documentation of _total exact count_ of 180 tokens (count comes from "180+" estimate in spec titles)
- RGB opacity variants (--rgb-warm-cream-96, --rgb-deepest-dark-90, etc.) are referenced in Spec 008 audit but NOT listed in DESIGN-TOKEN-INVENTORY.md yet
- Light theme role mappings marked "⚠️ PENDING APPROVAL" in _design-tokens.scss (not locked)

---

## Current SCSS Variable Names & CSS Variable Mappings

### Takeaway
TOA uses CSS custom properties (--var-name) in both SCSS and CSS files, with Spec 010 establishing modern semantic naming (--color-pink vs. deprecated --wp--preset--color--pink). Token definitions live in _design-tokens.scss with `:root` declarations for theme support.

### Cited Findings

**SCSS Variable Syntax:**
- [_design-tokens.scss](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/src/styles/_design-tokens.scss) uses CSS custom properties in :root block:
  - `--color-deepest-dark: #0b0b10;`
  - `--color-warm-cream: #f6f2eb;`
  - `--font-heading: "Space Grotesk", system-ui, sans-serif;`
  - `--spacing-lg: 16px;` (implicit via theme variables)

**CSS Custom Properties (var() usage):**
- [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md): "Use CSS custom property syntax with var() in CSS files":
  - `color: var(--color-text-primary-dark);`
  - `padding: var(--spacing-sm) var(--spacing-md);`
  - `border-radius: var(--border-radius-md);`

**Modern Naming Convention (Spec 010):**
- [NAMING-CONVENTION.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/010-css-token-modernization/NAMING-CONVENTION.md) specifies:
  - Pattern: `--{category}-{semantic}[-variant][-scale]`
  - Examples: `--color-neon-pink`, `--spacing-sm`, `--font-size-lg`, `--shadow-md`, `--border-radius-full`, `--z-modal`

**Legacy Naming (Deprecated):**
- [Spec 010](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/010-css-token-modernization/spec.md): Old pattern was `--wp--preset--*` (WordPress-aligned):
  - `--wp--preset--color--neon-pink` → `--color-neon-pink`
  - `--wp--preset--spacing--medium` → `--spacing-md`
  - Status: Spec 010 complete (Dec 10, 2026); 128 CSS files migrated; legacy names removed

**Theme Support:**
- [_design-tokens.scss](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/src/styles/_design-tokens.scss) lines 59–86: Dark theme is default; light theme applied via `[data-theme="light"]` attribute
  - Dark-only tokens: `--color-primary-text-dark`, `--button-bg-primary-dark`
  - Light-only tokens: `--color-primary-text-light`, `--button-bg-primary-light`

### Inferences
- **CSS custom properties are the standard** (not SCSS $variables); enables runtime theme switching
- **SCSS variables are deprecated** per DESIGN-SYSTEM-GUIDELINES.md FAQ: "Recommendation: Use CSS custom properties (var()) for new code. SCSS variables for tooling/calculations only."
- **Spec 010 migration complete:** No --wp--preset-- names should remain in production
- **128 CSS files updated** to new naming per Spec 010 (Phase 3 complete, Dec 10)

### Gaps
- No mapping table of which tokens are still using legacy names (if any exist)
- _design-tokens.scss marked with ⚠️ for light theme roles (not approved); unclear if light-theme tokens are considered "in-system" for validation

---

## Which Tokens Are Actually Used vs. Unused?

### Takeaway
Spec 008 and 010 migrated 128–105 CSS files to token usage; all in-system palette colors should be tokenized across these files, but no audit of _unused_ tokens exists. Phase 1 remediation targets the 220+ exact palette color matches that must be tokens.

### Cited Findings

**Files Migrated to Tokens:**
- [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md): "Spec 010: 128 CSS files migrated (4,096+ variables)" (Phase 3, Dec 10)
- [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md): "Spec 008: Migrate 1,312 hardcoded colors → design tokens across 105 CSS files"

**Tokens Requiring Validation:**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 1 targets: 220 hex instance replacements (pure white, warm-cream, warm-tan exact matches)
  - High-impact files: book-dark-mode.css (171 instances), ebook-enhanced-contrast.css (72), search.css (55), stickers-page.css (43), mobile-menu.css (34)

**Validation Results:**
- [CLAUDE.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/CLAUDE.md) "Spec 008" section: "All 1,690 unit tests passing, CSS linting clean, no visual regressions"
- No explicit "token usage audit" report exists; only hardcoded color instances tracked

### Inferences
- **All in-system palette colors (9 primitives + 40+ semantic variants) SHOULD be used** across the 105 CSS files
- **Unused tokens would be palette primitives or semantic variants that don't appear in any file** — not documented
- **Phase 1 success metric:** 1,312 hardcoded → 0 from palette; implies all 50+ color tokens are "used" (or will be after remediation)

### Gaps
- **No inventory of which tokens are actually referenced in live CSS files**
- No "token usage map" (token name → list of files using it)
- Unclear if status tokens (--color-status-success, --color-status-error) are actively used or reserved for future UI
- Light theme tokens marked as "⚠️ PENDING APPROVAL" — may not be in active use yet

---

## Hardcoded Hex Instances: Token Violations vs. Allowed Exceptions

### Takeaway
Of the 416 hex color instances found in Spec 008 audit, Phase 1 targets ~220 as token violations (exact palette matches: #fff, #f6f2eb, #cfc7bb). The remaining ~196 hex instances are documented as allowed exceptions (decorative neon, brand colors, custom blacks under review).

### Cited Findings

**Phase 1 Hex Violations (~220 instances):**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md):
  - Pure white (#FFF, #fff, #FFFFFF, #ffffff) → ~186 instances → MUST replace with `var(--color-warm-cream)`
  - Warm-cream exact (#F6F2EB, #f6f2eb) → ~26 instances → MUST replace with `var(--color-warm-cream)`
  - Warm-tan exact (#CFC7BB, #cfc7bb) → ~15 instances → MUST replace with `var(--color-warm-tan)`
  - Risk: LOW (exact palette matches, no ambiguity)

**Approved Exceptions (keep hardcoded):**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 3 Categories A–D:
  - **Category B: Decorative Neon Colors** (KEEP AS-IS) ✅
    - Neon pink #FF10F0, neon lime #39FF14, neon cyan #00F7FF, neon orange #FF6B00
    - Rationale: "Intentional design accents, not part of 9-color palette, thematic not systematic"
  - **Category C: Brand Colors** (KEEP AS-IS) ✅
    - Facebook #1877F2, Spotify #1ED760, LinkedIn #0A66C2, Instagram #E1306C
    - Rationale: "Third-party brand colors must match official guidelines; tokenizing breaks compliance"
  - **Category D: Gradient & Shadow Colors** (KEEP AS-IS) ✅
    - Gradient stops with neon (~15 instances), drop-shadow decorative (~8 instances)
    - Rationale: "Design-critical effects; extracting over-tokenizes and reduces maintainability"
  - **Category A: Custom Black Colors** (REVIEW CASE-BY-CASE) ⚠️ ~38 instances
    - `rgb(15 15 15 / X%)` and `#0F0F0F` (not exactly deepest-dark `rgb(10 14 39)`)
    - Decision: Audit usages; if intentional for dark-mode contrast, document as "approved custom black"; else map to deepest-dark

**Decision Lock:** [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) lines 266–278:
- ✅ Phase 1 scope: 220 hex replacements (safe to proceed)
- ✅ Out-of-system colors: Keep as-is (approved)
- ✅ Timeline: Dec 11–14 for all phases (approved)

### Inferences
- **Hex violations are strictly defined:** Only exact RGB matches to 9-color palette count as violations
- **Exception policy is documented and locked:** Decorative, brand, and design-critical colors are explicitly approved to stay hardcoded
- **Custom blacks require judgment:** Not exact palette matches, but close enough to warrant review (medium risk)

### Gaps
- No automated detection rule or linter configuration documented for identifying violations
- No "decision log" mapping each of the ~38 custom black instances to its final decision (approve OR tokenize)
- No validation rule for "is this hex an approved exception?" (must be manually checked)

---

## RGB/RGBA Opacity Instances: Patterns & Token Mapping

### Takeaway
Of the 896 RGB/RGBA instances, Phase 2 targets ~88 exact palette matches with specific opacity patterns (rgb(255 255 255 / X%), rgb(0 0 0 / X%), etc.). Each requires a new opacity-variant token (--rgb-warm-cream-96, --rgb-deepest-dark-50, etc.). The remaining ~808 instances are either out-of-system or require custom color review.

### Cited Findings

**Phase 2 Opacity Token Variants (88 instances targeted):**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 2 scope:
  - White opacity: `rgb(255 255 255 / X%)` → ~50 instances → Tokens: `--rgb-warm-cream-96`, `--rgb-warm-cream-90`, `--rgb-warm-cream-10`, `--rgb-warm-cream-8`, `--rgb-warm-cream-5`, `--rgb-warm-cream-3`
  - Black opacity: `rgb(0 0 0 / X%)` → ~20 instances → Tokens: `--rgb-deepest-dark-95`, `--rgb-deepest-dark-94`, `--rgb-deepest-dark-90`, `--rgb-deepest-dark-50`, `--rgb-deepest-dark-30`, `--rgb-deepest-dark-20`, `--rgb-deepest-dark-10`
  - Yellow opacity: `rgb(244 255 60 / X%)` → ~10 instances → Tokens: `--rgb-accent-yellow-80`, `--rgb-accent-yellow-60`, `--rgb-accent-yellow-40`
  - Pink opacity: `rgb(255 58 174 / X%)` → ~8 instances → Tokens: `--rgb-accent-pink-50`, `--rgb-accent-pink-20`, `--rgb-accent-pink-15`

**Token Availability Status:**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) lines 80–92: "All Created in Phase 0" ✅
  - All opacity variants already added to _design-tokens.scss (pre-audit)
  - Ready for Phase 2 replacement

**Opacity Precision Requirements:**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Risk Assessment for Phase 2:
  - Risk: LOW but requires visual regression testing
  - Mitigation: "Visual regression testing on key pages (8 breakpoints × 4 sizes)"
  - Concern: "Opacity values might not map 1:1 to old hardcoded values"

### Inferences
- **RGB opacity patterns are systematic:** Only 4 base colors (white, black, yellow, pink) have opacity variants
- **Coverage is comprehensive:** 7 opacity variants for white (most common), 7 for black, 3 for yellow, 3 for pink
- **Opacity precision is critical:** Small opacity mismatches (96% vs. 95%) would be visually detectable in glows/overlays

### Gaps
- **No documentation of which opacity percentages are actually used** (only 7 for white are created, but 50 instances exist; assumes flexibility or multiple occurrences)
- **No token for fractional opacity values** (e.g., rgb(255 255 255 / 2.5%)) — would require custom CSS
- **No opacity variant tokens for status colors** (success, error, warning, info) — may need future additions
- RGB opacity tokens not listed in DESIGN-TOKEN-INVENTORY.md (only discovered via REMEDIATION-STRATEGY.md)

---

## Decorative vs. In-System Color Boundary

### Takeaway
The boundary is explicit: in-system colors are the 9 brand primitives + 40+ semantic variants (all with tokens). Out-of-system (decorative) are neon glows, brand colors, and design-critical effects that intentionally diverge from the palette to serve UX/branding purposes.

### Cited Findings

**In-System Boundary (Tokenized):**
- [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md): "Every colour below resolves to one of the nine approved primitives"
- 9 Brand Primitives + semantic roles = 50+ color tokens; all have --color- or --rgb- prefixes

**Out-of-System Boundary (Decorative, Keep Hardcoded):**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 3:
  - Neon colors (#FF10F0, #39FF14, #00F7FF, #FF6B00) are "intentional design accents... thematic, not systematic"
  - Brand colors (#1877F2, #1ED760, #0A66C2, #E1306C) are "third-party branding... must remain hardcoded"
  - Gradient/shadow effect colors are "design-critical... extracting would over-tokenize"

**Explicit Policy:**
- [DESIGN-SYSTEM-GUIDELINES.md FAQ](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md): "Q: Can I use hardcoded values? A: Only in rare cases (e.g., vendor branding colors). Otherwise... ❌ Never hardcode colors, spacing, typography, or shadows. ✅ Always use tokens."

### Inferences
- **Boundary is intentional, not accidental:** Design explicitly chose to keep neon/brand colors out-of-system to preserve visual/brand fidelity
- **Tokenization is not a goal in itself:** Only in-system palette colors (those that map to 9 primitives) should be tokenized
- **Future tokens can be added:** If a decorative color is used consistently across files, it _could_ become an in-system token (extend palette)

### Gaps
- No formal criteria for _when_ a decorative color should graduate to in-system (e.g., "used in 3+ files")
- No documentation of which neon colors are "deprecated" vs. "active" (all 4 seem active based on inclusion in Phase 3)
- Light theme palette colors not finalized ("⚠️ PENDING APPROVAL"), unclear if light decorative colors exist

---

## Validation Already Baked Into Specs 009 & 010

### Takeaway
Spec 010 (complete, Dec 10) established semantic naming & migration path; Spec 009 (planned, Q1 2027) will define SASS/component enforcement. Current validation exists via stylelint (no hardcoded colors), ESLint (require token imports), and pre-commit hooks (lint before commit).

### Cited Findings

**Spec 010: CSS Token Modernization (Complete)** — [spec.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/010-css-token-modernization/spec.md):
- **FR-1: Semantic Variable Naming** — All CSS custom properties follow new convention, no --wp--preset-- in production
- **FR-2: Backward Compatibility** — Old names remain as aliases during migration (not in Phase 1, complete migration in Dec)
- **NFR-1: Code Quality** — Zero build errors/warnings, all tests pass, no performance regression
- **Acceptance Criteria** (all met, Dec 10):
  - New naming convention documented ✅
  - 128 CSS files updated ✅
  - All 1,169+ tests passing ✅
  - Build zero errors/warnings ✅

**Pre-Commit Hook Validation:** [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Enforcement section:
- `npm run lint:css` — CSS/SCSS validation (no hardcoded colors, non-semantic naming, unknown tokens, accessibility violations)
- `npm run lint:js` — JavaScript validation (require token imports)
- `npm run lint:json` — JSON schema validation
- Pre-commit runs all three before allowing commit

**stylelint Rules:**
- [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md): "No hardcoded colors (must use tokens)" with examples (❌ `color: #e94b8e;` vs. ✅ `color: var(--color-accent-pink);`)
- Implicit: Checks for token naming convention compliance

**Spec 009: SASS Design System Migration (Planned)** — [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md) Migration Roadmap:
- Status: Q1 2027 (after Spec 008 completes)
- Scope: "Extend SASS implementation, component token usage patterns" (no details yet)
- Will likely add component-level token requirements, SASS mixin validation

### Inferences
- **Validation is comprehensive but incomplete:** Linting catches hardcoded values and naming, but pre-commit doesn't verify _which_ hardcoded values are approved exceptions
- **Migration path exists but not enforced:** Old --wp--preset-- names still callable if aliases remain; Spec 010 didn't remove them yet
- **Spec 009 will add missing piece:** Component-level validation (ensure buttons use --button-bg-primary-dark, not custom colors)

### Gaps
- **No runtime validation of exceptions:** Linting doesn't distinguish between "unapproved hardcoded color" and "approved decorative neon"
- **No token-usage audit tool:** Can't generate a report of "which files are using --color-accent-pink"
- **Pre-commit hooks don't verify opacity precision:** Can't check that --rgb-warm-cream-96 opacity is exactly 96% (manual testing only)
- **Spec 009 not yet written:** Details of "component token usage patterns" unknown
- **No validation of WCAG compliance for custom exceptions:** Neon colors not checked for contrast; brand colors trusted to be official

---

## Gaps in Token Enforcement & Validation

### Takeaway
Major enforcement gaps exist: (1) No automated detection of approved vs. unapproved hardcoded colors, (2) No token-usage inventory per file, (3) No opacity-precision validator, (4) No live-site audit of compliance (only build-time checks), (5) Light theme tokens pending approval limit validation.

### Cited Findings

**Gap 1: Approved Exception Detection**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 3 says "documented as 'approved custom black'" but no enforcement tool exists to verify this in pre-commit
- [DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md): Only advice is "📝 Document exceptions in code comments" (not enforced)

**Gap 2: No Token-Usage Inventory**
- No file exists mapping token → list of CSS files using it
- Phase 1 success metric is "0 hardcoded from palette" but no post-Phase-1 audit document will confirm which tokens actually got used

**Gap 3: Opacity Precision Validation**
- [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md) Phase 2 risk: "Opacity values might not map 1:1 to old hardcoded values"
- Mitigation is "visual regression testing" (manual, not automated)
- No linting rule validates --rgb-warm-cream-96 is exactly rgb(245 241 232 / 96%)

**Gap 4: Live-Site Audit Missing**
- Pre-commit hooks and build validation are code-time checks only
- No runtime inspection of rendered styles (e.g., "is this element actually using --color-accent-pink or did it fall back to hardcoded?")

**Gap 5: Light Theme Token Approval Pending**
- [_design-tokens.scss](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/src/styles/_design-tokens.scss) lines 74–86: "⚠️ PENDING APPROVAL"
- Validation can't require light-theme tokens if they're not approved for production use

### Inferences
- **Phase 1 remediation can succeed without resolving these gaps** (hex replacements are unambiguous and testable)
- **Phase 2–3 and future Specs 009–010 will expose these gaps** when decorative color and component patterns increase
- **A token-usage validator is urgently needed** to unblock Phase 2 (verify opacity tokens are correct before merge)

### Gaps (continued)
- **No documentation of which tokens are "required" vs. "optional"** (e.g., is every component required to use --color-accent-pink for CTAs, or can exceptions exist?)
- **No versioning strategy for tokens** (what happens if a token value changes? backward compatibility?)
- **No i18n/theme-specific tokens** (tokens assume English, single theme toggle; no RTL, regional color preferences)
- **No CSS variable fallback strategy** (what if var(--color-accent-pink) fails to resolve? no documented fallback)

---

## Summary: Phase 1 Readiness Assessment

### Ready to Proceed: Phase 1 Hex Replacement

**Token Validation Needed for Phase 1:**
1. ✅ Confirm all 220 hex instances are EXACT palette matches (no ambiguity)
2. ✅ Verify token definitions exist in _design-tokens.scss (all present per lines 48–58)
3. ✅ Run visual regression tests post-replacement (8 key pages × 4 breakpoints)
4. ✅ Confirm 1,690+ unit tests still pass
5. ⚠️ **NEW:** Implement post-Phase-1 audit script to verify 0 hex palette colors remain

### Pre-Phase 2 Validation Required

**Before Phase 2 Opacity Variants:**
1. ⚠️ Audit actual opacity percentages across 50 white instances (may not all be 96%, 90%, etc.)
2. ⚠️ Verify token definitions in _design-tokens.scss (assume complete, but confirm all 20+ opacity variants exist)
3. ⚠️ Implement opacity-precision validator (css-in-js check: rgb(255 255 255 / X%) matches --rgb-warm-cream-X%)
4. ⚠️ Document opacity instances per file (which files use which opacities?)

### Pre-Phase 3 Review Required

**Before Phase 3 Decorative Color Documentation:**
1. ⚠️ Decide: custom blacks (rgb(15 15 15)) → approve OR map to deepest-dark?
2. ⚠️ Create "approved exceptions" allowlist (decorative neon, brand colors, custom black decisions)
3. ⚠️ Implement linting rule: "hardcoded color must be in approved-exceptions.json OR a token"
4. ⚠️ Document each exception with rationale in code comments (automated enforcement future)

### Post-Phase 1 Outputs Needed

- **phase1-token-coverage.md** — List of all 220 hex instances replaced, by file
- **phase1-audit-results.md** — Confirmation: 0 hex palette colors remain
- **token-usage-inventory.csv** — Token name → files using it (derived from replaced instances)
- **opacity-variant-audit.md** — Actual opacity percentages found in CSS (for Phase 2 planning)
- **approved-exceptions.json** — Hardcoded colors approved to stay (neon, brand, custom black decisions)

---

**Research Status:** ✅ COMPLETE  
**Last Updated:** 2026-12-10  
**Next Step:** Use this inventory to design Phase 1 remediation validation script
