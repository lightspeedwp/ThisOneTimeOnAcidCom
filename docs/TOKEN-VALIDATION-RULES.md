# Token Validation Rules
**Design System v2.0 | Spec 011 Phase A**

---

## Overview

This document defines what constitutes "valid" token usage across CSS, SCSS, JavaScript, TypeScript, and JSON files in ThisOneTimeOnAcidCom.

**Core Principle:** Use design system variables, not hardcoded values.

---

## 1. Color Tokens

### Valid Usage
```scss
/* ✅ VALID: Use CSS variable */
color: var(--color-neon-pink);
background: var(--color-warm-cream);

/* ✅ VALID: Use SCSS variable */
$color: $color-deepest-dark;

/* ✅ VALID: Use RGB token (Phase 2+) */
background: rgb(246 242 235 / 50%);
```

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded hex */
color: #FF10F0;

/* ❌ INVALID: Hardcoded RGB */
background: rgb(255, 255, 255);

/* ❌ INVALID: Pure black (use --color-deepest-dark) */
color: #000000;

/* ❌ INVALID: Pure white (use --color-warm-cream) */
background: #FFFFFF;
```

### Forbidden Static Values

| Value | Reason | Use Instead |
|-------|--------|-------------|
| `#000000` (pure black) | Harsh contrast, accessibility risk | `--color-deepest-dark` (RGB 20 23 26) |
| `#FFFFFF` (pure white) | Too bright, eye strain | `--color-warm-cream` (RGB 246 242 235) |
| Any unnnamed hex (#ABC123) | Outside design system | Use DESIGN-TOKEN-INVENTORY.md to find equivalent |

### Exceptions
- **Phase 1:** NO exceptions (strict enforcement)
- **Phase 2:** Opacity variants allowed with explicit approval (e.g., `rgb(246 242 235 / 50%)`)
- **Phase 3:** Decorative colors (neon glows, brand assets) with audit trail

---

## 2. Spacing Tokens

### Valid Usage
```scss
/* ✅ VALID: Use CSS variable */
padding: var(--spacing-md);
margin: var(--spacing-lg) var(--spacing-sm);

/* ✅ VALID: Use SCSS variable */
$padding: $spacing-xs;

/* ✅ VALID: Use rem units (baseline spacing) */
gap: 1rem;  /* 16px, maps to --spacing-md */
```

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded pixels */
padding: 16px;
margin: 24px 8px;

/* ❌ INVALID: Arbitrary units */
gap: 20px;
```

### Allowed Spacing Values
```
Tokens: xs (4px), sm (8px), md (16px), lg (24px), xl (32px), 2xl (48px), 3xl (64px)
Conversion: 1px ≈ 0.0625rem, 16px = 1rem
```

---

## 3. Typography Tokens

### Valid Usage
```scss
/* ✅ VALID: Use font family variable */
font-family: var(--font-primary);  /* Space Grotesk */
font-family: var(--font-secondary); /* Inter */

/* ✅ VALID: Use font size variable */
font-size: var(--font-size-lg);

/* ✅ VALID: Use line-height variable */
line-height: var(--line-height-tight);
```

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded font family */
font-family: 'Space Grotesk', sans-serif;

/* ❌ INVALID: Hardcoded size */
font-size: 18px;

/* ❌ INVALID: Arbitrary line-height */
line-height: 1.6;
```

### Typography Categories
- **Font Families:** `--font-primary`, `--font-secondary`
- **Font Sizes:** `--font-size-xs`, `--font-size-sm`, `--font-size-md`, etc.
- **Line Heights:** `--line-height-tight`, `--line-height-normal`, `--line-height-loose`
- **Font Weights:** `--font-weight-regular`, `--font-weight-bold`, etc.

---

## 4. Shadow Tokens

### Valid Usage
```scss
/* ✅ VALID: Use shadow variable */
box-shadow: var(--shadow-sm);
box-shadow: var(--shadow-lg);

/* ✅ VALID: Stacked shadows */
box-shadow: 
  var(--shadow-sm),
  var(--shadow-inset);
```

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded shadow */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

/* ❌ INVALID: Arbitrary blur/spread */
box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.15);
```

---

## 5. Border Tokens

### Valid Usage
```scss
/* ✅ VALID: Use border radius variable */
border-radius: var(--border-radius-md);

/* ✅ VALID: Use border width variable */
border-width: var(--border-width-default);

/* ✅ VALID: Combined */
border: var(--border-width-default) solid var(--color-deepest-dark);
border-radius: var(--border-radius-lg);
```

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded radius */
border-radius: 8px;

/* ❌ INVALID: Arbitrary width */
border-width: 2px;
```

### Border Values
- **Radius:** `--border-radius-sm` (2px), `--border-radius-md` (4px), `--border-radius-lg` (8px)
- **Width:** `--border-width-default` (1px), `--border-width-thick` (2px)

---

## 6. Z-Index Tokens

### Valid Usage
```scss
/* ✅ VALID: Use z-index variable */
z-index: var(--z-index-dropdown);
z-index: var(--z-index-modal);
z-index: var(--z-index-tooltip);
```

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded z-index */
z-index: 10;
z-index: 1000;
z-index: 9999;
```

### Z-Index Hierarchy
- `--z-index-dropdown` (10): Dropdowns, popovers
- `--z-index-sticky` (100): Sticky headers/footers
- `--z-index-modal` (1000): Modal overlays
- `--z-index-tooltip` (1100): Tooltips

---

## 7. Animation Tokens

### Valid Usage
```scss
/* ✅ VALID: Use animation variables */
transition: color var(--animation-duration-fast) var(--animation-easing-ease-out);
animation: fadeIn var(--animation-duration-normal) var(--animation-easing-ease-in-out);
```

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded duration */
transition: color 150ms ease-out;

/* ❌ INVALID: Arbitrary easing */
animation: fadeIn 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

### Animation Values
- **Duration:** `--animation-duration-fast` (150ms), `--animation-duration-normal` (300ms), `--animation-duration-slow` (500ms)
- **Easing:** `--animation-easing-ease-in`, `--animation-easing-ease-out`, `--animation-easing-ease-in-out`

---

## 8. Exception Handling

### Phase 1: Strict Enforcement
- **Applies To:** All files from Spec 008 Phase 1 remediation (220 hex fixes)
- **Exceptions:** NONE
- **Enforcement:** Pre-commit hook blocks any hardcoded values
- **Resolution:** Use design token or escalate as Phase 2/3 exception

### Phase 2: Opacity Variants
- **Applies To:** Files with 88 RGB/RGBA opacity cases
- **Exceptions:** Opacity variants allowed with explicit approval
- **Pattern:** `rgb(246 242 235 / 50%)`  ← RGB token + opacity
- **Approval:** Requires documented reason + Ash Shaw approval
- **Enforcement:** CI/CD validates exception is recorded in `config/token-exceptions.json`

### Phase 3: Decorative Colors
- **Applies To:** 50 neon glows, brand assets, third-party colors
- **Exceptions:** Custom colors allowed with audit trail
- **Requirement:** Phase 3 exception must exist in exception log
- **Approval:** Ash Shaw approves + documents reason + sets optional expiration
- **Enforcement:** Audit trail queries detect and report Phase 3 tokens

### Exception Suppression Syntax
```scss
/* Suppress validation for this line */
/* @token-exception: reason="neon glow effect for Easter egg" */
background: #00FF00;

/* Suppress validation for this block */
/* @token-exception-start: reason="brand legacy colors" */
.legacy-brand-section {
  color: #FF6B35;
  background: #004E89;
}
/* @token-exception-end */
```

---

## 9. Validation by File Type

### CSS/SCSS Files
- All color values must use `--color-*` variables or tokens
- All spacing must use `--spacing-*` variables or rem units
- Shadows must use `--shadow-*` variables
- Borders must use `--border-*` variables
- Z-index must use `--z-index-*` variables

### JavaScript/TypeScript Files
```typescript
// ✅ VALID
const bgColor = 'var(--color-warm-cream)';
const padding = 'var(--spacing-md)';

// ❌ INVALID
const bgColor = '#F6F2EB';
const padding = '16px';
```

### JSON Files (Figma tokens, theme.json)
```json
{
  "colors": {
    "primary": {
      "$value": "var(--color-neon-pink)",
      "$type": "color"
    }
  }
}
```

---

## 10. Validation Workflow

### Pre-Commit Hook (Phase 1)
1. Staged files scanned for hardcoded values
2. Forbidden values detected → commit blocked
3. Developer must use design token or add exception
4. Hooks validate exception is recorded before push

### CI/CD Validation (Phase 1–3)
1. All files scanned (staged + unstaged)
2. Hardcoded values counted per category
3. Exception references verified
4. WCAG compliance checked for color tokens
5. Report posted to PR with violations + suggestions

### Audit Script (Ongoing)
1. Query tokens by phase/status
2. Find expiring exceptions
3. Report Phase 3 tokens not in audit trail
4. Generate compliance reports

---

## 11. Troubleshooting

### "This hardcoded color is not in the design system"
1. Check DESIGN-TOKEN-INVENTORY.md for closest match
2. If no match, file as Phase 3 exception with justification
3. Work with design to add token if reusable

### "I need an opacity variant (Phase 2+)"
1. Find the base color token (e.g., `--color-warm-cream`)
2. Apply opacity: `rgb(246 242 235 / 50%)`
3. Document exception with reason (what visual effect?)
4. Get Ash Shaw approval

### "This is a brand legacy color"
1. File as Phase 3 exception
2. Document reason (which legacy system?)
3. Set optional expiration (when to remove?)
4. Get Ash Shaw approval + audit trail entry

---

## 12. References

- **Master Reference:** `DESIGN-SYSTEM-GUIDELINES.md`
- **Token Inventory:** `DESIGN-TOKEN-INVENTORY.md`
- **Schema Definition:** `src/schemas/design-tokens.schema.json`
- **Exceptions:** `config/token-exceptions.json`
- **Spec 011:** `.github/specs/011-design-token-validation/spec.md`

---

**Last Updated:** Dec 10, 2026  
**Phase:** A2.1 (Work In Progress)  
**Next:** A2.2 Exception Approval Workflow
