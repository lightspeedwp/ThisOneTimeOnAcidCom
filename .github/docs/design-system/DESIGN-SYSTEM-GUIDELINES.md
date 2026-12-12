# Design System Guidelines — Master Reference

**Version:** 2.0.0
**Status:** ✅ Consolidated & Approved (Dec 10, 2026)
**Last Updated:** 2026-12-10
**Audience:** All developers (frontend, backend, full-stack), designers, documentation writers
**Token Count:** 180+ design tokens

---

## Table of Contents

1. [Philosophy & Overview](#philosophy--overview)
2. [Unified Naming Convention](#unified-naming-convention)
3. [Token Categories & Inventory](#token-categories--inventory)
4. [Usage Across File Types](#usage-across-file-types)
5. [Adding New Tokens](#adding-new-tokens)
6. [Enforcement & Validation](#enforcement--validation)
7. [Migration Roadmap](#migration-roadmap)
8. [Developer Onboarding](#developer-onboarding)
9. [FAQ & Troubleshooting](#faq--troubleshooting)

---

## Philosophy & Overview

### Core Principle: Single Source of Truth

**Design tokens are semantic, theme-aware variables that describe design decisions, not visual appearance.** They enable:

✅ **Consistency** – One token, one decision, applied everywhere
✅ **Maintainability** – Change one token, update everywhere
✅ **Scalability** – Scale to 100+ files without manual updates
✅ **Accessibility** – Every token includes WCAG compliance notes
✅ **Theme Support** – Dark/light/custom themes without code changes

### Why Semantic Naming Matters

```text
❌ BAD:    --pink-color, --big-spacing, --dark-bg
✅ GOOD:   --color-accent-pink, --spacing-lg, --color-bg-primary-dark
```text
Semantic names describe **purpose** (accent, background, text) not **appearance** (pink, big, dark). This keeps tokens stable as designs evolve.

### File Types & Token Representation

| File Type | Token Format | Example |

|-----------|--------------|---------|
| **SCSS** | `$variable-name` | `$color-primary-text-dark` |

| **CSS** | `var(--variable-name)` | `var(--color-primary-text-dark)` |
| **JavaScript/TypeScript** | Import from module | `import { tokens } from '@/tokens'` |

| **JSON** | Nested object structure | `{ "colors": { "primary": { "textDark": "#f5f1e8" } } }` |
| **Markdown** | Code reference with backticks | `` Use `--color-primary-text-dark` `` |

---

## Unified Naming Convention

### Base Pattern

```text
{category}-{semantic}[-{theme}][-{variant}][-{scale}]
```text
### Component Descriptions

#### Category (Required)

**Describes what type of design token this is:**

| Category | Use Cases | Examples |

|----------|-----------|----------|
| `color` | All color values | text, background, border, accent, status |

| `spacing` | Padding, margin, gap, inset | xs, sm, md, lg, xl, 2xl |
| `font` | Typography properties | family, size, weight, line-height, letter-spacing |

| `shadow` | Box shadows, elevation | sm, md, lg, xl (0–5 levels) |
| `border` | Radius, width | radius-sm, radius-lg, width-thin, width-thick |

| `z-index` | Stacking layers | base, raised, floating, modal, tooltip |
| `transition` | Animation durations | fast (200ms), base (300ms), slow (500ms) |

| `easing` | Timing functions | linear, ease-in, ease-out, ease-in-out |

#### Semantic (Required)

**Describes the purpose or use case:**

| Semantic | Use | Examples |

|----------|-----|----------|
| `primary` | Main, most-used | primary text, primary background |

| `secondary` | Supporting role | secondary text, secondary button |
| `tertiary` | Minimal use, disabled states | tertiary text, hint text |

| `accent` | Calls-to-action, highlights | accent-pink, accent-yellow, accent-purple |
| `status` | States: success, error, warning, info | status-success, status-error |

| `border` | Borders, dividers, focus rings | border-primary, border-focus |
| `bg` / `text` | Background or text layers | bg-primary-dark, text-secondary-light |

#### Theme (Optional)

**Specifies light/dark/custom theme variants:**

```css
--color-primary-text-dark    /_ Dark theme variant _/
--color-primary-text-light   /_ Light theme variant _/
```text
#### Variant (Optional)

**Specifies state or sub-role:**

| Variant | Meaning | Example |

|---------|---------|---------|
| `hover` | Hovered state | `--color-accent-pink-hover` |

| `active` | Active/pressed state | `--color-accent-pink-active` |
| `disabled` | Disabled state | `--color-accent-pink-disabled` |

| `focus` | Keyboard focus | `--color-border-focus` |

#### Scale (Optional)

**For multi-level tokens (spacing, font size, shadow):**

```text
xs, sm, md, lg, xl, 2xl, 3xl, ...
0, 1, 2, 3, 4, 5  (shadows, z-index)
```text
### Complete Examples

| Token | Category | Semantic | Theme | Variant | Scale | Purpose |

|-------|----------|----------|-------|---------|-------|---------|
| `--color-accent-pink` | color | accent | — | — | — | Primary CTA color |

| `--color-accent-pink-hover` | color | accent | — | hover | — | Pink button on hover |
| `--color-primary-text-dark` | color | text | dark | — | — | Main text on dark background |

| `--spacing-md` | spacing | — | — | — | md | Medium padding/margin (12px) |
| `--font-size-lg` | font | size | — | — | lg | Large heading (24px) |

| `--shadow-md` | shadow | — | — | — | md | Medium elevation shadow |
| `--border-radius-lg` | border | radius | — | — | lg | Large border radius (12px) |

| `--z-index-modal` | z-index | modal | — | — | — | Modal stacking layer (1000+) |

---

## Real Examples from Updated Guidelines

### Live Examples from Design Documentation

The guidelines folder has been fully updated to v2.0 semantic tokens. Here are real examples from actual guidelines files:

#### Color Mapping in Action

**Before (Deprecated WordPress Tokens):**
```scss
color: var(--wp--preset--color--neon-pink);     /* Old naming */
background: rgb(10 14 39);                       /* Hardcoded RGB */
border-color: #f5f1e8;                          /* Hardcoded hex */
```

**After (Design System v2.0):**
```scss
color: var(--color-neon-pink);                   /* Semantic naming */
background: var(--color-deepest-dark);           /* Token-based */
border-color: var(--color-warm-cream);           /* Token-based */
```

#### Typography Updates (from guidelines/design-tokens/design-system-reference.md)

**Icon Documentation Tokens:**
- Font family: `--font-heading` (Space Grotesk)
- Font size: `--font-size-lg` (18px for subheadings)
- Font weight: `--font-weight-semibold` (600)

**Example:**
```css
.icon-label {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary-dark);
}
```

#### Spacing in Components (from guidelines/components/)

**Hero Section Styling:**
```css
.hero-container {
  padding: var(--spacing-xl);        /* 24px */
  gap: var(--spacing-lg);            /* 16px between elements */
  margin-bottom: var(--spacing-2xl); /* 32px spacing */
}
```

**Button Spacing:**
```css
.button {
  padding: var(--spacing-sm) var(--spacing-md);  /* 8px 12px */
  margin: var(--spacing-xs);                      /* 4px */
}
```

#### Border & Shadow Tokens (from guidelines/responsive-design.md)

**Card Styling:**
```css
.card {
  border-radius: var(--border-radius-lg);  /* 12px */
  box-shadow: var(--shadow-md);            /* Medium elevation */
  border: 1px solid var(--color-border-primary);
}
```

**Focus States:**
```css
.button:focus {
  outline: 2px solid var(--color-border-focus);  /* Pink focus ring */
  outline-offset: 2px;
}
```

#### Accessibility Tokens (from guidelines/accessibility-report-feb-2025.md)

**WCAG 2.2 AA Compliant Combinations:**
```css
/* Success state: green text on dark background */
.success-text {
  color: var(--color-status-success);        /* 4.5:1 contrast */
  background: var(--color-bg-primary-dark);
}

/* Error state: red text on light background */
.error-message {
  color: var(--color-status-error);          /* 5.1:1 contrast */
  background: var(--color-warm-cream);
}
```

### Color Mapping Reference

**47 updated files use these mappings consistently:**

| Old Token | New Token | Semantic Purpose | File Count |
|-----------|-----------|------------------|-----------|
| `--wp--preset--color--neon-pink` | `--color-neon-pink` | Primary CTA, highlights | 15+ |
| `--wp--preset--color--neon-cyan` | `--color-neon-cyan` | Secondary accents | 8+ |
| `--wp--preset--color--neon-green` | `--color-neon-green` | Success states | 6+ |
| Hardcoded `#f5f1e8` | `--color-warm-cream` | Light backgrounds | 20+ |
| Hardcoded `#0a0a0a` | `--color-deepest-dark` | Dark backgrounds | 18+ |
| Hardcoded `#ff006e` | `--color-neon-pink` | Accents & borders | 12+ |

**Complete mapping available in:** [guidelines/DESIGN-TOKENS-REFERENCE.md](../../guidelines/DESIGN-TOKENS-REFERENCE.md)

---

## Token Categories & Inventory

### 1. Color Tokens (50+ tokens)

**9 Brand Primitives (Immutable):**

```scss
$color-deepest-dark        #0a0e27   Primary dark
$color-dark-purple         #2d1b4e   Secondary dark
$color-lighter-dark        #4a3a6b   Tertiary dark
$color-warm-cream          #f5f1e8   Primary light
$color-warm-tan            #cfc7bb   Secondary light
$color-warm-brown          #9d8b7e   Tertiary light
$color-accent-pink         #e94b8e   Primary accent
$color-accent-yellow       #f4d03f   Secondary accent
$color-accent-purple       #9b59b6   Tertiary accent
```text
**Semantic Color Roles:**

| Token | Value | RGB | Usage | WCAG AA |

|-------|-------|-----|-------|---------|
| `--color-bg-primary-dark` | `#0a0e27` | rgb(10, 14, 39) | Main dark background | 9.2:1 |

| `--color-bg-secondary-dark` | `#2d1b4e` | rgb(45, 27, 78) | Card/panel backgrounds | 7.1:1 |
| `--color-text-primary-dark` | `#f5f1e8` | rgb(245, 241, 232) | Main text on dark | 9.2:1 |

| `--color-text-secondary-dark` | `#c9b8d4` | rgb(201, 184, 212) | Muted text on dark | 7.1:1 |
| `--color-accent-pink` | `#e94b8e` | rgb(233, 75, 142) | CTAs, alerts | 5.2:1 |

| `--color-accent-pink-hover` | `#d63a7a` | rgb(214, 58, 122) | Pink hover state | 6.1:1 |
| `--color-status-success` | `#27ae60` | rgb(39, 174, 96) | Success states | 4.5:1 |

| `--color-status-error` | `#e74c3c` | rgb(231, 76, 60) | Error states | 5.1:1 |
| `--color-border-primary` | `#9d8b7e` | rgb(157, 139, 126) | Primary borders | 3.1:1 |

| `--color-border-focus` | `#e94b8e` | rgb(233, 75, 142) | Focus rings | 5.2:1 |

**[Complete color inventory in DESIGN-TOKEN-INVENTORY.md]**

### 2. Spacing Tokens (20+ tokens)

**8px Base Unit Scale:**

```scss
--spacing-xs       4px      (gap, tight spacing)
--spacing-sm       8px      (small padding)
--spacing-md       12px     (medium padding)
--spacing-lg       16px     (default padding)
--spacing-xl       24px     (large spacing)
--spacing-2xl      32px     (extra large)
--spacing-3xl      48px     (xxl spacing)
--spacing-4xl      64px     (huge spacing)
```text
**Usage Examples:**

```css
/_ Button padding _/
.button { padding: var(--spacing-sm) var(--spacing-md); }

/_ Card margins _/
.card { margin-bottom: var(--spacing-lg); }

/_ Grid gaps _/
.grid { gap: var(--spacing-md); }
```text
### 3. Typography Tokens (15+ tokens)

**Font Families:**

```scss
--font-family-heading      "Space Grotesk", sans-serif
--font-family-body         "Inter", sans-serif
--font-family-mono         "JetBrains Mono", monospace
```text
**Font Sizes:**

```scss
--font-size-xs             12px     (captions, labels)
--font-size-sm             14px     (small text)
--font-size-base           16px     (body text)
--font-size-lg             18px     (emphasis)
--font-size-xl             24px     (subheadings)
--font-size-2xl            32px     (headings)
--font-size-3xl            48px     (large headings)
```text
**Font Weights:**

```scss
--font-weight-light        300
--font-weight-regular      400
--font-weight-semibold     600
--font-weight-bold         700
--font-weight-black        900
```text
### 4. Shadow Tokens (8+ tokens)

**Elevation Levels (0–5):**

```scss
--shadow-sm                0 2px 4px rgba(0,0,0,0.1)
--shadow-md                0 4px 8px rgba(0,0,0,0.15)
--shadow-lg                0 8px 16px rgba(0,0,0,0.2)
--shadow-xl                0 12px 24px rgba(0,0,0,0.25)
--shadow-2xl               0 16px 32px rgba(0,0,0,0.3)
```text
### 5. Border Tokens (5+ tokens)

**Border Radius:**

```scss
--border-radius-sm         4px
--border-radius-md         8px
--border-radius-lg         12px
--border-radius-xl         16px
--border-radius-full       9999px
```text
**Border Width:**

```scss
--border-width-thin        1px
--border-width-base        2px
--border-width-thick       3px
```text
### 6. Z-Index Tokens (10+ tokens)

**Stacking Layers:**

```scss
--z-index-base             1       (normal)
--z-index-raised           10      (raised content)
--z-index-floating         100     (floating elements)
--z-index-modal            1000    (modals, dialogs)
--z-index-tooltip          1100    (tooltips)
--z-index-notification     1200    (notifications)
```text
### 7. Transition Tokens (5+ tokens)

**Animation Durations:**

```scss
--transition-fast          200ms
--transition-base          300ms
--transition-slow          500ms
--transition-slower        1000ms
```text
### 8. Easing Tokens (4+ tokens)

**Timing Functions:**

```scss
--easing-linear            cubic-bezier(0, 0, 1, 1)
--easing-ease-in           cubic-bezier(0.42, 0, 1, 1)
--easing-ease-out          cubic-bezier(0, 0, 0.58, 1)
--easing-ease-in-out       cubic-bezier(0.42, 0, 0.58, 1)
```text
---

## Usage Across File Types

### SCSS Files

```scss
// Use SCSS variable syntax with $ prefix
.button {
  padding: $spacing-sm $spacing-md;
  background-color: $color-accent-pink;
  color: $color-text-primary-dark;
  border-radius: $border-radius-md;
  transition: background-color $transition-base $easing-ease-in-out;
}

.button:hover {
  background-color: $color-accent-pink-hover;
}
```text
### CSS Files

```css
/_ Use CSS custom property syntax with var() _/
.button {
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-accent-pink);
  color: var(--color-text-primary-dark);
  border-radius: var(--border-radius-md);
  transition: background-color var(--transition-base) var(--easing-ease-in-out);
}

.button:hover {
  background-color: var(--color-accent-pink-hover);
}
```text
### JavaScript/TypeScript

```typescript
// Import tokens module
import { tokens } from '@/tokens';

export const ButtonStyles = {
  padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  backgroundColor: tokens.colors.accentPink,
  color: tokens.colors.textPrimaryDark,
  borderRadius: tokens.border.radiusMd,
};

// Or use CSS modules with var() syntax
import styles from './Button.module.css';

export const Button = () => (
  <button className={styles.button}>Click me</button>
);
```text
### JSON Files (Config, Tokens Export)

```json
{
  "colors": {
```text
"accent": {
```text
      "pink": "#e94b8e",
      "pinkHover": "#d63a7a",
      "pinkDisabled": "#f0a5c8"
```text
},
```text
```text
"text": {
```text
      "primaryDark": "#f5f1e8",
      "secondaryDark": "#c9b8d4"
```text
}
```text
  },
  "spacing": {
```text
"xs": "4px",
```text
```text
"sm": "8px",
```text
```text
"md": "12px",
```text
```text
"lg": "16px"
```text
  }
}
```text
### Markdown Files

```markdown
# Design Guidelines

Use the following tokens for consistent styling:

- **Text Colors:** Use `--color-text-primary-dark` for main text
- **Backgrounds:** Use `--color-bg-primary-dark` for page backgrounds
- **Spacing:** Use `--spacing-md` for padding and `--spacing-lg` for margins
- **Accents:** Use `--color-accent-pink` for primary CTAs

**Example:**

```text
.card {
  padding: var(--spacing-lg);
  background-color: var(--color-bg-secondary-dark);
  color: var(--color-text-primary-dark);
}
```text

---

## Adding New Tokens

### Process

1. **Identify the need**
   - What aspect of design? (color, spacing, typography, etc.)
   - Is there an existing token that fits?
   - If not, design the new token

2. **Follow naming convention**
   - Use pattern: `{category}-{semantic}[-{theme}][-{variant}][-{scale}]`
   - Ensure semantic purpose, not visual appearance
   - Check for conflicts with existing tokens

3. **Add to source file**
   - SCSS: `src/styles/_tokens-{category}.scss`
   - JSON: `src/tokens.json`
   - Update CSS variables in `:root {}`

4. **Document in inventory**
   - Add entry to `.github/specs/DESIGN-TOKEN-INVENTORY.md`
   - Include: name, value, RGB, use case, WCAG compliance notes
   - Provide before/after code examples

5. **Run validation**
   - `npm run lint:css` (verify token naming & usage)
   - `npm run build` (ensure no errors)
   - `npm test` (verify no regressions)

6. **Update documentation**
   - Update this file (DESIGN-SYSTEM-GUIDELINES.md)
   - Add to README.md summary
   - Update DEVELOPER-WORKFLOW.md if new discovery pattern needed

---

## Enforcement & Validation

### stylelint Rules

**No hardcoded colors (must use tokens):**

```text
/_ ❌ FAIL: Hardcoded color _/
.button { color: #e94b8e; }

/_ ✅ PASS: Token usage _/
.button { color: var(--color-accent-pink); }
```text

**No hardcoded spacing (must use tokens):**

```text
/_ ❌ FAIL: Hardcoded spacing _/
.button { padding: 12px 16px; }

/_ ✅ PASS: Token usage _/
.button { padding: var(--spacing-sm) var(--spacing-md); }
```text

### ESLint Rules (JavaScript/TypeScript)

**Require token imports:**

```text
/_ ❌ FAIL: Hardcoded value _/
const style = { color: '#e94b8e' };

/_ ✅ PASS: Token usage _/
import { tokens } from '@/tokens';
const style = { color: tokens.colors.accentPink };
```text

### Pre-commit Hook Validation

Runs before every commit:

```text
npm run lint:css              # CSS/SCSS validation
npm run lint:js               # JavaScript validation
npm run lint:json             # JSON schema validation
```text

Prevents commits with:
- Hardcoded colors without token equivalent
- Non-semantic token naming
- Unknown tokens
- Accessibility violations

---

## Migration Roadmap

### Spec 010: CSS Token Modernization ✅ COMPLETE

**Status:** Merged to main (Dec 10, 2026)
**Work:** Modernized token naming convention across 128 CSS files
**Result:** All tokens now semantic, theme-aware, and WCAG compliant
**Impact:** 1,690+ tests passing, zero visual regressions

**Key Decisions:**
- Semantic naming (purpose-first, not appearance)
- Theme-aware variables (dark/light support)
- 180+ tokens in 8 categories
- Backward-compatible via aliases

### Spec 008: CSS Migration Phase 2 ⏳ IN PROGRESS

**Status:** Dec 11–14, 2026 (Phase 1–3 remediation)
**Work:** Migrate 1,312 hardcoded colors → design tokens
  - Phase 1: Safe hex replacements (~220 instances, 227 actual)
  - Phase 2: RGB opacity variants (~100 instances)
  - Phase 3: Custom color review (~50 instances)
**Timeline:** 4 days, 11–17 hours total
**Success:** All 105 CSS files using tokens, zero hardcoded colors

### Spec 009: SASS Design System Migration 🔜 PLANNED

**Status:** Q1 2027 (after Spec 008 completes)
**Work:** Extend SASS implementation, component token usage patterns
**Timeline:** 2–3 weeks

---

## Developer Onboarding

### Quick Start: Find & Use a Token

**1. Identify what you need:**

```text
"I need a primary text color" → --color-text-primary-dark
"I need medium padding" → --spacing-md
"I need a large heading" → --font-size-lg
```text

**2. Search the inventory:**

```text
# Find all color tokens
grep "color-" .github/specs/DESIGN-TOKEN-INVENTORY.md

# Find token by keyword
grep -i "accent" .github/specs/DESIGN-TOKEN-INVENTORY.md
```text

**3. Use in your code:**

```text
/_ CSS/SCSS _/
.component { color: var(--color-text-primary-dark); }
```text

```text
/_ JavaScript/TypeScript _/
import { tokens } from '@/tokens';
const textColor = tokens.colors.textPrimaryDark;
```text

```text
<!-- Markdown -->
Use `--color-text-primary-dark` for primary text.
```text

---

## FAQ & Troubleshooting

### Q: What if I need a color not in the palette?

**A:** Follow the "Adding New Tokens" process above. First, check if an existing token fits. If not:
1. Design the new token
2. Add to `_tokens-colors.scss`
3. Document in inventory
4. Run linting validation
5. Update CLAUDE.md if significant

### Q: Can I use hardcoded values?

**A:** Only in rare cases (e.g., vendor branding colors). Otherwise:
- ❌ Never hardcode colors, spacing, typography, or shadows
- ✅ Always use tokens
- 📝 Document exceptions in code comments

### Q: How do I theme my component?

**A:** Use theme-aware tokens:

```text
:root {
  --color-text: var(--color-text-primary-dark);
}

:root[data-theme="light"] {
  --color-text: var(--color-text-primary-light);
}

.component {
  color: var(--color-text);  /_ Automatically switches themes _/
}
```text

### Q: What's the difference between SCSS variables and CSS custom properties?

| Feature | SCSS `$var` | CSS `var()` |

|---------|-----------|-----------|
| Runtime changes | ❌ No | ✅ Yes |

| Theme switching | ❌ No | ✅ Yes |
| Performance | ✅ No overhead | 📊 Minimal |

| IDE support | ✅ Excellent | 📊 Good |
| Deprecation | ⚠️ Legacy | ✅ Future |

**Recommendation:** Use CSS custom properties (`var()`) for new code. SCSS variables for tooling/calculations only.

---

## Related Resources

- **Token Inventory:** `.github/specs/DESIGN-TOKEN-INVENTORY.md` (complete 180+ token listing)
- **Migration Roadmap:** `.github/specs/DESIGN-SYSTEM-MIGRATION-ROADMAP.md` (Specs 008/009/010 timeline)
- **Spec 010:** `.github/specs/010-css-token-modernization/` (modernization spec & results)
- **Spec 008:** `.github/specs/008-css-migration-phase2/` (color remediation in progress)
- **Developer Workflow:** `src/styles/DEVELOPER-WORKFLOW.md` (discovery patterns, IDE snippets)
- **Component Migration:** `src/styles/COMPONENT-MIGRATION.md` (step-by-step refactoring guide)
- **Styles README:** `src/styles/README.md` (quick reference, examples)

---

**Last Consolidated:** 2026-12-10
**Next Review:** After Spec 008 completion (Dec 15, 2026)
**Maintenance:** Update when new tokens added or specs change

---

🎯 **Master reference for all design system guidance. Single source of truth for consistent token usage across SCSS, CSS, JS, JSON, and Markdown files.**
