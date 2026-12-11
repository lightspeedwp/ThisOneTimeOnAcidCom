# Token Validation Rules
**Design System v2.0 | Spec 011 Phase A**

---

## Overview

This document defines what constitutes "valid" token usage across CSS, SCSS, JavaScript, TypeScript, and JSON files in ThisOneTimeOnAcidCom.

**Core Principle:** Use design system variables, not hardcoded values.

---

## Validation Contracts

### Core Contract

**All token values must be explicitly defined in the design system.**

No hardcoded values are allowed. Every pixel, color, duration, and size must map to a design token or approved exception.

### Enforcement Levels

| Level | Scope | Enforcement | Phase |
|-------|-------|-------------|-------|
| **Strict** | All CSS/SCSS/JS/JSON files | Pre-commit + CI/CD block | 1 |
| **Approval-Based** | Opacity variants + derived tokens | Exception tracking + audit log | 2 |
| **Audit Trail** | Decorative/brand colors | Logged but allowed | 3 |

### Validation Matrix

| Category | Forbidden Values | Use Instead | Phase | Enforcement |
|----------|------------------|-------------|-------|--------------|
| **Colors** | `#000000`, `#FFFFFF`, any unnnamed hex | Design system token from DESIGN-TOKEN-INVENTORY.md | 1 | Strict |
| **Spacing** | Hardcoded px (`16px`, `24px`) | `--spacing-*` variable or rem units | 1 | Strict |
| **Typography** | Hardcoded `font-family`, `font-size` | `--font-*` or `--font-size-*` variables | 1 | Strict |
| **Shadows** | Hardcoded `box-shadow` values | `--shadow-*` variables | 1 | Strict |
| **Borders** | Hardcoded `border-radius`, `border-width` | `--border-*` variables | 1 | Strict |
| **Z-Index** | Hardcoded numbers (10, 100, 1000) | `--z-index-*` variables | 1 | Strict |
| **Animations** | Hardcoded `duration`, `easing` | `--animation-*` variables | 1 | Strict |
| **Opacity Variants** | Named colors + opacity (requires approval) | `rgb(RGB values / opacity %)` with exception | 2 | Approval |
| **Decorative Colors** | Custom brand/legacy colors | Phase 3 exception with audit trail | 3 | Logged |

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
```text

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
```text

### Forbidden Static Values

| Value | Reason | Use Instead | Enforcement |
|-------|--------|-------------|--------------|
| `#000000` (pure black) | Harsh contrast, accessibility risk | `--color-deepest-dark` (RGB 20 23 26) | Pre-commit block |
| `#FFFFFF` (pure white) | Too bright, eye strain | `--color-warm-cream` (RGB 246 242 235) | Pre-commit block |
| Any unnamed hex (#ABC123) | Outside design system | Use DESIGN-TOKEN-INVENTORY.md to find equivalent | CI/CD report + fix suggestion |
| Any RGB without token reference | Hardcoded value | Design system token only | Phase 1: block; Phase 2+: approval required |

### Validation Rules

**Contract:** Every color value in CSS/SCSS must be a CSS variable reference (`var(--color-*)`) or SCSS variable (`$color-*`).

**Exceptions:**
- **Phase 1:** NO exceptions (strict enforcement)
- **Phase 2:** Opacity variants allowed with explicit approval (e.g., `rgb(246 242 235 / 50%)`)
- **Phase 3:** Decorative colors (neon glows, brand assets) with audit trail

**Enforcement:** Pre-commit hook scans staged files for hardcoded colors and blocks commits that violate Phase 1 rules.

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
```text

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded pixels */
padding: 16px;
margin: 24px 8px;

/* ❌ INVALID: Arbitrary units */
gap: 20px;
```text

### Allowed Spacing Values
```text
Tokens: xs (4px), sm (8px), md (16px), lg (24px), xl (32px), 2xl (48px), 3xl (64px)
Conversion: 1px ≈ 0.0625rem, 16px = 1rem
```text

### Validation Rules

**Contract:** Every spacing value must use `--spacing-*` variable or rem-based units (which map to spacing tokens).

**Forbidden:** Hardcoded pixel values (e.g., `padding: 16px`).

**Mapping Rules:**
- 4px ≡ var(--spacing-xs) or 0.25rem
- 8px ≡ var(--spacing-sm) or 0.5rem
- 16px ≡ var(--spacing-md) or 1rem
- 24px ≡ var(--spacing-lg) or 1.5rem
- 32px ≡ var(--spacing-xl) or 2rem
- 48px ≡ var(--spacing-2xl) or 3rem
- 64px ≡ var(--spacing-3xl) or 4rem

**Enforcement:** Pre-commit hook scans for hardcoded px values and blocks commits in Phase 1 files.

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
```text

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded font family */
font-family: 'Space Grotesk', sans-serif;

/* ❌ INVALID: Hardcoded size */
font-size: 18px;

/* ❌ INVALID: Arbitrary line-height */
line-height: 1.6;
```text

### Validation Rules

**Contract:** Typography properties MUST use design system variables. No hardcoded font families, sizes, weights, or line-heights.

**Mapping Rules:**
- Font family: Use `--font-primary` (Space Grotesk) or `--font-secondary` (Inter)
- Font size: Use `--font-size-{xs,sm,md,lg,xl,2xl}` (never hardcoded px)
- Font weight: Use `--font-weight-{light,normal,medium,bold,black}` (never numeric)
- Line height: Use `--line-height-{tight,normal,loose}` (never raw decimals)

**Forbidden:**
- `font-family: 'Space Grotesk', sans-serif;` → Use `var(--font-primary)`
- `font-size: 18px;` → Use `var(--font-size-md)`
- `font-weight: 700;` → Use `var(--font-weight-bold)`
- `line-height: 1.6;` → Use `var(--line-height-normal)`

**Enforcement:** Pre-commit hook and CI/CD detect hardcoded typography properties and block Phase 1 commits.

### Typography Categories
- **Font Families:** `--font-primary` (Space Grotesk), `--font-secondary` (Inter)
- **Font Sizes:** `--font-size-xs`, `--font-size-sm`, `--font-size-md`, `--font-size-lg`, `--font-size-xl`, `--font-size-2xl`
- **Line Heights:** `--line-height-tight`, `--line-height-normal`, `--line-height-loose`
- **Font Weights:** `--font-weight-light`, `--font-weight-normal`, `--font-weight-medium`, `--font-weight-bold`, `--font-weight-black`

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
```text

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded shadow */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

/* ❌ INVALID: Arbitrary blur/spread */
box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.15);
```text

### Validation Rules

**Contract:** All shadows must use `--shadow-*` variables. No hardcoded shadow definitions.

**Shadow Tokens:**
- `--shadow-xs` (smallest elevation)
- `--shadow-sm` (small elevation)
- `--shadow-md` (medium elevation)
- `--shadow-lg` (large elevation)
- `--shadow-xl` (extra large elevation)
- `--shadow-inset` (inner shadow)

**Stacking Allowed:** Multiple shadows can be combined: `box-shadow: var(--shadow-sm), var(--shadow-inset);`

**Enforcement:** CI/CD detects hardcoded box-shadow values and suggests replacement with design token.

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
```text

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded radius */
border-radius: 8px;

/* ❌ INVALID: Arbitrary width */
border-width: 2px;
```text

### Validation Rules

**Contract:** All border properties must use `--border-*` variables. No hardcoded border-radius or border-width values.

**Border Tokens:**
- **Radius:** `--border-radius-sm` (2px), `--border-radius-md` (4px), `--border-radius-lg` (8px), `--border-radius-full` (99999px for circles)
- **Width:** `--border-width-default` (1px), `--border-width-thick` (2px)

**Mapping Rules:**
- 2px border-radius ≡ var(--border-radius-sm)
- 4px border-radius ≡ var(--border-radius-md)
- 8px border-radius ≡ var(--border-radius-lg)
- 1px border-width ≡ var(--border-width-default)
- 2px border-width ≡ var(--border-width-thick)

**Enforcement:** Pre-commit hook blocks hardcoded border properties in Phase 1 files. CI/CD suggests replacements.

---

## 6. Z-Index Tokens

### Valid Usage
```scss
/* ✅ VALID: Use z-index variable */
z-index: var(--z-index-dropdown);
z-index: var(--z-index-modal);
z-index: var(--z-index-tooltip);
```text

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded z-index */
z-index: 10;
z-index: 1000;
z-index: 9999;
```text

### Validation Rules

**Contract:** All z-index values must use `--z-index-*` variables. No hardcoded numbers.

**Z-Index Hierarchy (Strictly Ordered):**
- `--z-index-dropdown` (10): Dropdowns, popovers
- `--z-index-sticky` (100): Sticky headers/footers
- `--z-index-modal` (1000): Modal overlays
- `--z-index-tooltip` (1100): Tooltips

**Enforcement:** Pre-commit hook blocks hardcoded z-index values and enforces hierarchy. CI/CD validates no custom z-index values exist.

---

## 7. Animation Tokens

### Valid Usage
```scss
/* ✅ VALID: Use animation variables */
transition: color var(--animation-duration-fast) var(--animation-easing-ease-out);
animation: fadeIn var(--animation-duration-normal) var(--animation-easing-ease-in-out);
```text

### Invalid Usage
```scss
/* ❌ INVALID: Hardcoded duration */
transition: color 150ms ease-out;

/* ❌ INVALID: Arbitrary easing */
animation: fadeIn 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
```text

### Validation Rules

**Contract:** All animation durations and easing functions must use `--animation-*` variables. No hardcoded values.

**Animation Tokens:**
- **Duration:** `--animation-duration-fast` (150ms), `--animation-duration-normal` (300ms), `--animation-duration-slow` (500ms)
- **Easing:** `--animation-easing-linear`, `--animation-easing-ease-in`, `--animation-easing-ease-out`, `--animation-easing-ease-in-out`

**Mapping Rules:**
- 150ms ≡ var(--animation-duration-fast)
- 300ms ≡ var(--animation-duration-normal)
- 500ms ≡ var(--animation-duration-slow)
- ease-in ≡ var(--animation-easing-ease-in)
- ease-out ≡ var(--animation-easing-ease-out)
- ease-in-out ≡ var(--animation-easing-ease-in-out)

**Enforcement:** CI/CD detects hardcoded durations/easing and suggests design token replacement. No cubic-bezier allowed without exception.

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
```text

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
```text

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
```text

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

---

## 13. Summary: Validation Contracts (A2.1)

### What We Defined

**Validation Contracts** are formal specifications that define exactly what constitutes "valid" token usage for each category.

Each contract specifies:
1. **Forbidden Values:** Which hardcoded values are not allowed
2. **Required Usage:** What must be used instead (design token)
3. **Enforcement:** How violations are detected and blocked
4. **Phase:** When enforcement applies (1=strict, 2=approval, 3=logged)

### Enforcement Architecture

```text
Pre-Commit Hook (Phase 1)
├── Scan staged files
├── Detect forbidden values
├── Match against validation contracts
└── Block commit if Phase 1 violation found

CI/CD Pipeline (Phase 1–3)
├── Scan all files (staged + unstaged)
├── Check forbidden patterns
├── Validate exceptions are recorded
├── Report violations with suggestions
└── Block merge if critical violations

Audit Script (Phase 2–3)
├── Query tokens by phase/status
├── Track exception approvals
├── Generate compliance reports
└── Alert on expiring exceptions
```text

### Token Categories Covered

| Category | Forbidden | Use Instead | Enforcement |
|----------|-----------|-------------|-------------|
| Colors | `#000000`, `#FFFFFF`, unnamed hex | `--color-*` variables | Strict (block) |
| Spacing | Hardcoded px (`16px`) | `--spacing-*` or rem | Strict (block) |
| Typography | Hardcoded font properties | `--font-*` variables | Strict (block) |
| Shadows | Hardcoded `box-shadow` | `--shadow-*` variables | CI/CD (report) |
| Borders | Hardcoded radius/width | `--border-*` variables | Strict (block) |
| Z-Index | Hardcoded numbers (10, 1000) | `--z-index-*` variables | Strict + hierarchy check |
| Animations | Hardcoded duration/easing | `--animation-*` variables | Strict (block) |
| Opacity Variants | RGB + opacity (Phase 2+) | Requires exception approval | Phase 2: approval |

### Next Steps

- **A2.2:** Exception Approval Workflow — Define how Phase 2/3 exceptions are approved
- **A2.3:** Suppression Syntax — Comment syntax for documenting exceptions
- **A3:** WCAG Compliance Framework — Extend validation with contrast checking
- **A4:** Exception Governance Model — Build audit trail for all exceptions

---

**Last Updated:** Dec 10, 2026  
**Phase:** A2.1 ✅ Complete  
**Next:** A2.2 Exception Approval Workflow
