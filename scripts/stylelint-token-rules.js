/**
 * Custom stylelint rules for design token enforcement
 * Ensures all CSS values come from SCSS token variables, not hardcoded
 */

import stylelint from 'stylelint';

const ruleName = 'token/enforce-tokens';

const rule = stylelint.createPlugin(
  ruleName,
  (primaryOption = {}) => {
    return (root, result) => {
      root.walkDecls((decl) => {
        // Skip vendor prefixes
        if (decl.prop.startsWith('-')) return;

        // Rule 1: Colors must reference $color-* tokens
        if (
          primaryOption.enforceColors !== false &&
          isColorProperty(decl.prop)
        ) {
          if (!usesColorToken(decl.value)) {
            stylelint.utils.report({
              ruleName,
              result,
              node: decl,
              message: `Color value must reference a $color-* token (got: ${decl.value})`,
              severity: 'error'
            });
          }
        }

        // Rule 2: Spacing must reference $spacing-* tokens
        if (
          primaryOption.enforceSpacing !== false &&
          isSpacingProperty(decl.prop)
        ) {
          if (!usesSpacingToken(decl.value)) {
            stylelint.utils.report({
              ruleName,
              result,
              node: decl,
              message: `Spacing value must reference a $spacing-* token (got: ${decl.value})`,
              severity: 'error'
            });
          }
        }

        // Rule 3: Font sizes must reference $font-size-* tokens
        if (
          primaryOption.enforceFontSize !== false &&
          decl.prop === 'font-size'
        ) {
          if (!usesFontSizeToken(decl.value)) {
            stylelint.utils.report({
              ruleName,
              result,
              node: decl,
              message: `Font size must reference a $font-size-* token (got: ${decl.value})`,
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

function isColorProperty(prop) {
  return [
    'color',
    'background-color',
    'border-color',
    'outline-color',
    'fill',
    'stroke',
    'box-shadow',
    'text-shadow',
    'background'
  ].includes(prop) || prop.includes('color');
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

function usesFontSizeToken(value) {
  // Allow variables
  if (value.includes('$') || value.includes('var(')) return true;
  // Allow keyword values
  if (['inherit', 'initial', 'unset', 'revert'].includes(value)) return true;
  return false;
}

function usesColorToken(value) {
  // Allow variables
  if (value.includes('$') || value.includes('var(')) return true;
  // Allow keyword values and transparent
  const keywords = ['inherit', 'initial', 'unset', 'revert', 'transparent', 'currentcolor', 'none'];
  if (keywords.includes(value.toLowerCase())) {
    return true;
  }
  return false;
}

function usesSpacingToken(value) {
  // Allow variables
  if (value.includes('$') || value.includes('var(')) return true;
  // Allow keyword values
  if (['inherit', 'initial', 'unset', 'revert', 'auto'].includes(value)) return true;
  // Allow 0 (zero)
  if (value === '0') return true;
  return false;
}

export default rule;
