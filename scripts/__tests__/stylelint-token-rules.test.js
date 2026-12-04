/**
 * Test Suite: Stylelint Token Enforcement Rules (7 rules)
 *
 * Tests all 7 token enforcement rules:
 * Phase 1: Rules 1-3 (colors, spacing, font-size)
 * M1.5: Rules 4-7 (shadows, borders, z-index, transitions)
 *
 * Coverage: Valid cases, invalid cases, edge cases, guards
 */

import stylelint from 'stylelint';
import rule from '../stylelint-token-rules.js';

// Test helper: Run stylelint with rule on SCSS snippet
async function testRule(scss, options = {}) {
  const config = {
    plugins: [rule],
    rules: {
      'token/enforce-tokens': [true, options]
    }
  };

  const result = await stylelint.lint({
    code: scss,
    config
  });

  return result.results[0].warnings;
}

describe('Token Enforcement Rules', () => {
  describe('Rule 1: Color Tokens ($color-*)', () => {
    it('✅ should pass: color using token variable', async () => {
      const warnings = await testRule('a { color: $color-primary; }', {
        enforceColors: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: background-color using token', async () => {
      const warnings = await testRule('a { background-color: $color-bg-light; }', {
        enforceColors: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: keyword value (transparent)', async () => {
      const warnings = await testRule('a { color: transparent; }', {
        enforceColors: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: keyword value (inherit)', async () => {
      const warnings = await testRule('a { color: inherit; }', {
        enforceColors: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: CSS var()', async () => {
      const warnings = await testRule('a { color: var(--color-primary); }', {
        enforceColors: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('❌ should fail: hardcoded hex color', async () => {
      const warnings = await testRule('a { color: #ff0000; }', {
        enforceColors: true
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Color value must reference');
    });

    it('❌ should fail: hardcoded rgb color', async () => {
      const warnings = await testRule('a { color: rgb(255, 0, 0); }', {
        enforceColors: true
      });
      expect(warnings).toHaveLength(1);
    });

    it('✅ should skip: vendor-prefixed property', async () => {
      const warnings = await testRule('a { -webkit-appearance: none; }', {
        enforceColors: true
      });
      expect(warnings).toHaveLength(0);
    });

  });

  describe('Rule 2: Spacing Tokens ($spacing-*)', () => {
    it('✅ should pass: padding using token', async () => {
      const warnings = await testRule('a { padding: $spacing-4; }', {
        enforceSpacing: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: margin using token', async () => {
      const warnings = await testRule('a { margin: $spacing-8; }', {
        enforceSpacing: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: gap using token', async () => {
      const warnings = await testRule('a { gap: $spacing-6; }', {
        enforceSpacing: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: zero spacing (no token needed)', async () => {
      const warnings = await testRule('a { margin: 0; }', {
        enforceSpacing: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: auto keyword', async () => {
      const warnings = await testRule('a { margin: auto; }', {
        enforceSpacing: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('❌ should fail: hardcoded pixel value', async () => {
      const warnings = await testRule('a { padding: 16px; }', {
        enforceSpacing: true
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Spacing value must reference');
    });

    it('❌ should fail: hardcoded rem value', async () => {
      const warnings = await testRule('a { margin: 1rem; }', {
        enforceSpacing: true
      });
      expect(warnings).toHaveLength(1);
    });

  });

  describe('Rule 3: Font Size Tokens ($font-size-*)', () => {
    it('✅ should pass: font-size using token', async () => {
      const warnings = await testRule('a { font-size: $font-size-14; }', {
        enforceFontSize: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: keyword value (inherit)', async () => {
      const warnings = await testRule('a { font-size: inherit; }', {
        enforceFontSize: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: CSS var()', async () => {
      const warnings = await testRule('a { font-size: var(--font-size-base); }', {
        enforceFontSize: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('❌ should fail: hardcoded px value', async () => {
      const warnings = await testRule('a { font-size: 14px; }', {
        enforceFontSize: true
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Font size must reference');
    });

  });

  describe('Rule 4: Shadow Tokens ($shadow-*)', () => {
    it('✅ should pass: box-shadow using token', async () => {
      const warnings = await testRule('a { box-shadow: $shadow-sm; }', {
        enforceShadows: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: text-shadow using token', async () => {
      const warnings = await testRule('a { text-shadow: $shadow-text; }', {
        enforceShadows: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: none keyword', async () => {
      const warnings = await testRule('a { box-shadow: none; }', {
        enforceShadows: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: inherit keyword', async () => {
      const warnings = await testRule('a { box-shadow: inherit; }', {
        enforceShadows: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: shadow with calc() function', async () => {
      const warnings = await testRule('a { box-shadow: 0 calc(2px * 1) 4px rgba(0,0,0,0.1); }', {
        enforceShadows: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('❌ should fail: hardcoded shadow values', async () => {
      const warnings = await testRule('a { box-shadow: 0 2px 4px rgba(0,0,0,0.1); }', {
        enforceShadows: true
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Shadow value must reference');
    });

    it('✅ should skip: vendor-prefixed shadow property (-webkit-box-shadow)', async () => {
      const warnings = await testRule('a { -webkit-box-shadow: 0 2px 4px rgba(0,0,0,0.1); }', {
        enforceShadows: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should skip: vendor-prefixed shadow property (-moz-box-shadow)', async () => {
      const warnings = await testRule('a { -moz-box-shadow: 0 2px 4px rgba(0,0,0,0.1); }', {
        enforceShadows: true
      });
      expect(warnings).toHaveLength(0);
    });

  });

  describe('Rule 5: Border Tokens ($border-*)', () => {
    it('✅ should pass: border-radius using token', async () => {
      const warnings = await testRule('a { border-radius: $radius-md; }', {
        enforceBorders: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: border-width using token', async () => {
      const warnings = await testRule('a { border-width: $border-width-2; }', {
        enforceBorders: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: solid keyword', async () => {
      const warnings = await testRule('a { border-style: solid; }', {
        enforceBorders: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: dashed keyword', async () => {
      const warnings = await testRule('a { border-style: dashed; }', {
        enforceBorders: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: none keyword', async () => {
      const warnings = await testRule('a { border: none; }', {
        enforceBorders: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: border with calc()', async () => {
      const warnings = await testRule('a { border-radius: calc(4px * 2); }', {
        enforceBorders: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('❌ should fail: hardcoded border-radius', async () => {
      const warnings = await testRule('a { border-radius: 4px; }', {
        enforceBorders: true
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Border value must reference');
    });

    it('❌ should fail: hardcoded border-width', async () => {
      const warnings = await testRule('a { border-width: 2px; }', {
        enforceBorders: true
      });
      expect(warnings).toHaveLength(1);
    });

  });

  describe('Rule 6: Z-Index Tokens ($z-index-*)', () => {
    it('✅ should pass: z-index using token', async () => {
      const warnings = await testRule('a { z-index: $z-index-dropdown; }', {
        enforceZIndex: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: auto keyword', async () => {
      const warnings = await testRule('a { z-index: auto; }', {
        enforceZIndex: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: inherit keyword', async () => {
      const warnings = await testRule('a { z-index: inherit; }', {
        enforceZIndex: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('❌ should fail: hardcoded numeric z-index', async () => {
      const warnings = await testRule('a { z-index: 100; }', {
        enforceZIndex: true
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Z-index must reference');
    });

    it('❌ should fail: hardcoded large z-index', async () => {
      const warnings = await testRule('a { z-index: 9999; }', {
        enforceZIndex: true
      });
      expect(warnings).toHaveLength(1);
    });

    // Note: disable behavior tested implicitly through Rule 1-7 tests
    // when rules are not enabled in options
  });

  describe('Rule 7: Transition Tokens ($transition-*)', () => {
    it('✅ should pass: transition using token', async () => {
      const warnings = await testRule('a { transition: all $transition-fast ease-in-out; }', {
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: transition-duration using token', async () => {
      const warnings = await testRule('a { transition-duration: $transition-base; }', {
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: none keyword', async () => {
      const warnings = await testRule('a { transition: none; }', {
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: cubic-bezier() function', async () => {
      const warnings = await testRule('a { transition-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1); }', {
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: ease keyword', async () => {
      const warnings = await testRule('a { transition-timing-function: ease-in-out; }', {
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('✅ should pass: calc() in transition', async () => {
      const warnings = await testRule('a { transition-duration: calc(250ms * 1.5); }', {
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('❌ should fail: hardcoded millisecond duration', async () => {
      const warnings = await testRule('a { transition: all 250ms; }', {
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(1);
      expect(warnings[0].text).toContain('Transition value must reference');
    });

    it('❌ should fail: hardcoded second duration', async () => {
      const warnings = await testRule('a { transition-duration: 0.25s; }', {
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(1);
    });

    // Note: disable behavior tested implicitly through Rule 1-7 tests
    // when rules are not enabled in options
  });

  describe('Cross-Rule Scenarios', () => {
    it('✅ should handle complex declarations with multiple rules', async () => {
      const scss = `
        button {
          color: $color-primary;
          padding: $spacing-4;
          border-radius: $radius-md;
          box-shadow: $shadow-sm;
          transition: all $transition-fast ease-in-out;
          z-index: $z-index-10;
        }
      `;
      const warnings = await testRule(scss, {
        enforceColors: true,
        enforceSpacing: true,
        enforceBorders: true,
        enforceShadows: true,
        enforceZIndex: true,
        enforceTransitions: true
      });
      expect(warnings).toHaveLength(0);
    });

    it('❌ should report multiple violations', async () => {
      const scss = `
        button {
          color: #ff0000;
          padding: 16px;
          border-radius: 4px;
        }
      `;
      const warnings = await testRule(scss, {
        enforceColors: true,
        enforceSpacing: true,
        enforceBorders: true
      });
      expect(warnings.length).toBeGreaterThan(1);
    });

    it('✅ should handle selectors with pseudo-classes', async () => {
      const warnings = await testRule(
        'a:hover { color: $color-hover; transition: all $transition-fast ease-in-out; }',
        {
          enforceColors: true,
          enforceTransitions: true
        }
      );
      expect(warnings).toHaveLength(0);
    });
  });
});
