# CSS Migration Guide: Design System v2.0

**Phase:** 1.2 (Global Styles Update)  
**Date:** 2026-12-09  
**Status:** ✅ Ready for Implementation  

---

## Overview

This guide explains how to migrate existing CSS to use the new Design System v2.0 tokens. The design system includes:

- **116 CSS custom properties** (colors, typography, spacing, shadows, borders)
- **9-color palette** (deepest-dark, dark-purple, lighter-dark, warm-cream, warm-tan, warm-brown, accent-pink, accent-yellow, accent-purple)
- **Semantic color roles** (primary/secondary/tertiary text, button states, form inputs, navigation, cards)
- **Spacing scale** (xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, 2xl: 48px)
- **Border-radius scale** (none, tight: 4px, default: 8px, large: 12px, circle: 50%)
- **Typography tokens** (Space Grotesk for headings, Inter for body/UI; sizes 12–48px; weights 400–700)
- **Shadow tokens** (card-shadow, card-shadow-hover)

---

## Token Reference

### Colors: Primary & Secondary Roles

**Primary Text/Background (Headlines, Body Copy)**
```css
/* OLD */
color: #f6f2eb;
background-color: #0b0b10;

/* NEW */
color: var(--color-primary-text);       /* warm-cream in dark */
background-color: var(--color-primary-bg); /* deepest-dark in dark */
```

**Secondary Text/Background (Metadata, Secondary Actions)**
```css
/* OLD */
color: #cfc7bb;
background-color: #12121a;

/* NEW */
color: var(--color-secondary-text);      /* warm-tan in dark */
background-color: var(--color-secondary-bg); /* dark-purple in dark */
```

**Tertiary Text (Muted, Captions)**
```css
/* OLD */
color: #9c9488;

/* NEW */
color: var(--color-tertiary-text);  /* warm-tan in dark, 11.72:1 AAA */
```

---

### Colors: Semantic Component Roles

**Button Primary (High-Emphasis Call-to-Action)**
```css
/* OLD */
.button-primary {
  background-color: #0b0b10;
  color: #f6f2eb;
  border: 2px solid #ff3aae;
}
.button-primary:hover {
  background-color: #171722;
}
.button-primary:disabled {
  background-color: #12121a;
  color: #9c9488;
}

/* NEW */
.button-primary {
  background-color: var(--button-bg-primary);
  color: var(--button-text-primary);
  border: 2px solid var(--button-border-primary);
}
.button-primary:hover {
  background-color: var(--button-bg-primary-hover);
}
.button-primary:disabled {
  background-color: var(--button-bg-disabled);
  color: var(--button-text-disabled);
  cursor: not-allowed;
}
```

**Form Inputs (Text Fields, Textareas)**
```css
/* OLD */
input {
  background-color: #171722;
  border: 1px solid #9c9488;
  color: #f6f2eb;
}
input:focus {
  border-color: #ff3aae;
  box-shadow: 0 0 0 2px rgba(255, 58, 174, 0.1);
}

/* NEW */
input {
  background-color: var(--form-input-bg);
  border: 1px solid var(--form-input-border);
  color: var(--form-input-text);
  font-family: var(--font-body);
  font-size: var(--font-body-size-16);
}
input:focus {
  border-color: var(--form-input-border-focused);
  box-shadow: 0 0 0 2px var(--form-input-border-focused);
  outline: none;
}
input::placeholder {
  color: var(--form-input-placeholder);
}
input.error {
  border-color: var(--form-input-error-border);
  color: var(--form-input-error-text);
}
```

**Card (Content Container)**
```css
/* OLD */
.card {
  background-color: #12121a;
  border: 1px solid #171722;
  box-shadow: 0 2px 8px rgb(0 0 0 / 30%);
  transition: border-color 200ms ease, box-shadow 200ms ease;
}
.card:hover {
  border-color: #ff3aae;
  box-shadow: 0 4px 12px rgb(255 58 174 / 15%);
}

/* NEW */
.card {
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  box-shadow: var(--card-shadow);
  border-radius: var(--radius-default);
  transition: border-color var(--nav-transition), box-shadow var(--nav-transition);
}
.card:hover {
  border-color: var(--card-border-hover);
  box-shadow: var(--card-shadow-hover);
}
```

**Navigation Links**
```css
/* OLD */
.nav-link {
  color: #f6f2eb;
  font-weight: 600;
  text-decoration: none;
}
.nav-link:hover {
  text-decoration-color: #ff3aae;
  font-weight: 700;
}
.nav-link[aria-current="page"] {
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: #ff3aae;
}

/* NEW */
.nav-link {
  color: var(--nav-link-color);
  font-weight: var(--font-heading-weight-600);
  text-decoration: none;
  font-size: var(--font-ui-size-16);
}
.nav-link:hover {
  color: var(--nav-link-color-hover);
  text-decoration-color: var(--nav-underline-active);
  font-weight: var(--font-heading-weight-700);
  transition: color var(--nav-transition), text-decoration-color var(--nav-transition);
}
.nav-link[aria-current="page"] {
  font-weight: var(--font-heading-weight-700);
  text-decoration: underline;
  text-decoration-color: var(--nav-underline-active);
  text-decoration-thickness: var(--nav-underline-thickness);
  text-underline-offset: var(--nav-underline-offset);
}
```

---

### Accent Colors (Pink, Yellow, Purple)

**Pink Accent (Primary Call-to-Action, Errors)**
```css
/* OLD */
.highlight { color: #ff3aae; }
.error { border-color: #ff3aae; }

/* NEW */
.highlight { color: var(--color-accent-pink-dark); }
.error { border-color: var(--form-input-error-border); } /* accent-pink */
```

**Yellow Accent (Warnings, Secondary)**
```css
/* OLD */
.warning { border-color: #f4ff3c; }

/* NEW */
.warning { border-color: var(--color-accent-yellow-dark); }
```

**Purple Accent (Tertiary, Form Focus in Light Mode)**
```css
/* OLD */
.tertiary { color: #8a63ff; }

/* NEW */
.tertiary { color: var(--color-accent-purple-dark); }

/* Light mode: use as form focus indicator */
input:focus {
  border-color: var(--form-input-border-focused); /* accent-purple in light */
}
```

---

### Spacing Scale

**Token Mapping**
```
--spacing-xs:   4px   ($spacing-xs-css in SCSS)
--spacing-sm:   8px   ($spacing-sm-css in SCSS)
--spacing-md:  16px   ($spacing-md-css in SCSS)
--spacing-lg:  24px   ($spacing-lg-css in SCSS)
--spacing-xl:  32px   ($spacing-xl-css in SCSS)
--spacing-2xl: 48px   ($spacing-2xl-css in SCSS)
```

**Padding & Margin Migration**
```css
/* OLD */
.section { padding: 24px 16px; margin-bottom: 16px; }
.card { padding: 16px; }
.button { padding: 12px 20px; }

/* NEW */
.section { 
  padding: var(--spacing-lg) var(--spacing-md);
  margin-bottom: var(--spacing-md);
}
.card { 
  padding: var(--spacing-md);
}
.button { 
  padding: var(--spacing-sm) var(--spacing-lg);
}
```

**Gap in Flexbox/Grid**
```css
/* OLD */
.flex-container { gap: 16px; }
.grid-layout { gap: 24px; }

/* NEW */
.flex-container { gap: var(--spacing-md); }
.grid-layout { gap: var(--spacing-lg); }
```

---

### Border-Radius Scale

**Token Mapping**
```
--radius-none:    0px  ($radius-none-css in SCSS)
--radius-tight:   4px  ($radius-tight-css in SCSS)
--radius-default: 8px  ($radius-default-css in SCSS)
--radius-large:  12px  ($radius-large-css in SCSS)
--radius-circle: 50%   ($radius-circle-css in SCSS)
```

**Border-Radius Migration**
```css
/* OLD */
.button { border-radius: 8px; }
.card { border-radius: 8px; }
.input { border-radius: 4px; }
.avatar { border-radius: 50%; }

/* NEW */
.button { border-radius: var(--radius-default); }
.card { border-radius: var(--radius-default); }
.input { border-radius: var(--radius-tight); }
.avatar { border-radius: var(--radius-circle); }
```

---

### Typography Scale

**Font Family Migration**
```css
/* OLD */
h1, h2, h3 { font-family: "Space Grotesk", sans-serif; }
p, body { font-family: "Inter", sans-serif; }
button, label { font-family: "Inter", sans-serif; }

/* NEW */
h1, h2, h3 { font-family: var(--font-heading); }
p, body { font-family: var(--font-body); }
button, label { font-family: var(--font-ui); }
```

**Font Size Migration**
```css
/* OLD */
.h1 { font-size: 48px; }
.h2 { font-size: 40px; }
.h3 { font-size: 32px; }
.body { font-size: 16px; }
.small { font-size: 14px; }
.caption { font-size: 12px; }

/* NEW */
.h1 { font-size: var(--font-heading-size-48); }
.h2 { font-size: var(--font-heading-size-40); }
.h3 { font-size: var(--font-heading-size-32); }
.body { font-size: var(--font-body-size-16); }
.small { font-size: var(--font-body-size-14); }
.caption { font-size: var(--font-ui-size-12); }
```

**Font Weight Migration**
```css
/* OLD */
.heading { font-weight: 700; }
.button { font-weight: 600; }
.body { font-weight: 400; }

/* NEW */
.heading { font-weight: var(--font-heading-weight-700); }
.button { font-weight: var(--font-ui-weight-600); }
.body { font-weight: var(--font-body-weight-400); }
```

---

### Shadows

**Card Shadow**
```css
/* OLD */
.card {
  box-shadow: 0 2px 8px rgb(0 0 0 / 30%);
}
.card:hover {
  box-shadow: 0 4px 12px rgb(255 58 174 / 15%);
}

/* NEW */
.card {
  box-shadow: var(--card-shadow);
}
.card:hover {
  box-shadow: var(--card-shadow-hover);
}
```

---

## Implementation Workflow

### Step 1: Identify Hardcoded Values
Search for hardcoded colors, spacing, font sizes, and shadows in CSS files.

```bash
# Find hardcoded hex colors
grep -r "#[0-9a-fA-F]\{6\}" src/styles/blocks --include="*.css"

# Find hardcoded padding/margin
grep -r "padding:\|margin:" src/styles/blocks --include="*.css" | grep -v "var("

# Find hardcoded font sizes
grep -r "font-size:" src/styles/blocks --include="*.css" | grep -v "var("
```

### Step 2: Create Token Migration Map
For each file, map old values to new tokens:

| Old Value | New Token | Notes |
|-----------|-----------|-------|
| `#f6f2eb` | `var(--color-primary-text)` | Warm cream primary text |
| `#0b0b10` | `var(--color-primary-bg)` | Deepest dark background |
| `16px` padding | `var(--spacing-md)` | Medium spacing |
| `24px` padding | `var(--spacing-lg)` | Large spacing |
| `8px` radius | `var(--radius-default)` | Default border-radius |

### Step 3: Apply Migrations
Replace hardcoded values with token references:

```css
/* OLD */
.section {
  padding: 24px 16px;
  margin-bottom: 16px;
  background-color: #0b0b10;
  color: #f6f2eb;
  border-radius: 8px;
}

/* NEW */
.section {
  padding: var(--spacing-lg) var(--spacing-md);
  margin-bottom: var(--spacing-md);
  background-color: var(--color-primary-bg);
  color: var(--color-primary-text);
  border-radius: var(--radius-default);
}
```

### Step 4: Validate
- Run `npm run lint:css` to check for syntax errors
- Run `npm test` to ensure tests still pass
- Verify visual appearance in both light and dark themes
- Check accessibility (contrast ratios, focus indicators)

---

## Anti-Patterns to Avoid

### ❌ Mixing Hardcoded and Token Values
```css
/* DON'T */
.section {
  padding: 24px var(--spacing-md);  /* Mix of px and token */
  color: #f6f2eb;                   /* Hardcoded color */
}
```

### ❌ Using Old WordPress Presets
```css
/* DON'T */
background-color: var(--wp--preset--color--neutral-900);  /* Legacy */
```

### ❌ Creating Inline Shadows
```css
/* DON'T */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);  /* Inline value */

/* DO */
box-shadow: var(--card-shadow);  /* Use token */
```

### ❌ Hardcoding Theme-Specific Colors
```css
/* DON'T */
color: #12121a;  /* Dark mode specific, won't work in light */

/* DO */
color: var(--color-secondary-text);  /* Contextual to theme */
```

---

## Checklist for Phase 1.2

- [ ] Spacing tokens added to `_design-tokens.scss`
- [ ] Border-radius tokens added to `_design-tokens.scss`
- [ ] SCSS variable bridges created in `_spacing.scss`
- [ ] SCSS variable bridges created in `_dimensions.scss`
- [ ] Global styles (`_base.scss`, `_globals.scss`) updated with tokens
- [ ] Component base styles (`src/app/admin/components/`) use tokens
- [ ] Migration guide document created (this file)
- [ ] All tests passing (`npm test`)
- [ ] CSS linting clean (`npm run lint:css`)
- [ ] Visual regression tested (light and dark themes)
- [ ] PR created and ready for review

---

## Next Steps (Phase 1.3)

1. **Apply migrations to all CSS files** (80+ files)
   - Prioritize: buttons, cards, navigation, forms
   - Secondary: sections, layouts, helpers
   - Tertiary: special effects, neon colors

2. **Create component design patterns**
   - Button states (primary, secondary, disabled)
   - Form input states (focus, error, disabled)
   - Card variations (default, hover, active)
   - Navigation states (link, hover, active, disabled)

3. **Establish CSS best practices**
   - Use semantic color roles instead of hardcoding
   - Use spacing scale for all padding/margin
   - Use typography tokens for font family, size, weight
   - Use shadow tokens for depth

4. **Legal pages migration** (Phase 1b)
   - Create `/terms` page with design system styling
   - Create `/privacy` page with design system styling

---

## References

- **Design System Spec:** `.github/specs/008-css-migration-phase2/spec.md`
- **CSS Audit Report:** `docs/CSS-AUDIT-REPORT.md`
- **Token Files:**
  - `src/styles/_design-tokens.scss` (CSS variables)
  - `src/styles/_spacing.scss` (spacing tokens)
  - `src/styles/_dimensions.scss` (border-radius tokens)
  - `src/styles/_typography.scss` (typography tokens)

---

**Last Updated:** 2026-12-09  
**Phase:** 1.2 (Global Styles Update)  
**Status:** ✅ Ready for Implementation
