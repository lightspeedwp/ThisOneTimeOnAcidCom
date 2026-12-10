# Spec 008 Hardcoded Color Audit Report
**Date:** 2026-12-10  
**Branch:** `feat/spec-008-hard-coded-audit`  
**Previous Work:** PR #791 (105 CSS files migrated to design system v2.0)

## Executive Summary

**Total Hardcoded Colors Found:**
- 416 hex color instances
- 896 RGB/RGBA color instances
- **Total: ~1,312 instances** across 105 CSS files

**Categorization:**
1. **In-System Colors** (from 9-color palette) → Must migrate to tokens
2. **Decorative/Neon Colors** (design accents, gradients) → Document & decide
3. **Brand/Social Colors** (LinkedIn, Instagram, Spotify, etc.) → Decide on tokenization
4. **Shadow/Utility Colors** (black/white for shadows, borders) → May need tokens

---

## Design System Reference (9-Color Palette)

```text
deepest-dark:  rgb(11 11 16)       / #0b0b10
dark-purple:   rgb(18 18 26)       / #12121a
lighter-dark:  rgb(23 23 34)       / #171722
warm-cream:    rgb(246 242 235)    / #f6f2eb
warm-tan:      rgb(207 199 187)    / #cfc7bb
warm-brown:    rgb(156 148 136)    / #9c9488
accent-pink:   rgb(255 58 174)     / #ff3aae
accent-yellow: rgb(244 255 60)     / #f4ff3c
accent-purple: rgb(138 99 255)     / #8a63ff
```text

---

## Category 1: Pure White Colors (In-System → warm-cream)

**Mapping:** `#fff`, `#FFF`, `#FFFFFF` → `rgb(246 242 235 / 100%)` (design token)

**Files & Count:**
- about-page.css: 4 instances
- archive-filters.css: 7 instances
- badge.css: 2 instances
- blog-article.css: 2+ instances
- ... (appears 50+ times across files)

**Action:** Replace all `#fff` and variants with `--color-warm-cream` or `var(--color-warm-cream)`

---

## Category 2: Pure Black Colors (In-System → deepest-dark)

**Mapping:** `#000`, `#0F0F0F`, `#0a0a0a`, `#1a1a1a` → `rgb(11 11 16 / 100%)` (design token)

**Files & Count:**
- Approximately 30-40 instances across files
- Comments showing: `#0F0F0F is 15, 15, 15` and fallback notes

**Action:** Replace all black variants with `--color-deepest-dark` or appropriate opacity variant

---

## Category 3: Warmtone In-System Colors

**warm-tan (#cfc7bb):**
- Found: `#CFC7BB !important;` in several files
- Action: Use token with appropriate opacity

**warm-brown (#9c9488):**
- Found: `#9C9488 !important;`
- Action: Use token

---

## Category 4: Accent Colors (In-System → Neon Design Accents)

**Pink (#FF10F0 / #FF3AAE):**
- `#FF10F0` appears ~15 times (neon pink decorative)
- `#FF3AAE` appears in gradients
- Mapping: Part of accent-pink family but brighter variant
- Action: Document if used 2+ times; consider opacity variants

**Yellow (#F4FF3C / #39FF14 / #FFE500):**
- `#F4FF3C` (design token yellow) → Already in palette
- `#39FF14` (lime green, neon) → Out-of-system decorative
- `#FFE500` (golden yellow) → Out-of-system
- Action: Keep `#F4FF3C` as is; document others as decorative

**Purple (#BE00FE / #8A63FF / #D000FF):**
- `#BE00FE` (neon purple) → Out-of-system
- `#8A63FF` (design token purple) → In-system
- Action: Migrate `#8A63FF` to token; document neon variants

---

## Category 5: Neon Decorative Colors (Out-of-System)

**Purpose:** Category tags, gradient highlights, theme-specific effects

**Unique Neon Colors Found:**
```text
#39FF14  → Neon lime green (Blog category)
#00F7FF  → Neon cyan (Podcast/effect)
#00D4FF  → Neon cyan variant
#FF6B00  → Neon orange (Video)
#FF10F0  → Neon pink (Primary decorative)
#BE00FE  → Neon purple (Blog effect)
#D6249F  → Magenta (Instagram gradient)
#285AEB  → Blue (Instagram gradient)
#0044FF  → Bright blue (Page category)
#1a0505  → Red tint (Hero 10% neon-red)
#1a0a03  → Orange tint (Footer 10% neon-orange)
#1a1a00  → Yellow tint (Featured 10% neon-yellow)
```text

**Decision Needed:**
- Are these used 2+ times that warrant tokenization?
- Should we formalize "decorative color" tokens?
- Current status: Use as-is (working, visually cohesive)

---

## Category 6: Social/Brand Colors (Out-of-System)

**Purpose:** Third-party brand integrations

**Found:**
```text
#1877F2       → Facebook
#1ED760       → Spotify
#25D366       → WhatsApp
#0A66C2       → LinkedIn
#1a0218       → Instagram tint
#BD081C       → Pinterest
```text

**Decision Needed:**
- Should brand colors be tokenized separately?
- Currently used in social links/integrations
- Recommendation: Keep as-is (brand colors shouldn't change with theme)

---

## Category 7: RGB/RGBA Colors (Opacity Variants)

**Patterns Found:**

**1. White with opacity:**
```css
rgb(255 255 255 / 96%)  → warm-cream at 96%
rgb(255 255 255 / 90%)  → warm-cream at 90%
rgb(255 255 255 / 10%)  → warm-cream at 10% (borders)
rgb(255 255 255 / 8%)   → warm-cream at 8%
rgb(255 255 255 / 5%)   → warm-cream at 5%
rgb(255 255 255 / 3%)   → warm-cream at 3%
```text

**2. Black with opacity:**
```css
rgb(0 0 0 / 20%)        → deepest-dark at 20% (shadows)
rgb(15 15 15 / 94%)     → deepest-dark at ~94%
rgb(15 15 15 / 90%)     → deepest-dark at ~90%
```text

**3. Neon purple with opacity:**
```css
rgb(190 0 254 / 10%)    → Neon purple at 10%
rgb(190 0 254 / 5%)     → Neon purple at 5%
```text

**4. Neon colors with opacity (decorative):**
```css
rgb(255 16 240 / 50%)   → Neon pink at 50%
rgb(0 247 255 / 50%)    → Neon cyan at 50%
```text

**Action:** Create opacity variant tokens for frequently used combinations:
- `--color-warm-cream-96`, `--color-warm-cream-90`, etc.
- `--color-deepest-dark-94`, `--color-deepest-dark-90`, etc.

---

## Category 8: Utility Colors (Comments/Gradients)

**Found in:**
- `drop-shadow(0 1px 2px rgb(0 0 0 / 20%))` → Shadow utility
- `box-shadow: 0 6px 25px rgb(255 16 240 / 50%)` → Glow effect
- `linear-gradient(135deg, #FF10F0 0%, #8A63FF 100%)` → Neon-to-purple gradient

**Decision:** These are working as-is; prioritize simplicity over over-tokenization.

---

## Remapping Strategy

### Phase 1: Highest Priority (In-System Colors)

**Step 1: Pure White → warm-cream**
```css
/* BEFORE */
color: #fff;
background: #FFF !important;

/* AFTER */
color: rgb(246 242 235 / 100%);  /* or use var(--color-warm-cream) */
background: rgb(246 242 235 / 100%) !important;
```text

**Step 2: Pure Black → deepest-dark**
```css
/* BEFORE */
color: #000;
background: #0F0F0F;

/* AFTER */
color: rgb(11 11 16 / 100%);  /* or use var(--color-deepest-dark) */
background: rgb(11 11 16 / 100%);
```text

**Step 3: Warmtone Colors**
```css
/* BEFORE */
color: #CFC7BB;

/* AFTER */
color: rgb(207 199 187 / 100%);  /* warm-tan token */
```text

### Phase 2: Opacity Variants (Secondary Priority)

**Decision:** Create opacity tokens if used 3+ times
```scss
/* NEW: In _design-tokens.scss */
--color-warm-cream-96: rgb(246 242 235 / 96%);
--color-warm-cream-90: rgb(246 242 235 / 90%);
--color-warm-cream-10: rgb(246 242 235 / 10%);
--color-deepest-dark-94: rgb(11 11 16 / 94%);
--color-deepest-dark-90: rgb(11 11 16 / 90%);
```text

### Phase 3: Document Out-of-System (No Action)

**Keep as-is:**
- Neon decorative colors (#39FF14, #FF6B00, etc.) — working, cohesive
- Brand colors (#1877F2, #1ED760, etc.) — shouldn't change with theme
- Gradient combinations — working, visually effective

---

## Files Requiring Changes (Priority Order)

**Tier 1 (High Impact):**
1. about-dropdown.css — 8+ white/black with opacity instances
2. about-page.css — 4+ white instances, shadows
3. archive-filters.css — 8+ white instances, `#a800de` (investigate)
4. badge.css — 2+ white instances
5. blog-article.css — 2+ white instances

**Tier 2 (Medium Impact):**
- Files with 1-2 instances of hardcoded colors
- Gradient-based decorative colors (can keep as-is)

**Tier 3 (Low Impact):**
- Comment-embedded hex values (clean up only if refactoring)

---

## Validation Plan

**After remapping:**
1. ✅ Run `npm test:unit` → Confirm 1,690 tests passing
2. ✅ Run `npm run lint:css` → Confirm CSS linting clean
3. ✅ Run `npm run build` → Confirm build passes
4. ✅ Visual regression check on 8 key pages
5. ✅ WCAG 2.2 AA compliance verification

---

## Summary Table

| Category | Count | In-System? | Action | Priority |
|----------|-------|-----------|--------|----------|
| Pure White (#fff) | ~50 | ✅ Yes | Migrate to warm-cream | High |
| Pure Black (#000, #0F0F0F) | ~30 | ✅ Yes | Migrate to deepest-dark | High |
| Warmtones (#CFC7BB, #9C9488) | ~5 | ✅ Yes | Migrate to tokens | High |
| Neon Decorative (#39FF14, etc.) | ~20 | ❌ No | Document, keep as-is | Low |
| Brand Colors (Facebook, etc.) | ~6 | ❌ No | Keep as-is | Low |
| White with Opacity (3–96%) | ~50 | ✅ Partial | Create opacity tokens | Medium |
| Black with Opacity (8–94%) | ~20 | ✅ Partial | Create opacity tokens | Medium |
| **TOTAL** | ~1,312 | — | — | — |

---

## Next Steps

1. ⏳ Run audit grep commands to get file-by-file breakdown
2. ⏳ Update `src/styles/_design-tokens.scss` with opacity variants
3. ⏳ Migrate all white/black colors to design tokens
4. ⏳ Run full test suite
5. ⏳ Update PR #792 description with audit findings
6. ⏳ Merge to main when ready

---

**Audit completed by:** Claude Haiku 4.5  
**Audit date:** 2026-12-10  
**Status:** Ready for remediation phase
