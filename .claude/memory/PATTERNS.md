# Common Patterns, Naming Conventions & Gotchas

**Quick reference for coding standards and recurring issues**

---

## Naming Conventions

### CSS/SCSS

**Token names:** Semantic, kebab-case
```scss
// ✅ Correct
--color-neon-pink
--spacing-md
--font-size-lg
--z-index-modal
--shadow-elevated

// ❌ Incorrect
--pink                          // Too generic
--padding-20px                  // Hardcoded value
--font_size_large               // Underscores + incorrect scale
--color-rgb-255-16-240          // Hardcoded RGB
```

**Always reference tokens, never hardcode:**
```scss
// ✅ Correct
color: var(--color-neon-pink);
padding: var(--spacing-md);

// ❌ Incorrect
color: #ff10f0;                 // Hardcoded hex
padding: 1rem;                  // Hardcoded value
```

**Exception: Decorative colors (requires approval)**
```scss
// 🟡 Allowed with Phase 3 exception approval
background: linear-gradient(135deg, rgba(255,16,240,0.1), rgba(0,0,0,0.5));
// Document reason: "Neon glow effect; decorative only; not user-critical"
```

### Component Names

**React/TypeScript:** PascalCase for components
```typescript
// ✅ Correct
export const Navigation = () => { }
export const NavDrawer = () => { }
export const AccessibilityLabel = () => { }

// ❌ Incorrect
export const navigation = () => { }         // Lowercase
export const nav_drawer = () => { }         // Underscores
export const Navigation = () => { }         // Misspelled
```

**Files:** kebab-case
```bash
# ✅ Correct
src/components/nav-drawer.tsx
src/hooks/use-nav-drawer.ts
tests/nav-drawer.spec.tsx

# ❌ Incorrect
src/components/NavDrawer.tsx               # PascalCase for file
src/hooks/useNavDrawer.ts                   # PascalCase for file
tests/NavDrawer.test.tsx                    # Inconsistent ext
```

### Variables & Functions

**camelCase for variables and functions**
```typescript
// ✅ Correct
const isDrawerOpen = true;
function handleDrawerToggle() { }
const drawerState = useDrawerState();

// ❌ Incorrect
const IsDrawerOpen = true;                  // PascalCase
const is_drawer_open = true;                // snake_case
const handleDrawer_Toggle = () => { };      // Mixed
```

---

## Branch Naming Patterns

**Spec work:** `feat/spec-{number}-{title}`
```bash
# ✅ Correct
feat/spec-004-book-navigation
feat/spec-008-hard-coded-audit
feat/spec-011-phase-a-schema

# ❌ Incorrect
feat/spec004-nav                # Hyphens in number
feat/spec-004_navigation        # Underscores
feat/navigation                 # Missing spec reference
```

**Bug fixes:** `fix/{area}-{issue}`
```bash
# ✅ Correct
fix/carousel-mobile-performance
fix/navbar-touch-target-size
fix/token-validation-edge-case

# ❌ Incorrect
fix/carousel                    # Too vague
fix/bug_fix                      # Generic
fix/mobile-carousel-performance # Too long (keep <50 chars)
```

**Documentation:** `docs/{area}-{topic}`
```bash
# ✅ Correct
docs/setup-guide-dev-environment
docs/token-naming-conventions
docs/accessibility-checklist

# ❌ Incorrect
docs/update-readme              # Vague
docs/setup_guide                # Underscores
docs/setup-guide-dev-environment-local-setup  # Too long
```

---

## Token Validation Rules

### Phase 1: Safe Hex Replacements (220 instances)

**Rules:** Exact palette matches, no opacity changes
```scss
// ✅ Allowed (matches palette exactly)
#1a1a1a    → var(--color-deepest-dark)
#f6f2eb    → var(--color-warm-cream)
#ff10f0    → var(--color-accent-pink)

// ❌ Rejected (not exact matches or opacity)
#1a1a1a80  → Can't replace (has opacity; Phase 2 only)
#1a1b1b    → Can't replace (not exact match; Phase 3 only)
```

**Validation:** Automated by JSON schema + pre-commit hooks

---

### Phase 2: RGB Opacity Variants (~100 instances)

**Rules:** Requires explicit approval; must have documented reason
```scss
// 🟡 Requires Phase 2 approval
rgb(246 242 235 / 50%)    → var(--color-warm-cream-50)
rgb(26 26 26 / 80%)       → var(--color-deepest-dark-80)

// 📝 Document: "Hover state blending; opacity necessary for visual hierarchy"
```

**Token definition needed:** Add to `src/styles/_design-tokens.scss`
```scss
--color-warm-cream-50: rgb(246 242 235 / 50%);
```

**Validation:** Exception governance model; requires approval at merge time

---

### Phase 3: Decorative Colors (50 instances)

**Rules:** Explicit approval required; document non-critical use case
```scss
// 🔒 Requires Phase 3 approval + explicit reason
background: linear-gradient(135deg, #ff10f0, rgba(0,0,0,0.5));

// 📝 Must document:
// "Neon glow effect on hero section"
// "Decorative; not user-critical"
// "Phase 3 exception: not mapping to design system"
```

**Validation:** Approval workflow requires manual sign-off

---

## Common Gotchas

### 1. Auto-Generated Files Regenerate During CI

**Files affected:**
- `reports/token-resolution/report-*.md`
- `reports/token-resolution/report-*.json`

**Gotcha:** After merging a PR, these files update on next CI run. Don't commit changes to them; discard after merge.

```bash
# After merging PR
git checkout reports/token-resolution/report-*.md
git checkout reports/token-resolution/report-*.json
```

---

### 2. Pre-Commit Hooks are Strict

**Hooks check:**
- Branch name validation
- Staged files only (<1s execution)
- No hardcoded colors in CSS/SCSS
- Markdown linting (language specifiers)

**Gotcha:** Hooks block commits if validation fails. Fix the issue, not the hook.

```bash
# If hook fails
npm run validate:branch-name -- --branch <your-branch>  # Check branch name
npm run lint                                              # Fix linting
# Then retry commit
```

---

### 3. Markdown Linting Requires Language Specifiers

**Rule:** Every fenced code block must have a language specifier

```markdown
✅ Correct
\`\`\`typescript
const x = 5;
\`\`\`

\`\`\`bash
npm test
\`\`\`

❌ Incorrect
\`\`\`
const x = 5;
\`\`\`

\`\`\`
npm test
\`\`\`
```

**Markdown files affected:** All `.md` files in `.github/specs/`, `docs/`, `README.md`

---

### 4. Build Requires All Tests Passing

**Gotcha:** You can't build if tests fail. Fix tests first.

```bash
npm test                # Run all tests
npm run build           # Build only if tests pass
```

**If a test fails:**
- Read the error (not a fluke; actually broken)
- Fix the code, not the test
- Re-run `npm test`
- Then `npm run build`

---

### 5. Git Rebase Can Lose Work if Not Careful

**Safe rebase:**
```bash
git fetch origin main
git rebase origin/main
# Resolve conflicts if any
git push --force-with-lease origin feat/your-branch
```

**Never:** `git push --force` (can overwrite team work; use `--force-with-lease` instead)

---

### 6. PR Templates Auto-Select; Don't Force

**Gotcha:** Creating a PR manually with wrong template loses template benefits

```bash
# ✅ Correct (let GitHub auto-select)
gh pr create --draft

# ❌ Incorrect (forces wrong template)
gh pr create --draft --template docs/PULL_REQUEST_TEMPLATE/feature.md
```

---

### 7. CHANGELOG.md Must Be Updated

**Rule:** User-facing changes require CHANGELOG entry

```markdown
## [Unreleased]

### Added
- Mobile navigation drawer with WCAG compliance

### Fixed
- Carousel performance on Android devices

### Changed
- CSS token naming convention
```

**Gotcha:** CI/CD doesn't enforce this; manual check required

---

### 8. Token Naming is Strict; No Exceptions

**Rule:** ALL tokens in codebase must use semantic names

```scss
// ✅ Always use semantic names
color: var(--color-neon-pink);

// ❌ Never hardcode values
color: #ff10f0;

// Exception: Decorative colors ONLY
// (requires explicit Phase 3 approval + documentation)
background: linear-gradient(...);  // Document: "Neon glow; not user-critical"
```

---

### 9. WCAG Compliance is Required

**Minimum:** WCAG 2.2 AA for all interactive components

**Check:**
- Color contrast ratios (6:1 for text, 3:1 for graphics)
- Touch targets (44×44px minimum)
- Keyboard navigation (Tab, Enter, Escape)
- Screen reader support (aria-* attributes)

**Gotcha:** Visual tests pass but WCAG compliance fails. Use aXe or similar tools.

---

### 10. Drift Detection Catches Config Mismatches

**What:** Verifies config consistency across all repos/branches

**Gotcha:** If you update a config file, drift detection will flag it if it doesn't match canonical files in `lightspeedwp/.github`

```bash
# If drift detection fails
git diff <config-file>  # See what changed
# Check canonical version in lightspeedwp/.github
# Revert if it's not yours to change
```

---

## Testing Patterns

### Jest Unit Tests

**File naming:** `*.spec.ts` or `*.spec.tsx`
```typescript
describe('Navigation', () => {
  it('should render nav items', () => {
    render(<Navigation />);
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('should toggle drawer on mobile', () => {
    // Test mobile drawer behavior
  });
});
```

**Run all tests:**
```bash
npm test
```

**Run specific test:**
```bash
npm test -- Navigation.spec.tsx
```

---

### Playwright E2E Tests

**File naming:** `tests/e2e/*.spec.ts`
```typescript
test('should navigate to page', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.click('[data-testid="nav-link"]');
  await expect(page).toHaveURL('**/about');
});
```

**Run E2E tests:**
```bash
npm run test:e2e
```

---

## Performance Baselines

### Core Web Vitals Targets

| Metric | Target | Actual |
|--------|--------|--------|
| LCP | <2.5s | Monitor on Vercel |
| INP | <200ms | Monitor on Vercel |
| CLS | <0.1 | Monitor on Vercel |

**Check:** Vercel deployment preview

---

## Project Structure Reference

```
ThisOneTimeOnAcidCom/
├── src/
│   ├── components/        # React components (PascalCase)
│   ├── hooks/             # Custom hooks (camelCase)
│   ├── styles/            # Global and component styles
│   │   └── _design-tokens.scss  # Token definitions
│   └── utils/             # Utility functions
├── tests/                 # Jest unit tests
├── .github/
│   ├── specs/             # Feature specifications
│   ├── workflows/         # GitHub Actions
│   └── ISSUE_TEMPLATE/    # Issue templates
├── .claude/
│   ├── memory/            # Persistent session memory (committed)
│   ├── notes/             # Session notes (local only)
│   └── skills/            # Claude custom skills
├── CLAUDE.md              # Project instructions
├── CHANGELOG.md           # Keep a Changelog format
├── package.json           # Dependencies
└── npm scripts             # Build, test, validate
```

---

*Last updated: 2026-12-11*  
*Reference for all coding standards and common issues*
