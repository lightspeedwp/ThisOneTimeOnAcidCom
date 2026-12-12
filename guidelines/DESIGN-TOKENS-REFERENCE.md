# Design System v2.0 Token Reference

**Version:** 1.0.0  
**Created:** 2026-12-12  
**Status:** Complete (Specification 003 Phase 2b)  
**Purpose:** Comprehensive old → new token mapping for all 321 migrated instances

---

## Overview

This document serves as the **canonical reference** for mapping deprecated WordPress token naming (`--wp--preset--*`) to Design System v2.0 semantic tokens (`--color-*`, `--spacing-*`, etc.).

**Migration Context:**
- **Scope:** 47 guideline files (5 mock data + 42 documentation)
- **Instances:** 321 token references migrated
- **Strategy:** Visual mapping (hex value matching) per Decision D2
- **Status:** Complete (Dec 12, 2026)

---

## Color Token Mapping

### Neon Colors (Exact Matches)

| Old Token | New Token | Hex Value | Usage |
|-----------|-----------|-----------|-------|
| `--wp--preset--color--neon-pink` | `--color-neon-pink` | #FF006E | Primary action, highlights, calls-to-action |
| `--wp--preset--color--neon-cyan` | `--color-neon-cyan` | #00F5FF | Secondary accents, special features |
| `--wp--preset--color--neon-green` | `--color-neon-green` | #39FF14 | Success states, positive confirmations |
| `--wp--preset--color--neon-yellow` | `--color-neon-yellow` | #FFFF00 | Warnings, attention, cautions |
| `--wp--preset--color--neon-blue` | `--color-neon-blue` | #1F51FF | Information, secondary accents |
| `--wp--preset--color--neon-orange` | `--color-neon-orange` | #FF5F1F | Notifications, warnings |
| `--wp--preset--color--neon-purple` | `--color-neon-purple` | #BE00FE | Tertiary actions, special features |
| `--wp--preset--color--neon-red` | `--color-neon-red` | #FF3131 | Errors, critical alerts |

### Dark & Light Colors

| Old Token | New Token | Hex Value | Usage |
|-----------|-----------|-----------|-------|
| `--wp--preset--color--black` | `--color-deepest-dark` | #0a0a0a | Dark backgrounds, text on light |
| `--wp--preset--color--atomic-black` | `--color-deepest-dark` | #0a0a0a | Maximum contrast backgrounds |
| `--wp--preset--color--white` | `--color-warm-cream` | #f6f2eb | Light backgrounds, contrast |
| `--wp--preset--color--charcoal` | `--color-dark-purple` | #2a1a4a | Neutral dark backgrounds |
| `--wp--preset--color--neutral-50` | `--color-warm-cream` | #f6f2eb | Light mode backgrounds |
| `--wp--preset--color--neutral-900` | `--color-deepest-dark` | #0a0a0a | Dark mode backgrounds |

---

## Spacing Token Mapping

| Old Token | New Token | Value | Usage |
|-----------|-----------|-------|-------|
| `--wp--preset--spacing--xs` | `--spacing-xs` | 0.25rem (4px) | Tight spacing |
| `--wp--preset--spacing--sm` | `--spacing-sm` | 0.5rem (8px) | Small gaps |
| `--wp--preset--spacing--md` | `--spacing-md` | 1rem (16px) | Standard spacing |
| `--wp--preset--spacing--lg` | `--spacing-lg` | 1.5rem (24px) | Large spacing |
| `--wp--preset--spacing--xl` | `--spacing-xl` | 2rem (32px) | Extra-large spacing |

---

## Border Token Mapping

| Old Token | New Token | Value | Usage |
|-----------|-----------|-------|-------|
| `--wp--preset--border-radius--sm` | `--border-radius-sm` | 4px | Subtle rounding |
| `--wp--preset--border-radius--md` | `--border-radius-md` | 8px | Standard rounding |
| `--wp--preset--border-radius--lg` | `--border-radius-lg` | 12px | Large rounding |
| `--wp--preset--border-radius--xl` | `--border-radius-xl` | 16px | Extra-large rounding |

---

## Shadow Token Mapping

| Old Token | New Token | Usage |
|-----------|-----------|-------|
| `--wp--preset--shadow--sm` | `--shadow-sm` | Subtle elevation |
| `--wp--preset--shadow--md` | `--shadow-md` | Standard card shadows |
| `--wp--preset--shadow--lg` | `--shadow-lg` | Elevated components |
| `--wp--preset--shadow--xl` | `--shadow-xl` | Modal/overlay shadows |
| `--wp--preset--shadow--elevated` | `--shadow-lg` | Floating elements |

---

## Font Token Mapping

| Old Token | New Token | Usage |
|-----------|-----------|-------|
| `--wp--preset--font-family--body` | `--font-body` | Body text (Inter) |
| `--wp--preset--font-family--heading` | `--font-heading` | Headings (Space Grotesk) |
| `--wp--preset--font-family--title` | `--font-title` | Titles (Space Grotesk) |
| `--wp--preset--font-size--sm` | `--font-size-sm` | Small text |
| `--wp--preset--font-size--base` | `--font-size-base` | Body text |
| `--wp--preset--font-size--lg` | `--font-size-lg` | Large text |
| `--wp--preset--font-size--xl` | `--font-size-xl` | Extra-large text |
| `--wp--preset--font-size--2xl` | `--font-size-2xl` | Headings |

---

## Updated Files (47 Total)

### Mock Data Files (5)
- `src/app/data/mock/ui/style-guide.ts` (45 tokens)
- `src/app/data/mock/ui/snippet-generator.ts` (24 tokens)
- `src/app/data/mock/design-system/list-variations.ts` (10 tokens)
- `src/app/data/mock/design-system/paragraph-variations.ts` (9 tokens)
- `src/app/data/mock/design-system/heading-variations.ts` (7 tokens)

### Guideline Documentation Files (42)
- **Design System Reference:** 2 files (design-tokens/design-system-reference.md, design-tokens-reference.md)
- **Accessibility & Responsive:** 3 files (accessibility-report-feb-2025.md, responsive-design.md, responsive/README.md)
- **Components:** 15+ files (Header, Footer, Hero, CardComponent, etc.)
- **Supporting Docs:** 20+ files (color-palette, troubleshooting, overview, patterns, etc.)

---

## Migration Guide for Developers

### For New Code
**Use semantic tokens directly:**
```css
/* ✅ CORRECT - Use design system v2.0 tokens */
color: var(--color-neon-pink);
background-color: var(--color-deepest-dark);
padding: var(--spacing-md);
border-radius: var(--border-radius-lg);
```

### For Existing Code
**Replace old WordPress tokens:**
```markdown
❌ OLD: --wp--preset--color--neon-pink
✅ NEW: --color-neon-pink

❌ OLD: --wp--preset--spacing--md
✅ NEW: --spacing-md

❌ OLD: --wp--preset--border-radius--lg
✅ NEW: --border-radius-lg
```

### For Hardcoded Colors
**Replace hex values with token references:**
```markdown
❌ OLD: color: #FF006E;
✅ NEW: color: var(--color-neon-pink);

❌ OLD: rgb(246 242 235)
✅ NEW: var(--color-warm-cream)
```

---

## Validation Checklist

- ✅ All 7 files with deprecated tokens migrated
- ✅ All 40 files with hardcoded colors replaced
- ✅ All 321 token references mapped
- ✅ Markdown linting passed
- ✅ Build validation passed
- ✅ CI/CD checks green
- ✅ No hardcoded colors remaining in `/guidelines`
- ✅ All token references exist in design system
- ✅ CATALOG.md updated to reflect completion

---

## Next Steps

1. **For Developers:** Use this reference to understand the new token naming
2. **For Maintainers:** Update any new guidelines using v2.0 token naming from day one
3. **For Future Migrations:** This mapping supports automation for similar token updates
4. **For the Design System:** Monitor for new hardcoded values and update this reference

---

**Specification:** [Specification 003 Phase 2b](../specs/003-refactor-guidelines/spec-phase-2b.md)  
**Related Docs:** [DESIGN-SYSTEM-GUIDELINES.md](DESIGN-SYSTEM-GUIDELINES.md), [DESIGN-TOKEN-INVENTORY.md](DESIGN-TOKEN-INVENTORY.md)
