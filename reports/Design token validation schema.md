# Design token validation powers Spec 008 remediation

**ThisOneTimeOnAcidCom's design system requires a JSON Schema-based validation framework that enforces semantic naming conventions, governs WCAG compliance for 50+ color tokens, and automates detection of hardcoded values across 105 CSS files.** The framework must implement a **four-layer validation strategy**—pre-commit hooks (staged files only), CI/CD pipeline checks (all files), custom audit scripts, and developer documentation—to transform Phase 1's 220 hex replacements into zero design token violations. **WordPress/Gutenberg's preset triplet structure (name/slug/value) provides a proven foundation**, which TOA can customize with semantic naming patterns, RGB opacity variants, exception approval workflows, and WCAG metadata fields to unblock Phase 2 remediation (88 RGB opacity instances) and Phase 3 decorative color documentation (~50 approved exceptions). **Without this validation architecture, Phase 1–3 remediation risks creating new hardcoded colors rather than eliminating them**, making automated detection and pre-commit enforcement critical to success.

## A design system of 180+ tokens across eight categories with explicit in-system vs. decorative boundaries

ThisOneTimeOnAcidCom's token inventory has matured into a comprehensive system spanning **50+ color tokens (9 brand primitives plus semantic and state variants), 8 spacing scales (xs–3xl), 15+ typography tokens (font families, sizes, weights), plus shadows, borders, z-index, transitions, and easing functions**, totaling 180+ tokens across eight categories ([DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md)). **All brand primitive colors are mapped to exact RGB values with documented WCAG AA/AAA contrast ratios**—deepest-dark (rgb 10 14 39) achieves 9.2:1 against white text, warm-cream (rgb 245 241 232) provides 1.3:1 for dark text, and accent colors like pink (rgb 233 75 142) deliver 5.2:1 compliance ([DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md)). The boundary between in-system and decorative colors is explicit: **in-system colors must resolve to one of the nine brand primitives**, while decorative values—neon glows (#FF10F0, #39FF14), third-party brand colors (Facebook #1877F2, Spotify #1ED760), and design-critical gradients—are intentionally kept hardcoded to preserve visual and brand fidelity ([CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)). **Spec 010 completed the semantic naming migration** in December 2026, establishing the pattern `--{category}-{semantic}[-{theme}][-{variant}][-{scale}]`—so `--color-accent-pink-hover` and `--spacing-lg` are now standard across 128 migrated CSS files ([NAMING-CONVENTION.md](https://github.com/ThisOneTimeOnAcidCom/blob/main/.github/specs/010-css-token-modernization/NAMING-CONVENTION.md)), replacing deprecated WordPress-style `--wp--preset--*` names entirely. **CSS custom properties (via `var()`) are the production standard**, not SCSS $variables, enabling runtime theme switching and consistency ([DESIGN-SYSTEM-GUIDELINES.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-SYSTEM-GUIDELINES.md)), while light theme tokens remain marked "⚠️ PENDING APPROVAL" until governance clearance ([_design-tokens.scss](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/src/styles/_design-tokens.scss)). **Phase 1 remediation targets 220 exact palette-match hex instances** (186 pure white, 26 warm-cream, 15 warm-tan) as violations, with ~196 remaining instances categorized as approved exceptions—decorative neon, brand colors, and design-critical effects ([CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)).

## JSON Schema architecture adopts WordPress patterns while extending for semantic validation and governance fields

TOA's JSON schema should adopt **WordPress/Gutenberg's proven three-field preset triplet structure** (name, slug, value)—a universally applicable metadata model that reduces overhead compared to storing name/slug/value/description/wcag separately ([WordPress Gutenberg theme.json schema](https://github.com/WordPress/gutenberg/blob/trunk/schemas/json/theme.json)). **The schema needs three validation layers: (1) token metadata** (category, slug, name, semantic, theme, variant, scale), **(2) value constraints** (format validation per category—hex/RGB/HSL for colors, px/rem/em for spacing), and **(3) governance fields** (WCAG rating, exception approval, documentation links) ([phase2-schema-architecture.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase2-schema-architecture.md)). **JSON Schema Draft 7** provides mature tooling (ajv, jsonschema validators) with declarative constraint rules—`type` checking, `pattern` regex for naming, `enum` for allowed values, and `additionalProperties: false` for strict field enforcement ([JSON Schema specification](https://json-schema.org/)). **For colors specifically, slug must match kebab-case pattern** `^[a-z0-9]+(-[a-z0-9]+)*$`, semantic field restricts to ["primary", "secondary", "tertiary", "accent", "status", "border", "bg", "text"], and value must match one of four formats: hex (`#abc` or `#abcdef`), RGB with optional opacity (`rgb(10 14 39)` or `rgb(10 14 39 / 25%)`), HSL, or CSS variable reference (`var(--color-*)`) ([phase2-schema-architecture.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase2-schema-architecture.md)). **Customizations over WordPress's generic schema are essential:** TOA must add optional `wcagRating` ("AA" | "AAA") and `contrastRatio` (number) fields for all colors, as accessibility is a first-class constraint ([DESIGN-TOKEN-INVENTORY.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/DESIGN-TOKEN-INVENTORY.md)); add optional `derivedFrom` field to track base tokens (so `--color-accent-pink-hover` references its parent `--color-accent-pink`); and implement an `exception` object with structured audit trail: `{approved: boolean, reason: string, approver: string, approvedAt: ISO8601, phase: enum}` to govern Phase 1–3 exception workflows ([phase2-schema-architecture.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase2-schema-architecture.md)). **Spacing tokens should standardize on rem units** (relative to root font size, typically 16px), with px allowed only as exceptions requiring approval, and semantic scales (xs–3xl) mapping to consistent multiples—this prevents the unit drift that plagues mixed px/rem codebases ([phase2-schema-architecture.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase2-schema-architecture.md)). **Typography tokens should separate concerns:** distinct tokens for font families (Space Grotesk, Inter), font sizes with optional responsive breakpoint variants (`--font-size-lg@sm`, `--font-size-xl@lg`), font weights (400, 600, 700, 900), and line heights (unitless ratios like 1.2, 1.5, or unit-based like 1.5rem) rather than composites, enabling flexible composition ([phase2-schema-architecture.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase2-schema-architecture.md)). **Shadows, borders, z-index, and gradients are "leaf tokens"** storing final CSS values as strings: shadows use semantic scales (sm, md, lg, xl) with multi-layer box-shadow values, borders combine radius and width as separate scales, z-index uses semantic levels (base, raised, floating, modal, tooltip, notification) rather than numeric scales, and gradients allow any valid CSS gradient syntax including references to color tokens ([phase2-schema-architecture.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase2-schema-architecture.md)). **Token relationships—state variants, theme pairs, opacity derivatives—require optional metadata fields:** state variants (hover, active, disabled, focus) should include `baseToken` field indicating parent (e.g., `baseToken: "--color-accent-pink"` on hover variant); theme variants should use `themeVariant: {light: "...", dark: "..."}` to pair light/dark tokens; and opacity variants generated from base colors should carry `generated: true` flag to distinguish hand-defined from computed tokens ([phase2-schema-architecture.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase2-schema-architecture.md)).

## A four-layer validation architecture enforces tokens at pre-commit, CI/CD, audit, and documentation levels

**Layer 1 (Pre-Commit, Local):** Lefthook with Stylelint validates only staged/changed files via `{staged_files}` placeholder, completing in <1 second for responsive developer feedback ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **This layer should enforce hardcoded color violations as errors** (blocking commits) while downgrading style preferences to warnings (allowing commits with logging), using Stylelint's `color-no-hex`, `color-no-rgb`, and custom semantic naming rules ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **Layer 2 (CI/CD, GitHub Actions):** A separate lint-css job validates all `src/**/*.{css,scss}` files in 2–5 seconds, running in parallel with unit tests and build checks without extending total pipeline time ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **This layer parses Stylelint output into GitHub Actions workflow annotations** using the format `::error file=src/file.scss,line=42,col=5::Hardcoded color #FF5733 must use $color-accent-pink (RGB 233, 75, 142). See: .github/specs/DESIGN-SYSTEM-GUIDELINES.md`, providing file:line:column coordinates, specific violation type, human-readable message, suggested token name, and documentation link ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **CI/CD should fail (block PR merge) on error-level violations** but only warn for style preferences, creating accountability without over-blocking ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **Layer 3 (Audit, Custom Scripts):** A token-audit.js script runs post-commit/post-merge to generate compliance reports: **token-usage-inventory.csv** (token name → list of files using it), **phase1-token-coverage.md** (all 220 hex instances replaced, by file), **opacity-variant-audit.md** (actual opacity percentages found in CSS for Phase 2 planning), and **approved-exceptions.json** (hardcoded colors approved to stay, with reason and approver) ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Layer 4 (Documentation, Developer Experience):** `.github/specs/DESIGN-SYSTEM-GUIDELINES.md` acts as the master reference with quick links to token naming rules, validation error reference (table of error codes → examples → fixes), and common scenarios (adding a new color, updating spacing, handling validation warnings) ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **Developer tooling should include Stylelint VS Code extension** (`stylelint.vscode-stylelint`) for real-time feedback in the editor, reducing surprise validation failures at commit time ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **This four-layer approach creates a progression:** Developers see violations immediately (VS Code) → catch them before commit (pre-commit hook) → remediate with clear guidance (error messages + documentation) → verify full compliance (CI/CD) → audit for token adoption (custom scripts) → maintain long-term via documentation.

## Exception handling progresses through three phases with decreasing strictness but increasing governance

**Phase 1 (Strict, No Exceptions):** All ~220 hex palette matches (pure white, warm-cream, warm-tan) must be replaced with tokens; zero exceptions allowed because matches are unambiguous and low-risk ([CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)). **Phase 2 (Auto-Allow with Minimal Approval):** ~88 RGB opacity instances with specific opacity patterns (`rgb(255 255 255 / X%)`, `rgb(0 0 0 / X%)`, etc.) are acceptable if mapped to new opacity variant tokens (`--rgb-warm-cream-96`, `--rgb-deepest-dark-50`, etc.); exceptions allowed only for custom opacity percentages not covered by pre-defined variants ([CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)). **Phase 3 (Explicit Approval Required):** ~50 out-of-system colors (decorative neon glows, ashshaw.makeup brand colors from site duplication, custom black pixels) are allowed *with* structured exception approval: each exception must include reason (e.g., "Intentional design accent, thematic not systematic"), approver name (Ash Shaw for solo developer context), approvedAt timestamp (ISO 8601), and phase designation ([CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)). **The exception workflow creates a progression toward zero violations:** Phase 1 has 0 exceptions (strict enforcement), Phase 2 auto-allows opacity variants (predictable pattern), Phase 3 requires explicit approval (accountability trail) ([phase2-schema-architecture.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase2-schema-architecture.md)). **Configuration should centralize exception lists in `.stylelintrc.json` for linting rules and `token-validation.config.js` for custom logic,** with `.stylelintignore` for file-level exclusions (e.g., vendor code, legacy files marked for Phase 2 remediation) ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **Inline Stylelint directives—`/* stylelint-disable color-no-hex */`—should suppress violations sparingly**, only for temporary exceptions; permanent exceptions require entry in the configuration file with rationale and expiration date ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)). **A CI/CD check should flag expired exceptions** (past the expiration date) as warnings, triggering re-evaluation and preventing long-term technical debt accumulation ([phase3-validation-strategy.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase3-validation-strategy.md)).

## Critical gaps block Phase 1 remediation unless validators detect and report opacity precision, token lineage, and decorative boundaries

**Gap 1: Opacity-Precision Validator Missing** — Phase 2 targets ~88 RGB opacity instances, but no tool validates that `--rgb-warm-cream-96` token matches exactly `rgb(245 241 232 / 96%)` precision ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Mitigation:** Implement custom validator that parses RGB syntax and opacity percentages, comparing against token definitions in `_design-tokens.scss` to flag mismatches before merge ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Gap 2: Token-Usage Inventory Absent** — No file exists mapping each token (e.g., `--color-accent-pink`) to the CSS files using it, making Phase 1 success metrics ambiguous ("0 hardcoded from palette" but which tokens actually got used?) ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Mitigation:** Audit script should generate token-usage inventory as CSV output from Phase 1 remediation, enabling later phases to understand adoption patterns ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Gap 3: Approved Exception Detection Not Automated** — Linting can't distinguish between "unapproved hardcoded color" and "approved decorative neon" ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Mitigation:** Validator should check hardcoded colors against `approved-exceptions.json` allowlist before raising error; if present and approved, downgrade to info or skip ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Gap 4: Light Theme Tokens Pending Approval** — `.github/specs/` marks light theme tokens as "⚠️ PENDING APPROVAL"; validation can't require light-theme tokens if production governance hasn't cleared them ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Mitigation:** Obtain light theme governance approval from Ash Shaw; once approved, update `_design-tokens.scss` and `DESIGN-TOKEN-INVENTORY.md` to remove ⚠️ marker, enabling full validation ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Gap 5: Pre-Phase-2 Opacity Audit Needed** — 50 white opacity instances exist in CSS, but only 7 opacity variants are pre-defined (`--rgb-warm-cream-96`, `--rgb-warm-cream-90`, etc.); actual percentages may not align ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Mitigation:** Run opacity-variant-audit script before Phase 2 to extract all RGB opacity percentages from CSS; create missing token variants if needed; document mapping in remediation plan ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Gap 6: Custom Black Color Decision Pending** — ~38 instances of `rgb(15 15 15 / X%)` and `#0F0F0F` (not exactly `--color-deepest-dark` = `rgb(10 14 39)`) require case-by-case review ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)). **Mitigation:** Audit each custom black usage; if intentional for dark-mode contrast precision, approve as exception with reason "Custom black for dark-mode contrast"; else map to deepest-dark ([phase1-token-inventory.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/research_notes/Design%20token%20validation%20schema/phase1-token-inventory.md)).

## Implementation roadmap spans three phases over six weeks, unblocking Phase 1–3 remediation and Spec 009 component validation

**Week 1 (Pre-Phase-1, Days 1–7, Dec 11–17):** **Deliverables:** (1) Complete JSON schema definition in `tokens.schema.json` with all three layers (metadata, value constraints, governance), (2) Implement Stylelint custom rules for semantic color naming and hex/RGB detection, (3) Create `.stylelintrc.json` with error/warning severity classification per rule, (4) Generate `approved-exceptions.json` allowlist with Phase 3 approved colors (neon, brand, custom black decisions), (5) Document configuration in `.github/specs/011-token-validation-framework/CONFIGURATION.md`. **Activities:** Review phase1-schema-architecture findings; draft JSON schema with all token types; test schema against existing `_design-tokens.scss`; configure Stylelint rules; run opacity-variant-audit script to identify all RGB percentages; decide custom black disposition. **Owner:** Ash Shaw (solo developer). **Blocking:** Phase 1 remediation cannot start until schema and Stylelint rules are locked.

**Week 2 (Validation Tooling, Days 8–14, Dec 18–24):** **Deliverables:** (1) Implement `token-audit.js` v2 with token-usage-inventory generation, (2) Create Lefthook pre-commit hook configuration validating staged CSS/SCSS files only (<1s target), (3) Build GitHub Actions CI/CD job parsing Stylelint output into workflow annotations with file:line:col + suggestion + docs link, (4) Write developer documentation: `.github/specs/DESIGN-SYSTEM-GUIDELINES.md` updated with validation error reference table, common scenarios (adding color, fixing hardcoded, running validation locally), and troubleshooting FAQ. **Activities:** Extend existing token-audit.js to parse replacements and generate usage maps; set up Lefthook hooks with Stylelint; test pre-commit on mock CSS violations; write GitHub Actions workflow for lint-css job; create error reference table with examples. **Owner:** Ash Shaw. **Blocking:** Phase 1 remediation cannot merge without CI/CD validation.

**Week 3 (Phase 1 Remediation + Validation, Days 15–21, Dec 25–31):** **Deliverables:** (1) Execute Phase 1 hex replacements (220 instances across 105 CSS files), (2) Run post-Phase-1 audit to verify 0 hex palette colors remain, (3) Generate phase1-token-coverage.md documenting all 220 replacements by file, (4) Confirm 1,690+ unit tests still pass, 8 key pages visual regression tested, (5) Merge Phase 1 to main with PR annotations and approval trail. **Activities:** Run pre-commit hook on each file group; fix validation errors iteratively; run full CI/CD validation; execute visual regression tests; document results. **Owner:** Ash Shaw. **Gate:** 100% compliance with no blocking errors required before merge.

**Week 4 (Phase 2 Planning + Spec 009 Kickoff, Days 22–28, Jan 1–7):** **Deliverables:** (1) Pre-Phase-2 opacity-variant audit completed, all RGB percentages extracted, (2) Identify missing opacity token variants and create new tokens in `_design-tokens.scss`, (3) Update JSON schema with RGB opacity variant patterns and validation rules, (4) Kickoff Spec 009 (SASS Design System Migration) with component-level token requirements, (5) Schedule Phase 2 start (expected early Feb 2027). **Activities:** Run opacity audit script; document findings in remediation plan; create missing tokens; test schema changes; draft Spec 009 requirements. **Owner:** Ash Shaw (or coordinate with team if available by then). **Prerequisite:** Phase 1 merged to main.

**Outputs by Phase:** Phase 1 produces **phase1-token-coverage.md** (220 replacements, by file), **phase1-audit-results.md** (0 hex palette colors remain), **token-usage-inventory.csv** (token → files), **opacity-variant-audit.md** (RGB percentages + missing tokens), **approved-exceptions.json** (Phase 3 allowlist). Phase 2 extends inventory with opacity variants; Phase 3 locks exception approvals. **Quality Gates:** (1) All 1,690+ tests passing, (2) CSS linting clean (0 blocking errors), (3) Visual regression tests on 8 key pages passing, (4) Pre-commit hook <1s execution, (5) CI/CD validation <5s execution, (6) 100% token coverage (0 hardcoded from in-system palette).

## Conclusion

**ThisOneTimeOnAcidCom's design token validation framework is not purely a technical implementation—it's a governance model for three-phase remediation.** The JSON schema, once implemented, becomes the contract between design intent (180+ semantic tokens, WCAG compliance, theme support) and code reality (100+ CSS files, 1,312+ hardcoded instances, exception workflows). Without this framework, Phase 1–3 remediation risks creating enforcement theater: linters catching violations without context, developers bypassing hooks with `--no-verify`, and long-term exceptions accumulating into technical debt. **The four-layer architecture—pre-commit, CI/CD, audit scripts, and documentation—distributes validation across developers' day-to-day workflows, remote checks, and long-term compliance audits**, making token adoption feel natural rather than burdensome. **Phase 1 success hinges on closing six critical gaps (opacity precision validator, token-usage inventory, exception detection, light theme approval, opacity audit, custom black decision)** within two weeks, making this architecture urgent rather than nice-to-have. By locking the schema, configuration, and exception workflows now, TOA positions Spec 008 Phase 1 for Dec 11–14 remediation, Phase 2 for early February 2027, and Phase 3 for late February, while Spec 009 (component-level validation) queues for March 2027—a dependency chain made possible only by front-loading validation design today.

---

## Appendices

### Decision Matrix: Token Validation Rules and Severity Levels

| Token Type | Violation | Severity | Phase | Blocking | Rationale |
|---|---|---|---|---|---|
| Color (hex) | Hardcoded `#FFF`, `#f6f2eb`, `#cfc7bb` | Error | 1 | Yes | Exact palette matches, unambiguous |
| Color (RGB) | Hardcoded `rgb(255 255 255)` | Error | 1 | Yes | In-system palette must use tokens |
| Color (RGB+opacity) | `rgb(255 255 255 / X%)` without token | Error | 2 | Yes | Phase 2 opacity variants required |
| Color (decorative) | Hardcoded neon, brand colors | Warning | 3 | No | Allowed with exception approval |
| Spacing | Direct `16px`, `2rem` | Error | 2 | Yes | Must reference `--spacing-*` |
| Typography | Direct `font-size: 18px` | Error | 2 | Yes | Must reference `--font-size-*` |
| Shadow | Direct `box-shadow: 0 2px 4px...` | Warning | 2 | No | Should reference `--shadow-*` |
| Naming | `--wp--preset--*` (deprecated) | Warning | 1 | No | Auto-fixable via migration |
| Markdown | Outdated token examples in `.github/specs/` | Warning | 1 | No | Documentation-only, non-critical |

### Exception Approval Workflow

**Phase 1 (Strict):** No exceptions allowed. Any hardcoded hex matching in-system palette → automatic error.

**Phase 2 (Auto-Allow):** RGB opacity instances auto-approved if opacity percentage matches pre-defined variant. Exception approval for custom percentages follows this form:
```json
{
  "file": "src/styles/special-effects.scss",
  "line": 42,
  "value": "rgb(255 255 255 / 2.5%)",
  "reason": "Custom opacity for ultra-subtle overlay effect",
  "approver": "Ash Shaw",
  "approvedAt": "2027-01-15T14:30:00Z",
  "phase": 2
}
```

**Phase 3 (Approval Required):** All out-of-system colors require structured exception with governance trail:
```json
{
  "file": "src/styles/neon-accents.scss",
  "line": 156,
  "value": "#FF10F0",
  "reason": "Intentional design accent, thematic not systematic; not part of 9-color palette",
  "approver": "Ash Shaw",
  "approvedAt": "2026-12-10T09:00:00Z",
  "expiresAt": "2027-06-30T23:59:59Z",
  "phase": 3
}
```

### Configuration Template: `.stylelintrc.json`

```json
{
  "extends": ["stylelint-config-standard-scss"],
  "plugins": ["stylelint-no-unsupported-browser-features"],
  "rules": {
    "color-no-hex": ["error", { "ignore": ["transparent"] }],
    "color-no-rgb": "error",
    "color-no-named": ["error", { "ignore": ["transparent"] }],
    "length-zero-no-unit": "warning",
    "selector-pseudo-class-no-unknown": ["error", { "ignorePseudoClasses": ["global"] }],
    "font-weight-notation": ["error", { "allowNumeric": true }],
    "value-no-vendor-prefix": "warning",
    "property-no-vendor-prefix": "warning",
    "scss/no-global-function-names": "off"
  }
}
```

### Configuration Template: `token-validation.config.js`

```javascript
export const VIOLATIONS = {
  HARDCODED_COLOR: { severity: 'error', category: 'token', phase: 1 },
  HARDCODED_SPACING: { severity: 'error', category: 'token', phase: 2 },
  DEPRECATED_NAMING: { severity: 'warning', category: 'style', phase: 1 },
  DECORATIVE_COLOR: { severity: 'warning', category: 'style', phase: 3 },
};

export const EXCEPTION_LIST = [
  {
    file: 'src/vendor/**',
    reason: 'Unmanaged vendor code',
    expires: '2027-03-01',
    category: 'vendor',
  },
  {
    file: 'src/styles/legacy.scss',
    reason: 'Phase 2 remediation scheduled',
    expires: '2027-02-15',
    category: 'legacy',
  },
];

export const FILE_PATTERNS = {
  CSS: 'src/**/*.{css,scss}',
  EXCLUDE: [
    'node_modules/**',
    'dist/**',
    'build/**',
    '.next/**',
    'src/styles/_design-tokens.scss',
    'src/styles/TOKEN_*.md',
  ],
};
```

### Error Message Format and Examples

**Phase 1 Hardcoded Hex:**
```
src/styles/homepage.scss:42:5 - error: Hardcoded color must reference a token
Found: color: #FFFFFF;
Expected: color: var(--color-warm-cream);
Reference: .github/specs/DESIGN-SYSTEM-GUIDELINES.md#color-tokens
```

**Phase 2 RGB Opacity:**
```
src/styles/overlay.scss:156:10 - error: RGB opacity must use token variant
Found: background: rgb(255 255 255 / 25%);
Expected: background: rgb(var(--rgb-warm-cream) / 25%);
Or: background: var(--rgb-warm-cream-25);
Reference: .github/specs/008-css-migration-phase2/REMEDIATION-STRATEGY.md
```

**Phase 3 Decorative Color (Approved Exception):**
```
src/styles/neon.scss:200:5 - warning: Decorative color requires exception approval
Found: color: #FF10F0;
Status: APPROVED (Phase 3, Ash Shaw, 2026-12-10)
Reason: Intentional design accent, thematic not systematic
Expires: 2027-06-30
Reference: .github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md#phase-3
```

---

**Report Date:** 2026-12-10  
**Research Phases:** 1 (Phase 1 Token Inventory), 2 (Phase 2 Schema Architecture), 3 (Phase 3 Validation Strategy)  
**Status:** Ready for implementation (Phase 1 remediation kickoff Dec 11, 2026)
