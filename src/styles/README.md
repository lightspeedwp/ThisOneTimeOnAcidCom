# Design System Styles

Centralized styling for ThisOneTimeOnAcidCom using CSS custom properties (design tokens) for consistency, maintainability, and scalability.

## 🎯 Master Reference

**For comprehensive design token guidance, see:**

📖 **[DESIGN-SYSTEM-GUIDELINES.md](../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)** (Master Reference)
- Single-source-of-truth for all design token guidance
- Usage across SCSS, CSS, JS/TS, JSON, Markdown
- Naming convention, enforcement rules, onboarding

🔖 **[DESIGN-TOKEN-INVENTORY.md](../../.github/specs/DESIGN-TOKEN-INVENTORY.md)** (Complete Listing)
- All 180+ tokens organized by category
- RGB values, usage context, WCAG compliance notes
- Quick reference for each token category

📋 **[DESIGN-SYSTEM-MIGRATION-ROADMAP.md](../../.github/specs/DESIGN-SYSTEM-MIGRATION-ROADMAP.md)** (Timeline)
- Specs 008/009/010 consolidated roadmap
- Decisions locked, success metrics, dependencies

---

## Overview

The design system is organized into **modular token files** and **component styles**, all using semantic token naming conventions. This ensures single-source-of-truth updates and prevents hardcoded values across the codebase.

## Quick Reference

**180+ design tokens across 8 categories:**

- **Colors** (50+ tokens) – Brand palette, backgrounds, text, borders, status indicators
- **Spacing** (20+ tokens) – 8px base unit scale from 4px to 96px
- **Typography** (15+ tokens) – Font families, sizes, weights, line-heights, letter-spacing
- **Shadows** (8+ tokens) – Elevation levels from subtle to prominent
- **Borders** (5+ tokens) – Radius scale and border widths
- **Z-Index** (10+ tokens) – Stacking context levels
- **Transitions** (5+ tokens) – Animation durations
- **Easing** (4+ tokens) – Cubic-bezier timing functions

Each token includes:
- **Value** (px, rem, RGB, HSL)
- **Use case** – Where and how to apply
- **WCAG accessibility notes** – Contrast ratios for colors
- **Implementation examples** – Before/after code snippets

## Token Files

| File | Category | Purpose |
|------|----------|---------|
| `_tokens-colors.scss` | Colors | Brand palette, backgrounds, text, borders, status |
| `_tokens-spacing.scss` | Spacing | Padding, margins, gaps, insets (8px scale) |
| `_tokens-typography.scss` | Typography | Font families, sizes, weights, line-heights |
| `_tokens-shadows.scss` | Shadows | Elevation levels (0–5) |
| `_tokens-borders.scss` | Borders | Border-radius and border-width scales |
| `_tokens-z-index.scss` | Z-Index | Stacking context levels |
| `_tokens-transitions.scss` | Transitions | Animation durations |
| `_tokens-easing.scss` | Easing | Cubic-bezier timing functions |

## Usage Examples

### Using Color Tokens

```css
/* ❌ Don't: Hardcoded color values */
.button {
  background-color: #e94b8e;
  color: #f5f1e8;
  border: 1px solid #e94b8e;
}

/* ✅ Do: Use semantic color tokens */
.button {
  background-color: var(--color-accent-pink);
  color: var(--color-text-primary-dark);
  border: 1px solid var(--color-border-primary);
}
```text

### Using Spacing Tokens

```css
/* ❌ Don't: Hardcoded spacing values */
.card {
  padding: 24px;
  margin-bottom: 16px;
  gap: 12px;
}

/* ✅ Do: Use semantic spacing tokens */
.card {
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
  gap: var(--spacing-sm);
}
```text

### Using Typography Tokens

```css
/* ❌ Don't: Hardcoded font values */
h1 {
  font-family: "Space Grotesk", sans-serif;
  font-size: 48px;
  font-weight: 700;
  line-height: 1;
}

/* ✅ Do: Use semantic typography tokens */
h1 {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  line-height: 1;
}
```text

## Naming Conventions

All tokens follow a **semantic three-tier naming pattern**:

```text
--{category}-{semantic-type}-{variant}
```text

### Tier 1: Category
- `color` – Color values
- `spacing` – Padding, margin, gap
- `font` – Font families, sizes, weights
- `shadow` – Box shadows
- `border` – Border radius, widths
- `z-index` – Stacking layers
- `transition` – Animation durations
- `easing` – Timing functions

### Tier 2: Semantic Type (Examples)
- `bg` – Background
- `text` – Text color
- `accent` – Accent/CTA
- `status` – Status indicator
- `border` – Border

### Tier 3: Variant (Examples)
- `primary`, `secondary`, `tertiary`
- `hover`, `active`, `disabled`
- `dark`, `light`

**Example:** `--color-accent-pink-hover`
- Category: `color`
- Semantic Type: `accent` (use case)
- Variant: `pink-hover` (specific accent color in hover state)

For full naming guidance, see [`TOKEN_TAXONOMY.md`](./TOKEN_TAXONOMY.md#naming-conventions).

## Adding New Tokens

### Process

1. **Identify category** – color, spacing, typography, etc.
2. **Follow naming convention** – `--{category}-{semantic-type}-{variant}`
3. **Add to appropriate file** – `_tokens-{category}.scss`
4. **Document in TOKEN_TAXONOMY.md** – Add to relevant section with use case and examples
5. **Run linting** – `npm run lint:css` to validate
6. **Update this README** – Add entry to reference documentation

### Example: New Color Token

**Step 1:** Add to `_tokens-colors.scss`

```scss
:root {
  /* Success accent for positive actions */
  --color-accent-green: #27ae60;           /* HSL(145, 63%, 49%) */
  --color-accent-green-hover: #1e8449;    /* 15% darker for feedback */
  --color-accent-green-disabled: #aed6a4; /* 50% opacity light */
}
```text

**Step 2:** Document in TOKEN_TAXONOMY.md

```markdown
| `--color-accent-green` | `#27ae60` | rgb(39, 174, 96) | Success, positive CTA | 4.5:1 (white) | WCAG AA |
```text

**Step 3:** Run linting

```bash
npm run lint:css
```text

**Step 4:** Update README.md reference (this file)

## Component Styles

Component styles should:
- ✅ Use semantic tokens (never hardcoded values)
- ✅ Follow naming convention `.component__element--modifier`
- ✅ Maintain single-purpose rule sets
- ✅ Include WCAG AA accessibility standards
- ✅ Pass stylelint validation

Example component structure:

```css
/* Button component */
.button {
  /* Tokens */
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-accent-pink);
  color: var(--color-text-primary-dark);
  border: var(--border-width-base) solid var(--color-accent-pink);
  font-family: var(--font-family-body);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  border-radius: var(--border-radius-md);
  
  /* Transitions */
  transition: background-color var(--transition-base) var(--easing-inout),
              box-shadow var(--transition-base) var(--easing-inout);
}

/* Button hover state */
.button:hover {
  background-color: var(--color-accent-pink-hover);
  box-shadow: var(--shadow-md);
}

/* Button active state */
.button:active {
  background-color: var(--color-accent-pink-hover);
  box-shadow: var(--shadow-sm);
}

/* Button disabled state */
.button:disabled {
  background-color: var(--color-accent-pink-disabled);
  color: var(--color-text-tertiary-dark);
  box-shadow: none;
  cursor: not-allowed;
}
```text

## Linting & Validation

### stylelint Configuration

The project uses stylelint with custom rules:

```bash
# Run linting
npm run lint:css

# Fix auto-fixable issues
npm run lint:css --fix
```text

### Token Validation Rules

- ✅ All hardcoded values flagged (require token replacement)
- ✅ Naming convention validation
- ✅ Unknown token detection
- ✅ Accessibility color contrast checks

## Accessibility

### Color Contrast

All color tokens include WCAG AA contrast ratios:
- **WCAG AA** – 4.5:1 for normal text, 3:1 for large text
- **WCAG AAA** – 7:1 for normal text, 4.5:1 for large text

See [`TOKEN_TAXONOMY.md`](./TOKEN_TAXONOMY.md#color-tokens) for detailed contrast notes per token.

### Focus Indicators

All interactive elements use:
- **Focus color:** `var(--color-border-focus)`
- **Outline style:** `3px solid rgba(...)`
- **Outline offset:** `2px` for visibility

Example:

```css
button:focus-visible {
  outline: var(--border-width-thick) solid var(--color-border-focus);
  outline-offset: 2px;
}
```text

## Developer Workflow & Onboarding

### Phase 3 M3.3 — Developer Workflow Guide

New to the token system? Start here:

- **[Developer Workflow Guide](./DEVELOPER-WORKFLOW.md)** – Token discovery, IDE snippet usage, best practices, troubleshooting
- **[Component Migration Guide](./COMPONENT-MIGRATION.md)** – Step-by-step guide for refactoring components to use tokens (before/after examples, verification checklist)
- **[Onboarding Guide](../.claude/ONBOARDING-M3.md)** – Quick start for new developers, setup verification, common workflows

### IDE Integration (Phase 3 M3.2)

VS Code is pre-configured with 25+ snippets for rapid token insertion:

- **[IDE Integration Guide](../.vscode/SNIPPETS.md)** – Snippet list, keyboard shortcuts, autocomplete patterns
- Snippets prefixed with `tok-` for easy discovery
- Customize keybindings in `.vscode/settings.json`

## Related Documentation

- **Specification:** `.github/specs/008-sass-design-system-migration/`
- **Phase 3 Specification:** `.github/specs/008-sass-design-system-migration/PHASE-3-SPECIFICATION.md`
- **Token Taxonomy:** [`TOKEN_TAXONOMY.md`](./TOKEN_TAXONOMY.md) (complete reference)
- **Developer Onboarding:** [`ONBOARDING-M3.md`](../.claude/ONBOARDING-M3.md)
- **Contributing:** `CONTRIBUTING.md`

---

**Last Updated:** 2026-12-04  
**Design System Version:** v2.0.0  
**Token Count:** 180+ tokens documented
