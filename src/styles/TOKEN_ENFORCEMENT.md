# Token Enforcement Rules

**⚠️ This file is deprecated. See the master reference below.**

---

## Master Reference

For complete token enforcement guidance, see:

📖 **[DESIGN-SYSTEM-GUIDELINES.md](../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md#enforcement--validation)**

This master document covers:
- Stylelint and ESLint enforcement rules
- Configuration for token validation
- Pre-commit hook integration
- Continuous integration checks

---

## Quick Reference

Custom stylelint rules that enforce design token usage across the codebase. These rules prevent hardcoded values and ensure all styling uses centralized SCSS token variables.

## Rules

### 1. Color Tokens (`token/enforce-tokens` - `enforceColors`)

**Requirement:** All color values must reference `$color-*` SCSS tokens.

**Valid:**
```scss
color: $color-text-primary;
background-color: $color-bg-secondary;
border-color: var(--color-border);
```

**Invalid (detected by linter):**
```scss
color: #000;                    // ❌ Hardcoded hex
background-color: rgb(0, 0, 0); // ❌ Hardcoded RGB
border-color: blue;             // ❌ Hardcoded named color
```

**Allowed Keywords:**
- `transparent`, `currentcolor`, `inherit`, `initial`, `unset`, `revert`, `none`

### 2. Spacing Tokens (`token/enforce-tokens` - `enforceSpacing`)

**Requirement:** All spacing values (margin, padding, gap, inset, width, height) must reference `$spacing-*` SCSS tokens.

**Valid:**
```scss
margin: $spacing-md;
padding: $spacing-sm $spacing-lg;
gap: var(--spacing-unit);
width: 100%;
```

**Invalid (detected by linter):**
```scss
margin: 1rem;        // ❌ Hardcoded rem
padding: 16px;       // ❌ Hardcoded px
gap: 2em;            // ❌ Hardcoded em
```

**Allowed Keywords:**
- `auto`, `inherit`, `initial`, `unset`, `revert`, `0` (zero)

### 3. Font Size Tokens (`token/enforce-tokens` - `enforceFontSize`)

**Requirement:** All font sizes must reference `$font-size-*` SCSS tokens.

**Valid:**
```scss
font-size: $font-size-base;
font-size: $font-size-sm;
font-size: var(--font-size-lg);
```

**Invalid (detected by linter):**
```scss
font-size: 1rem;     // ❌ Hardcoded rem
font-size: 16px;     // ❌ Hardcoded px
font-size: 1.5em;    // ❌ Hardcoded em
```

**Allowed Keywords:**
- `inherit`, `initial`, `unset`, `revert`

## Testing Token Enforcement

### Run Linter
```bash
npm run lint:css:check
```

### Auto-fix (where possible)
```bash
npm run lint:css
```

### Expected Behavior

1. **Valid Token Usage**: Passes linting
   ```scss
   .card {
     color: $color-text-primary;
     padding: $spacing-md;
     font-size: $font-size-base;
     border-color: $color-border-light;
   }
   ```

2. **Hardcoded Values**: Fails linting with error message
   ```scss
   .card {
     color: #000;         // ❌ Error: "Color value must reference a $color-* token"
     padding: 1rem;       // ❌ Error: "Spacing value must reference a $spacing-* token"
     font-size: 16px;     // ❌ Error: "Font size must reference a $font-size-* token"
   }
   ```

## Disabling Rules (When Necessary)

If you need to temporarily disable token enforcement for a specific declaration:

```scss
/* stylelint-disable-next-line token/enforce-tokens */
.legacy-override {
  color: #999; // Allows hardcoded value with explanation
}
```

**Important:** This should be rare. If you find yourself disabling token rules frequently, the tokens may need updating rather than the rule being disabled.

## Adding New Tokens

When you need a new color, spacing, or font size that doesn't exist in the token library:

1. Add the token to the appropriate file:
   - `src/styles/_colors.scss` for colors
   - `src/styles/_spacing.scss` for spacing
   - `src/styles/_typography.scss` for typography

2. Follow the naming convention: `$category-semantic-scale`
   - `$color-background-primary`
   - `$spacing-md`
   - `$font-size-lg`

3. Document the token with a comment explaining its use

4. Update your CSS to use the new token

5. Run `npm run lint:css:check` to verify

## Configuration

Token enforcement is configured in `.stylelintrc.json`:

```json
{
  "plugins": ["./scripts/stylelint-token-rules.js"],
  "rules": {
    "token/enforce-tokens": [
      true,
      {
        "enforceColors": true,
        "enforceSpacing": true,
        "enforceFontSize": true
      }
    ]
  }
}
```

Each rule can be individually disabled by setting it to `false` in the options object.

---

**Last Updated:** 2026-12-03  
**Spec:** 008 — SASS Design System Migration
