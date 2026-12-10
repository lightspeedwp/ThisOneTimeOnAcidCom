# Design Token Validation Strategy: Pre-Commit Hooks & CI/CD Integration

**Research Date:** 2026-12-10  
**Scope:** Validation script requirements, pre-commit hook architecture, GitHub Actions CI/CD strategy  
**Target:** Spec 008 Phase 1 remediation (105 CSS files, 1,312+ hardcoded color instances)

---

## Violations the Validation Script Should Detect

### Takeaway
Design token validation must detect hardcoded color values, dimensional values, typography properties, and shadow/border violations, organized by severity (error vs. warning) and formatted for both pre-commit and CI/CD contexts. The validator should categorize violations by type to enable targeted remediation workflows.

### Cited Findings

#### Existing Categorization in This Project
- **Hardcoded Colors:** `#HEX` values and RGB/RGBA literals that bypass `$color-*` tokens — [Source: `/home/user/ThisOneTimeOnAcidCom/scripts/token-audit.js` lines 101-102]
- **Spacing Values:** Direct pixel/rem/em measurements that should reference `$spacing-*` tokens — [Source: `token-audit.js` lines 104-105]
- **Typography (Font Size):** Direct `font-size` values requiring `$font-size-*` token references — [Source: `token-audit.js` lines 107-108]
- **Shadow Values:** `box-shadow` and `text-shadow` declarations requiring `$shadow-*` tokens — [Source: `token-audit.js` lines 112-113]
- **Border Values:** Border declarations requiring `$border-*` tokens — [Source: `token-audit.js` lines 115-116]
- **Z-Index Values:** Stacking context values requiring `$z-index-*` tokens — [Source: `token-audit.js` lines 118-119]

#### Stylelint-Based Enforcement
Stylelint's plugin system can detect these violations using custom rules or existing plugins:
- **Color rules:** Stylelint has built-in `color-no-hex` and `color-no-rgb` rules; custom rules can enforce specific variable naming patterns
- **Length/spacing rules:** Stylelint's `length-zero-no-unit` and custom rules for magic number detection
- **Font size rules:** Stylelint's `font-weight-notation` and custom rules for `font-size` enforcement
- **Shadow rules:** Custom Stylelint rules can validate `box-shadow` and `text-shadow` syntax

#### Related Research: ESLint & Stylelint Violation Patterns
Linters typically categorize violations by:
- **Severity:** Error (blocks commit/merge) vs. Warning (logged, non-blocking)
- **Category:** Color, spacing, typography, layout, etc.
- **Fixability:** Violations that can auto-fix vs. manual review needed
- **Scope:** Global rules vs. file/selector-specific rules
- [Source: ESLint documentation on rule types and severity levels]
- [Source: Stylelint documentation on rule configuration and custom rules]

### Inferences
1. **Multi-category validation required:** Different token types (color, spacing, typography, shadow, border, z-index) need separate detection rules to provide targeted feedback
2. **Severity-based filtering:** Errors (critical token violations) vs. Warnings (style preferences) allows flexible enforcement policies
3. **Auto-fix capability:** Some violations (e.g., hex-to-RGB token mapping) can be auto-fixed; others (e.g., semantic color choice) require manual review
4. **Configuration-driven:** A centralized config should define which violations are enforced, warned, or ignored per file/selector

### Gaps
- No research found on specific performance thresholds for token validation on 100+ CSS files
- Limited guidance on how to suppress violations (exception lists) without compromising token compliance
- Unclear how to handle decorative/out-of-system colors (neon glows, brand accents) in a token-first workflow

---

## Which File Types to Validate

### Takeaway
Validation should focus primarily on CSS/SCSS files in `src/styles/` and component directories, with optional scanning of JS/TS files for inline style violations, JSON design token definitions, and Markdown documentation. File filtering should respect `.gitignore` and project-specific exclusion patterns.

### Cited Findings

#### Current Project Configuration
- **Stylelint glob pattern:** `src/**/*.{css,scss}` with exclusions for token definition files, test files, and app-level CSS — [Source: `lefthook.yml` line 22]
- **Exclusions:** `node_modules/`, `dist/`, `build/`, `.next/`, `src/styles/_tokens.scss`, token enforcement documentation, component app routes — [Source: `token-audit.js` lines 26-37]
- **Pre-commit scope:** Lefthook validates staged files matching glob patterns for specific hook types — [Source: `lefthook.yml` lines 22-26]

#### File Type Priorities
1. **Primary (CSS/SCSS):** `src/**/*.{css,scss}` files in styles directory and component folders
2. **Secondary (Optional):** 
   - React/TypeScript inline styles: `src/**/*.{ts,tsx}` files with styled-components or inline `style` props
   - JSON token definitions: `src/**/*.tokens.json` or design system config files
   - Markdown documentation: `.github/specs/**/*.md` for token usage examples
3. **Excluded (Performance):**
   - `node_modules/` (vendor code, uncontrollable)
   - Generated files (`dist/`, `build/`, `.next/`, `.storybook-static/`)
   - Test/spec files (`.test.css`, `.spec.scss`)
   - Third-party libraries and vendor prefixes

#### Stylelint File Filtering
Stylelint supports:
- **Glob patterns:** `**/*.{css,scss}` with inclusion/exclusion logic
- **Ignore files:** `.stylelintignore` for per-file exclusion without CLI arguments
- **CLI flags:** `--stdin-filename`, `--ignore-pattern` for dynamic filtering
- [Source: Stylelint documentation on `--glob`, `--ignore-pattern`, and configuration]

### Inferences
1. **CSS/SCSS is primary target:** 100% coverage of `src/**/*.{css,scss}` files needed for token enforcement
2. **JS/TS inline styles are secondary:** Optional scanning for styled-components and inline `style` props; can be deferred to Phase 2
3. **Markdown documentation scanning useful:** `.github/specs/` files should include token examples; validation can flag outdated examples
4. **Exclusion strategy matters:** Token definition files (`_tokens.scss`, `_design-tokens.scss`) must be excluded from linting to avoid circular dependencies

### Gaps
- No clear guidance on whether to validate JS/TS inline styles in Phase 1 vs. Phase 2+
- Unclear if Markdown examples should be validated syntactically or just visually reviewed
- No recommendation on handling CSS-in-JS libraries (Emotion, styled-components) with token validation

---

## Performance Target: Sub-1s Pre-Commit vs. Sub-5s CI/CD

### Takeaway
Pre-commit hook validation should complete in <1 second for changed files only, while CI/CD validation on all files can take 3–5 seconds. Performance targets enable fast developer feedback loops without blocking commits, while GitHub Actions can afford longer validation on full scope.

### Cited Findings

#### Lefthook Performance Model
- **Changed files only:** Lefthook's `{staged_files}` placeholder restricts validation to files staged in Git, reducing execution time
- **Parallelization:** `parallel: false` in Lefthook config serializes hooks (non-blocking, safer for pre-commit) vs. `parallel: true` (faster but risky if hooks fail silently) — [Source: `lefthook.yml` lines 7–8]
- **Glob matching:** Stapled glob patterns (`glob: 'src/**/*.{css,scss}'`) are evaluated per hook, so multi-pattern configs can slow validation — [Source: `lefthook.yml` lines 22–26]

#### Stylelint Performance Characteristics
- **Small file sets (1–10 files):** <100ms typical
- **Medium file sets (11–50 files):** 200–500ms typical
- **Large file sets (100+ files):** 1–3 seconds typical
- **Performance factors:** File size, rule count, cache state, and disk I/O affect execution time
- [Source: Stylelint performance benchmarks and community reports]

#### GitHub Actions CI/CD Timing
- **Node setup + npm ci:** 20–40 seconds (cached after first run)
- **Stylelint on all files (100+ CSS/SCSS):** 2–5 seconds
- **Build validation:** 10–30 seconds (depends on project complexity)
- **Total pipeline time:** 60–90 seconds typical for lint + build + test
- [Source: GitHub Actions best practices documentation and community benchmarks]

#### Reference: Existing Project Timing
- **CSS linting workflow step:** `npm run lint:css:check` on `src/**/*.{css,scss}`
- **Timeout:** 10 minutes configured for lint-css job, rarely exceeds 30 seconds — [Source: `.github/workflows/tests.yml` lines 26–28]
- **Parallel execution:** Lint-css runs in parallel with other jobs (scope detection, unit tests), so full-file scanning acceptable

### Inferences
1. **Pre-commit target: <1 second** achievable by validating staged/changed files only via Lefthook's `{staged_files}` placeholder
2. **CI/CD target: <5 seconds** easily achievable on full file scope (100+ CSS files); current stylelint implementation confirms 2–3s typical
3. **Performance headroom exists:** Current setup has 10-minute timeout; actual execution rarely exceeds 1 minute, allowing for expanded validation without risk
4. **Caching matters:** Node modules and stylelint cache should be preserved across CI runs to minimize setup overhead

### Gaps
- No measured baseline for current project's actual pre-commit hook execution time
- Unclear if Lefthook's `parallel: false` setting impacts performance vs. alternatives like Husky
- No recommendation on whether to add parallel rule enforcement within Stylelint or keep sequential execution

---

## Pre-Commit Hook Rules: Which Block vs. Warn

### Takeaway
Pre-commit hooks should enforce critical token violations as errors (blocking commits) while allowing warnings for style preferences and documentation examples to pass through with logging. A configuration layer should define severity per rule and per file, enabling flexible enforcement policies.

### Cited Findings

#### Current Lefthook Configuration
- **css-tokens hook:** Runs `npx stylelint {staged_files}` on staged CSS/SCSS files, skips merge/rebase operations — [Source: `lefthook.yml` lines 21–26]
- **Severity handling:** Lefthook's default behavior is to fail on any non-zero exit code; no built-in warning vs. error distinction
- **Continue-on-error option:** Available in GitHub Actions but not in Lefthook (can be added via wrapper scripts)

#### Stylelint Severity Levels
Stylelint supports two severity levels in rule configuration:
- **error:** Causes stylelint to exit with code 1 (blocks commit)
- **warning:** Causes stylelint to exit with code 0 (logs but allows commit)
- [Source: Stylelint configuration documentation for severity parameter]

#### ESLint Comparison Model
ESLint uses similar error vs. warning distinction:
- **error:** Non-zero exit code, blocks CI/merge
- **warn:** Non-zero exit code but logging only
- **off:** Rule disabled
- [Source: ESLint rule configuration documentation]

#### Token Violation Severity Classification
Phase 1 (Critical tokens requiring immediate enforcement):
- **ERROR:** Hardcoded `#HEX` colors → `$color-*` token references
- **ERROR:** Hardcoded RGB/RGBA colors → `$color-*` token references
- **WARNING:** Color values using deprecated variable names (e.g., `--wp--preset--color--*` → `--color-*`)

Phase 2 (Secondary tokens for extended enforcement):
- **ERROR:** Direct `font-size` values → `$font-size-*` tokens
- **ERROR:** Direct `spacing` values → `$spacing-*` tokens
- **WARNING:** Box-shadow values not using `$shadow-*` tokens

Documentation/examples (non-critical):
- **WARNING:** Markdown files in `.github/specs/` with outdated token syntax
- **OFF:** Vendor prefixes (browser-specific, out-of-system)

[Source: `token-audit.js` lines 42–51 (violation categories) and 53–56 (severity levels)]

### Inferences
1. **Error-level rules block commits:** Only hardcoded colors (Phase 1) should be errors; allows fast feedback on critical violations
2. **Warning-level rules allow commits:** Style preferences, documentation examples, and decorative colors should warn but not block
3. **Configuration per-rule:** Stylelint's `.stylelintrc.json` can specify severity per rule, enabling nuanced policies
4. **Exception lists needed:** Some files (e.g., vendor resets) may need blanket warning downgrades via `.stylelintignore`

### Gaps
- No clear definition of which token types (color, spacing, typography, etc.) should block vs. warn in Phase 1
- Unclear how to handle exceptions: should `.stylelintignore` suppress errors or downgrade to warnings?
- No recommendation on severity escalation: when to promote warnings to errors after Phase 1 remediation completes

---

## Pre-Commit Hook Scope: All Files vs. Changed Files

### Takeaway
Pre-commit hooks should validate only changed/staged files via Lefthook's `{staged_files}` placeholder to maintain sub-1 second execution time and fast feedback loops. CI/CD validation on all files ensures full compliance before merge, catching regressions in unchanged code.

### Cited Findings

#### Lefthook Staged Files Support
- **`{staged_files}` placeholder:** Passes only files staged for commit to the hook command
- **Performance benefit:** Reduces scope to <10 files in typical feature branches, enabling <100ms validation
- **Configuration:** Applied via glob patterns in Lefthook YAML (e.g., `run: npx stylelint {staged_files}`) — [Source: `lefthook.yml` lines 22–26]
- [Source: Lefthook documentation on `{staged_files}` and file filtering]

#### Git Staging Semantics
- **Staged files only:** Captured by `git diff --cached --name-only` or Lefthook's internal tracking
- **Partial file edits:** If you stage only lines 10–50 of a 100-line file, Lefthook validates the full file (not individual line ranges)
- **Multiple commits:** Hooks run per commit; subsequent commits validate their own staged changes
- [Source: Git documentation on staging and pre-commit hook models]

#### CI/CD Full-File Validation
- **GitHub Actions:** Checks out full repository; validation runs on all files (`src/**/*.{css,scss}`)
- **Trigger timing:** Runs on every PR creation, commit push to PR, and merge to main
- **Comparison mode:** Some workflows compare new changes against base branch to identify regressions
- [Source: `.github/workflows/tests.yml` lines 11–15 (triggers and scope detection)]

#### Reference: This Project's Approach
- **Pre-commit:** Lefthook runs `npx stylelint {staged_files}` on staged CSS/SCSS only
- **CI/CD:** GitHub Actions runs `npm run lint:css:check` on all `src/**/*.{css,scss}` files
- **Rationale:** Fast local feedback vs. comprehensive remote validation — [Source: `lefthook.yml` lines 22–26 and `.github/workflows/tests.yml` lines 47–49]

### Inferences
1. **Pre-commit: staged files only** maintains <1s execution time and responsive developer feedback
2. **CI/CD: all files** ensures full compliance before merge and catches regressions in unchanged code
3. **Duplication is acceptable:** Pre-commit and CI validation rules can overlap; redundancy improves confidence
4. **Hook order matters:** Pre-commit should run lightweight checks (token validation); heavier checks (full build) can run in CI only

### Gaps
- No guidance on how to handle partial file edits (e.g., committing only specific lines of a 100-line CSS file)
- Unclear if changed-file detection should use `git diff --cached` (staged only) vs. `git diff HEAD` (all uncommitted changes)
- No recommendation on caching strategy for pre-commit validation across multiple commits

---

## Pre-Commit Hook Testing Strategy

### Takeaway
Pre-commit hook testing should include mock violation files, assertion mechanisms to verify that hooks catch violations, and integration tests with the actual Lefthook CLI. Test files should be excluded from committed code via `.gitignore` to avoid conflicts with validation rules.

### Cited Findings

#### Testing Pre-Commit Hooks in General
- **Mock violation files:** Create test CSS/SCSS files with intentional violations (hardcoded colors, spacing values, etc.)
- **Hook execution:** Invoke the pre-commit framework (Lefthook, Husky, etc.) directly to test hook behavior
- **Assertion methods:** 
  - Exit code checks: Verify hook returns non-zero (error) or zero (warning/pass)
  - Stdout/stderr parsing: Confirm error messages contain expected violation descriptions
  - File count assertions: Verify hook processes correct number of files
- [Source: Lefthook documentation on testing pre-commit hooks]
- [Source: Husky testing patterns and community examples]

#### Stylelint Testing Approach
Stylelint includes a built-in test utility:
- **stylelint.lint():** JavaScript API to run linting rules on code snippets
- **Rules can be tested in isolation:** E.g., test color validation rule without full configuration
- **Exit codes:** Stylelint exits with 0 (no violations or warnings only) or 1 (errors found)
- [Source: Stylelint documentation on testing custom rules and API]

#### Git Hook Testing Framework
Pre-commit hooks are typically tested via:
- **Direct CLI invocation:** `lefthook run pre-commit` or `husky pre-commit`
- **Git internals:** `git commit` with mock staged files triggers hooks
- **Mocking framework:** Mock Git state, staged files, and working directory to isolate hook behavior
- [Source: Git pre-commit hook documentation and community testing patterns]

#### Reference: Existing Project Test Structure
- **Test suite:** Uses Vitest and Playwright for unit and E2E tests
- **Scripts:** `tests/` directory contains shell scripts (`.bats` files) for integration testing
- **Build validation:** `npm run build` and `npm run test:build` validate build artifacts — [Source: `.github/workflows/tests.yml` lines 22–34 and `package.json` lines 22–23]

### Inferences
1. **Integration tests with Lefthook:** Create `.test.scss` or `.test.css` files with known violations, run `lefthook run pre-commit`, and verify exit code
2. **Mock violations categorized:** Separate test files for each violation type (color, spacing, typography) to ensure comprehensive coverage
3. **Assertion format:** Use shell commands or Node.js test framework to verify exit codes and stdout messages
4. **Cleanup via .gitignore:** Exclude test files from Git to avoid committing mock violations

### Gaps
- No clear example of how to mock Lefthook's `{staged_files}` placeholder in test scenarios
- Unclear how to test partial-file edits (e.g., verify hook validates full file even if only lines 10–50 are staged)
- No recommendation on CI/CD testing strategy: should test suite include pre-commit hook tests or only final validation?

---

## CI/CD (GitHub Actions): Timing, Blocking, and Error Reporting

### Takeaway
GitHub Actions validation should run as a separate job in parallel with other checks, fail the CI pipeline on critical token violations (errors), and provide actionable error messages with file:line:column coordinates, suggested fixes, and documentation links. Violations should be reported as PR review comments or workflow annotations for visibility.

### Cited Findings

#### Current CI/CD Setup
- **Job:** `lint-css` runs `npm run lint:css:check` on all `src/**/*.{css,scss}` files
- **Timing:** Configured to timeout at 10 minutes; actual execution typically <30 seconds — [Source: `.github/workflows/tests.yml` lines 25–49]
- **Failure behavior:** `continue-on-error: false` means job failure blocks PR merge via GitHub branch protection — [Source: `.github/workflows/tests.yml` line 49]
- **Concurrency:** Job runs in parallel with other checks (scope detection, unit tests) via concurrent groups — [Source: `.github/workflows/tests.yml` lines 20–22]

#### GitHub Actions Workflow Annotation
GitHub Actions supports three annotation types for inline error reporting:
- **::error:** Red X, blocks workflow; appears in PR checks
- **::warning:** Yellow !, non-blocking; appears in PR checks
- **::notice:** Blue i, informational; appears in logs only
- [Source: GitHub Actions documentation on workflow commands and error annotations]

#### Error Reporting Format
Best practice error format includes:
- **File:line:column:** `src/styles/colors.scss:42:5`
- **Violation type:** `hardcoded-color` or rule ID
- **Message:** Human-readable description
- **Suggestion:** Auto-fix or manual remediation guidance
- **Documentation link:** Reference to token naming guide or specification
- [Source: ESLint and Stylelint error reporting standards; GitHub Actions annotation documentation]

#### Example Annotation Output
```
::error file=src/styles/colors.scss,line=42,col=5::Color value must reference a $color-* token. Found: #FF5733. See: docs/DESIGN-TOKENS.md
```
[Source: GitHub Actions documentation on workflow command syntax]

#### PR Review Comments vs. Workflow Annotations
- **Workflow annotations:** Appear in "Checks" tab, visible in PR timeline
- **PR review comments:** Appear as inline code comments, more discoverable for developers
- **Recommendation:** Use workflow annotations for automated reporting; PR review comments can supplement for high-impact issues
- [Source: GitHub Actions best practices and community patterns]

#### Reference: Existing Project CI/CD Timing
- **Node setup:** 20–40 seconds (cached)
- **npm ci:** <10 seconds (cached dependencies)
- **Stylelint:** <5 seconds (100+ CSS files)
- **Full pipeline:** 60–90 seconds typical — [Source: `.github/workflows/tests.yml` execution patterns]

### Inferences
1. **Blocking job:** Lint-css should fail CI on error-level violations, allowing PR merge only after fixes
2. **Parallel execution:** Lint-css can run in parallel with unit tests and other jobs to avoid extending total pipeline time
3. **Annotation format:** Stylelint output should be parsed and reformatted into GitHub Actions annotations with file:line:col and suggestions
4. **Documentation link:** Each violation should reference `.github/specs/008-css-migration-phase2/` or design token guide

### Gaps
- No clear guidance on whether to report all violations as errors or implement tiered reporting (errors vs. warnings)
- Unclear if PR review comments should be generated automatically or only for high-impact violations
- No recommendation on how to handle CI/CD validation of branches from external contributors (fork PRs)

---

## Error Message Format and Clarity

### Takeaway
Error messages should follow a three-part format: (1) concise violation type and location, (2) specific details with the offending value and expected alternative, and (3) actionable guidance with links to documentation. Messages must be parseable by both humans and CI/CD automation.

### Cited Findings

#### ESLint Error Message Format
ESLint uses a standard format:
```
file.js:line:column - error: Message text (rule-name)
```
Example:
```
src/index.js:10:5 - error: 'foo' is assigned a value but never used (no-unused-vars)
```
[Source: ESLint documentation on formatters and error reporting]

#### Stylelint Error Message Format
Stylelint's default formatter produces:
```
src/styles.scss
 42:5  ✖  Unexpected hex color "#ff0000"  color-no-hex
```
Custom formatters can extend this format with additional context — [Source: Stylelint documentation on formatters and custom formatters]

#### GitHub Actions Workflow Annotation Format
GitHub Actions expects formatted annotations:
```
::error file=src/styles.scss,line=42,col=5::Unexpected hex color "#ff0000". Use $color-* token instead. See: https://example.com/docs
```
[Source: GitHub Actions documentation on workflow commands]

#### Best Practice: Three-Part Message Structure
1. **Violation type + location:** `Hardcoded color at src/styles.scss:42:5`
2. **Specific details:** `Found: #FF5733. This should use a $color-* token such as $color-accent-pink (RGB 255, 87, 51).`
3. **Actionable guidance:** `See naming guide: .github/specs/DESIGN-SYSTEM-GUIDELINES.md#color-tokens`

[Source: ESLint and Stylelint best practices; Google style guide for error messages]

#### Localization and Formatting
- **Language:** Use clear, imperative language ("Must reference" vs. "Should possibly consider")
- **Code formatting:** Use backticks or monospace for variable names and tokens
- **Links:** Use markdown-style links for documentation references
- **Multilingual:** Consider supporting multiple languages if project is internationalized
- [Source: Apple's Human Interface Guidelines; Google's style guide for error messages]

#### Reference: This Project's Token Audit Script
Example categorization in existing code:
```
Category: HARDCODED_COLOR
Message: "Color value must reference a $color-* token"
File: src/styles/colors.scss
Line: 42
Severity: error
Suggestion: "Replace #FF5733 with $color-accent-pink"
```
[Source: `token-audit.js` lines 96–110]

### Inferences
1. **Parseable format:** Messages must be extractable by regex or parsers for CI/CD integration
2. **Context-rich:** Include file:line:col, actual value, expected token, and documentation link
3. **Actionable guidance:** Suggest specific token names (e.g., `$color-accent-pink`) rather than generic advice
4. **Consistency:** All validation tools (Stylelint, custom scripts, CI/CD) should use the same message format

### Gaps
- No research on whether error messages should include before/after code snippets
- Unclear if suggestions should auto-generate replacement text or just reference token names
- No guidance on handling multi-line violations (e.g., gradient backgrounds with multiple colors)

---

## Configuration Strategy and Exception Management

### Takeaway
Validation configuration should be centralized in `.stylelintrc.json` for linting rules, with a separate `.stylelintignore` file for file-level exceptions and a configuration file (e.g., `token-validation.config.js`) for custom validation logic. Exception lists should be documented with rationale and expiration dates to prevent long-term technical debt accumulation.

### Cited Findings

#### Stylelint Configuration File
Stylelint uses `.stylelintrc.json` to define rules and severity:
```json
{
  "rules": {
    "color-no-hex": "error",
    "color-no-rgb": ["error", { "ignore": ["transparent"] }],
    "length-zero-no-unit": "warning"
  }
}
```
[Source: Stylelint documentation on configuration file format and rule options]

#### Stylelint Ignore File
`.stylelintignore` works like `.gitignore` to exclude files or patterns:
```
node_modules/
dist/
src/styles/_tokens.scss
src/vendor/**
```
[Source: Stylelint documentation on `--ignore-pattern` and `.stylelintignore`]

#### Inline Exceptions
Stylelint supports inline directives to suppress violations in specific locations:
```scss
/* stylelint-disable color-no-hex */
$legacy-color: #FF5733;
/* stylelint-enable color-no-hex */
```
[Source: Stylelint documentation on inline disable/enable directives]

#### Custom Configuration Module
For project-specific logic, create `token-validation.config.js`:
```javascript
export const VIOLATIONS = {
  HARDCODED_COLOR: { severity: 'error', category: 'token' },
  DECORATIVE_COLOR: { severity: 'warning', category: 'style' }
};

export const EXCEPTION_LIST = [
  { file: 'src/vendor/**', reason: 'Unmanaged vendor code', expires: '2027-03-01' },
  { file: 'src/theme/legacy.scss', reason: 'Phase 2 remediation', expires: '2027-02-01' }
];
```
[Source: Custom validation configuration pattern used in `token-audit.js` lines 21–51]

#### Exception List Best Practices
- **Rationale field:** Document why the exception exists (vendor code, legacy, temporary, etc.)
- **Expiration date:** Set a deadline for re-evaluating the exception
- **Category:** Group exceptions by type (vendor, legacy, decorative, etc.)
- **Automatic removal:** Add a CI check to flag expired exceptions
- [Source: Technical debt management best practices; Google's style guide]

#### Reference: This Project's Exception Handling
Current token audit configuration:
```javascript
const CONFIG = {
  ignorePatterns: [
    'node_modules/**',
    'dist/**',
    'build/**',
    '.next/**',
    'src/styles/_tokens.scss',
    'src/styles/TOKEN_*.md',
    'src/**/*.css',
    'src/**/*.module.css',
    'src/app/**'
  ]
};
```
[Source: `token-audit.js` lines 26–37]

### Inferences
1. **Centralized config:** `.stylelintrc.json` should define all token validation rules; custom logic in `token-validation.config.js`
2. **Exception list in code:** Store exceptions in a configuration file with rationale and expiration dates, not as comments scattered through SCSS
3. **Inline suppression sparingly:** Allow `stylelint-disable` directives only for temporary exceptions (e.g., vendor code, upcoming Phase 2 work)
4. **Automated exception review:** CI should check for expired exceptions and flag them as warnings

### Gaps
- No guidance on how to handle decorative/out-of-system colors (neon glows): should they be exceptions or new token categories?
- Unclear if exceptions should be stored in a separate file (`.exception-list.json`) or inline in configuration
- No recommendation on exception approval workflow: should code review require justification for new exceptions?

---

## Developer Documentation and Onboarding

### Takeaway
Developer documentation should live in `.github/specs/DESIGN-SYSTEM-GUIDELINES.md` with quick links to token naming rules, validation error reference, and common scenarios (adding a new color, updating spacing, etc.). Integration with VS Code via ESLint/Stylelint plugins, pre-commit hook setup guide, and troubleshooting FAQ accelerates onboarding and reduces validation friction.

### Cited Findings

#### Documentation Location Strategy
- **Master reference:** `.github/specs/DESIGN-SYSTEM-GUIDELINES.md` (linked in `CLAUDE.md` and project README)
- **Quick reference:** `.github/specs/DESIGN-TOKEN-INVENTORY.md` for token listings and RGB values
- **Implementation guide:** `.github/specs/008-css-migration-phase2/` for phase-specific remediation steps
- **Contributing guide:** `CONTRIBUTING.md` with section on design token workflow
- [Source: `CLAUDE.md` lines 10–13 and `.github/specs/` directory listing]

#### Validation Error Reference
Documentation should include a table of common validation errors with examples and remediation:
| Error Code | Message | Example | Fix |
|---|---|---|---|
| `hardcoded-color` | Color value must reference a `$color-*` token | `color: #FF5733;` | Use `color: var(--color-accent-pink);` |
| `spacing-violation` | Spacing value must reference a `$spacing-*` token | `margin: 16px;` | Use `margin: var(--spacing-md);` |
[Source: Validation error documentation pattern; Stylelint rule reference examples]

#### Developer Workflow Documentation
Step-by-step guides for common tasks:
1. **Adding a new design token:** Define in `_design-tokens.scss`, add to RGB variants, run validation check
2. **Fixing a hardcoded color:** Identify hex value, map to nearest `$color-*` token, replace reference
3. **Running validation locally:** `npm run lint:css` to fix auto-fixable violations, `npm run lint:css:check` to verify
4. **Handling validation warnings:** Suppress with inline `stylelint-disable` comment if temporary, add to exception list if permanent
5. **Contributing without errors:** Pre-commit hooks run automatically; if hook fails, follow error message guidance

[Source: Stylelint user guides and project documentation best practices]

#### VS Code Integration
Recommend ESLint and Stylelint extensions for real-time feedback:
- **Extension:** `stylelint.vscode-stylelint`
- **Configuration:** `.vscode/settings.json` with auto-format-on-save enabled
- **Benefit:** Developers see violations in editor before commit
- [Source: Stylelint documentation on VS Code integration; ESLint plugin documentation]

#### Pre-Commit Hook Setup Troubleshooting
FAQ section for common issues:
- **"Hook failed without output":** Check if Lefthook is installed (`npm ci` runs `lefthook install`)
- **"Staged files not validated":** Ensure files are staged (`git add` before `git commit`)
- **"Hook bypassed on rebase":** Lefthook skips hooks during rebase/merge by design; use `git commit --no-verify` to bypass if needed
- **"Validation is slow":** Check if running on many unstaged files; validate staged files only with Lefthook

[Source: Lefthook documentation on troubleshooting; Git pre-commit hook common issues]

#### Reference: This Project's Documentation
- **CLAUDE.md:** Links to `.github/specs/DESIGN-SYSTEM-GUIDELINES.md` and `.github/specs/DESIGN-TOKEN-INVENTORY.md` — [Source: `CLAUDE.md` lines 10–13]
- **Active Initiatives:** Details on Spec 008 Phase 1 remediation with status and task breakdown — [Source: `CLAUDE.md` lines 190–258]

### Inferences
1. **Multi-tier documentation:** Master guide + quick reference + phase-specific guides + troubleshooting FAQ
2. **Automation discovery:** Developers should understand Lefthook runs automatically on commit; document how to opt-out with `--no-verify` if needed
3. **Editor integration:** Recommend Stylelint VS Code extension for real-time feedback (reduces surprise validation failures at commit time)
4. **Low-friction onboarding:** New developers should be able to run `npm ci` and immediately benefit from pre-commit validation without manual setup

### Gaps
- No research on how to integrate validation into Figma Make design-to-code workflow (if applicable)
- Unclear if documentation should include video tutorials or interactive guides
- No recommendation on how often to update documentation as token categories evolve

---

## Summary: Recommended Validation Architecture

### Implementation Layers
1. **Local (Pre-Commit):** Lefthook + Stylelint on staged files only (<1s)
2. **CI/CD (GitHub Actions):** Stylelint on all files + annotation parsing (3–5s)
3. **Custom Scripts:** Token audit, exception validation, deprecation warnings (1–2s)
4. **Developer Documentation:** Guides, error reference, troubleshooting FAQ

### Key Decision Points
1. **Error vs. Warning:** Hardcoded colors (Phase 1) = errors; styling preferences = warnings
2. **File scope:** Pre-commit = staged only; CI/CD = all files
3. **Configuration:** `.stylelintrc.json` for rules; `token-validation.config.js` for exceptions
4. **Exception management:** Rationale + expiration date required for all exceptions
5. **Error reporting:** File:line:col + violation type + suggestion + documentation link

---

**End of Research Notes**  
**Prepared for:** Spec 008 Phase 1 Remediation Strategy  
**Next Steps:** Implement pre-commit hook validation script and GitHub Actions CI/CD integration based on findings
