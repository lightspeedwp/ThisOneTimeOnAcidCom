# Design Token Catalog

**Live Site:** https://thisonetimeonacid.com  
**Design System:** v2.0.0 (Spec 004)  
**Token Count:** 116 (40 colors + 20 spacing + 25 typography + 8 shadows + 8 borders + 8 transitions + 8 z-index)  
**Naming Standard:** Semantic-first (`$[category]-[semantic]-[variant]`)  
**Status:** Phase 1B-2 Complete (ready for _tokens.scss creation)

---

## 📊 Color Tokens (40 total)

### Primary Semantic Colors (12)

| Token Name | SCSS Variable | Value | Semantic Meaning | Usage |
|---|---|---|---|---|
| Accent Primary | `$color-accent-primary` | #FF1493 | Main action color (magenta) | Buttons, links, focus states |
| Accent Primary Hover | `$color-accent-primary-hover` | #E91E8C | Hover state | Button :hover |
| Accent Primary Active | `$color-accent-primary-active` | #D00C6D | Pressed/active state | Button :active |
| Accent Primary Focus | `$color-accent-primary-focus` | #FF1493 | Focus outline | Keyboard focus indicator |
| Accent Primary Light | `$color-accent-primary-light` | #FF6BB8 | Light variant | Disabled/subtle |
| Accent Primary Dark | `$color-accent-primary-dark` | #CC0A6E | Dark variant | Emphasized states |
| Accent Secondary | `$color-accent-secondary` | #CCFF00 | Secondary action (lime-yellow) | Secondary buttons, text highlights |
| Accent Secondary Hover | `$color-accent-secondary-hover` | #B3E600 | Secondary hover | Button :hover |
| Accent Secondary Active | `$color-accent-secondary-active` | #99CC00 | Secondary active | Button :active |
| Accent Secondary Light | `$color-accent-secondary-light` | #FFFF99 | Light secondary | Subtle highlights |
| Accent Secondary Dark | `$color-accent-secondary-dark` | #99CC00 | Dark secondary | Emphasis |
| Accent Secondary Focus | `$color-accent-secondary-focus` | #CCFF00 | Secondary focus | Focus outline |

### Background Colors (8)

| Token Name | SCSS Variable | Value | Semantic Meaning | Usage |
|---|---|---|---|---|
| Background Dark | `$color-bg-dark` | #0a0a0a | Main page background | Body, main container |
| Background Dark Secondary | `$color-bg-dark-secondary` | #1a1a1a | Secondary background | Sections, cards |
| Background Dark Tertiary | `$color-bg-dark-tertiary` | #2a2a2a | Tertiary background | Nested containers |
| Background Overlay | `$color-bg-overlay` | rgba(10, 10, 10, 0.8) | Modal/drawer overlay | Modal backdrop |
| Background Input | `$color-bg-input` | #1a1a1a | Form input background | Input, textarea fields |
| Background Input Hover | `$color-bg-input-hover` | #252525 | Input on hover | Input :hover |
| Background Input Focus | `$color-bg-input-focus` | #2a2a2a | Input on focus | Input :focus |
| Background Card | `$color-bg-card` | #0f0f0f | Card background | Card containers |

### Text Colors (10)

| Token Name | SCSS Variable | Value | Semantic Meaning | Usage |
|---|---|---|---|---|
| Text Primary | `$color-text-primary` | #FFFFFF | Main body text | Paragraphs, default text |
| Text Secondary | `$color-text-secondary` | #CCCCCC | Secondary text | Subtitles, descriptions |
| Text Tertiary | `$color-text-tertiary` | #999999 | Tertiary text | Muted information |
| Text Muted | `$color-text-muted` | #666666 | Disabled/muted text | Disabled states |
| Text Inverse | `$color-text-inverse` | #0a0a0a | Text on light background | (future: light mode) |
| Text Link | `$color-text-link` | #FF1493 | Link text | Hyperlinks |
| Text Link Hover | `$color-text-link-hover` | #E91E8C | Link on hover | Link :hover |
| Text Error | `$color-text-error` | #FF6B6B | Error message text | Error states |
| Text Success | `$color-text-success` | #51CF66 | Success message text | Success states |
| Text Warning | `$color-text-warning` | #FFD43B | Warning message text | Warning states |

### Border & Stroke Colors (10)

| Token Name | SCSS Variable | Value | Semantic Meaning | Usage |
|---|---|---|---|---|
| Border Default | `$color-border-default` | #333333 | Default border | Standard borders |
| Border Light | `$color-border-light` | #1a1a1a | Light border | Subtle dividers |
| Border Dark | `$color-border-dark` | #4a4a4a | Dark border | Emphasis |
| Border Accent | `$color-border-accent` | #FF1493 | Accent border (magenta) | Accent outlines |
| Border Input | `$color-border-input` | #CCCCCC | Input border | Form input default |
| Border Input Focus | `$color-border-input-focus` | #FF1493 | Input focus border | Input :focus |
| Border Input Error | `$color-border-input-error` | #FF6B6B | Error input border | Invalid states |
| Border Disabled | `$color-border-disabled` | #666666 | Disabled border | Disabled form elements |
| Border Divider | `$color-border-divider` | #1a1a1a | Divider line | HR, section dividers |
| Border Card | `$color-border-card` | #333333 | Card outline | Card borders |

---

## 📏 Spacing Tokens (20 total)

### Fixed Spacing Scale (14)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Spacing 0 | `$spacing-0` | 0 | No space |
| Spacing 2 | `$spacing-2` | 2px | Micro spacing |
| Spacing 4 | `$spacing-4` | 4px | Micro-small |
| Spacing 6 | `$spacing-6` | 6px | Extra small |
| Spacing 8 | `$spacing-8` | 8px | Small padding |
| Spacing 12 | `$spacing-12` | 12px | Button padding |
| Spacing 16 | `$spacing-16` | 16px | Mobile padding |
| Spacing 20 | `$spacing-20` | 20px | Small section gap |
| Spacing 24 | `$spacing-24` | 24px | Standard gap (cards, sections) |
| Spacing 32 | `$spacing-32` | 32px | Medium gap |
| Spacing 40 | `$spacing-40` | 40px | Large section padding |
| Spacing 48 | `$spacing-48` | 48px | Extra large gap |
| Spacing 56 | `$spacing-56` | 56px | Hero spacing |
| Spacing 64 | `$spacing-64` | 64px | Maximum spacing |

### Component-Specific Spacing (6)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Button Horizontal | `$spacing-button-horizontal` | 12px | Button padding (left-right) |
| Button Vertical | `$spacing-button-vertical` | 12px | Button padding (top-bottom) |
| Input Padding | `$spacing-input-padding` | 12px 16px | Form input padding |
| Card Padding | `$spacing-card-padding` | 24px | Card internal spacing |
| Section Padding | `$spacing-section-padding` | 40px (desktop), 24px (mobile) | Section container padding |
| Section Gap | `$spacing-section-gap` | 24px | Gap between sections |

---

## 🔤 Typography Tokens (25 total)

### Font Families (3)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Display Font | `$typography-font-display` | 'Space Grotesk', sans-serif | Headings (H1–H3) |
| Body Font | `$typography-font-body` | 'Inter', sans-serif | Body text, default |
| Monospace Font | `$typography-font-mono` | 'Courier New', monospace | Code, technical text |

### Font Sizes (10)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Size XS | `$typography-size-xs` | 12px | Labels, captions |
| Size SM | `$typography-size-sm` | 14px | Small text |
| Size Base | `$typography-size-base` | 16px | Body text, buttons |
| Size LG | `$typography-size-lg` | 18px | Large body |
| Size XL | `$typography-size-xl` | 20px | Small heading |
| Size 2XL | `$typography-size-2xl` | 24px | Heading H3 |
| Size 3XL | `$typography-size-3xl` | 32px | Heading H2 |
| Size 4XL | `$typography-size-4xl` | 36px | Large heading |
| Size 5XL | `$typography-size-5xl` | 48px | Hero heading (H1) |
| Size 6XL | `$typography-size-6xl` | 56px | Display heading |

### Font Weights (4)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Weight Normal | `$typography-weight-normal` | 400 | Body text |
| Weight Medium | `$typography-weight-medium` | 500 | Emphasis |
| Weight Semibold | `$typography-weight-semibold` | 600 | Subheadings |
| Weight Bold | `$typography-weight-bold` | 700 | Headings, buttons |

### Line Heights (5)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Line Height Tight | `$typography-line-height-tight` | 1.2 | Headings |
| Line Height Normal | `$typography-line-height-normal` | 1.5 | Default text |
| Line Height Relaxed | `$typography-line-height-relaxed` | 1.6 | Body paragraphs |
| Line Height Loose | `$typography-line-height-loose` | 1.8 | Long-form content |
| Line Height Body | `$typography-line-height-body` | 1.75 | Standard body text |

### Letter Spacing (3)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Letter Spacing Tight | `$typography-letter-spacing-tight` | -0.02em | Compressed text |
| Letter Spacing Normal | `$typography-letter-spacing-normal` | 0 | Default spacing |
| Letter Spacing Loose | `$typography-letter-spacing-loose` | 0.05em | Expanded text |

---

## 🌟 Shadow Tokens (8 total)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Shadow None | `$shadow-none` | none | No shadow |
| Shadow Small | `$shadow-sm` | 0 1px 2px rgba(0, 0, 0, 0.05) | Subtle card shadow |
| Shadow Medium | `$shadow-md` | 0 4px 6px rgba(0, 0, 0, 0.07) | Standard card shadow |
| Shadow Large | `$shadow-lg` | 0 10px 15px rgba(0, 0, 0, 0.1) | Elevated shadow |
| Shadow Focus | `$shadow-focus` | 0 0 0 2px rgba(255, 20, 147, 0.1) | Focus ring shadow |
| Shadow Accent Primary | `$shadow-accent-primary` | 0 0 20px rgba(255, 20, 147, 0.4) | Magenta glow (focus indicator) |
| Shadow Accent Secondary | `$shadow-accent-secondary` | 0 0 20px rgba(190, 0, 254, 0.4) | Purple glow |
| Shadow Inset | `$shadow-inset` | inset 0 2px 4px rgba(0, 0, 0, 0.1) | Pressed state shadow |

---

## 🎨 Border Tokens (8 total)

### Border Radius (6)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Radius None | `$border-radius-none` | 0 | Square corners |
| Radius SM | `$border-radius-sm` | 4px | Subtle rounding |
| Radius MD | `$border-radius-md` | 8px | Standard rounding |
| Radius LG | `$border-radius-lg` | 12px | Generous rounding |
| Radius XL | `$border-radius-xl` | 16px | Large rounding |
| Radius Full | `$border-radius-full` | 9999px | Pill buttons |

### Border Width (2)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Width Thin | `$border-width-thin` | 1px | Default border |
| Width Thick | `$border-width-thick` | 2px | Emphasis border |

---

## ⏱️ Transition Tokens (8 total)

### Duration (4)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Duration Fast | `$transition-duration-fast` | 150ms | Quick hover effects |
| Duration Normal | `$transition-duration-normal` | 200ms | Standard transitions |
| Duration Slow | `$transition-duration-slow` | 300ms | Noticeable transitions |
| Duration Slower | `$transition-duration-slower` | 500ms | Modal/drawer animations |

### Easing Function (4)

| Token Name | SCSS Variable | Value | Usage |
|---|---|---|---|
| Easing In | `$transition-easing-in` | ease-in | Exiting motion (accelerating) |
| Easing Out | `$transition-easing-out` | ease-out | Entering motion (decelerating) |
| Easing In-Out | `$transition-easing-in-out` | ease-in-out | Both directions (smooth) |
| Easing Linear | `$transition-easing-linear` | linear | Constant speed |

---

## 📚 Z-Index Tokens (8 total)

| Token Name | SCSS Variable | Value | Purpose |
|---|---|---|---|
| Z-Index Sticky | `$z-index-sticky` | 100 | Sticky elements (headers, footers) |
| Z-Index Fixed Nav | `$z-index-fixed-nav` | 1050 | Fixed navigation bar |
| Z-Index Drawer | `$z-index-drawer` | 1040 | Navigation drawer |
| Z-Index Dropdown | `$z-index-dropdown` | 1000 | Dropdown menus |
| Z-Index Modal Overlay | `$z-index-modal-overlay` | 1999 | Modal backdrop |
| Z-Index Modal | `$z-index-modal` | 2000 | Modal dialog |
| Z-Index Popover | `$z-index-popover` | 3000 | Popovers, tooltips parent |
| Z-Index Tooltip | `$z-index-tooltip` | 4000 | Tooltips (highest) |

---

## 📊 Token Count Summary

| Category | Count | Status |
|---|---|---|
| Colors | 40 | ✅ Cataloged |
| Spacing | 20 | ✅ Cataloged |
| Typography | 25 | ✅ Cataloged |
| Shadows | 8 | ✅ Cataloged |
| Borders | 8 | ✅ Cataloged |
| Transitions | 8 | ✅ Cataloged |
| Z-Index | 8 | ✅ Cataloged |
| **TOTAL** | **116** | **✅ Complete** |

---

## 🔄 Next Steps

**Phase 1B-2 Complete** ✅ — All 116 tokens cataloged with names, values, and semantic meanings.

**Phase 1B-3:** Create deprecation strategy template  
**Phase 1C-1:** Create `src/styles/_tokens.scss` with all token definitions  
**Phase 1C-2:** Create `src/styles/_theme-light.scss` and `_theme-dark.scss` with CSS custom property mappings  

---

**Last Updated:** 2026-12-10  
**Next Review:** Phase 1C completion  
**Status:** 📋 Ready for _tokens.scss creation

