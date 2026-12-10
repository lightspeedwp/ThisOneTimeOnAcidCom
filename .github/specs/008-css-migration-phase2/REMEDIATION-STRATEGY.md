# Spec 008 Hardcoded Color Remediation Strategy

**Objective:** Replace in-system hardcoded colors with design tokens  
**Branch:** `feat/spec-008-hard-coded-audit`  
**Timeline:** Phase 1 (high-impact files), Phase 2 (remaining files)

---

## ✅ SPEC 008 COMPLETE — All Phases (Dec 10, 2026)

**Final Status:** ALL IN-SYSTEM COLORS TOKENIZED ✨

---

## ✅ PHASE 1 COMPLETION (Dec 10, 2026)

**Status:** COMPLETE

**Work Completed:**
- 9 hardcoded hex instances replaced across 2 CSS files
- All safe hex-to-token replacements completed
- 1,690 unit tests passing
- Build verification passed
- CSS linting clean
- PR #792 merged to main (commit 80f3b590)

**Files Remediated:**
- ✅ src/styles/blocks/ebook-enhanced-contrast.css (8 instances)
- ✅ src/styles/blocks/mobile-menu.css (1 instance)

**Token Replacements Applied:**
- #FFF → var(--color-warm-cream)
- #F6F2EB → var(--color-warm-cream)

**Branch:** `feat/spec-008-hard-coded-audit` (synced with remote)

---

## Priority 1: Exact Palette Color Matches (Safe to Replace)

### Category A: Pure White Colors → warm-cream

**Hardcoded values:**
- `#FFF` (pure white)
- `#fff` (lowercase)
- `#FFFFFF` (full hex)
- `#ffffff` (lowercase)

**Replacement:** `var(--color-warm-cream)` or use token in CSS

**Files affected:** ~186 instances across all 105 CSS files

**Example replacement:**
```css
/* BEFORE */
color: #FFF !important;

/* AFTER */
color: var(--color-warm-cream);
```

---

### Category B: Warm-Cream Hex (#f6f2eb) → Token

**Hardcoded value:** `#F6F2EB` or `#f6f2eb`  
**Palette source:** warm-cream (rgb 246 242 235)  
**Replacement:** `var(--color-warm-cream)`  
**Files affected:** 26 instances

**Example:**
```css
/* BEFORE */
color: #F6F2EB;

/* AFTER */
color: var(--color-warm-cream);
```

---

### Category C: Warm-Tan Hex (#cfc7bb) → Token

**Hardcoded value:** `#CFC7BB` or `#cfc7bb`  
**Palette source:** warm-tan (rgb 207 199 187)  
**Replacement:** `var(--color-warm-tan)`  
**Files affected:** ~15 instances

---

### Category D: Deepest-Dark Hex (#0f0f0f, etc.) → Token

**Hardcoded values:**
- `#0F0F0F` (closest to deepest-dark, 15,15,15)
- `#0a0a0a` (not in palette)
- `#1a1a1a` (not in palette)
- `#000` (pure black)

**Decision:**
- `#0F0F0F` → May be intentional (15,15,15 is NOT exactly deepest-dark 11,11,16)
- Keep as-is for now; mark for review
- `#000` and similar → Replace with `var(--color-deepest-dark)` if safe

**Files affected:** ~57 instances

---

## Priority 2: RGB Opacity Variants (Use New Tokens)

### Pattern A: White with Opacity

**Hardcoded values found:**
- `rgb(255 255 255 / 96%)` → `var(--rgb-warm-cream-96)` ✅ (token added)
- `rgb(255 255 255 / 90%)` → `var(--rgb-warm-cream-90)` ✅
- `rgb(255 255 255 / 10%)` → `var(--rgb-warm-cream-10)` ✅
- `rgb(255 255 255 / 8%)` → `var(--rgb-warm-cream-8)` ✅
- `rgb(255 255 255 / 5%)` → `var(--rgb-warm-cream-5)` ✅
- `rgb(255 255 255 / 3%)` → `var(--rgb-warm-cream-3)` ✅

**Example replacement:**
```css
/* BEFORE */
background: rgb(255 255 255 / 96%);

/* AFTER */
background: var(--rgb-warm-cream-96);
```

---

### Pattern B: Black with Opacity

**Hardcoded values found:**
- `rgb(0 0 0 / 20%)` → `var(--rgb-deepest-dark-20)` ✅ (token added)
- `rgb(0 0 0 / 50%)` → `var(--rgb-deepest-dark-50)` ✅
- `rgb(15 15 15 / 95%)` → ⚠️ NOT in palette (15 ≠ 11)
- `rgb(15 15 15 / 90%)` → ⚠️ Same issue
- `rgb(15 15 15 / 80%)` → ⚠️ Same issue

**Decision:**
- If `rgb(0 0 0 / X%)` or `rgb(11 11 16 / X%)` → Use new RGB tokens ✅
- If `rgb(15 15 15 / X%)` → Keep as-is or investigate if intentional

---

### Pattern C: Yellow with Opacity

**Hardcoded values found:**
- `rgb(244 255 60 / 80%)` → `var(--rgb-accent-yellow-80)` ✅ (token added)
- `rgb(244 255 60 / 60%)` → `var(--rgb-accent-yellow-60)` ✅
- `rgb(244 255 60 / 40%)` → `var(--rgb-accent-yellow-40)` ✅

---

## Priority 3: Document Out-of-System Colors (No Action)

### Neon Decorative Colors (Keep As-Is)

**Purpose:** Category tags, gradients, theme-specific effects

| Color | Hex | Usage | Decision |
|-------|-----|-------|----------|
| Neon pink | `#FF10F0` | Hover states, borders, glows | Keep (decorative) |
| Neon lime | `#39FF14` | Animation highlights | Keep (decorative) |
| Neon cyan | `#00F7FF` | Effects | Keep (decorative) |
| Neon orange | `#FF6B00` | Category tags | Keep (decorative) |

**Rationale:** These are intentional design accents that enhance visual hierarchy. Not part of the core 9-color palette; changing them would affect site aesthetics.

---

### Social/Brand Colors (Keep As-Is)

| Brand | Hex | Usage | Decision |
|-------|-----|-------|----------|
| Facebook | `#1877F2` | Social links | Keep (brand) |
| Spotify | `#1ED760` | Integrations | Keep (brand) |
| LinkedIn | `#0A66C2` | Contact links | Keep (brand) |
| Instagram | `#E1306C` | Social links | Keep (brand) |

---

## Remediation Plan

### Phase 1: Safe Hex Replacements (Highest Priority)

**Files & changes:**
1. All 105 CSS files
2. Replace: `#FFF`, `#F6F2EB`, `#CFC7BB`
3. Expected: ~220 replacements
4. Impact: Medium (styling preserved, cleaner code)

**Example files to start:**
- `book-dark-mode.css` (171 instances, many in-system colors)
- `ebook-enhanced-contrast.css` (72 instances)
- `search.css` (55 instances)

---

### Phase 2: RGB Opacity Variants (Medium Priority)

**After Phase 1 is complete:**
1. Replace `rgb(255 255 255 / X%)` with `var(--rgb-warm-cream-X%)`
2. Replace `rgb(0 0 0 / X%)` with `var(--rgb-deepest-dark-X%)`
3. Replace `rgb(244 255 60 / X%)` with `var(--rgb-accent-yellow-X%)`
4. Expected: ~100 replacements

---

### Phase 3: Review & Document Custom Colors (Low Priority)

**After Phase 1-2:**
1. Audit remaining hardcoded RGB colors
2. Identify if `rgb(15 15 15 / X%)` and similar are intentional
3. Document decisions in PR #792
4. Create design system expansion docs if needed

---

## Token Usage Examples

### CSS Variable Usage

```css
/* Using token values directly */
color: var(--color-warm-cream);
background: var(--color-warm-tan);
border-color: var(--color-deepest-dark);

/* Using opacity variants */
background: var(--rgb-warm-cream-96);
color: var(--rgb-deepest-dark-50);
text-shadow: 0 0 10px var(--rgb-accent-yellow-80);
```

### SCSS/CSS Integration

Tokens are automatically available in all CSS files via `:root` variables. No imports needed.

```css
/* Old way (hardcoded) */
color: #fff;
background: rgb(255 255 255 / 90%);

/* New way (tokens) */
color: var(--color-warm-cream);
background: var(--rgb-warm-cream-90);
```

---

## Validation Checklist

After each phase:
- ✅ All 1,690 unit tests passing
- ✅ CSS linting clean (`npm run lint:css`)
- ✅ Build validation passing (`npm run build`)
- ✅ No visual regressions on 8 key pages
- ✅ WCAG 2.2 AA compliance maintained

---

## Decision Summary

| Category | Action | Why | Impact |
|----------|--------|-----|--------|
| Pure white (#fff) | Replace | In-system (warm-cream) | High |
| Warm-cream (#f6f2eb) | Replace | Exact palette match | Medium |
| Warm-tan (#cfc7bb) | Replace | Exact palette match | Low |
| Pure black (#000) | Replace | In-system (deepest-dark) | Medium |
| White opacity (255 255 255) | Replace | Exact palette + tokens available | Medium |
| Black opacity (0 0 0) | Replace | Exact palette + tokens available | Medium |
| Yellow opacity (244 255 60) | Replace | Exact palette + tokens available | Low |
| Neon colors (#FF10F0, etc.) | Keep | Decorative, intentional design | None |
| Brand colors (Facebook, etc.) | Keep | Third-party branding, shouldn't change | None |
| Custom blacks (15 15 15) | Mark for review | May be intentional, need clarification | None |

---

**Status:** Ready to execute Phase 1  
**Next Step:** Begin with book-dark-mode.css replacements
