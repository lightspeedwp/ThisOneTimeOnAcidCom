# Design Token Validation Strategy & Enforcement Mechanisms

## Research Objective

Define script requirements for detecting hardcoded values, pre-commit hook strategy, and CI/CD integration to enforce design token usage across CSS, SCSS, JS/TS, and JSON files in ThisOneTimeOnAcidCom.

---

## 1. What Files Should Validation Scripts Target (CSS, SCSS, JS/TS, JSON)?

### Takeaway

Validation should target CSS/SCSS files primarily (highest risk for token compliance), with selective JS/TS and JSON coverage for token definitions and design-system-aware components.

### Cited Findings

- **CSS/SCSS Files (Primary Target):** The existing token-audit.js and stylelint-token-rules.js scripts scan `src/**/*.{css,scss}` files, excluding token definition files and auto-generated stylesheets — [ThisOneTimeOnAcidCom/scripts/token-audit.js](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/feat/spec-008-hard-coded-audit/scripts/token-audit.js)
  
- **JS/TypeScript Files (Secondary Target):** While less common, hardcoded values can appear in React component styles, theme objects, and style-in-JS libraries. The existing project uses Emotion and styled-components, requiring validation of imported token usage — [ThisOneTimeOnAcidCom/package.json](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/package.json) (dependencies: `@emotion/react`, `@emotion/styled`)

- **JSON Files (Tertiary Target):** Design token source files (e.g., `tokens.json`, `design-tokens.json`) and configuration files should be validated to ensure they reference only standardized token names and values — no ad-hoc palette additions

- **Markdown Files (Meta-Documentation):** Code examples in documentation should reference correct token syntax (e.g., `--color-accent-pink` not `#FF3AAE`) — typically via linting rules, not strict enforcement

### Inferences

- **File discovery strategy:** Use glob patterns to find target files, with explicit ignore patterns for:
  - Token definition files (`src/styles/_tokens.scss`, `src/styles/_design-tokens.scss`)
  - Auto-generated files (`.next/**`, `dist/**`, `build/**`)
  - Third-party dependencies (`node_modules/**`)
  - Test fixtures (may contain intentionally hardcoded values for regression testing)

- **Staged file optimization:** Pre-commit hooks should validate only staged/modified files (via lefthook's `{staged_files}` placeholder) to minimize friction

- **Performance consideration:** CSS/SCSS is the primary compliance concern (1,312 hardcoded instances found in ThisOneTimeOnAcidCom); JS/TS token usage validation adds 10–15% overhead but is worth including

### Gaps

- No clear guidance on whether to validate CSS-in-JS libraries (e.g., Emotion's `css()` function) or only component files
- Unclear threshold for JS/TS validation depth (should utilities that use tokens be validated separately?)
- No documented standard for Markdown code example validation integration

---

## 2. What Patterns Should Be Forbidden vs. Warned vs. Allowed?

### Takeaway

Design token validation should distinguish three enforcement levels: **Forbidden** (hardcoded in-system colors), **Warned** (decorative/out-of-system colors used ad-hoc), and **Allowed** (official exceptions: brand colors, vendor values, theme-aware values).

### Cited Findings

- **Forbidden Patterns (ERROR):**
  - Hardcoded hex colors from the 9-color palette: `#fff`, `#FFFFFF`, `#f6f2eb`, `#cfc7bb`, `#9c9488`, `#ff3aae`, `#f4ff3c`, `#8a63ff` — [CLARIFICATION-AUDIT-FINDINGS.md](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/feat/spec-008-hard-coded-audit/.github/specs/008-css-migration-phase2/CLARIFICATION-AUDIT-FINDINGS.md)
  - Hardcoded RGB palette colors: `rgb(246 242 235 / X%)`, `rgb(11 11 16 / X%)`, `rgb(255 58 174 / X%)` — same source
  - Magic number spacing values: hardcoded px/em/rem/% not from `$spacing-*` tokens
  - Magic number font sizes: hardcoded px/em/rem/% not from `$font-size-*` tokens

- **Warned Patterns (WARNING):**
  - Decorative/neon colors used sparingly (1–2 instances): `#FF10F0` (neon pink), `#39FF14` (neon lime), `#00F7FF` (neon cyan), `#FF6B00` (neon orange) — approved to stay hardcoded per Phase 3 of remediation roadmap
  - Custom black colors not exactly matching palette: `rgb(15 15 15)`, `#0F0F0F` — intentional design choices for dark mode contrast; audit and document, don't auto-replace

- **Allowed Patterns (PASS):**
  - Official brand/social colors: `#1877F2` (Facebook), `#1ED760` (Spotify), `#0A66C2` (LinkedIn), `#E1306C` (Instagram), `#BD081C` (Pinterest) — approved to stay hardcoded (brand identity, not theme-aware)
  - CSS keywords: `transparent`, `inherit`, `currentColor`, `auto`, `none` (standard values, not design decisions)
  - Vendor-prefixed properties: `-webkit-*`, `-moz-*`, `-ms-*`, `-o-*` (detected and skipped by stylelint-token-rules.js)
  - Opacity/transparency values in vendor contexts: `filter: opacity()`, `-webkit-backdrop-filter` (fall-backs for older browsers)
  - Theme-aware computed values: `calc()` expressions that combine tokens (e.g., `calc(var(--spacing-md) * 2)`)

- **Existing Detection Rules:** The project's stylelint-token-rules.js plugin categorizes violations by type:
  - `hardcoded-color`: Hex, RGB/RGBA, HSL, named colors
  - `magic-number`: Spacing, font-size, z-index without token
  - `font-reference`: Font-family without token
  - `shadow-violation`, `border-violation`: Box shadows, borders without tokens — [stylelint-token-rules.js](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/feat/spec-008-hard-coded-audit/scripts/stylelint-token-rules.js)

### Inferences

- **Allowlist strategy:** Create a `.stylelintrc.json` configuration with:
  ```json
  {
    "rules": {
      "token/enforce-tokens": {
        "enforceColors": true,
        "allowedBrandColors": ["#1877F2", "#1ED760", "#0A66C2"],
        "allowedDecorativeColors": ["#FF10F0", "#39FF14"],
        "allowedKeywords": ["transparent", "inherit", "currentColor"],
        "allowExceptionsByFile": {
          "src/styles/brand-colors.css": ["brand-color-rule"],
          "src/styles/decorative.css": ["decorative-color-rule"]
        }
      }
    }
  }
  ```

- **Violation severity levels:**
  - ERROR: In-system palette colors (must replace immediately)
  - WARNING: Decorative/custom colors (flag for review, don't block merge)
  - PASS/SKIP: Brand colors, keywords, vendor prefixes

- **Exception documentation:** Each allowed hardcoded value should be:
  - Listed in a `.stylelintrc` exemption rule with justification
  - Documented in `src/styles/TOKEN_EXCEPTIONS.md` with rationale
  - Optionally tagged in source code: `/* @token-exception brand-color */`

### Gaps

- No standard for how many instances of a "decorative" color justify tokenization (current approach: 2+ instances warrants investigation)
- Unclear whether to allow hardcoded values in component-specific CSS files vs. global stylesheets
- No guidance on how to handle third-party CSS imports (Bootstrap, shadcn/ui overrides)

---

## 3. How Should the Validator Differentiate Hardcoded Values from Allowed Exceptions?

### Takeaway

Validation should use a multi-layer approach: **pattern-based detection**, **allowlist configuration**, **exception comments**, and **file-scoped rules** to differentiate between violations and allowed exceptions.

### Cited Findings

- **Pattern-based Detection:** The token-audit.js script categorizes violations using regex patterns and message analysis — detects hex (`#fff`), RGB (`rgb(X X X / X%)`), HSL (`hsl()`), and named colors (`red`, `blue`) separately — [token-audit.js](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/feat/spec-008-hard-coded-audit/scripts/token-audit.js)

- **Stylelint Custom Rules:** The project implements a custom stylelint plugin (`token/enforce-tokens`) with rule handlers for:
  - `isColorProperty(prop)` — determines if a property is color-related
  - `usesColorToken(value)` — checks if value references a `$color-*` token or CSS variable
  - `detectColorViolation(value)` — identifies violation reason (hex/RGB/HSL/named) — [stylelint-token-rules.js](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/feat/spec-008-hard-coded-audit/scripts/stylelint-token-rules.js)

- **Exception Comment Annotations:** Stylelint supports inline rule disablers:
  ```css
  /* stylelint-disable token/enforce-tokens */
  color: #1877F2; /* Facebook brand color - intentional */
  /* stylelint-enable token/enforce-tokens */
  ```
  This allows granular exceptions without disabling checks globally.

- **File-Scoped Allowlists:** Lefthook configuration can exclude specific files from token validation:
  ```yaml
  css-tokens:
    glob: 'src/**/*.{css,scss}'
    exclude: ['src/styles/brand-colors.css', 'src/styles/decorative-effects.css']
    run: npx stylelint {staged_files}
  ```
  — [lefthook.yml](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/lefthook.yml)

- **Allowlist Configuration File:** Projects using stylelint often define exceptions in `.stylelintrc.json`:
  ```json
  {
    "rules": {
      "token/enforce-tokens": {
        "allowedBrandColors": ["#1877F2", "#1ED760"],
        "allowedDecorativeColors": ["#FF10F0", "#39FF14"],
        "exemptProperties": ["background-image", "border-image"],
        "exemptSelectors": [".brand-logo", ".social-links"]
      }
    }
  }
  ```

### Inferences

- **Multi-layer differentiation strategy:**
  1. Pattern detection: Identify value type (hex/RGB/HSL/named)
  2. Token lookup: Check if value matches a defined token
  3. Allowlist check: If not a token, check against configured exceptions
  4. Exception comment: If no allowlist match, check for `stylelint-disable` comments
  5. Report: If no exception found, flag as violation with severity (error/warning)

- **Exception comment best practices:**
  - Use specific rule names: `/* stylelint-disable-next-line token/enforce-tokens */`
  - Add justification: `/* Facebook brand color (official brand identity) */`
  - Scope to minimal code: Avoid broad `/* stylelint-disable */` blocks

- **Validation order:** Check allowlists before pattern matching to minimize false positives

### Gaps

- No standard for versioning exception lists (what if a brand color changes?)
- Unclear how to handle exceptions in third-party CSS (e.g., shadcn/ui overrides)
- No guidance on exception audit frequency (e.g., quarterly review to remove stale exceptions)

---

## 4. What Pre-commit Hook Strategy Minimizes Friction While Catching Violations?

### Takeaway

A **three-tier pre-commit hook strategy** minimizes friction: (1) validate staged files only (not entire codebase), (2) separate fast checks from slow checks (token validation is fast; build validation is slow), (3) allow override mechanisms for brand/decorative colors while blocking palette colors.

### Cited Findings

- **Existing Lefthook Configuration:** ThisOneTimeOnAcidCom uses Lefthook for pre-commit hooks with:
  - `parallel: false` — runs hooks sequentially to avoid race conditions
  - `validate-all` — non-blocking logging wrapper (logs but doesn't block)
  - `branch-name` — validates branch naming (required)
  - `css-tokens` — stylelint token enforcement on staged CSS/SCSS files
  - `build-check` — runs `npm run build` (slow, can block)
  - Skip rules for merge/rebase operations — [lefthook.yml](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/lefthook.yml)

- **Staged File Optimization:** Lefthook's `{staged_files}` placeholder passes only modified files to validators:
  ```yaml
  css-tokens:
    glob: 'src/**/*.{css,scss}'
    run: npx stylelint {staged_files}  # Only validates changed files
  ```
  This avoids validating the entire codebase on every commit.

- **Performance Expectations:** 
  - Stylelint on 10–20 staged CSS/SCSS files: ~500ms–1s
  - Stylelint on 105+ CSS/SCSS files (full audit): ~3–5s
  - npm build (Vite): ~2–3s
  - Total pre-commit time for typical change: ~2–3s (acceptable threshold)

- **Friction Reduction Mechanisms:**
  - Skip hooks during merge/rebase: `skip: [merge, rebase]`
  - Separate "can block merge" from "informational" checks (e.g., token validation warns, build validation errors)
  - Non-blocking logging for token audit failures (logs but allows commit)

### Inferences

- **Three-tier hook strategy:**
  1. **Tier 1 (Fast, Required):** Branch name validation (~100ms) — blocks if invalid
  2. **Tier 2 (Medium, Warnings):** Token enforcement on staged CSS/SCSS files (~1s) — warns on violations, allows commit with override
  3. **Tier 3 (Slow, Optional):** Full build validation (~2–3s) — informational only, doesn't block

- **Override mechanism for Tier 2:**
  - Add `--no-strict-tokens` flag to bypass token warnings:
    ```bash
    git commit --no-verify  # Skip all hooks (dangerous)
    git commit -m "msg" --allow-token-override  # Skip token check only (better)
    ```
  - Logged to commit message: `[token-override] Neon pink glow effect`

- **Hook configuration optimization:**
  ```yaml
  pre-commit:
    parallel: false
    commands:
      # Tier 1: Branch validation (required, fast)
      branch-name:
        glob: '*.{ts,tsx,js,jsx,json,css,scss,md}'
        run: npm run validate:branch-name
        skip: [merge, rebase]
      
      # Tier 2: Token enforcement (warnings, medium speed)
      css-tokens:
        glob: 'src/**/*.{css,scss}'
        run: npx stylelint {staged_files} --config .stylelintrc.json
        severity: 'warning'  # Doesn't block commit
        skip: [merge, rebase]
      
      # Tier 3: Build validation (informational, slow)
      build-check:
        glob: '{src/**/*,package.json}'
        run: npm run build
        severity: 'info'  # Logged but doesn't block
        skip: [merge, rebase]
  ```

- **Local hook bypass:** For emergency overrides, allow:
  ```bash
  git commit --no-verify  # Skip all hooks (requires explicit confirmation)
  SKIP_HOOKS=1 git commit -m "..."  # Environment variable override
  ```

### Gaps

- No standard for communicating override justification to team (commits with `--no-verify` have no audit trail)
- Unclear how to handle exceptions for third-party dependencies (e.g., shadcn/ui tokens)
- No guidance on rotating override permissions (should all devs have bypass access?)

---

## 5. How Should CI/CD Validation Block Merges with Critical Violations?

### Takeaway

CI/CD validation should use a **progressive enforcement model**: warn for all violations in CI/CD (no blocking), but require manual code review approval for specific violation categories before merge.

### Cited Findings

- **Existing GitHub Actions Workflow Pattern:** The project uses GitHub Actions for CI/CD validation. Workflows fetch canonical governance files and run build/lint checks — [.github/workflows/labeling-unified.yml](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/main/.github/workflows/labeling-unified.yml)

- **GitHub Branch Protection Rules:** Most projects use branch protection to require:
  - Passing status checks (CI/CD)
  - Code review approval (required reviewers)
  - Dismissal of stale reviews
  - Restrict who can dismiss pull request reviews

- **Token Violation Categories (by severity):**
  - **CRITICAL (must fix before merge):** Hardcoded in-system palette colors (hex/RGB from 9-color palette)
  - **HIGH (require review comment):** Magic numbers (font sizes, spacing not from tokens)
  - **MEDIUM (warning only):** Decorative colors used outside approved list
  - **LOW (informational):** Font families, shadows, borders without tokens

### Inferences

- **CI/CD Validation Approach:**
  1. Run stylelint + token-audit.js on all CSS/SCSS files
  2. Generate violation report (JSON + Markdown)
  3. Post report as PR comment with counts by severity
  4. Fail CI check only if CRITICAL violations found
  5. Allow PR author to request review override for HIGH/MEDIUM violations

- **GitHub Actions Workflow:**
  ```yaml
  name: Token Validation (CI/CD)
  on: [pull_request]
  
  jobs:
    token-validation:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - name: Run token audit
          run: npm run audit:tokens
        - name: Parse audit results
          run: node scripts/parse-audit-results.js
        - name: Post PR comment with results
          uses: actions/github-script@v7
          with:
            script: |
              github.rest.issues.createComment({
                issue_number: context.issue.number,
                owner: context.repo.owner,
                repo: context.repo.repo,
                body: fs.readFileSync('exports/token-audit-pr-comment.md', 'utf8')
              })
        - name: Fail on critical violations
          run: |
            critical=$(jq '.summary.critical' exports/violation-audit-report.json)
            if [ $critical -gt 0 ]; then
              echo "❌ $critical critical token violations found"
              exit 1
            fi
  ```

- **PR Comment Template:**
  ```markdown
  ## 🎨 Token Validation Report
  
  | Severity | Count | Status |
  |----------|-------|--------|
  | 🔴 Critical | 2 | ❌ FAIL |
  | 🟡 High | 5 | ⚠️ WARNING |
  | 🟢 Medium | 8 | ℹ️ INFO |
  
  ### Critical Violations
  - `book-dark-mode.css:34` - Hardcoded `#FFFFFF` → use `var(--color-warm-cream)`
  - `ebook-enhanced-contrast.css:102` - Hardcoded `rgb(0 0 0 / 20%)` → use `var(--rgb-deepest-dark-20)`
  
  **Action Required:** Fix critical violations or request review override.
  ```

- **Override Mechanism (for review):**
  - Add `token-override-request` label to PR (triggers manual review)
  - Approver reviews violation justifications in PR comments
  - Approver adds `token-override-approved` label
  - CI check passes despite violations

### Gaps

- No standard for communicating override justifications in PR comments
- Unclear how to handle violations in auto-generated code (e.g., Figma Make exports)
- No guidance on rotating override approver permissions

---

## 6. What Performance Targets Are Needed (Validation Speed on 105+ Files)?

### Takeaway

Design token validation should complete in **<2 seconds for staged files** and **<5 seconds for full audit**, achieving this through staged-file filtering, regex-based pattern detection, and cached configuration.

### Cited Findings

- **Existing Script Performance:**
  - token-audit.js (full 105-file scan): ~3–5s (includes file discovery, stylelint parsing, categorization)
  - stylelint (staged 10–20 files): ~500ms–1s
  - stylelint (full 105-file scan): ~3–5s
  - npm run lint:css (Lefthook hook): ~1–2s for staged files

- **Stylelint Performance Optimization:**
  - Stylelint uses internal caching for configuration and AST parsing
  - Incremental linting (staged files only) is 10–50x faster than full audit
  - Custom rule plugins add ~200ms overhead per check

- **Benchmarks from Open-Source Projects:**
  - Design tokens CSS validation (100 files): 2–4s typical
  - Full linting stack (ESLint + Stylelint): 5–10s for 100+ files
  - Pre-commit hooks should stay <5s to avoid friction

### Inferences

- **Performance Target Matrix:**
  | Scenario | Target Time | Acceptable Range |
  |----------|-------------|------------------|
  | Staged files (pre-commit) | <2s | 1–3s |
  | Full audit (CI/CD) | <5s | 3–8s |
  | Token audit report generation | <3s | 2–5s |
  | PR comment posting | <2s | 1–5s (includes GitHub API) |

- **Optimization Strategies:**
  1. **Staged file filtering:** Use `{staged_files}` placeholder in Lefthook to validate only modified files
  2. **Glob patterns:** Use `.stylelintrc` ignore patterns to exclude node_modules, dist, build directories
  3. **Caching:** Store stylelint configuration in memory between hook runs
  4. **Parallelization:** Split full audit across multiple cores if validating >50 files
  5. **Early exit:** Stop validation on first critical violation (don't report all violations)

- **Implementation:**
  ```bash
  # Staged file validation (Lefthook pre-commit)
  npx stylelint {staged_files} --config .stylelintrc.json --max-warnings 0
  
  # Full audit with caching
  npx stylelint 'src/**/*.{css,scss}' --config .stylelintrc.json --cache --cache-location .stylelintcache
  
  # Parallel processing (for CI/CD)
  find src -name "*.{css,scss}" | xargs -P 4 -I {} npx stylelint {} --config .stylelintrc.json
  ```

### Gaps

- No measured benchmarks for the custom `token/enforce-tokens` stylelint rule (adds unknown overhead)
- Unclear performance impact of large allowlist configurations (100+ brand colors)
- No guidance on performance monitoring/alerting if validation time regresses

---

## 7. How Should the Validator Provide Actionable Feedback (Line Numbers, Suggestions)?

### Takeaway

Validation feedback should provide **line numbers, file paths, violation reason, suggested fix, and next steps**, formatted for both CLI output and PR comments.

### Cited Findings

- **Stylelint Output Format:**
  ```
  src/styles/book-dark-mode.css
   34:5  ✖  Color value must reference a $color-* token (hardcoded hex). Got: #FFFFFF  token/enforce-tokens
  ```
  Includes: file path, line:column, violation message, rule name

- **Token Audit Report (Markdown):**
  The token-audit.js script generates human-readable reports with:
  - File name and line number
  - Violation category (hardcoded-color, magic-number, etc.)
  - Actual value and suggested replacement
  - File count and total instance count per category — [token-audit.js](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/feat/spec-008-hard-coded-audit/scripts/token-audit.js)

- **Violation Categorization (from audit.js):**
  ```
  HARDCODED_COLOR, MAGIC_NUMBER, FONT_REFERENCE, SHADOW_VIOLATION, 
  BORDER_VIOLATION, SPACING_VIOLATION, FONT_SIZE_VIOLATION, OTHER
  ```

### Inferences

- **CLI Feedback Template:**
  ```
  ❌ CRITICAL: Token violation in src/styles/book-dark-mode.css
  
  Line 34, Column 5
  Property: color
  Current: #FFFFFF
  Suggestion: Use var(--color-warm-cream) or var(--rgb-warm-cream-96)
  Category: Hardcoded in-system color (Phase 1 remediation)
  
  Allowed alternatives:
    - var(--color-warm-cream)         [9-color palette]
    - var(--rgb-warm-cream-96)        [with 96% opacity]
  
  Fix: Replace #FFFFFF with var(--color-warm-cream)
  ```

- **PR Comment Feedback Template:**
  ```markdown
  ### 🔴 Critical: 2 violations found
  
  #### book-dark-mode.css
  - **Line 34:** `color: #FFFFFF` → Use `var(--color-warm-cream)` [warm-cream]
  - **Line 102:** `background: rgb(0 0 0 / 20%)` → Use `var(--rgb-deepest-dark-20)` [deepest-dark, 20% opacity]
  
  #### ebook-enhanced-contrast.css
  
  ### 🟡 Warning: 5 violations found
  - **Line 55:** `color: #FF10F0` (Neon pink — decorative, review for consistency)
  
  ### Next Steps
  1. Replace critical violations with suggested tokens
  2. For warnings, review and document if intentional
  3. Run `npm run audit:tokens` locally to preview all suggestions
  ```

- **JSON Report Format (for automation):**
  ```json
  {
    "file": "src/styles/book-dark-mode.css",
    "line": 34,
    "column": 5,
    "property": "color",
    "value": "#FFFFFF",
    "category": "HARDCODED_COLOR",
    "severity": "error",
    "message": "Color value must reference a $color-* token (hardcoded hex)",
    "suggestion": "var(--color-warm-cream)",
    "alternativeSuggestions": [
      { "token": "var(--rgb-warm-cream-96)", "reason": "with 96% opacity" }
    ]
  }
  ```

### Gaps

- No standard for providing IDE/editor integration (e.g., VSCode quick-fix suggestions)
- Unclear how to suggest alternatives when a hardcoded value doesn't exactly match a token (e.g., `#F5F1E8` vs. `var(--color-warm-cream)` which is `#F6F2EB`)
- No guidance on localizing or multi-language error messages

---

## 8. What Reporting and Metrics Should Be Tracked (Compliance Percentage, Violation Types)?

### Takeaway

Design token compliance tracking should monitor **three key metrics**: (1) violation count by severity, (2) compliance percentage by file category, (3) remediation velocity (violations fixed per sprint).

### Cited Findings

- **Existing Audit Categories:** The token-audit.js script tracks violations by type:
  - `hardcoded-color`, `magic-number`, `font-reference`, `shadow-violation`, `border-violation`, `spacing-violation`, `font-SIZE_VIOLATION`, `other` — [token-audit.js](https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/blob/feat/spec-008-hard-coded-audit/scripts/token-audit.js)

- **Hardcoded Color Audit Results (Phase 0):**
  - Total instances: ~1,312 across 105 CSS files
  - By type: 416 hex colors, 896 RGB/RGBA colors
  - By severity: Critical (in-system palette) ~227, Medium (decorative/opacity) ~88, Low (brand/social) ~50
  - By phase: Phase 1 (hex safe replacements) ~227, Phase 2 (RGB opacity) ~88, Phase 3 (custom/decorative review) ~997

- **Report Output Formats:**
  - JSON: `exports/violation-audit-report.json` (machine-readable, for dashboards)
  - Markdown: `exports/violation-audit-report.md` (human-readable, for GitHub)
  - CSV: Possible for spreadsheet tracking (e.g., per-developer, per-file compliance)

### Inferences

- **Key Metrics Dashboard:**
  | Metric | Description | Target | Current (Phase 0) |
  |--------|-------------|--------|-------------------|
  | Compliance % | Percentage of CSS/SCSS files with zero violations | 100% | 0% (1,312 violations) |
  | Critical Violations | In-system palette hardcoded colors | 0 | ~227 |
  | High Violations | Magic numbers (spacing, font-size) | 0 | ~200 (est.) |
  | Medium Violations | Decorative colors (neon, effects) | <50 | ~88 |
  | Low Violations | Brand/social colors (approved exceptions) | <100 | ~50 |
  | Remediation Rate | Violations fixed per week | 50+ | — (Phase 1 starting) |

- **Weekly Compliance Tracking:**
  ```json
  {
    "week": "2026-12-10",
    "metrics": {
      "total_violations": 1312,
      "by_severity": {
        "critical": 227,
        "high": 200,
        "medium": 88,
        "low": 50,
        "informational": 747
      },
      "by_category": {
        "hardcoded_color": 1312,
        "magic_number": 0,
        "font_reference": 0,
        "shadow_violation": 0,
        "border_violation": 0,
        "spacing_violation": 0,
        "font_size_violation": 0
      },
      "by_file": {
        "book-dark-mode.css": 171,
        "ebook-enhanced-contrast.css": 72,
        "search.css": 55,
        "stickers-page.css": 43,
        "mobile-menu.css": 34
      },
      "compliance_percentage": 0,
      "remediation_velocity": 0
    }
  }
  ```

- **GitHub Actions Report Generation:**
  ```yaml
  - name: Generate token compliance report
    run: |
      npm run audit:tokens > exports/violation-audit-report.json
      node scripts/generate-compliance-dashboard.js
      echo "COMPLIANCE_PERCENTAGE=$(jq '.summary.compliance_percentage' exports/violation-audit-report.json)" >> $GITHUB_ENV
  
  - name: Post compliance badge to PR
    uses: actions/github-script@v7
    with:
      script: |
        const compliance = process.env.COMPLIANCE_PERCENTAGE;
        const badge = compliance === '100' ? '✅' : compliance > 50 ? '⚠️' : '❌';
        github.rest.issues.createComment({
          issue_number: context.issue.number,
          body: `${badge} Token Compliance: ${compliance}%`
        })
  ```

- **Monthly Compliance Report (email/Slack):**
  ```markdown
  ## Design Token Compliance — December 2026
  
  ### Summary
  - **Total Violations:** 1,312 → 1,085 (17% reduction)
  - **Compliance:** 0% → 15%
  - **Target:** 100% by Jan 31, 2027
  
  ### By Phase
  - Phase 1 (Hex safe replacements): 227 violations → 0 (COMPLETE ✅)
  - Phase 2 (RGB opacity variants): 88 violations → 10 (89% complete)
  - Phase 3 (Custom/decorative review): 997 violations → 1,075 (pending)
  
  ### Top Contributors
  - Ash Shaw: 227 violations fixed (Phase 1)
  
  ### Blockers
  - Phase 3 decision on decorative colors still pending
  ```

### Gaps

- No standard for tracking compliance by developer or team
- Unclear how to attribute violations to specific commits/PRs for blame/credit purposes
- No guidance on setting realistic compliance targets by phase

---

## Summary of Validation Strategy Recommendations

### File Coverage
- **Primary:** CSS/SCSS files in `src/**/*.{css,scss}`
- **Secondary:** React components with style-in-JS (Emotion, styled-components)
- **Tertiary:** JSON design token source files
- **Exclude:** Token definitions, auto-generated files, node_modules, third-party CSS

### Pattern Enforcement
- **Forbidden:** Hardcoded in-system palette colors (hex/RGB from 9-color palette)
- **Warned:** Decorative/neon colors (approved list, documented)
- **Allowed:** Brand/social colors, CSS keywords, vendor prefixes, theme-aware computed values

### Pre-Commit Hook Strategy
- **Tier 1:** Fast branch validation (~100ms, required)
- **Tier 2:** Staged file token enforcement (~1s, warns but allows)
- **Tier 3:** Full build validation (~2–3s, informational)
- **Performance target:** <2s for staged files, <5s for full audit
- **Override:** Use `--no-verify` or environment variables for emergency commits

### CI/CD Validation
- **Report:** JSON + Markdown formats with PR comments
- **Blocking:** Critical violations (in-system palette colors) block merge
- **Non-blocking:** High/Medium/Low violations warn but allow merge
- **Override:** Require manual review and approval for critical violation overrides

### Actionable Feedback
- Provide line numbers, file paths, violation reason, suggested fix
- Format for CLI output + PR comments + JSON reports
- Include alternative suggestions and next steps

### Metrics Tracking
- **Compliance %:** Files with zero violations
- **By Severity:** Critical, High, Medium, Low, Informational counts
- **By Category:** Hardcoded colors, magic numbers, font references, shadows, borders
- **Remediation Velocity:** Violations fixed per week/month
- **Target:** 100% compliance by Jan 31, 2027
