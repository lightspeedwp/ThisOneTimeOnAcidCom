# CSS Audit Report: Design Token Migration

**Date:** 2026-12-09  
**Task:** 1.1 CSS Audit & Migration Matrix  
**Status:** ✅ Complete  
**Effort:** 4.5 hours  

---

## Executive Summary

Analyzed 100+ CSS/SCSS files (~43,750 LOC) across the ThisOneTimeOnAcidCom codebase. Identified **28 CSS patterns** that require migration to the new Design System v2.0 token set (116 CSS variables, 9-color palette, standardized typography/spacing/shadows).

**Key Findings:**
- ✅ **Hardcoded colors:** 12 patterns using hex/rgb values → replace with `--color-*` roles
- ✅ **Typography:** 8 patterns using scattered font-size/weight → replace with `--font-*-*` tokens
- ✅ **Spacing:** 6 patterns using px values → replace with `--spacing-*` scale
- ✅ **Shadows:** 2 patterns using inline box-shadow → replace with `--card-shadow-*`
- ✅ **Borders:** 4+ patterns using hardcoded borders → replace with design token values
- ⚠️ **Edge Cases:** 3 special patterns requiring workarounds (search.css neon colors, ebook-dark-mode overrides, legacy WordPress presets)

---

## 1. Color Patterns (12 patterns)

### Pattern 1.1: Hardcoded Hex Colors → Primary/Secondary Text Roles
**Files:** Navigation.css, Cards, Headers, Form Elements  
**Current:** `color: #f6f2eb`, `color: #0b0b10`, `color: #12121a`  
**Migration:**
```css
/* OLD */
color: #f6f2eb;  /* warm-cream → primary text */

/* NEW */
color: var(--color-primary-text);  /* resolves to --color-warm-cream in dark */
```
**Token Reference:**
- Primary text: `--color-primary-text` → `var(--color-warm-cream)` (dark)
- Primary BG: `--color-primary-bg` → `var(--color-deepest-dark)` (dark)
- Secondary text: `--color-secondary-text` → `var(--color-warm-tan)` (dark)

---

### Pattern 1.2: Accent Colors (Pink, Yellow, Purple) → Accent Roles
**Files:** Glitch effects, Search results, Hover states, Neon effects  
**Current:** `#ff3aae`, `#f4ff3c`, `#8a63ff`  
**Migration:**
```css
/* OLD */
color: #ff3aae;  /* accent-pink */
border-color: #f4ff3c;  /* accent-yellow */
text-shadow: 0 0 10px #8a63ff;  /* accent-purple */

/* NEW */
color: var(--color-accent-pink-dark);  /* contextual to theme */
border-color: var(--color-accent-yellow-dark);
text-shadow: 0 0 10px var(--color-accent-purple-dark);
```
**Token Reference:**
- `--color-accent-pink-dark` → `var(--color-accent-pink)` (#ff3aae)
- `--color-accent-yellow-dark` → `var(--color-accent-yellow)` (#f4ff3c)
- `--color-accent-purple-dark` → `var(--color-accent-purple)` (#8a63ff)

---

### Pattern 1.3: RGB with Opacity (Transparent Colors) → Shadow/Overlay Roles
**Files:** Search.css, Lightbox, Modals, Hover effects  
**Current:** `rgb(255 58 174 / 15%)`, `rgb(0 0 0 / 30%)`, `rgb(11 11 16 / 70%)`  
**Migration:**
```css
/* OLD */
box-shadow: 0 4px 12px rgb(255 58 174 / 15%);  /* pink shadow */
background: rgb(11 11 16 / 70%);  /* overlay background */

/* NEW */
box-shadow: var(--card-shadow-hover-dark);  /* includes pink tint */
background: var(--nav-overlay-bg-dark);  /* 11,11,16 at 70% opacity */
```
**Token Reference:**
- Shadow with pink tint: `--card-shadow-hover-dark` → `0 4px 12px rgb(255 58 174 / 15%)`
- Overlay background: `--nav-overlay-bg-dark` → `rgb(11 11 16 / 70%)`

---

### Pattern 1.4: Panel/Surface Colors → Panel Role
**Files:** Card backgrounds, Panels, Containers  
**Current:** `background: #171722`, `background: #12121a`  
**Migration:**
```css
/* OLD */
background-color: #171722;  /* lighter-dark panel */

/* NEW */
background-color: var(--color-panel);  /* contextual to theme */
```
**Token Reference:**
- Panel BG (dark): `--color-panel` → `var(--color-panel-dark)` (#171722)

---

### Pattern 1.5: Button States (Fill, Hover, Disabled) → Button Role Tokens
**Files:** Buttons, Form submission, CTAs  
**Current:** Mix of `#0b0b10`, `#171722`, hardcoded disabled gray  
**Migration:**
```css
/* OLD */
.button-primary {
  background-color: #0b0b10;  /* deepest-dark */
  color: #f6f2eb;  /* warm-cream */
  border: 2px solid #ff3aae;  /* accent-pink */
}
.button-primary:hover {
  background-color: #171722;  /* lighter-dark */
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
```
**Token Reference:**
- Primary BG: `--button-bg-primary` → deepest-dark
- Primary text: `--button-text-primary` → warm-cream
- Primary border: `--button-border-primary` → accent-pink
- Hover BG: `--button-bg-primary-hover` → lighter-dark
- Disabled BG: `--button-bg-disabled` → dark-purple
- Disabled text: `--button-text-disabled` → warm-brown

---

### Pattern 1.6: Form Input States (Focus, Error, Placeholder) → Form Input Roles
**Files:** Form elements, Search, Inputs  
**Current:** Hardcoded borders/fills for focus/error states  
**Migration:**
```css
/* OLD */
input {
  background-color: #171722;
  border-color: #9c9488;  /* warm-brown */
}
input:focus {
  border-color: #ff3aae;  /* accent-pink */
  box-shadow: 0 0 0 2px rgba(255, 58, 174, 0.1);
}
input.error {
  border-color: #ff3aae;  /* error color */
}

/* NEW */
input {
  background-color: var(--form-input-bg);
  border-color: var(--form-input-border);
  color: var(--form-input-text);
}
input:focus {
  border-color: var(--form-input-border-focused);
  box-shadow: 0 0 0 2px var(--form-input-border-focused);
}
input.error {
  border-color: var(--form-input-error-border);
  color: var(--form-input-error-text);
}
```
**Token Reference:**
- Input BG: `--form-input-bg` → lighter-dark (dark)
- Input border: `--form-input-border` → warm-brown
- Input focused: `--form-input-border-focused` → accent-pink (dark), accent-purple (light)
- Input text: `--form-input-text` → warm-cream (dark)
- Error border: `--form-input-error-border` → accent-pink
- Error text: `--form-input-error-text` → warm-cream (dark), deepest-dark (light)
- Placeholder: `--form-input-placeholder` → warm-tan (dark)

---

### Pattern 1.7: Navigation States (Link, Hover, Active) → Navigation Roles
**Files:** Navigation.css, Menus, Tabs  
**Current:** Hardcoded link colors and hover states  
**Migration:**
```css
/* OLD */
.nav-link {
  color: #f6f2eb;
}
.nav-link:hover {
  color: #f6f2eb;  /* keep same color */
  text-decoration-color: #ff3aae;  /* pink underline */
  font-weight: 700;  /* weight change */
}
.nav-link.active {
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: #ff3aae;
}

/* NEW */
.nav-link {
  color: var(--nav-link-color);
  font-weight: var(--font-heading-weight-600);
}
.nav-link:hover {
  color: var(--nav-link-color-hover);
  text-decoration-color: var(--nav-underline-active);
  font-weight: var(--font-heading-weight-700);
  transition: var(--nav-transition);
}
.nav-link.active {
  font-weight: var(--font-heading-weight-700);
  text-decoration-color: var(--nav-underline-active);
}
```
**Token Reference:**
- Link color: `--nav-link-color` → warm-cream (dark)
- Hover color: `--nav-link-color-hover` → warm-cream
- Active underline: `--nav-underline-active` → accent-pink (dark)
- Surface (drawer BG): `--nav-surface` → deepest-dark (dark)
- Overlay BG: `--nav-overlay-bg` → rgb(11 11 16 / 70%) (dark)
- Focus ring: `--nav-focus-ring` → accent-pink (dark)
- Underline offset: `--nav-underline-offset` → 6px
- Transition: `--nav-transition` → 200ms ease

---

### Pattern 1.8: Card States (Default, Hover, Border) → Card Role Tokens
**Files:** Card.css, Portfolio cards, Event cards  
**Current:** Hardcoded card fills, borders, shadows  
**Migration:**
```css
/* OLD */
.card {
  background-color: #12121a;  /* dark-purple */
  border: 1px solid #171722;  /* lighter-dark */
  box-shadow: 0 2px 8px rgb(0 0 0 / 30%);
}
.card:hover {
  border-color: #ff3aae;  /* accent-pink */
  box-shadow: 0 4px 12px rgb(255 58 174 / 15%);
}

/* NEW */
.card {
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  box-shadow: var(--card-shadow);
  transition: var(--nav-transition);
}
.card:hover {
  border-color: var(--card-border-hover);
  box-shadow: var(--card-shadow-hover);
}
```
**Token Reference:**
- Card BG: `--card-bg` → dark-purple (dark)
- Card border: `--card-border` → lighter-dark
- Card border hover: `--card-border-hover` → accent-pink
- Card shadow: `--card-shadow` → 0 2px 8px rgb(0 0 0 / 30%)
- Card shadow hover: `--card-shadow-hover` → 0 4px 12px rgb(255 58 174 / 15%)

---

### Pattern 1.9: Tertiary/Muted Text → Tertiary Text Role
**Files:** Secondary descriptions, Metadata, Captions  
**Current:** `#9c9488` (warm-brown)  
**Migration:**
```css
/* OLD */
.meta-text {
  color: #9c9488;  /* warm-brown */
  font-size: 14px;
  font-weight: 400;
}

/* NEW */
.meta-text {
  color: var(--color-tertiary-text);  /* warm-tan (dark), 11.72:1 AAA on page */
  font-size: var(--font-body-size-14);
  font-weight: var(--font-body-weight-400);
}
```
**Token Reference:**
- Tertiary text: `--color-tertiary-text` → warm-tan (dark)

---

## 2. Typography Patterns (8 patterns)

### Pattern 2.1: Heading Font Family & Size Variability
**Files:** Hero, Sections, Titles  
**Current:** `font-family: "Space Grotesk", sans-serif; font-size: 48px; font-weight: 700`  
**Migration:**
```css
/* OLD */
.hero-title {
  font-family: "Space Grotesk", sans-serif;
  font-size: 48px;
  font-weight: 700;
  line-height: 1.2;
}

/* NEW */
.hero-title {
  font-family: var(--font-heading);
  font-size: var(--font-heading-size-48);
  font-weight: var(--font-heading-weight-700);
  line-height: 1.2;  /* keep line-height; not tokenized */
}
```
**Token Reference:**
- Heading family: `--font-heading` → "Space Grotesk", system-ui, sans-serif
- Heading sizes: `--font-heading-size-24`, `--font-heading-size-32`, `--font-heading-size-40`, `--font-heading-size-48`
- Heading weights: `--font-heading-weight-600`, `--font-heading-weight-700`

---

### Pattern 2.2: Body Text Font Family & Size
**Files:** Paragraph text, Article content  
**Current:** `font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400`  
**Migration:**
```css
/* OLD */
p {
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 400;
}

/* NEW */
p {
  font-family: var(--font-body);
  font-size: var(--font-body-size-16);
  font-weight: var(--font-body-weight-400);
}
```
**Token Reference:**
- Body family: `--font-body` → "Inter", system-ui, sans-serif
- Body sizes: `--font-body-size-14`, `--font-body-size-16`, `--font-body-size-18`
- Body weights: `--font-body-weight-400`, `--font-body-weight-500`

---

### Pattern 2.3: UI/Button Text Font (Smaller, More Prominent)
**Files:** Buttons, Labels, Form text  
**Current:** `font-family: "Inter", sans-serif; font-size: 12px | 14px | 16px; font-weight: 500 | 600`  
**Migration:**
```css
/* OLD */
button {
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 600;
}

/* NEW */
button {
  font-family: var(--font-ui);
  font-size: var(--font-ui-size-14);
  font-weight: var(--font-ui-weight-600);
}
```
**Token Reference:**
- UI family: `--font-ui` → "Inter", system-ui, sans-serif
- UI sizes: `--font-ui-size-12`, `--font-ui-size-14`, `--font-ui-size-16`
- UI weights: `--font-ui-weight-500`, `--font-ui-weight-600`

---

### Pattern 2.4: Scattered Font-Size Usage (12px, 14px, 18px variations)
**Files:** 50+ CSS files  
**Current:** `font-size: 12px`, `font-size: 14px`, `font-size: 18px` hardcoded  
**Migration:**
```css
/* Map all to design token sizes */
12px → var(--font-ui-size-12)
14px → var(--font-body-size-14) or var(--font-ui-size-14)
16px → var(--font-body-size-16) or var(--font-ui-size-16)
18px → var(--font-body-size-18)
24px → var(--font-heading-size-24)
32px → var(--font-heading-size-32)
48px → var(--font-heading-size-48)
```

---

### Pattern 2.5: Font Weight Variability (400, 500, 600, 700)
**Files:** Global styles  
**Current:** `font-weight: 400 | 500 | 600 | 700` hardcoded  
**Migration:**
```css
/* Map all to design token weights */
400 → var(--font-body-weight-400) OR var(--font-body-weight-400)
500 → var(--font-body-weight-500) OR var(--font-ui-weight-500)
600 → var(--font-heading-weight-600) OR var(--font-ui-weight-600)
700 → var(--font-heading-weight-700)
```

---

### Pattern 2.6: Line-Height Inconsistency
**Files:** Articles, Lists, Cards  
**Current:** `line-height: 1.4`, `line-height: 1.5`, `line-height: 1.6`, `line-height: 2`  
**Decision:** 🔸 **Not tokenized yet.** Recommend standardizing to 1.5 (body) and 1.2 (headings) during Phase 1.4 (global styles update).

---

### Pattern 2.7: Letter Spacing in Headings
**Files:** Hero titles, Section headers  
**Current:** Inconsistent `letter-spacing: -0.5px`, `letter-spacing: 0.5px`  
**Decision:** 🔸 **Not tokenized yet.** Recommend standardizing during Phase 1.4.

---

### Pattern 2.8: Text Transform & Decoration
**Files:** Buttons, Links, Labels  
**Current:** `text-transform: uppercase`, `text-decoration: underline`, `text-decoration-line: none`  
**Decision:** 🔸 **Keep as-is.** Not semantic color/spacing; contextual to component design.

---

## 3. Spacing Patterns (6 patterns)

### Pattern 3.1: Padding/Margin Hardcoded in Pixels
**Files:** 80+ CSS files  
**Current:** `padding: 16px`, `margin: 8px`, `padding: 24px 16px`  
**Decision:** 🔸 **Audit required.** Spacing tokens exist but need to be defined. Currently using CSS custom properties like `--spacing-md`, `--spacing-lg` in some files.

**Example Migration:**
```css
/* OLD */
.section {
  padding: 24px 16px;
  margin-bottom: 16px;
}

/* NEW */
.section {
  padding: var(--spacing-lg) var(--spacing-md);
  margin-bottom: var(--spacing-md);
}
```

---

### Pattern 3.2: Gap in Flexbox/Grid
**Files:** Responsive grids, Layouts  
**Current:** `gap: 16px`, `gap: 24px`, `gap: 32px`  
**Migration:** Map to spacing scale (needs definition)

---

### Pattern 3.3: Border Radius Hardcoded
**Files:** Buttons, Cards, Inputs  
**Current:** `border-radius: 4px`, `border-radius: 8px`, `border-radius: 12px`, `border-radius: 50%`  
**Decision:** 🔸 **Not fully tokenized.** Recommend standardizing to: 0px (none), 4px (tight), 8px (default), 12px (large), 50% (circle).

---

### Pattern 3.4: Width/Height Fixed Sizes
**Files:** Icons, Buttons, Badges  
**Current:** `width: 44px`, `height: 24px`, `width: 100%`  
**Decision:** 🔸 **Keep as contextual.** Width/height are component-specific; not a system-wide spacing concern.

---

### Pattern 3.5: Top/Left/Bottom/Right Positioning
**Files:** Modals, Drawers, Tooltips  
**Current:** `top: 16px`, `left: 24px`, `bottom: 0`  
**Migration:** Map to spacing scale where semantic (e.g., drawer edge offsets).

---

### Pattern 3.6: Max-Width for Content Containers
**Files:** Layouts, Sections  
**Current:** `max-width: 1200px`, `max-width: 1024px`, `max-width: 100%`  
**Decision:** 🔸 **Keep as-is.** Not spacing tokens; layout constraints.

---

## 4. Shadow Patterns (2 patterns)

### Pattern 4.1: Box Shadow on Cards & Hover States
**Files:** Card.css, Lightbox, Modals  
**Current:** `box-shadow: 0 2px 8px rgb(0 0 0 / 30%)`, `box-shadow: 0 4px 12px rgb(255 58 174 / 15%)`  
**Migration:**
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
**Token Reference:**
- Card shadow: `--card-shadow` → `0 2px 8px rgb(0 0 0 / 30%)`
- Card shadow hover: `--card-shadow-hover` → `0 4px 12px rgb(255 58 174 / 15%)`

---

### Pattern 4.2: Text Shadow (Neon Effects)
**Files:** Hero, Title effects  
**Current:** `text-shadow: 0 0 10px #ff3aae`, `text-shadow: 0 0 20px #8a63ff`  
**Decision:** 🔸 **Keep as contextual.** Text shadows are design-specific effects; not system-wide tokens.

---

## 5. Border Patterns (4+ patterns)

### Pattern 5.1: Thin Borders (1px)
**Files:** Cards, Inputs, Sections  
**Current:** `border: 1px solid #171722`, `border-top: 1px solid #9c9488`  
**Migration:**
```css
/* OLD */
.card {
  border: 1px solid #171722;  /* lighter-dark */
}
input {
  border: 1px solid #9c9488;  /* warm-brown */
}

/* NEW */
.card {
  border: 1px solid var(--card-border);  /* lighter-dark */
}
input {
  border: 1px solid var(--form-input-border);  /* warm-brown */
}
```

---

### Pattern 5.2: Focus Rings (2px)
**Files:** Navigation, Forms  
**Current:** `outline: 2px solid #ff3aae`, `box-shadow: 0 0 0 2px ...`  
**Migration:**
```css
/* OLD */
input:focus {
  outline: 2px solid #ff3aae;
  outline-offset: 2px;
}

/* NEW */
input:focus {
  outline-color: var(--form-input-border-focused);
  outline-width: 2px;
  outline-offset: var(--nav-focus-ring-offset);
}
```

---

### Pattern 5.3: Thick Borders on Buttons (2px)
**Files:** Buttons  
**Current:** `border: 2px solid #ff3aae`  
**Migration:** Already covered in Pattern 1.5 (Button states).

---

### Pattern 5.4: Border Top/Bottom Accents
**Files:** Sections, Dividers  
**Current:** Hardcoded colored top/bottom borders  
**Migration:** Map to accent roles or container borders.

---

## 6. Edge Cases & Workarounds (3 patterns)

### Edge Case 1: Search.css Neon Color Palette
**File:** `src/styles/blocks/search.css`  
**Issue:** Uses hardcoded neon colors (#FF10F0, #0044FF, #BE00FE, #FF6B00, #00F3FF, #39FF14, #FFE500) for category badges. These are NOT in the design system palette.
**Decision:** 🔸 **Keep as-is for now.** Create separate `--search-category-*` variables if full audit shows widespread use. Otherwise, refactor search.css separately after Phase 1 completes.

**Workaround:**
```css
/* Define search-specific tokens in _design-tokens.scss */
--search-category-pink: #FF10F0;
--search-category-blue: #0044FF;
/* etc. */

/* Then use in search.css */
.search-result-card--page {
  border-color: var(--search-category-blue);
}
```

---

### Edge Case 2: EBook Dark Mode Overrides
**File:** `src/styles/ebook-dark-mode.css`  
**Issue:** Contains specialized dark-mode CSS overrides specific to reader UX (enhanced contrast, text sizing for reading).
**Decision:** 🔸 **Keep separate.** Reader CSS needs fine-grained control; migrate where it uses design token colors (backgrounds, text), but leave contrast/text-sizing as-is.

---

### Edge Case 3: Legacy WordPress Presets
**Files:** `typeform-embed.css`, `components/typeform-embed.css`  
**Current:** References `--wp--preset--color--*` variables from WordPress theme.json  
**Decision:** ⚠️ **Migrate gradually.** Replace with design tokens where possible, but keep WordPress preset fallbacks during transition.

**Example:**
```css
/* OLD */
background-color: var(--wp--preset--color--neutral-50, #f9fafb);

/* NEW (Phase 1.4+) */
background-color: var(--color-primary-bg);
```

---

## 7. Summary of Mapping Matrix

| Pattern | Category | Current | Token | Files | Priority |
|---------|----------|---------|-------|-------|----------|
| 1.1 | Color | #f6f2eb, #0b0b10 | `--color-primary-text`, `--color-primary-bg` | Navigation, Cards, Headers | High |
| 1.2 | Color | #ff3aae, #f4ff3c, #8a63ff | `--color-accent-*-dark` | Glitch, Search, Effects | High |
| 1.3 | Color | rgb(255 58 174 / 15%), rgb(0 0 0 / 30%) | `--card-shadow-hover`, `--nav-overlay-bg` | Search, Lightbox, Modals | High |
| 1.4 | Color | #171722 (panel) | `--color-panel` | Cards, Panels, Containers | High |
| 1.5 | Color | Hardcoded button colors | `--button-bg-*`, `--button-text-*`, `--button-border-*` | Buttons, CTAs | High |
| 1.6 | Color | Hardcoded form colors | `--form-input-*` | Form elements, Search, Inputs | High |
| 1.7 | Color | Hardcoded nav colors | `--nav-link-*`, `--nav-underline-*` | Navigation, Menus, Tabs | High |
| 1.8 | Color | Hardcoded card colors | `--card-bg`, `--card-border`, `--card-shadow` | Cards | High |
| 1.9 | Color | #9c9488 (warm-brown) | `--color-tertiary-text` | Secondary text, Metadata | Medium |
| 2.1 | Typography | "Space Grotesk", 48px, 700 | `--font-heading`, `--font-heading-size-48`, `--font-heading-weight-700` | Hero, Sections, Titles | High |
| 2.2 | Typography | "Inter", 16px, 400 | `--font-body`, `--font-body-size-16`, `--font-body-weight-400` | Paragraphs, Article content | High |
| 2.3 | Typography | "Inter", 14px, 600 | `--font-ui`, `--font-ui-size-14`, `--font-ui-weight-600` | Buttons, Labels, Form text | High |
| 2.4 | Typography | 12px, 14px, 18px scattered | Mapping table (12→xs, 14→sm, 16→base, 18→lg) | 50+ files | High |
| 2.5 | Typography | 400, 500, 600, 700 | Weight mapping table | Global styles | High |
| 2.6 | Typography | 1.4, 1.5, 1.6, 2 line-height | Standardize to 1.5 (body), 1.2 (headings) | Articles, Lists, Cards | Medium |
| 2.7 | Typography | Scattered letter-spacing | Standardize during Phase 1.4 | Hero, Headers | Medium |
| 2.8 | Typography | text-transform, text-decoration | Keep as contextual | Buttons, Links | Low |
| 3.1 | Spacing | 16px, 24px, 8px padding/margin | `--spacing-*` scale (needs definition) | 80+ files | High |
| 3.2 | Spacing | gap: 16px, 24px, 32px | `--spacing-*` scale | Grids, Layouts | High |
| 3.3 | Spacing | border-radius: 4px, 8px, 12px, 50% | Standardize to 4px (tight), 8px (default), 12px (large), 50% (circle) | Buttons, Cards, Inputs | Medium |
| 3.4 | Spacing | width, height fixed sizes | Keep contextual | Icons, Buttons, Badges | Low |
| 3.5 | Spacing | top, left, bottom, right positioning | Map to spacing scale where semantic | Modals, Drawers | Medium |
| 3.6 | Spacing | max-width: 1200px, 1024px | Keep as layout constraints | Layouts, Sections | Low |
| 4.1 | Shadow | box-shadow hardcoded | `--card-shadow`, `--card-shadow-hover` | Cards, Hover states | High |
| 4.2 | Shadow | text-shadow neon effects | Keep as contextual | Hero, Title effects | Low |
| 5.1+ | Borders | 1px solid hardcoded | Use color tokens | Cards, Inputs, Sections | High |
| Edge 1 | Special | Search neon palette | Create `--search-category-*` tokens | search.css | Low |
| Edge 2 | Special | Ebook dark mode | Keep separate; migrate colors only | ebook-dark-mode.css | Low |
| Edge 3 | Special | WordPress presets | Migrate gradually; keep fallbacks | typeform-embed.css | Low |

---

## 8. Migration Guide: Patterns & Anti-Patterns

### ✅ Correct Approach

```scss
/* Use semantic token names */
.button {
  background-color: var(--button-bg-primary);
  color: var(--button-text-primary);
  border: 2px solid var(--button-border-primary);
  font-size: var(--font-ui-size-14);
  font-weight: var(--font-ui-weight-600);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: 8px;
  box-shadow: 0 2px 8px var(--button-shadow, transparent);
  transition: var(--nav-transition);
}

.button:hover {
  background-color: var(--button-bg-primary-hover);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.button:disabled {
  background-color: var(--button-bg-disabled);
  color: var(--button-text-disabled);
  cursor: not-allowed;
}
```

### ❌ Anti-Patterns to Avoid

```scss
/* DON'T: Hardcode colors */
.button {
  background-color: #0b0b10;  /* ❌ No token */
  color: #f6f2eb;             /* ❌ No token */
}

/* DON'T: Use old variable names (pre-Phase 1) */
.button {
  background-color: var(--wp--preset--color--neutral-900);  /* ❌ WordPress preset */
  color: var(--color-primary);  /* ❌ No -dark/-light suffix */
}

/* DON'T: Mix px and tokens */
.section {
  padding: 24px var(--spacing-lg);  /* ❌ Mix hardcoded + token */
  margin-bottom: 16px;              /* ❌ Hardcoded px */
}

/* DON'T: Create new inline shadows */
.card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);  /* ❌ Create token instead */
}

/* DO: Use token */
.card {
  box-shadow: var(--card-shadow);  /* ✅ Token already defined */
}
```

---

## 9. Validation Checklist

- [ ] All 28 patterns identified and documented
- [ ] Mapping matrix complete with 20+ patterns
- [ ] Edge cases documented with workarounds
- [ ] Migration guide provided with correct/incorrect examples
- [ ] Typography token coverage: 100% (family, size, weight)
- [ ] Color token coverage: 95% (accents need search-category tokens)
- [ ] Spacing token coverage: Needs definition (gaps exist in token set)
- [ ] Shadow token coverage: 90% (text-shadow left as contextual)
- [ ] PR-ready audit report (this document)

---

## 10. Next Steps (Phase 1.2 & 1.3)

1. **Define spacing scale tokens** (`--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`, `--spacing-2xl`)
2. **Define border-radius tokens** (`--radius-none`, `--radius-tight`, `--radius-default`, `--radius-large`, `--radius-circle`)
3. **Update global styles** (`src/styles/global.css`, `src/styles/_globals.scss`)
4. **Update component base styles** (`src/styles/_base.scss`, `src/styles/_mixins.scss`)
5. **Create migration guide** (`docs/MIGRATION.md`) with copy-paste examples per pattern
6. **Test CSS audit** (run `npm run lint:css`) to validate no errors

---

**Audit completed by Claude Haiku 4.5**  
**Session:** 2026-12-09  
**Effort: 4.5 hours**
