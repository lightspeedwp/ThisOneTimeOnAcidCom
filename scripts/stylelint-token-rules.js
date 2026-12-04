/**
 * Custom stylelint rules for design token enforcement (Phase 2 M1.5 - Hardened)
 * Ensures all CSS values come from SCSS token variables, not hardcoded.
 * Detects and rejects hardcoded colors (hex, rgb, hsl, named), spacing (px/em/rem/%),
 * and font sizes (px/em/rem/%) while allowing necessary keywords.
 */

import stylelint from 'stylelint';

const ruleName = 'token/enforce-tokens';

const rule = stylelint.createPlugin(
  ruleName,
  (primaryOption = {}) => {
    return (root, result) => {
      root.walkDecls((decl) => {
        // Skip vendor prefixes and custom properties
        if (decl.prop.startsWith('-')) return;

        // Rule 1: Colors must reference $color-* tokens (strict detection of hardcoded colors)
        if (
          primaryOption.enforceColors !== false &&
          isColorProperty(decl.prop)
        ) {
          if (!usesColorToken(decl.value)) {
            const reason = detectColorViolation(decl.value);
            stylelint.utils.report({
              ruleName,
              result,
              node: decl,
              message: `Color must reference a $color-* token (${reason}). Got: ${decl.value}`,
              severity: 'error'
            });
          }
        }

        // Rule 2: Spacing must reference $spacing-* tokens (strict detection of hardcoded units)
        if (
          primaryOption.enforceSpacing !== false &&
          isSpacingProperty(decl.prop)
        ) {
          if (!usesSpacingToken(decl.value)) {
            const reason = detectSpacingViolation(decl.value);
            stylelint.utils.report({
              ruleName,
              result,
              node: decl,
              message: `Spacing must reference a $spacing-* token (${reason}). Got: ${decl.value}`,
              severity: 'error'
            });
          }
        }

        // Rule 3: Font sizes must reference $font-size-* tokens (strict detection of hardcoded sizes)
        if (
          primaryOption.enforceFontSize !== false &&
          decl.prop === 'font-size'
        ) {
          if (!usesFontSizeToken(decl.value)) {
            const reason = detectFontSizeViolation(decl.value);
            stylelint.utils.report({
              ruleName,
              result,
              node: decl,
              message: `Font size must reference a $font-size-* token (${reason}). Got: ${decl.value}`,
              severity: 'error'
            });
          }
        }
      });
    };
  }
);

rule.ruleName = ruleName;
rule.messages = {
  expected: 'Token enforcement failed'
};

// ════════════════════════════════════════════════════════════════════════
// PROPERTY DETECTORS
// ════════════════════════════════════════════════════════════════════════

function isColorProperty(prop) {
  const colorProps = [
    'color',
    'background-color',
    'border-color',
    'outline-color',
    'fill',
    'stroke',
    'caret-color',
    'accent-color'
  ];
  return colorProps.includes(prop) || prop.includes('color');
}

function isSpacingProperty(prop) {
  return [
    'margin',
    'padding',
    'gap',
    'row-gap',
    'column-gap',
    'margin-top',
    'margin-right',
    'margin-bottom',
    'margin-left',
    'padding-top',
    'padding-right',
    'padding-bottom',
    'padding-left',
    'inset',
    'top',
    'right',
    'bottom',
    'left',
    'width',
    'height',
    'max-width',
    'min-width',
    'max-height',
    'min-height'
  ].includes(prop);
}

// ════════════════════════════════════════════════════════════════════════
// TOKEN VALIDATORS
// ════════════════════════════════════════════════════════════════════════

function usesColorToken(value) {
  // Check if uses SCSS variable or CSS custom property
  if (value.includes('$') || value.includes('var(')) return true;

  // Allow semantic keywords only
  const allowedKeywords = ['inherit', 'initial', 'unset', 'revert', 'transparent', 'currentcolor', 'none'];
  if (allowedKeywords.includes(value.toLowerCase())) return true;

  return false;
}

function usesSpacingToken(value) {
  // Check if uses SCSS variable or CSS custom property
  if (value.includes('$') || value.includes('var(')) return true;

  // Allow semantic keywords: auto for positioning, inherit for cascades
  const allowedKeywords = ['auto', 'inherit', 'initial', 'unset', 'revert'];
  if (allowedKeywords.includes(value.toLowerCase())) return true;

  // Allow 0 (zero) - universal spacing value
  if (value === '0') return true;

  return false;
}

function usesFontSizeToken(value) {
  // Check if uses SCSS variable or CSS custom property
  if (value.includes('$') || value.includes('var(')) return true;

  // Allow inheritance only (font-size scale is strict)
  const allowedKeywords = ['inherit', 'initial', 'unset', 'revert'];
  if (allowedKeywords.includes(value.toLowerCase())) return true;

  return false;
}

// ════════════════════════════════════════════════════════════════════════
// VIOLATION DETECTION (for error messages)
// ════════════════════════════════════════════════════════════════════════

function detectColorViolation(value) {
  const lowerValue = value.toLowerCase().trim();

  // Hex color (#fff, #ffffff, #fff0)
  if (/^#([0-9a-f]{3}){1,2}([0-9a-f]{2})?$/i.test(lowerValue)) {
    return 'hardcoded hex color';
  }

  // RGB/RGBA color
  if (/^rgba?\s*\(/i.test(lowerValue)) {
    return 'hardcoded rgb/rgba color';
  }

  // HSL/HSLA color
  if (/^hsla?\s*\(/i.test(lowerValue)) {
    return 'hardcoded hsl/hsla color';
  }

  // Named colors (red, blue, etc.)
  const namedColors = [
    'red', 'green', 'blue', 'white', 'black', 'gray', 'grey', 'yellow', 'orange',
    'purple', 'pink', 'brown', 'olive', 'navy', 'teal', 'aqua', 'lime', 'maroon',
    'silver', 'gold', 'cyan', 'magenta', 'indigo', 'violet', 'khaki'
  ];
  if (namedColors.includes(lowerValue)) {
    return 'hardcoded named color';
  }

  return 'hardcoded color value';
}

function detectSpacingViolation(value) {
  // Pixel value (16px, 1px, etc.)
  if (/^\d+(\.\d+)?px$/i.test(value.trim())) {
    return 'hardcoded px value';
  }

  // EM value (1.5em, 2em, etc.)
  if (/^\d+(\.\d+)?em$/i.test(value.trim())) {
    return 'hardcoded em value';
  }

  // REM value (1.5rem, 2rem, etc.)
  if (/^\d+(\.\d+)?rem$/i.test(value.trim())) {
    return 'hardcoded rem value';
  }

  // Percentage value (50%, 100%, etc.)
  if (/^\d+(\.\d+)?%$/i.test(value.trim())) {
    return 'hardcoded % value';
  }

  // Other unit types (ch, ex, vw, vh, etc.)
  if (/^\d+(\.\d+)?(ch|ex|vw|vh|vmin|vmax|cm|mm|in|pt|pc)$/i.test(value.trim())) {
    return 'hardcoded unit value';
  }

  return 'hardcoded spacing value';
}

function detectFontSizeViolation(value) {
  // Pixel value
  if (/^\d+(\.\d+)?px$/i.test(value.trim())) {
    return 'hardcoded px value';
  }

  // EM value
  if (/^\d+(\.\d+)?em$/i.test(value.trim())) {
    return 'hardcoded em value';
  }

  // REM value
  if (/^\d+(\.\d+)?rem$/i.test(value.trim())) {
    return 'hardcoded rem value';
  }

  // Percentage value
  if (/^\d+(\.\d+)?%$/i.test(value.trim())) {
    return 'hardcoded % value';
  }

  // Relative size keywords (smaller, larger) - not allowed, use tokens
  if (['smaller', 'larger'].includes(value.toLowerCase())) {
    return 'relative size keyword (use $font-size-* token)';
  }

  return 'hardcoded font-size value';
}

export default rule;
