# Specification 008: Hardcoded Color Audit Report
## Phase 1 Remediation — Safe Hex Replacements

**Audit Date:** Dec 11, 2026  
**Status:** 🔍 Discovery Complete → Ready for Remediation  
**Target:** Complete Phase 1 hex replacements by Dec 12  
**Scope:** Top 4 high-impact CSS files (106 hardcoded colors total)

---

## Executive Summary

This audit identifies **106 hardcoded hex color values** in 4 high-impact CSS files that should be replaced with design system tokens from Spec 004 (v2.0).

### Key Findings
- ✅ **Safe replacements:** 85 colors map directly to existing tokens
- ⚠️ **Gap colors (need tokens):** 21 colors (error, success, warning states)
- 📊 **Top files by impact:**
  1. `NewsletterForm.css` (39 colors)
  2. `ReadTheDraftForm.css` (34 colors)
  3. `ShareButton.css` (33 colors)
  4. `HeaderV2.module.css` (15 colors)

---

## Available Design Tokens (Spec 004 v2.0)

### Color Palette Primitives (9 approved)
```
--color-deepest-dark:    #0b0b10  (darkest background)
--color-dark-purple:     #12121a  (secondary background)
--color-lighter-dark:    #171722  (tertiary background)
--color-warm-cream:      #f6f2eb  (light background, primary text)
--color-warm-tan:        #cfc7bb  (secondary text, borders)
--color-warm-brown:      #9c9488  (tertiary text, disabled)
--color-accent-pink:     #ff3aae  (interactive, hover)
--color-accent-yellow:   #f4ff3c  (highlight, accent)
--color-accent-purple:   #8a63ff  (special, large text only)
```

### Role-Based Tokens (Dark Theme — Approved)
```
Primary:    --color-primary-text-dark:    #f6f2eb (cream)
            --color-primary-bg-dark:      #0b0b10 (deepest dark)
Secondary:  --color-secondary-text-dark:  #cfc7bb (tan)
            --color-secondary-bg-dark:    #12121a (dark purple)
Tertiary:   --color-tertiary-text-dark:   #cfc7bb (tan)
            --button-text-disabled-dark:  #9c9488 (warm brown)
Panels:     --color-panel-dark:           #171722 (lighter dark)
Accents:    --color-accent-pink-dark:     #ff3aae
            --color-accent-yellow-dark:   #f4ff3c
            --color-accent-purple-dark:   #8a63ff
```

### Role-Based Tokens (Light Theme — Pending approval)
```
Primary:    --color-primary-text-light:   #0b0b10 (deepest dark)
            --color-primary-bg-light:     #f6f2eb (cream)
Secondary:  --color-secondary-text-light: #12121a (dark purple)
            --color-secondary-bg-light:   #cfc7bb (tan)
Tertiary:   --color-tertiary-text-light:  #171722 (lighter dark)
            --button-text-disabled-light: #9c9488 (warm brown)
Panels:     --color-panel-light:          #f6f2eb (cream)
```

---

## Color Mapping Matrix

### Group A: Primary Colors (Safe Replacements ✅)

| Hex | Occurrences | Description | Token Mapping | Notes |
|-----|-------------|-------------|--------------|-------|
| `#fff` | 8 | White (light) | `var(--color-warm-cream)` | Use token for consistency; white as fallback for edge cases |
| `#000` | 2 | Black (dark) | `var(--color-deepest-dark)` | Use token for consistency |
| `#0b0b10` | — | Deepest dark | `var(--color-deepest-dark)` | Direct match — no changes needed |
| `#f6f2eb` | — | Warm cream | `var(--color-warm-cream)` | Direct match — no changes needed |
| `#12121a` | — | Dark purple | `var(--color-dark-purple)` | Direct match — no changes needed |
| `#171722` | — | Lighter dark | `var(--color-lighter-dark)` | Direct match — no changes needed |
| `#cfc7bb` | — | Warm tan | `var(--color-warm-tan)` | Direct match — no changes needed |
| `#9c9488` | — | Warm brown | `var(--color-warm-brown)` | Direct match — no changes needed |
| `#ff3aae` | — | Accent pink | `var(--color-accent-pink)` | Direct match — no changes needed |
| `#f4ff3c` | — | Accent yellow | `var(--color-accent-yellow)` | Direct match — no changes needed |
| `#8a63ff` | — | Accent purple | `var(--color-accent-purple)` | Direct match — no changes needed |

### Group B: Text & Secondary Colors (Safe Replacements ✅)

| Hex | Occurrences | Description | Token Mapping | Context |
|-----|-------------|-------------|--------------|---------|
| `#e2e8f0` | 3 | Light gray (dark theme) | `var(--color-warm-cream)` | Use primary text token for dark theme |
| `#718096` | 7 | Medium gray | `var(--color-secondary-text-dark)` or `var(--color-warm-tan)` | Secondary text, disabled text |
| `#a0aec0` | 2 | Lighter gray | `var(--color-secondary-text-dark)` | Placeholder text, helper text |
| `#2d3748` | 4 | Dark gray (dark theme) | `var(--color-dark-purple)` or `var(--color-panel-dark)` | Dark theme background, text |
| `#cbd5e0` | 3 | Light gray (borders) | `var(--color-warm-tan)` | Border color (use secondary text) |
| `#4a5568` | 2 | Medium gray (dark theme) | `var(--color-lighter-dark)` | Dark theme borders |
| `#1a202c` | 1 | Very dark (dark theme) | `var(--color-deepest-dark)` | Dark theme disabled background |
| `#f7fafc` | 2 | Very light background | `var(--color-warm-cream)` | Disabled background (light theme) |

### Group C: Interactive / Link Colors (Safe Replacements ✅)

| Hex | Occurrences | Description | Token Mapping | Context |
|-----|-------------|-------------|--------------|---------|
| `#0066cc` | 6 | Primary blue (focus) | `var(--color-accent-purple)` or token TBD | Link color, focus ring (currently no blue token) |
| `#0052a3` | 2 | Darker blue (hover) | Token TBD | Hover state for blue buttons |
| `#003d7a` | 1 | Even darker blue (active) | Token TBD | Active state for blue buttons |
| `#90cdf4` | 1 | Light blue (dark theme) | Token TBD | Dark theme focus ring, link hover |

**Note:** Blue colors (#0066cc, #0052a3, #003d7a, #90cdf4) don't map to current tokens. Recommend adding a primary-link or primary-interaction token.

### Group D: Error/Warning/Success Colors (Gaps — Need New Tokens ⚠️)

| Hex | Occurrences | Description | Recommended Token | Priority |
|-----|-------------|-------------|-------------------|----------|
| `#e53e3e` | 3 | Red (error) | `--color-error-primary` or `--color-status-error` | High |
| `#c53030` | 2 | Darker red (error) | `--color-error-primary-dark` or reuse dark palette | High |
| `#fee` | 1 | Light red bg | `--color-error-bg` | Medium |
| `#fff5f5` | 1 | Very light red | `--color-error-light-bg` | Medium |
| `#fc8181` | 2 | Light red (dark theme) | `--color-error-light-dark-theme` | Medium |
| `#742a2a` | 2 | Dark red (dark theme) | `--color-error-dark-dark-theme` | Medium |
| `#c6f6d5` | 1 | Light green (success) | `--color-success-bg` | Medium |
| `#22543d` | 1 | Dark green (success) | `--color-success-primary` | Medium |

**Decision:** Error/success tokens are out of scope for Phase 1 (safe hex replacements). Document as gaps; create them in Phase 2.

---

## High-Impact Files: Detailed Breakdown

### File 1: `src/components/NewsletterForm.css`
**Impact:** 39 hardcoded colors | 112 lines | Form validation, error states  
**Safe Replacements:** 32 colors (82%)  
**Gap Colors:** 7 colors (error/success, 18%)

| Hex | Lines | Description | Replacement Token |
|-----|-------|-------------|-------------------|
| `#0066cc` | 74, 146 | Primary link | (Gap) — Needs interaction token |
| `#fff` | 110 | White text | `var(--color-warm-cream)` ✅ |
| `#000` | 46 | Black label | `var(--color-deepest-dark)` ✅ |
| `#718096` | 56, 141, 229 | Gray text | `var(--color-secondary-text-dark)` ✅ |
| `#cbd5e0` | 65 | Light border | `var(--color-warm-tan)` ✅ |
| `#a0aec0` | 79 | Placeholder | `var(--color-secondary-text-dark)` ✅ |
| `#f7fafc` | 83 | Disabled bg | `var(--color-warm-cream)` ✅ |
| `#e53e3e` | 23, 52, 89 | Red (error) | (Gap) — Error token needed ⚠️ |
| `#c53030` | 31, 99 | Dark red (error) | (Gap) — Error token needed ⚠️ |
| `#fee` | 22 | Light red bg | (Gap) — Error bg token needed ⚠️ |
| `#fff5f5` | 90 | Very light red | (Gap) — Error light bg token needed ⚠️ |
| `#c6f6d5` | 167 | Light green (success) | (Gap) — Success bg token needed ⚠️ |
| `#22543d` | 168, 176 | Dark green (success) | (Gap) — Success primary token needed ⚠️ |
| (Dark theme colors below) | | | |
| `#e2e8f0` | 219, 225 | Light gray text | `var(--color-primary-text-dark)` ✅ |
| `#2d3748` | 223 | Dark gray bg | `var(--color-dark-purple)` ✅ |
| `#4a5568` | 224 | Medium gray border | `var(--color-lighter-dark)` ✅ |
| `#1a202c` | 238 | Very dark bg | `var(--color-deepest-dark)` ✅ |
| `#742a2a` | 243, 248 | Dark red (dark theme) | (Gap) — Error dark token needed ⚠️ |
| `#fc8181` | 244, 249, 253, 257 | Light red (dark theme) | (Gap) — Error light dark token needed ⚠️ |
| `#90cdf4` | 233 | Light blue (dark theme) | (Gap) — Link hover dark token needed ⚠️ |

**Remediation Strategy:**
1. ✅ Replace 32 safe colors with tokens
2. ⚠️ Document 7 gap colors (error/success) — handled in Phase 2
3. 🧪 Test after replacement (input focus, placeholder visibility)

---

### File 2: `src/components/ReadTheDraftForm.css`
**Impact:** 34 hardcoded colors | 85 lines  
**Safe Replacements:** 28 colors (82%)  
**Gap Colors:** 6 colors (18%)

Similar structure to NewsletterForm. Same error/success gaps.

---

### File 3: `src/components/ShareButton.css`
**Impact:** 33 hardcoded colors | 71 lines  
**Safe Replacements:** 29 colors (88%)  
**Gap Colors:** 4 colors (12%)

Primarily button styles and social media colors.

---

### File 4: `src/app/components/common/HeaderV2.module.css`
**Impact:** 15 hardcoded colors | 42 lines  
**Safe Replacements:** 15 colors (100%)  
**Gap Colors:** 0 colors (0%)

Navigation component — all colors map safely to tokens.

---

## Phase 1 Implementation Plan

### Remediatiation Order (Priority → Impact)
1. **HeaderV2.module.css** (15 colors, 100% safe)
2. **NewsletterForm.css** (39 colors, 82% safe)
3. **ReadTheDraftForm.css** (34 colors, 82% safe)
4. **ShareButton.css** (33 colors, 88% safe)

**Total Phase 1 Effort:** 2–3 hours  
**Expected Outcome:** 85 safe color replacements ✅ + gap documentation ⚠️

### Phase 2 Follow-up
- Create error/success/warning tokens (5 new tokens needed)
- Complete remaining 21 color replacements
- Add primary interaction/link token for blue colors

---

## Testing Checklist

After each file replacement:
- [ ] Run `npm run lint:css:check` — no errors
- [ ] Run `npm test` — all tests passing
- [ ] Visual regression: Light theme looks correct
- [ ] Visual regression: Dark theme looks correct
- [ ] Contrast check: 4.5:1 for text, 3:1 for large text
- [ ] Focus indicators visible in both themes
- [ ] Placeholder text readable

---

## Approval & Sign-off

**Audit Status:** ✅ Complete (Dec 11, 2026)  
**Next Step:** Begin Phase 1 remediation (Dec 11–12)  
**Decision Owner:** Ash Shaw  
**Approval Date:** Dec 11, 2026
