# CSS Migration Guide: Design Tokens & Token-Based Styling

**Date:** December 10, 2026  
**Specification:** Spec 008 — CSS Migration & Page Design Alignment  
**Status:** Reference Guide for Phase 2 Migrations  
**Audience:** Developers migrating component pages from hardcoded CSS to design tokens

---

## Overview

This guide documents how to migrate existing CSS to the **Design System v2.0** token-based architecture. The design system uses **116 CSS variables** organized by semantic role (colors, typography, spacing, shadows) that adapt automatically to light/dark themes.

**Key principles:**
- **Replace hardcoded values** with semantic token references
- **Respect theme context** (tokens resolve differently in light/dark modes)
- **Prioritize readability** over perfect 1:1 color matching
- **Test accessibility** after each migration (WCAG 2.2 AA minimum)

---

## 1. How to Map Old CSS → New Tokens

### Step 1: Identify the Pattern
Scan your component CSS for hardcoded values:
- **Colors:** `#f6f2eb`, `rgb(255 58 174 / 15%)`, hex/rgb values
- **Typography:** `font-size: 48px`, `font-weight: 700`, `font-family: "Space Grotesk"`
- **Spacing:** `padding: 16px`, `margin: 24px`, `gap: 8px`
- **Shadows:** `box-shadow: 0 2px 8px ...`, `text-shadow: 0 0 10px ...`

### Step 2: Find the Token Category
Use the audit report (`.github/reports/CSS-AUDIT-REPORT.md`) to find which token category matches your value. Categories include:
- **Color tokens** (21 patterns) → `--color-*`, `--button-*`, `--form-*`, `--card-*`
- **Typography tokens** (8 patterns) → `--font-heading-*`, `--font-body-*`
- **Spacing tokens** (6 patterns) → `--spacing-*` scale
- **Shadow tokens** (2 patterns) → `--card-shadow-*`
- **Border tokens** (4+ patterns) → `--border-*`

### Step 3: Replace with Token Reference
Replace the hardcoded value with `var(--token-name)`:

```css
/* OLD: Hardcoded value */
color: #f6f2eb;

/* NEW: Token reference */
color: var(--color-primary-text);
```

### Step 4: Verify Token Exists
Check `.github/specs/008-css-migration-phase2/design-system-v2.md` or `src/styles/_design-tokens.scss` to confirm the token is defined. If missing, create an issue in the Spec 008 tracking.

### Step 5: Test in Both Themes
After migration, test your component in both **light** and **dark** themes to ensure tokens resolve correctly. Tokens like `--color-primary-text` automatically switch contexts based on `data-theme="light"` or `data-theme="dark"`.

---

## 2. Common Migration Patterns

### Pattern 1: Primary & Secondary Text Colors

**Use Case:** Navigation links, headings, body text, labels

**Before:**
```css
.nav-link {
  color: #f6f2eb;  /* warm-cream */
}

.section-title {
  color: #0b0b10;  /* deepest-dark */
}

.meta-text {
  color: #9c9488;  /* warm-brown */
}
```

**After:**
```css
.nav-link {
  color: var(--color-primary-text);  /* resolves to warm-cream in dark */
}

.section-title {
  color: var(--color-primary-text);  /* resolves contextually */
}

.meta-text {
  color: var(--color-tertiary-text);  /* resolves to warm-tan in dark */
}
```

**Token Reference:**
- Primary text: `--color-primary-text` → warm-cream (dark), deepest-dark (light)
- Secondary text: `--color-secondary-text` → warm-tan (dark), dark-purple (light)
- Tertiary text: `--color-tertiary-text` → warm-tan (dark), dark-purple (light)

---

### Pattern 2: Accent Colors (Pink, Yellow, Purple)

**Use Case:** Hover states, focus rings, neon effects, links, search highlights

**Before:**
```css
.button-primary:hover {
  color: #ff3aae;  /* accent-pink */
}

.search-highlight {
  background-color: #f4ff3c;  /* accent-yellow */
}

.text-effect {
  text-shadow: 0 0 10px #8a63ff;  /* accent-purple */
}
```

**After:**
```css
.button-primary:hover {
  color: var(--color-accent-pink-dark);
}

.search-highlight {
  background-color: var(--color-accent-yellow-dark);
}

.text-effect {
  text-shadow: 0 0 10px var(--color-accent-purple-dark);
}
```

**Token Reference:**
- `--color-accent-pink-dark` → #ff3aae (dark), adjusted for light theme
- `--color-accent-yellow-dark` → #f4ff3c (dark), adjusted for light theme
- `--color-accent-purple-dark` → #8a63ff (dark), adjusted for light theme

---

### Pattern 3: Button States (Primary, Secondary, Disabled)

**Use Case:** CTAs, form submission, navigation buttons

**Before:**
```css
.button-primary {
  background-color: #0b0b10;  /* deepest-dark */
  color: #f6f2eb;  /* warm-cream */
  border: 2px solid #ff3aae;  /* accent-pink */
}

.button-primary:hover {
  background-color: #171722;  /* lighter-dark */
}

.button-primary:disabled {
  background-color: #2d2436;  /* dark-purple */
  color: #7a6f63;  /* disabled gray */
}
```

**After:**
```css
.button-primary {
  background-color: var(--button-bg-primary);
  color: var(--button-text-primary);
  border: 2px solid var(--button-border-primary);
  transition: background-color 200ms ease;  /* use --nav-transition if consistent */
}

.button-primary:hover {
  background-color: var(--button-bg-primary-hover);
}

.button-primary:disabled {
  background-color: var(--button-bg-disabled);
  color: var(--button-text-disabled);
  cursor: not-allowed;
  opacity: 0.6;
}
```

**Token Reference:**
- Primary BG: `--button-bg-primary` → deepest-dark (dark)
- Primary text: `--button-text-primary` → warm-cream (dark)
- Primary border: `--button-border-primary` → accent-pink (dark)
- Primary hover BG: `--button-bg-primary-hover` → lighter-dark (dark)
- Disabled BG: `--button-bg-disabled` → dark-purple (dark)
- Disabled text: `--button-text-disabled` → warm-brown (dark)

---

### Pattern 4: Form Input States (Default, Focus, Error)

**Use Case:** Text inputs, textareas, selects, checkboxes

**Before:**
```css
input {
  background-color: #171722;  /* lighter-dark */
  border: 1px solid #9c9488;  /* warm-brown */
  color: #f6f2eb;  /* warm-cream */
  padding: 8px 12px;
}

input:focus {
  border-color: #ff3aae;  /* accent-pink */
  box-shadow: 0 0 0 2px rgba(255, 58, 174, 0.1);
  outline: none;
}

input.error {
  border-color: #ff3aae;  /* error red (using pink as default) */
  color: #f6f2eb;
}

input::placeholder {
  color: #9c9488;  /* warm-brown */
}
```

**After:**
```css
input {
  background-color: var(--form-input-bg);
  border: 1px solid var(--form-input-border);
  color: var(--form-input-text);
  padding: var(--spacing-8px) var(--spacing-12px);
  transition: border-color 200ms ease, box-shadow 200ms ease;
}

input:focus {
  border-color: var(--form-input-border-focused);
  box-shadow: 0 0 0 2px var(--form-input-border-focused);
  outline: none;
}

input.error {
  border-color: var(--form-input-error-border);
  color: var(--form-input-error-text);
}

input::placeholder {
  color: var(--form-input-placeholder);
}
```

**Token Reference:**
- Input BG: `--form-input-bg` → lighter-dark (dark)
- Input border: `--form-input-border` → warm-brown (dark)
- Input text: `--form-input-text` → warm-cream (dark)
- Focused border: `--form-input-border-focused` → accent-pink (dark), accent-purple (light)
- Error border: `--form-input-error-border` → accent-pink (dark)
- Error text: `--form-input-error-text` → warm-cream (dark)
- Placeholder: `--form-input-placeholder` → warm-tan (dark)

---

### Pattern 5: Typography (Headings, Body, UI Text)

**Use Case:** Page titles, section headings, body paragraphs, button labels, form labels

**Before:**
```css
.hero-title {
  font-family: "Space Grotesk", sans-serif;
  font-size: 48px;
  font-weight: 700;
  line-height: 1.2;
  color: #f6f2eb;
}

p {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
  color: #f6f2eb;
}

.button-label {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
}
```

**After:**
```css
.hero-title {
  font-family: var(--font-heading);
  font-size: var(--font-heading-size-48);
  font-weight: var(--font-heading-weight-700);
  line-height: 1.2;  /* keep line-height; not tokenized */
  color: var(--color-primary-text);
}

p {
  font-family: var(--font-body);
  font-size: var(--font-body-size-16);
  font-weight: var(--font-body-weight-400);
  line-height: 1.6;  /* keep line-height; not tokenized */
  color: var(--color-primary-text);
}

.button-label {
  font-family: var(--font-body);
  font-size: var(--font-body-size-14);
  font-weight: var(--font-body-weight-600);
  text-transform: uppercase;
}
```

**Token Reference:**
- Heading family: `--font-heading` → "Space Grotesk", system-ui, sans-serif
- Heading sizes: `--font-heading-size-24`, `-size-32`, `-size-40`, `-size-48`
- Heading weights: `--font-heading-weight-600`, `-weight-700`
- Body family: `--font-body` → "Inter", system-ui, sans-serif
- Body sizes: `--font-body-size-14`, `-size-16`, `-size-18`
- Body weights: `--font-body-weight-400`, `-weight-500`, `-weight-600`

---

### Pattern 6: Card Styling (Default, Hover, Border)

**Use Case:** Portfolio cards, event cards, content panels, featured sections

**Before:**
```css
.card {
  background-color: #12121a;  /* dark-purple */
  border: 1px solid #171722;  /* lighter-dark */
  border-radius: 8px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 30%);
  padding: 16px;
}

.card:hover {
  border-color: #ff3aae;  /* accent-pink */
  box-shadow: 0 4px 12px rgb(255 58 174 / 15%);
  transform: translateY(-2px);
}
```

**After:**
```css
.card {
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 8px;
  box-shadow: var(--card-shadow);
  padding: var(--spacing-16px);
  transition: border-color 200ms ease, box-shadow 200ms ease, transform 200ms ease;
}

.card:hover {
  border-color: var(--card-border-hover);
  box-shadow: var(--card-shadow-hover);
  transform: translateY(-2px);
}
```

**Token Reference:**
- Card BG: `--card-bg` → dark-purple (dark)
- Card border: `--card-border` → lighter-dark (dark)
- Card border hover: `--card-border-hover` → accent-pink (dark)
- Card shadow: `--card-shadow` → 0 2px 8px rgb(0 0 0 / 30%)
- Card shadow hover: `--card-shadow-hover` → 0 4px 12px rgb(255 58 174 / 15%)

---

## 3. Anti-Patterns to Avoid

### ❌ Anti-Pattern 1: Mixing Hardcoded & Tokens

**Problem:** Inconsistent theme behavior; some values won't switch with theme

```css
/* BAD: Mix of hardcoded and tokens */
.card {
  background-color: var(--card-bg);  /* token */
  border: 1px solid #171722;  /* hardcoded! */
  color: var(--color-primary-text);  /* token */
}
```

**Solution:** Use tokens consistently

```css
/* GOOD: All tokens */
.card {
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  color: var(--color-primary-text);
}
```

---

### ❌ Anti-Pattern 2: Creating New Color Variables Instead of Using Tokens

**Problem:** Duplicates token system; defeats purpose of theming

```css
/* BAD: Custom variable */
:root {
  --my-custom-color: #f6f2eb;
}

.text {
  color: var(--my-custom-color);  /* won't switch themes */
}
```

**Solution:** Use existing design tokens

```css
/* GOOD: Design system token */
.text {
  color: var(--color-primary-text);  /* switches with theme */
}
```

---

### ❌ Anti-Pattern 3: Ignoring Line-Height & Letter-Spacing

**Problem:** Tokens don't include line-height/letter-spacing; developers leave them out

```css
/* BAD: Missing line-height */
.heading {
  font-family: var(--font-heading);
  font-size: var(--font-heading-size-48);
  /* line-height missing = browser default! */
}
```

**Solution:** Always include line-height (keep existing values; not tokenized yet)

```css
/* GOOD: Include line-height */
.heading {
  font-family: var(--font-heading);
  font-size: var(--font-heading-size-48);
  font-weight: var(--font-heading-weight-700);
  line-height: 1.2;  /* design system standard */
}
```

---

### ❌ Anti-Pattern 4: Hardcoding Opacity When Tokens Have Transparent Variants

**Problem:** Hardcoded opacity doesn't respect theme

```css
/* BAD: Custom opacity */
.modal-backdrop {
  background-color: rgba(11, 11, 16, 0.5);  /* hardcoded */
}
```

**Solution:** Use modal/overlay tokens

```css
/* GOOD: Use overlay token */
.modal-backdrop {
  background-color: var(--nav-overlay-bg-dark);  /* 70% opacity token */
  /* or */
  background-color: var(--modal-backdrop-bg);
}
```

---

### ❌ Anti-Pattern 5: Inconsistent Transition Timing

**Problem:** Each component has different transition speeds; feels janky

```css
/* BAD: Random transition values */
.card {
  transition: border-color 100ms ease;
}

.button {
  transition: background-color 300ms linear;
}

.link {
  transition: color 150ms ease-in;
}
```

**Solution:** Use consistent timing from tokens

```css
/* GOOD: Reuse transition token */
.card {
  transition: border-color var(--nav-transition);
}

.button {
  transition: background-color var(--nav-transition);
}

.link {
  transition: color var(--nav-transition);
}
```

**Standard transition:** `--nav-transition: 200ms ease`

---

## 4. MUI Override Strategy

### Context: Why MUI Needs Overrides

Material-UI (MUI) components ship with their own default theme. To use the TOA design system v2.0 tokens in MUI, we override its theme configuration.

### Location of MUI Theme File

Check `.github/specs/008-css-migration-phase2/mui-theme-config.md` for the current MUI theme file location (typically `src/theme/theme.ts` or `src/mui/theme.js`).

### Strategy 1: Override Palette Colors

**Goal:** Replace MUI's default colors with TOA palette

```typescript
// MUI theme file (pseudo-code)
const theme = createTheme({
  palette: {
    primary: {
      main: 'var(--color-accent-pink-dark)',  // TOA accent-pink
      light: 'var(--color-accent-purple-dark)',
      dark: 'var(--color-accent-pink-dark)',
    },
    secondary: {
      main: 'var(--color-accent-yellow-dark)',  // TOA accent-yellow
    },
    background: {
      default: 'var(--color-deepest-dark)',  // TOA deepest-dark
      paper: 'var(--color-panel)',  // TOA panel
    },
    text: {
      primary: 'var(--color-primary-text)',
      secondary: 'var(--color-secondary-text)',
      disabled: 'var(--color-tertiary-text)',
    },
  },
});
```

---

### Strategy 2: Override Component Styles

**Goal:** Apply TOA design tokens to MUI components

```typescript
// In MUI theme config
const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--button-bg-primary)',
          color: 'var(--button-text-primary)',
          '&:hover': {
            backgroundColor: 'var(--button-bg-primary-hover)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiInput-root': {
            backgroundColor: 'var(--form-input-bg)',
            color: 'var(--form-input-text)',
          },
        },
      },
    },
  },
});
```

---

### Strategy 3: Typography Overrides

```typescript
const theme = createTheme({
  typography: {
    fontFamily: 'var(--font-body)',
    h1: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--font-heading-size-48)',
      fontWeight: 'var(--font-heading-weight-700)',
    },
    h2: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--font-heading-size-40)',
      fontWeight: 'var(--font-heading-weight-700)',
    },
    body1: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--font-body-size-16)',
      fontWeight: 'var(--font-body-weight-400)',
    },
  },
});
```

---

## 5. Testing Checklist for Migrated Pages

After migrating a page to design tokens, run this checklist before marking complete:

### Visual Testing
- [ ] **Light theme:** Page renders correctly with all tokens switched to light values
- [ ] **Dark theme:** Page renders correctly with all tokens switched to dark values
- [ ] **Theme toggle:** Switching between light/dark shows no flash or layout shift
- [ ] **No hardcoded colors visible:** Inspect element; find no `#hex`, `rgb()`, `hsl()` values (except in comments)

### Accessibility Testing (WCAG 2.2 AA Minimum)
- [ ] **Text contrast:** All text meets 4.5:1 ratio for normal, 3:1 for large text
- [ ] **Focus rings:** Keyboard navigation shows visible focus indicators (6:1+ contrast, minimum 2px)
- [ ] **Color alone:** Information isn't conveyed by color alone (use text, icons, patterns)
- [ ] **Touch targets:** Buttons, links, form inputs are 44×44px minimum (accessibility requirement)

### Component Testing
- [ ] **Buttons:** Primary, secondary, disabled states render with correct tokens
- [ ] **Form inputs:** Focus, placeholder, error states use correct tokens
- [ ] **Cards/panels:** Border, shadow, hover states use correct tokens
- [ ] **Typography:** Headings, body, labels use correct font tokens
- [ ] **Navigation:** Links, hover, active states use correct color tokens

### Responsive Testing (Mobile, Tablet, Desktop)
- [ ] **Mobile (<768px):** Tokens apply correctly; no layout breaks
- [ ] **Tablet (768–1023px):** Tokens apply correctly; spacing tokens adjust if responsive
- [ ] **Desktop (≥1024px):** Tokens apply correctly; full layout renders

### Linting & Build Verification
- [ ] **CSS lint passes:** `npm run lint:css:check` returns no errors
- [ ] **Build succeeds:** `npm run build` completes without warnings related to tokens
- [ ] **Tests pass:** `npm test` shows all 1169 tests passing
- [ ] **No console errors:** Browser DevTools console is clean (no color/token warnings)

### Browser Compatibility (if applicable)
- [ ] **Chrome/Edge:** Page renders correctly with all tokens
- [ ] **Firefox:** Page renders correctly with all tokens
- [ ] **Safari:** Page renders correctly with all tokens
- [ ] **Mobile browsers:** iOS Safari, Chrome Mobile render correctly

---

## 6. Troubleshooting Common Issues

### Issue 1: Token Not Resolving (Shows as "var(--color-primary-text)")

**Cause:** Token not defined in design system

**Solution:**
1. Check `.github/specs/008-css-migration-phase2/design-system-v2.md` for token name
2. If missing, file an issue on Spec 008 tracking
3. Meanwhile, use a similar token or file for follow-up

---

### Issue 2: Light Theme Colors Are Too Dark / Hard to Read

**Cause:** Token design didn't account for light theme contrast

**Solution:**
1. Report to Spec 008 team with screenshot
2. Use alt token (e.g., `--color-primary-text` → `--color-secondary-text`) temporarily
3. Wait for token adjustment in design system update

---

### Issue 3: MUI Component Styles Not Applying

**Cause:** Specificity issue; MUI's default styles override token

**Solution:**
1. Check MUI theme file for component overrides
2. Use `!important` only as last resort (or file bug in Spec 008)
3. Use `sx` prop on individual components:
   ```tsx
   <Button sx={{ backgroundColor: 'var(--button-bg-primary)' }} />
   ```

---

## 7. Quick Reference: Token Categories

| Category | Examples | Use Case |
|----------|----------|----------|
| **Color** | `--color-primary-text`, `--color-accent-pink-dark`, `--button-bg-primary` | Text, backgrounds, borders, effects |
| **Typography** | `--font-heading-size-48`, `--font-body-weight-400`, `--font-heading` | Font family, size, weight |
| **Spacing** | `--spacing-8px`, `--spacing-16px`, `--spacing-24px` | Padding, margin, gap |
| **Shadows** | `--card-shadow`, `--card-shadow-hover` | Box shadows, depth |
| **Borders** | `--card-border`, `--form-input-border` | Border colors, widths |
| **Transitions** | `--nav-transition` | Timing and easing |

---

## 8. Getting Help

- **Token questions:** See `.github/specs/008-css-migration-phase2/design-system-v2.md`
- **Audit report:** `.github/reports/CSS-AUDIT-REPORT.md`
- **MUI strategy:** `.github/specs/008-css-migration-phase2/mui-theme-config.md`
- **Implementation plan:** `.github/specs/008-css-migration-phase2/plan.md`

---

**Last Updated:** December 10, 2026  
**Maintained by:** Spec 008 Team (Claude Haiku 4.5 + Ash Shaw)
