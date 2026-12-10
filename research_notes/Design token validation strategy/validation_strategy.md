# Design Token Validation Strategy for ThisOneTimeOnAcidCom

## What files should be validated?

### Takeaway
ThisOneTimeOnAcidCom currently validates all CSS/SCSS files in the `src/` directory using stylelint with a custom token enforcement plugin, selectively excluding certain paths and file types that are either generated, component-scoped, or don't need token validation.

### Cited Findings
- **CSS/SCSS scope:** The `.stylelintrc.json` configuration validates all files matching `src/**/*.{css,scss}` with postcss-scss custom syntax for SCSS support — [ThisOneTimeOnAcidCom/.stylelintrc.json](file://./../../.stylelintrc.json)
- **Explicit exclusions:** Files intentionally excluded from token validation include `src/styles/_tokens.scss` (source of truth for token definitions), `src/pages/**/*.{css,scss}`, `src/app/**/*.{css,scss}`, and `src/components/**/*.{css,scss}` for component-scoped styles — [ThisOneTimeOnAcidCom/.stylelintrc.json](file://./../../.stylelintrc.json)
- **Custom audit script:** The `token-audit.js` script has configurable exclusion patterns that differ between standard audit mode (respects stylelint ignores) and full audit mode (scans all CSS/SCSS except critical ones like `_tokens.scss`) — [ThisOneTimeOnAcidCom/scripts/token-audit.js, lines 61-91](file://./../../scripts/token-audit.js)
- **TypeScript/JavaScript validation:** Currently no built-in validation for hardcoded values in TypeScript/JavaScript component styles (`@emotion/styled`, `clsx`, `className` attributes); validation is CSS/SCSS focused — [ThisOneTimeOnAcidCom/package.json dependencies](file://./../../package.json)
- **JSON schema validation:** No existing JSON schema validators for design token definitions or component property validation; `design-tokens.json` or similar config files have no structural validation — [Research gap]

### Inferences
- The project prioritizes **CSS/SCSS file validation** as the primary enforcement point because that's where design system tokens are most directly applied (global styles, theme utilities)
- Component-scoped styles (`src/components/**/*.{css,scss}`) are excluded, suggesting either: (a) they're expected to use token variables from parent CSS, or (b) they're permitted exceptions for component-specific styling that doesn't need global consistency
- The dual-mode audit approach (standard vs. full) indicates the project recognizes performance trade-offs: full scans may be slower but catch edge cases, while standard mode is acceptable for routine validation
- JSON/TypeScript validation is currently **not enforced**, representing a gap where developers could hardcode values in JS objects (e.g., `const colors = { pink: '#ff00ff' }`) without detection

### Gaps
- **No validation for JS/TS hardcoded values:** How should token enforcement extend to component JS (Emotion styled components, inline styles, Tailwind classes)? No ESLint plugin currently enforces `color`, `spacing`, `fontSize` values in JS code.
- **No JSON schema validation:** Design token definitions (if stored in JSON) have no validation; can they be malformed without detection?
- **Path-based exception rationale undocumented:** Why are `src/pages/`, `src/app/`, and `src/components/` excluded? Are these genuinely exempt or just not yet migrated?
- **Performance baseline missing:** How fast is validation on 105+ CSS files? No benchmark documented (target: <X seconds).
- **CSS Module support unclear:** How are CSS Modules (`.module.css`) handled? Currently ignored in audit but unclear if they should be validated.

---

## What are the forbidden patterns?

### Takeaway
ThisOneTimeOnAcidCom enforces strict token-based styling with seven categories of forbidden patterns: hardcoded colors (hex, RGB, HSL, named colors), spacing values (px, em, rem, %), font sizes (px, em, rem, %), shadows, borders, z-index values, and transitions. Each category has specific violation detection logic that identifies the type of hardcoded value and provides actionable error messages.

### Cited Findings

#### **1. Hardcoded Colors (Forbidden)**
- **Patterns detected:** Hex colors (`#fff`, `#ffffff`, `#fff0`), RGB/RGBA (`rgb(...)`, `rgba(...)`), HSL/HSLA (`hsl(...)`, `hsla(...)`), named colors (`red`, `blue`, `white`, `black`, `gray`, etc.) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 344-373](file://./../../scripts/stylelint-token-rules.js)
- **Allowed alternatives:** `$color-*` SCSS variables or `var(--color-*)` CSS custom properties; semantic keywords (`inherit`, `initial`, `unset`, `revert`, `transparent`, `currentcolor`, `none`) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 248-256](file://./../../scripts/stylelint-token-rules.js)
- **Applies to:** 9 color-related CSS properties: `color`, `background-color`, `border-color`, `outline-color`, `fill`, `stroke`, `caret-color`, `accent-color`, plus any property containing `color` in its name — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 161-173](file://./../../scripts/stylelint-token-rules.js)

#### **2. Hardcoded Spacing (Forbidden)**
- **Patterns detected:** Pixel values (`16px`, `1px`), EM values (`1.5em`, `2em`), REM values (`1.5rem`, `2rem`), percentage values (`50%`, `100%`), other units (`ch`, `ex`, `vw`, `vh`, `cm`, `mm`, `in`, `pt`, `pc`) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 375-402](file://./../../scripts/stylelint-token-rules.js)
- **Allowed alternatives:** `$spacing-*` SCSS variables or `var(--spacing-*)` CSS custom properties; semantic keywords (`auto`, `inherit`, `initial`, `unset`, `revert`); literal `0` (zero) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 259-271](file://./../../scripts/stylelint-token-rules.js)
- **Applies to 21+ CSS properties:** Including margin, padding, gap, positioning (top, right, bottom, left, inset), and sizing (width, height, max-width, min-width, etc.) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 175-202](file://./../../scripts/stylelint-token-rules.js)

#### **3. Hardcoded Font Sizes (Forbidden)**
- **Patterns detected:** Any unit-based values (`12px`, `1.5em`, `2rem`, `50%`); relative size keywords (`smaller`, `larger`) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 404-431](file://./../../scripts/stylelint-token-rules.js)
- **Allowed alternatives:** `$font-size-*` SCSS variables or `var(--font-size-*)` CSS custom properties; inheritance keywords only (`inherit`, `initial`, `unset`, `revert`) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 273-282](file://./../../scripts/stylelint-token-rules.js)
- **Policy rationale:** Font size is treated as strict category (no `auto`, `0`, or relative keywords) because typography scales should be controlled globally — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 273-282](file://./../../scripts/stylelint-token-rules.js)

#### **4. Hardcoded Shadows (Forbidden)**
- **Patterns detected:** Any value that isn't a token or allowed keyword — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 284-296](file://./../../scripts/stylelint-token-rules.js)
- **Allowed alternatives:** `$shadow-*` SCSS variables or `var(--shadow-*)` CSS custom properties; keywords (`none`, `inherit`, `initial`, `unset`, `revert`); `calc()` for shadow calculations — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 284-296](file://./../../scripts/stylelint-token-rules.js)
- **Applies to:** `box-shadow`, `text-shadow`, `drop-shadow` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 204-206](file://./../../scripts/stylelint-token-rules.js)

#### **5. Hardcoded Borders (Forbidden)**
- **Patterns detected:** Any value that isn't a token, allowed keyword, or calc() — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 298-310](file://./../../scripts/stylelint-token-rules.js)
- **Allowed alternatives:** `$border-*` SCSS variables; border style keywords (`solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`); dimension keywords (`none`, `inherit`, `initial`, `unset`, `revert`); `calc()` for radius calculations — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 298-310](file://./../../scripts/stylelint-token-rules.js)
- **Applies to 14+ border-related properties:** Including `border`, `border-radius`, `border-width`, `border-color`, `outline`, etc. — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 208-228](file://./../../scripts/stylelint-token-rules.js)

#### **6. Hardcoded Z-Index (Forbidden)**
- **Patterns detected:** Any numeric value that isn't a token (e.g., `z-index: 100`, `z-index: 999`) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 312-321](file://./../../scripts/stylelint-token-rules.js)
- **Allowed alternatives:** `$z-index-*` SCSS variables or `var(--z-index-*)` CSS custom properties; keywords (`auto`, `inherit`, `initial`, `unset`, `revert`) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 312-321](file://./../../scripts/stylelint-token-rules.js)

#### **7. Hardcoded Transitions & Animations (Forbidden)**
- **Patterns detected:** Any duration/timing value that isn't a token (e.g., `transition: 0.3s`, `animation: 2s ease-in`) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 323-338](file://./../../scripts/stylelint-token-rules.js)
- **Allowed alternatives:** `$transition-*` SCSS variables; timing function keywords (`ease`, `ease-in`, `ease-out`, `ease-in-out`, `linear`); duration keywords (`none`, `all`, `inherit`, `initial`, `unset`, `revert`); `cubic-bezier()` function; `calc()` for duration calculations — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 323-338](file://./../../scripts/stylelint-token-rules.js)
- **Applies to:** `transition`, `transition-property`, `transition-duration`, `transition-timing-function`, `transition-delay`, `animation`, `animation-duration`, `animation-timing-function`, `animation-delay` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 230-242](file://./../../scripts/stylelint-token-rules.js)

#### **8. Vendor-Prefixed Properties (Exempt)**
- **Pattern:** Properties starting with `-webkit-`, `-moz-`, `-ms-`, `-o-` are globally skipped by the token enforcement rule — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 149-155](file://./../../scripts/stylelint-token-rules.js)
- **Rationale:** Vendor-prefixed properties often contain values that cannot be easily tokenized (e.g., `-webkit-appearance: none`); exemption avoids false positives — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 149-155](file://./../../scripts/stylelint-token-rules.js)

### Inferences
- The design is **category-based** rather than property-based, grouping related CSS properties into semantic enforcement categories (colors, spacing, fonts, etc.)
- Each category permits **semantic keywords** (e.g., `inherit`, `auto`, `none`) but blocks **numeric/color literals**, reflecting a philosophy that CSS cascade should be explicit via tokens, not implicit via CSS keywords
- The rule engine explicitly allows **utility functions** like `calc()` for computed values, acknowledging that some token combinations need runtime calculation
- **Zero (`0`)** is treated as a universal constant for spacing/sizing (allowed without token reference), reflecting CSS conventions where `0` has no units
- The enforcement is **property-scoped** (checks properties like `color`, `background-color` independently) rather than value-scoped (doesn't distinguish between `color: red` vs `background-color: red` as a category)

### Gaps
- **Opacity handling unclear:** How are opacity values in RGBA/HSLA handled? Are they considered "hardcoded" if the base color is a token (e.g., `rgba($color-primary, 0.5)`)?
- **Gradient handling missing:** CSS gradients (e.g., `background: linear-gradient(...)`) are not explicitly listed as forbidden; unclear if they require tokenization
- **Transform values undocumented:** Properties like `transform`, `scale`, `rotate` are not listed; are hardcoded transforms (`transform: translateX(10px)`) allowed or forbidden?
- **Hardcoded values in JavaScript/TypeScript:** Emotion styled components (`const Box = styled.div\`color: #fff\``) are not validated; only CSS files are checked
- **Background images/URLs:** No mention of hardcoded image URLs or gradients; are `background-image: url(...)` values subject to validation?
- **Line-height and letter-spacing:** Not explicitly listed as spacing properties; should `line-height: 1.5` or `letter-spacing: 0.05em` require tokens?

---

## What patterns should be warnings vs. errors?

### Takeaway
ThisOneTimeOnAcidCom currently enforces all token violations as **hard errors** (severity: `error`), with no warning tier. The validation strategy does not distinguish between different violation severity levels; all hardcoded values are treated as blocking failures that prevent commit/merge. The design assumes all token violations are equally critical.

### Cited Findings
- **All violations are errors:** The stylelint token enforcement rule reports all violations with `severity: 'error'` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 28-34, 45-50, 60-67, 78-85, 94-101, 110-117, 126-134](file://./../../scripts/stylelint-token-rules.js)
- **No severity configuration:** The `.stylelintrc.json` has no `warn` or `error` configuration per rule; the token enforcement plugin hardcodes all reports as `error` — [ThisOneTimeOnAcidCom/.stylelintrc.json](file://./../../.stylelintrc.json)
- **Lefthook pre-commit behavior:** The pre-commit hook runs `npx stylelint {staged_files}` without `--fix` and does not block commits on CSS lint failures (the hook wrapper logs errors but exits with `0`) — [ThisOneTimeOnAcidCom/lefthook.yml, lines 21-26](file://./../../lefthook.yml)
- **GitHub Actions workflow enforcement:** The `tests.yml` workflow runs `npm run lint:css:check` with `continue-on-error: false`, making CSS linting a **required status check** that blocks PR merge — [ThisOneTimeOnAcidCom/.github/workflows/tests.yml, lines 25-49](file://./../../.github/workflows/tests.yml)
- **Pre-push validation:** The pre-push hook runs validation but logs errors without blocking push (wrapper script exits with `0` unconditionally) — [ThisOneTimeOnAcidCom/lefthook.yml, lines 40-48](file://./../../lefthook.yml)

### Inferences
- The project uses a **two-tier blocking strategy:**
  - **Pre-commit (soft):** Logs violations but allows commit to proceed (non-blocking)
  - **GitHub Actions (hard):** Blocks PR merge if violations exist (required status check)
  - **Pre-push (soft):** Logs violations but allows push to proceed (non-blocking)
- This design allows developers to **commit locally** with token violations (for work-in-progress), but **prevents merging to main** until violations are resolved
- The lack of warning tier suggests the project treats all violations as **equally problematic**; there's no concept of "this violation is acceptable if documented" vs. "this violation must be fixed immediately"
- The absence of `--fix` mode in pre-commit linting means developers **must manually fix** violations; stylelint's auto-fix capability is not leveraged in hooks

### Gaps
- **No graduated enforcement policy:** Which violations should be warnings (allow merge with documentation) vs. errors (block merge)? Examples:
  - Should decorative/neon colors (mentioned in CLAUDE.md as future design system extensions) be warnings?
  - Should hardcoded values in commented-out code be warnings?
  - Should vendor-prefixed fallback values be warnings?
- **No exception mechanism:** How can developers request exceptions for specific violations? No documented waiver/ignore syntax (e.g., `/* stylelint-disable-line */` comments).
- **Auto-fix adoption unclear:** Why is `--fix` not used in pre-commit? Would auto-fixing be helpful (e.g., `npm run lint:css --fix`) or disruptive?
- **TypeScript linting severity:** Should hardcoded values in TS/JS be treated as errors, warnings, or not validated at all?

---

## How to handle exceptions?

### Takeaway
ThisOneTimeOnAcidCom currently has **no documented exception mechanism** for design token violations. The stylelint plugin does not support per-violation disables or exceptions; developers cannot opt-out of specific checks without disabling the entire rule or file. The project acknowledges decorative/neon colors as future design system extensions (mentioned in CLAUDE.md) but provides no current path for handling them as exceptions.

### Cited Findings
- **No documented exception policy:** The `.stylelintrc.json` and token enforcement rule have no mention of exception handling, disable comments, or waiver mechanisms — [ThisOneTimeOnAcidCom/.stylelintrc.json](file://./../../.stylelintrc.json)
- **Stylelint disable syntax available but not documented:** Standard stylelint supports `/* stylelint-disable */` and `/* stylelint-disable-line */` comments for disabling rules at file or line level, but this is not mentioned in project documentation — [Research finding: not in project files, standard stylelint behavior]
- **Decorative colors as future work:** The CLAUDE.md specification for Spec 008 mentions "decorative out-of-system colors (neon glows) for future design system extension" but provides no current exception mechanism — [ThisOneTimeOnAcidCom/CLAUDE.md](file://./../../CLAUDE.md)
- **Vendor-prefixed property exemption:** The token enforcement rule globally skips vendor-prefixed properties (`-webkit-*`, `-moz-*`, etc.), providing an implicit exception mechanism for browser-specific values — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 149-155](file://./../../scripts/stylelint-token-rules.js)
- **Path-based exclusions in config:** The `.stylelintrc.json` and `token-audit.js` exclude specific file paths from validation (e.g., `src/pages/**/*.scss`, `src/components/**/*.scss`), providing a coarse-grained exception mechanism — [ThisOneTimeOnAcidCom/.stylelintrc.json, lines 18-35](file://./../../.stylelintrc.json)

### Inferences
- The project uses **path-based exception handling** (entire directories are exempt) rather than **per-violation** exceptions
- Developers can bypass token enforcement by:
  1. Working in excluded directories (e.g., `src/pages/`, `src/components/`)
  2. Using vendor-prefixed properties (implicit exemption)
  3. Using inline disable comments (undocumented stylelint feature)
- The lack of documented exception policy suggests **all violations are considered bugs**, with no legitimate use cases for hardcoded values in the design system
- Future design extensions (decorative colors, neon glows) are **not yet addressed** in the validation strategy

### Gaps
- **Disable comment documentation missing:** How should developers use `/* stylelint-disable-line */` comments? Should they be required to document the reason?
- **Exception approval process undefined:** Who approves exceptions? Can any developer add `/* stylelint-disable */`, or must exceptions go through code review?
- **Decorative color handling unclear:** Which decorative colors (neon glows mentioned in CLAUDE.md) should be exempt? How are they identified vs. regular hardcoded colors?
- **Third-party integration exceptions:** Should hardcoded values in imported CSS libraries or vendor code (e.g., from npm packages) be validated? Currently ignored via `ignoreFiles` but no documented rationale.
- **Testing/fixture exception:** Should test CSS fixtures or Storybook stories be exempt from token validation?
- **Dev-only exceptions:** Should development-only styles (debugging borders, temporary colors) be treated differently?

---

## What linting tools exist for this?

### Takeaway
ThisOneTimeOnAcidCom currently uses **stylelint with a custom token enforcement plugin** (`stylelint-token-rules.js`) as its primary validation tool for CSS/SCSS token compliance. The custom plugin was written in-house and enforces design token patterns across seven categories (colors, spacing, font sizes, shadows, borders, z-index, transitions). No other token validation tools are integrated; TypeScript/JavaScript validation for hardcoded values is not implemented.

### Cited Findings

#### **CSS/SCSS Validation**
- **Primary tool: stylelint v18.2.0** — [ThisOneTimeOnAcidCom/package.json, line 130](file://./../../package.json)
- **Config syntax: PostCSS SCSS** using `postcss-scss` v4.0.9 to parse SCSS syntax — [ThisOneTimeOnAcidCom/package.json, line 123; .stylelintrc.json, lines 4-7](file://./../../package.json)
- **Custom plugin: `./scripts/stylelint-token-rules.js`** — in-house rule that enforces 7 token categories:
  1. Colors: Detects hex, RGB/RGBA, HSL/HSLA, named colors; requires `$color-*` tokens — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 161-173, 248-256, 344-373](file://./../../scripts/stylelint-token-rules.js)
  2. Spacing: Detects px, em, rem, %, other units; requires `$spacing-*` tokens — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 175-202, 259-271, 375-402](file://./../../scripts/stylelint-token-rules.js)
  3. Font sizes: Detects unit values and relative keywords; requires `$font-size-*` tokens — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 273-282, 404-431](file://./../../scripts/stylelint-token-rules.js)
  4. Shadows: Requires `$shadow-*` tokens; allows keywords and `calc()` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 284-296](file://./../../scripts/stylelint-token-rules.js)
  5. Borders: Requires `$border-*` tokens; allows keywords and `calc()` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 298-310](file://./../../scripts/stylelint-token-rules.js)
  6. Z-index: Requires `$z-index-*` tokens; allows keywords — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 312-321](file://./../../scripts/stylelint-token-rules.js)
  7. Transitions: Requires `$transition-*` tokens; allows keywords, functions — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 323-338](file://./../../scripts/stylelint-token-rules.js)
- **Companion linting support:** `@stylistic/stylelint-plugin` v6.0.1 for code style (line length, indentation, etc.) — [ThisOneTimeOnAcidCom/package.json, line 108](file://./../../package.json)
- **Config presets:** `stylelint-config-standard-scss` v18.0.0 provides baseline SCSS linting rules — [ThisOneTimeOnAcidCom/package.json, line 131](file://./../../package.json)

#### **Audit & Reporting Script**
- **Tool: `scripts/token-audit.js`** — Node.js script that runs stylelint on all CSS/SCSS files and categorizes violations:
  - Discovers stylesheets via glob patterns with configurable exclusions — [ThisOneTimeOnAcidCom/scripts/token-audit.js, lines 61-91](file://./../../scripts/token-audit.js)
  - Categorizes 7 violation types: `hardcoded-color`, `magic-number`, `font-reference`, `shadow-violation`, `border-violation`, `spacing-violation`, `font-size-violation`, `other` — [ThisOneTimeOnAcidCom/scripts/token-audit.js, lines 42-51](file://./../../scripts/token-audit.js)
  - Generates JSON and Markdown reports in `exports/` directory — [ThisOneTimeOnAcidCom/scripts/token-audit.js, lines 25](file://./../../scripts/token-audit.js)
- **CLI usage:** `npm run audit:tokens` (runs with defaults) or custom glob patterns — [ThisOneTimeOnAcidCom/package.json, line 35](file://./../../package.json)

#### **TypeScript/JavaScript Validation**
- **No token enforcement tool for JS/TS:** The project uses `eslint` and `typescript` (v7.0.2) but no ESLint plugin to enforce design token usage in JS/TS code — [ThisOneTimeOnAcidCom/package.json, lines 133, 125](file://./../../package.json)
- **Emotion styled-components:** Project uses `@emotion/styled` and `@emotion/react` v11.14.x but no validator for hardcoded values in styled component CSS strings — [ThisOneTimeOnAcidCom/package.json, lines 42-43](file://./../../package.json)

#### **Tools NOT Used**
- **stylelint-no-unstyled:** No plugin to enforce that all CSS properties use tokens (alternative approach)
- **CSS module validation:** No validators for CSS Module-specific patterns (e.g., ensuring `:global()` uses tokens)
- **Design token schema validation:** No JSON schema validators for token definitions themselves (e.g., validating that `$color-primary` is a valid hex value)
- **PostCSS plugins:** No PostCSS-based token validators (alternative to stylelint for CSS transformation)

### Inferences
- **Custom plugin justifies in-house approach:** Because the token naming convention (`$color-*`, `$spacing-*`, etc.) is project-specific, stylelint's generic color validation rules would not be sufficient; a custom plugin was necessary
- **Limited scope of CSS/SCSS focus:** The project does not validate hardcoded values in component JS/TS, suggesting either:
  1. Component styles are intentionally exempt from token enforcement, OR
  2. The team is aware of this gap but hasn't yet implemented JS/TS validation
- **Audit script as separate tool:** The dedicated audit script suggests the project wants flexibility to run full scans separately from pre-commit validation, allowing for periodic compliance audits without blocking commits

### Gaps
- **ESLint plugin for token enforcement:** How should hardcoded values in TypeScript styled components (`const Box = styled.div\`color: #fff\``) be validated? No existing plugin mentioned.
- **CSS Module validation:** How should CSS Modules (`.module.css` or `.module.scss`) be handled differently from global CSS? Currently excluded but no documented strategy.
- **Token schema validation:** How are token definitions (if stored in JSON/YAML) validated for correctness (e.g., ensuring `$color-primary` is a valid color format)?
- **Performance of custom rule:** What is the performance impact of the custom stylelint plugin? No benchmark provided.
- **Stylelint plugin ecosystem:** Are there maintained third-party stylelint plugins for design token validation that could be used instead of the custom plugin?

---

## What performance targets are needed?

### Takeaway
ThisOneTimeOnAcidCom has no documented performance targets for token validation. The project validates 105+ CSS files in pre-commit hooks and GitHub Actions workflows without published benchmarks for expected execution time, but the design (pre-commit runs stylelint, pre-push logs without blocking) suggests validation should be **fast enough to not disrupt developer workflow** (likely <10 seconds for pre-commit, <30 seconds for CI).

### Cited Findings
- **Pre-commit execution:** The `lefthook.yml` runs `npx stylelint {staged_files}` on all changed CSS/SCSS files; no timeout specified — [ThisOneTimeOnAcidCom/lefthook.yml, lines 21-26](file://./../../lefthook.yml)
- **GitHub Actions timeout:** The `tests.yml` workflow has a **10-minute timeout** for the `lint-css` job, suggesting a loose upper bound — [ThisOneTimeOnAcidCom/.github/workflows/tests.yml, lines 25-27](file://./../../.github/workflows/tests.yml)
- **Build check included:** Pre-commit also runs `npm run build` (which likely takes 10-30 seconds) before CSS linting, suggesting cumulative validation time is not minimized — [ThisOneTimeOnAcidCom/lefthook.yml, lines 27-36](file://./../../lefthook.yml)
- **Parallel execution disabled:** Lefthook is configured with `parallel: false`, meaning validation steps run sequentially (slower but more readable error output) — [ThisOneTimeOnAcidCom/lefthook.yml, line 8](file://./../../lefthook.yml)
- **Audit script performance unknown:** The `token-audit.js` script has no documented execution time; full audit mode may be significantly slower than standard mode — [ThisOneTimeOnAcidCom/scripts/token-audit.js](file://./../../scripts/token-audit.js)
- **Staged file optimization:** Pre-commit linting uses `{staged_files}` placeholder, limiting validation to changed files, which should be faster than full project scan — [ThisOneTimeOnAcidCom/lefthook.yml, line 23](file://./../../lefthook.yml)

### Inferences
- The **10-minute CI timeout** is very generous, suggesting the project is not concerned about validation performance as a blocking issue
- **Staged file optimization** indicates awareness that validating only changed files is preferable for developer feedback speed
- **Sequential execution** (`parallel: false`) suggests the project prioritizes clear error messages over raw speed
- **No documented targets** implies the project either:
  1. Hasn't measured validation performance yet, OR
  2. Considers performance acceptable within the 10-minute CI timeout
- The cumulative validation stack (branch validation → build → CSS linting → test suite) may take 20-60 seconds total, which is acceptable for pre-commit but not ideal

### Gaps
- **Actual execution time unknown:** No benchmark data showing how long stylelint takes on 105 CSS files, audit script, etc.
- **Performance target unclear:** Should pre-commit validation complete in <5 seconds, <10 seconds, or <30 seconds? No SLA documented.
- **Cache strategy missing:** Could validation be cached based on file hashes (e.g., skip files that haven't changed since last pass)?
- **Incremental validation:** How does validation perform on staged files vs. full project? No comparison provided.
- **Custom plugin overhead:** What is the performance cost of the custom `stylelint-token-rules.js` plugin vs. built-in stylelint rules?
- **Parallel validation exploration:** Would enabling `parallel: true` in Lefthook significantly speed up validation? Trade-offs unexplored.

---

## How to integrate with pre-commit hooks?

### Takeaway
ThisOneTimeOnAcidCom integrates token validation with Lefthook pre-commit hooks by running `npx stylelint {staged_files}` on all changed CSS/SCSS files. The hook is configured to run after branch name validation and before build checks, but it does **not block commits** (validation wrapper exits with `0` unconditionally). The design allows developers to commit locally with violations, deferring enforcement to GitHub Actions PR checks.

### Cited Findings
- **Lefthook configuration:** `lefthook.yml` defines `pre-commit` with 4 sequential commands: `validate-all`, `branch-name`, `css-tokens`, `build-check` — [ThisOneTimeOnAcidCom/lefthook.yml, lines 7-36](file://./../../lefthook.yml)
- **CSS token linting command:** Runs `npx stylelint {staged_files}` on glob pattern `src/**/*.{css,scss}`, skipping merge/rebase scenarios — [ThisOneTimeOnAcidCom/lefthook.yml, lines 21-26](file://./../../lefthook.yml)
- **Non-blocking behavior:** The pre-commit validation wrapper script (`scripts/hooks/validate-with-logging.sh`) logs errors to `logs/hook-errors-*.log` but exits with code `0`, allowing commits to proceed even if linting fails — [ThisOneTimeOnAcidCom/scripts/hooks/validate-with-logging.sh, lines 42-45](file://./../../scripts/hooks/validate-with-logging.sh)
- **Staged file optimization:** The `{staged_files}` placeholder limits validation to changed files in the commit staging area (faster than full scan) — [ThisOneTimeOnAcidCom/lefthook.yml, line 23](file://./../../lefthook.yml)
- **Build check sequencing:** The build check runs AFTER CSS linting but before commit is finalized, allowing developers to fix CSS tokens and re-run validation via re-staging — [ThisOneTimeOnAcidCom/lefthook.yml, lines 27-36](file://./../../lefthook.yml)
- **Skip conditions:** Pre-commit hooks skip during merge and rebase operations (via `skip: [merge, rebase]`), preventing false positives during conflict resolution — [ThisOneTimeOnAcidCom/lefthook.yml, lines 12-14](file://./../../lefthook.yml)

### Inferences
- **Non-blocking pre-commit design** reflects a philosophy that **local commits are for experimentation**, with enforcement deferred to CI/PR checks
- **Staged file optimization** shows the team values developer feedback speed (validate only changed lines, not full project)
- **Sequential execution** ensures error output is clear and actionable (developer can read one error log at a time)
- **Logging to files** (`logs/hook-errors-*.log`) suggests developers may review validation errors asynchronously or for debugging
- **Build check placement after CSS linting** implies CSS validation is not critical enough to block build, but build success is a gate for commit finalization

### Gaps
- **Error message routing:** Where do developers see stylelint errors? Are they printed to console, logged to files, or both? The wrapper script uses `tee` to log but the CSS linting command output is unclear.
- **Fix mode disabled:** Why is `--fix` not used in pre-commit to auto-correct violations? Would auto-fixing be helpful for developer workflow?
- **Failure handling:** When stylelint fails, does Lefthook output actionable guidance on how to fix violations? Example messages missing.
- **Partial commit recovery:** If CSS linting fails mid-commit, can developers restore their changes? Git state after failed pre-commit hook unclear.
- **Performance monitoring:** Are pre-commit hook execution times tracked to detect degradation over time?
- **Developer communication:** Is there documentation for developers explaining the non-blocking pre-commit → blocking CI validation flow?

---

## How to integrate with GitHub Actions?

### Takeaway
ThisOneTimeOnAcidCom integrates token validation with GitHub Actions through the `tests.yml` workflow, which runs CSS/SCSS linting as a required status check that **blocks PR merge** if violations are detected. The workflow runs on every PR and push to main, with a 10-minute timeout, and uses the same stylelint configuration as pre-commit hooks but enforces violations as CI failures.

### Cited Findings
- **Workflow file:** `.github/workflows/tests.yml` defines the `lint-css` job as the first step in test validation — [ThisOneTimeOnAcidCom/.github/workflows/tests.yml, lines 25-49](file://./../../.github/workflows/tests.yml)
- **Trigger conditions:** Workflow runs on `pull_request` (all PRs), `push` to `main` branch, and `workflow_dispatch` (manual trigger) — [ThisOneTimeOnAcidCom/.github/workflows/tests.yml, lines 1-15](file://./../../.github/workflows/tests.yml)
- **Job configuration:** 10-minute timeout, runs on `ubuntu-latest` with read-only permissions — [ThisOneTimeOnAcidCom/.github/workflows/tests.yml, lines 25-30](file://./../../.github/workflows/tests.yml)
- **Linting command:** Runs `npm run lint:css:check` with `continue-on-error: false`, making it a **blocking requirement** for PR merge — [ThisOneTimeOnAcidCom/.github/workflows/tests.yml, lines 47-49](file://./../../.github/workflows/tests.yml)
- **npm run lint:css:check:** Executes `stylelint 'src/**/*.{css,scss}'` without `--fix`, reporting violations without auto-correction — [ThisOneTimeOnAcidCom/package.json, line 34](file://./../../package.json)
- **Status check requirement:** The `lint-css` job is defined before other tests, ensuring CSS validation happens early in the workflow — [ThisOneTimeOnAcidCom/.github/workflows/tests.yml, lines 25-49](file://./../../.github/workflows/tests.yml)

### Inferences
- **Early validation:** By placing CSS linting as the first job, the workflow provides fast feedback before slower tests (unit tests, build validation) run
- **Blocking enforcement:** Setting `continue-on-error: false` and no skip conditions means PR merge is **impossible with CSS violations**, unlike pre-commit hooks
- **GitHub branch protection:** The `lint-css` job status likely feeds into GitHub branch protection rules that prevent merge unless all required checks pass
- **Full project scan:** Unlike pre-commit (staged files only), CI runs linting on entire project, catching violations elsewhere in the codebase
- **No auto-fix in CI:** The use of `lint:css:check` (not `lint:css --fix`) means violations must be manually corrected; developers cannot rely on CI auto-fixes

### Gaps
- **Report format:** Does stylelint output violations in a format that GitHub annotations recognize (file, line, column)? No explicit configuration shown.
- **GitHub status check name:** What is the exact name of the status check that appears on PR? Is it `lint-css` or something else?
- **Annotation examples:** No example output shown of how violations appear as GitHub checks/annotations to developers
- **Failure mode documentation:** When CSS linting fails in CI, what guidance is provided to developers on how to fix violations?
- **Partial failures:** If CSS linting passes but other tests fail, can the PR still be merged? Only CSS linting is mandatory?
- **Performance of CI lint job:** How long does `npm run lint:css:check` take on CI? Is it faster than pre-commit staged file validation?
- **Caching strategy:** Does the CI workflow cache npm dependencies or previous stylelint results to speed up runs?
- **Figma Make integration:** The CLAUDE.md mentions Figma Make and Netlify default to `main` as the base branch; does this bypass CI checks?

---

## What error messages should validators produce?

### Takeaway
ThisOneTimeOnAcidCom's token enforcement rule produces **specific, actionable error messages** that identify the violation category (hardcoded hex color, hardcoded px value, etc.) and the actual value found. Each message includes the property name, violation type, and suggests the correct pattern (token reference). Error messages are designed to help developers understand what went wrong and how to fix it.

### Cited Findings
- **Color violation messages:** Format: `Color value must reference a $color-* token (hardcoded hex color|rgb/rgba|hsl/hsla|named color). Got: <value>` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 28-34](file://./../../scripts/stylelint-token-rules.js)
  - Example: `Color value must reference a $color-* token (hardcoded hex color). Got: #fff0`
- **Spacing violation messages:** Format: `Spacing value must reference a $spacing-* token (hardcoded px|em|rem|%|unit value). Got: <value>` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 45-50](file://./../../scripts/stylelint-token-rules.js)
  - Example: `Spacing value must reference a $spacing-* token (hardcoded px value). Got: 16px`
- **Font size violation messages:** Format: `Font size must reference a $font-size-* token (hardcoded px|em|rem|%|relative size keyword). Got: <value>` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 60-67](file://./../../scripts/stylelint-token-rules.js)
  - Example: `Font size must reference a $font-size-* token (hardcoded px value). Got: 14px`
- **Shadow violation messages:** Format: `Shadow value must reference a $shadow-* token (got: <value>)` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, line 82](file://./../../scripts/stylelint-token-rules.js)
- **Border violation messages:** Format: `Border value must reference a $border-* token (got: <value>)` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, line 98](file://./../../scripts/stylelint-token-rules.js)
- **Z-index violation messages:** Format: `Z-index must reference a $z-index-* token (got: <value>)` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, line 114](file://./../../scripts/stylelint-token-rules.js)
- **Transition violation messages:** Format: `Transition value must reference a $transition-* token (got: <value>)` — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, line 127](file://./../../scripts/stylelint-token-rules.js)

#### **Violation Detection (What type of hardcoded value)**
- Color detection: Identifies hex format (`#fff`), RGB/RGBA (`rgb(...)`), HSL/HSLA (`hsl(...)`), or named color (`red`) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 344-373](file://./../../scripts/stylelint-token-rules.js)
- Spacing detection: Identifies unit type (px, em, rem, %, other) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 375-402](file://./../../scripts/stylelint-token-rules.js)
- Font size detection: Identifies unit type or relative keyword — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 404-431](file://./../../scripts/stylelint-token-rules.js)

#### **Report Location Information**
- **Stylelint standard format:** Reports include file path, line number, column number (from stylelint's `node` object) — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 28-34, 45-50, 60-67, 78-85, 94-101, 110-117, 126-134](file://./../../scripts/stylelint-token-rules.js)
- **Example stylelint output:** `src/styles/component.scss:42:3: Color value must reference a $color-* token (hardcoded hex color). Got: #fff`
- **Audit script reporting:** The `token-audit.js` script categorizes violations and generates JSON/Markdown reports in `exports/` directory, grouping by violation type and file — [ThisOneTimeOnAcidCom/scripts/token-audit.js, lines 42-51, 25](file://./../../scripts/token-audit.js)

#### **Actionable Guidance**
- **Token naming convention:** All messages reference the correct token prefix (`$color-*`, `$spacing-*`, `$font-size-*`, etc.), providing clear guidance — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js, lines 28-134](file://./../../scripts/stylelint-token-rules.js)
- **Allowed keywords:** No explicit mention of allowed keywords in error messages (e.g., `inherit`, `auto`), which could confuse developers who don't know what alternatives are valid
- **Violation category:** Messages identify the category of violation (e.g., "hardcoded hex color" vs. "hardcoded named color"), helping developers understand the type of mistake

### Inferences
- **Error message design prioritizes clarity:** Each message includes (1) what's wrong (token reference required), (2) what the correct pattern is (token prefix), (3) what was found (actual value)
- **Violation type detection enhances debugging:** By distinguishing between hex/RGB/HSL/named colors, developers quickly understand what format they used and what to fix
- **Standard stylelint location format:** Leveraging stylelint's built-in line/column reporting means developers can click errors in IDE terminals to jump to the violation
- **Missing remediation hints:** Error messages don't mention available tokens or how to find the right token to use (e.g., "use a $color-* token such as $color-primary")

### Gaps
- **Token suggestion missing:** When a developer uses `color: #ff0000`, should the error suggest `$color-red` or `$color-primary`? No suggestions provided.
- **Example of correct usage:** Error messages don't show what a correct value looks like (e.g., `color: $color-primary`).
- **Link to documentation:** No reference to documentation (e.g., `See guidelines/N001-design-token-reference.md`) in error messages.
- **Allowed keywords not listed:** Messages don't explain that `inherit`, `auto`, `0`, etc. are allowed; developers might not know.
- **Multiple violations per file:** When a file has 10 violations, how are they presented? All at once or one at a time? Formatting unclear.
- **Violation severity:** Are all violations treated as equal priority, or are some more critical (e.g., colors more important than z-index)?
- **Suggested token search:** Should the error message help developers find the right token (e.g., "search for $color-* tokens in src/styles/_tokens.scss")?

---

## How to handle CSS Module scoping vs. global CSS variables?

### Takeaway
ThisOneTimeOnAcidCom's current token validation strategy **does not explicitly address CSS Modules**. The `.stylelintrc.json` config excludes `src/**/*.module.css` files from linting, and component-scoped styles (`src/components/**/*.scss`) are also excluded, suggesting a deliberate exemption. However, the rationale and enforcement strategy for CSS Modules vs. global CSS is undocumented, leaving unclear whether module-scoped styles should use tokens differently or not at all.

### Cited Findings
- **CSS Module exclusion:** The `token-audit.js` script explicitly ignores `src/**/*.module.css` files from token audit — [ThisOneTimeOnAcidCom/scripts/token-audit.js, lines 31-36](file://./../../scripts/token-audit.js)
- **Component-scoped style exclusion:** Both `.stylelintrc.json` and `token-audit.js` exclude `src/components/**/*.{css,scss}` from token linting — [ThisOneTimeOnAcidCom/.stylelintrc.json, lines 31-32](file://./../../.stylelintrc.json); [ThisOneTimeOnAcidCom/scripts/token-audit.js, lines 31-36](file://./../../scripts/token-audit.js)
- **Page-scoped style exclusion:** Files in `src/pages/**/*.{css,scss}` are excluded from token linting — [ThisOneTimeOnAcidCom/.stylelintrc.json, lines 30](file://./../../.stylelintrc.json)
- **App-scoped style exclusion:** Files in `src/app/**/*.{css,scss}` are excluded from token audit — [ThisOneTimeOnAcidCom/scripts/token-audit.js, line 36](file://./../../scripts/token-audit.js)
- **No CSS Module-specific rules:** The token enforcement plugin does not differentiate between global CSS and CSS Module syntax (e.g., `:local()`, `:global()` scopes); no special handling documented — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js](file://./../../scripts/stylelint-token-rules.js)
- **Emotion styled-components in use:** Project dependencies include `@emotion/styled` and `@emotion/react`, which handle CSS scoping at the component level but are not validated by stylelint — [ThisOneTimeOnAcidCom/package.json, lines 42-43](file://./../../package.json)

### Inferences
- **Path-based exemption suggests intentional policy:** Files in `src/components/`, `src/pages/`, `src/app/`, and `.module.css` are systematically excluded, implying they are either:
  1. Intentionally exempt from token enforcement (allowed to use hardcoded values), OR
  2. Not yet migrated to use tokens (deferred work)
- **Global CSS is validation target:** Only files at the top level of `src/` (e.g., `src/styles/`, `src/theme/`) are validated, suggesting the team focused on global design system compliance first
- **Component style autonomy:** Excluding component-scoped styles may reflect a design philosophy that component authors have more flexibility in styling vs. global theme adherence
- **No CSS Module enforcement:** The absence of module-specific rules suggests CSS Modules are either not widely used or exempt from token compliance

### Gaps
- **Rationale for component exemption undocumented:** Why are component styles exempt? Should they eventually be validated? No decision documented in CLAUDE.md or specs.
- **CSS Module strategy missing:** How should developers use tokens in CSS Modules? Should `color: $color-primary` work in `.module.scss`, or only in global CSS?
- **`:global()` scope handling:** If a component uses `:global()` to target global styles, should those require tokens? How is the boundary between module and global scope validated?
- **Emotion styled-components validation:** How should developers reference tokens in Emotion `styled(Component)\`color: $color-primary;\`` syntax? No validation exists.
- **Inheritance across scopes:** If a global CSS rule sets `color: $color-primary` and a component inherits it via `color: inherit`, should that be validated?
- **Third-party component styles:** When importing styles from npm packages (e.g., Radix UI, shadcn/ui), those hardcoded values cannot be validated; should the imported CSS be excluded?
- **Tailwind class validation:** If the project migrates to Tailwind CSS (mentioned as dependency), should `className="text-blue-500"` be validated against tokens, or is Tailwind outside token enforcement scope?

---

## Should validation be TypeScript-first (strict type safety) or JSON schema + runtime?

### Takeaway
ThisOneTimeOnAcidCom currently uses **runtime CSS/SCSS validation via stylelint**, not TypeScript-first type safety or JSON schema enforcement. Token definitions are not type-checked; they exist as SCSS variables (`$color-primary`, `$spacing-md`, etc.) without static type validation. The project has not implemented TypeScript-based token validation (e.g., typed token constants) or JSON schema validation for token definitions, leaving this architectural choice undecided.

### Cited Findings

#### **Current Runtime-Based Approach (CSS/SCSS)**
- **Token definitions as SCSS variables:** Tokens are defined in `src/styles/_design-tokens.scss` or similar files, not in TypeScript/JSON — [CLAUDE.md references token naming in Spec 010](file://./../../CLAUDE.md)
- **Runtime validation via stylelint:** Token enforcement happens at CSS build/lint time, not at TypeScript compile time — [ThisOneTimeOnAcidCom/scripts/stylelint-token-rules.js](file://./../../scripts/stylelint-token-rules.js)
- **No static token type definitions:** TypeScript does not check if a referenced token is valid (e.g., `color: $color-nonexistent;` would only be caught by stylelint, not TypeScript)
- **Audit script for compliance reporting:** The `token-audit.js` script uses runtime pattern matching (regex) to detect violations, not static analysis — [ThisOneTimeOnAcidCom/scripts/token-audit.js](file://./../../scripts/token-audit.js)

#### **TypeScript Setup (Exists but Not Used for Tokens)**
- **TypeScript v7.0.2 installed:** Project has TypeScript but no token type definitions — [ThisOneTimeOnAcidCom/package.json, line 133](file://./../../package.json)
- **No `tokens.ts` or type definitions:** No static token type file (e.g., `src/theme/tokens.ts` with typed exports) found — [Research gap]
- **Component types with Emotion:** Components use `@emotion/styled` with TypeScript support, but no token type checking in CSS strings — [ThisOneTimeOnAcidCom/package.json, lines 42-43](file://./../../package.json)

#### **JSON Schema (Not Used)**
- **No token schema validation:** No `tokens.schema.json` or similar to validate token definitions — [Research gap]
- **No design token configuration files:** No `design-tokens.json`, `tokens.config.json`, or similar — [Research gap]
- **No token metadata:** Tokens lack machine-readable metadata (e.g., category, usage, deprecation status) — [Research gap]

#### **Industry Comparison**
- **Tailwind CSS (comparable project):** Uses TypeScript-based config (`tailwind.config.ts`) with type safety, but ThisOneTimeOnAcidCom uses SCSS variables — [Not in this project, research inference]
- **Style Dictionary (industry standard):** Provides JSON schema validation for design tokens, but not adopted here — [Not in this project, research inference]
- **shadcn/ui (similar pattern):** Uses CSS variables in `src/styles/default-shadcn-theme.css` with no type checking — [ThisOneTimeOnAcidCom/src/styles/default-shadcn-theme.css reference in guidelines]

### Inferences
- **Runtime-first approach simplifies adoption:** Validating at build time (stylelint) is easier to implement than setting up TypeScript type definitions and compile-time checking
- **SCSS variable choice reflects team tooling:** The project already uses SCSS; adding TypeScript token definitions would introduce dual token sources (TS + SCSS)
- **No type safety for token references:** Developers cannot rely on IDE autocomplete or TypeScript errors to catch token mistakes; they depend on stylelint linting
- **Audit script as compromise:** The `token-audit.js` script provides compliance reporting without strict type safety, acknowledging the gap
- **Component-level type safety not enforced:** Emotion `styled(Component)` could type-check CSS strings against token types, but isn't configured to do so

### Gaps
- **TypeScript token type definitions:** Should there be a TypeScript-first token system (e.g., `const tokens = { colors: { primary: '#123' } }`) with auto-generated SCSS variables? Undecided.
- **Type-safe token references in components:** How should component developers reference tokens with type safety? No guidance on `const color: keyof typeof tokens.colors` patterns.
- **JSON schema for token definitions:** Should token definitions (if centralized in JSON) have a schema for validation? No schema provided.
- **IDE autocomplete for tokens:** Could SCSS variable definitions enable IDE autocomplete for `$color-` tokens? No documentation on IDE support.
- **Token documentation generation:** Could TypeScript type definitions auto-generate token documentation? No approach documented.
- **Validation at dev server startup:** Should the dev server fail to start if token definitions are invalid? Currently no early validation.
- **Runtime type checking for JS token objects:** If component styles use JS token objects (e.g., `const Box = styled.div\`color: ${colors.primary}\`), should those be validated?

---

## Recommended Validation Architecture (Synthesis)

### Core Validation Stack
Based on the above research, the recommended architecture for comprehensive token validation should include:

1. **CSS/SCSS Layer (In Place, Mature):**
   - Stylelint with custom `token/enforce-tokens` plugin
   - Seven enforcement categories: colors, spacing, font sizes, shadows, borders, z-index, transitions
   - Pre-commit linting (staged files, non-blocking)
   - GitHub Actions CI enforcement (all files, blocking PR merge)
   - Audit script for periodic compliance scanning

2. **TypeScript/JavaScript Layer (Gap, Not Implemented):**
   - ESLint plugin to validate hardcoded values in Emotion styled components
   - Typed token constants (e.g., `const tokens = { colors: { primary: '#123' } }`) with TypeScript inference
   - IDE autocomplete and type checking for token references
   - Runtime validation in component props

3. **Token Definition Layer (Gap, Not Implemented):**
   - JSON schema for token definitions (if centralized)
   - Automated generation of SCSS variables and TypeScript types from source
   - Token validation at dev server startup

4. **Exception Handling (Gap, Needs Documentation):**
   - Documented `stylelint-disable-line` comments for per-violation exceptions
   - Exception approval process (code review, documentation requirement)
   - Future decorative color handling (neon glows, out-of-system colors)

5. **Performance Monitoring (Gap, Not Implemented):**
   - Benchmarking of stylelint execution time on current 105+ CSS files
   - Performance targets for pre-commit (<10 seconds), CI (<30 seconds)
   - Incremental validation caching based on file hashes

6. **Error Messaging (Partial):**
   - Current messages identify violation type (hardcoded hex, px value, etc.)
   - Gaps: missing token suggestions, example corrections, documentation links
   - Opportunity: auto-suggest `$color-primary` based on value similarity

---

## Sources & References

All findings are sourced from the ThisOneTimeOnAcidCom repository:
- Configuration: `.stylelintrc.json`, `lefthook.yml`, `.github/workflows/tests.yml`
- Code: `scripts/stylelint-token-rules.js`, `scripts/token-audit.js`, `scripts/hooks/*.sh`
- Documentation: `CLAUDE.md`, `.github/specs/010-css-token-modernization/`, `guidelines/`
- Dependencies: `package.json`

Gaps represent areas where research could not find documentation or implementation in the current codebase.
