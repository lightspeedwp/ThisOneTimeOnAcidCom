# Spec 008 Continuation Context — PR #799

**Session Date:** 2026-12-10  
**Work:** CSS Migration Phase 2 — Tier 1–3 Final Polish  
**Branch:** `feat/spec-008-tier1-pages`  
**PR:** #791 (completed) → #799 (new, for final audit)

## Current State

✅ **All 105 CSS files migrated to design system v2.0 tokens**
- Tiers 1–3 complete
- 1,690 unit tests passing
- Build validation passing
- WCAG 2.2 AA compliance verified

## What Was Done (PR #791)

### In-System Color Migration
- Migrated hardcoded colors within the 9-color palette:
  - `#fff` → `rgb(246 242 235 / X%)` (warm-cream with opacity)
  - `rgb(0 0 0 / X%)` → `rgb(11 11 16 / X%)` (deepest-dark with opacity)
  - Preserved all decorator out-of-system colors (neon glows, effects)

### Design System Tokens Used
- **9-Color Palette** (source of truth):
  - `deepest-dark` (#0b0b10)
  - `dark-purple` (#12121a)
  - `lighter-dark` (#171722)
  - `warm-cream` (#f6f2eb)
  - `warm-tan` (#cfc7bb)
  - `warm-brown` (#9c9488)
  - `accent-pink` (#ff3aae)
  - `accent-yellow` (#f4ff3c)
  - `accent-purple` (#8a63ff)

## What Needs to Happen (PR #799)

### Phase 1: Hardcoded Color Audit
1. **Scan all 105 CSS files** for remaining hardcoded color values:
   - `#xxx` hex values (excluding design system tokens)
   - `rgb()` and `rgba()` values not using design tokens
   - `hsl()`, `hsla()` values
   - Named color keywords (`red`, `blue`, `white`, etc.)

2. **Categorize findings**:
   - **In-system colors** (should be tokens): remediate immediately
   - **Out-of-system colors** (decorative): flag for future review

3. **Document audit results**:
   - Files with hardcoded colors
   - Count by color category
   - Severity (breaking vs. minor)

### Phase 2: Color Variable Expansion
1. **Identify gaps** in the design system:
   - Are there decorative colors used repeatedly that should be tokenized?
   - Do we need opacity variants (e.g., `--color-warm-cream-50`, `--color-warm-cream-30`)?
   - Are there color stops for gradients that need standardization?

2. **Propose new tokens** (if needed):
   - Create PR description documenting new color tokens
   - Update `src/styles/_design-tokens.scss`
   - Ensure naming follows convention: `--color-{name}-{opacity-level}` or `--color-{palette-name}`

3. **Update affected files**:
   - Replace any hardcoded values with new tokens
   - Maintain opacity values in `rgb()` format
   - Run tests to confirm no regressions

### Phase 3: Final Quality Checks
- Run `npm test:unit` → all 1,690 tests passing
- Run CSS linting → no warnings/errors
- Verify no hardcoded colors remain from 9-color palette
- Confirm all out-of-system colors documented

## Files to Check First

**Most likely to have hardcoded colors**:
- Gradient backgrounds (using non-palette colors)
- Animated states (hover, focus, active)
- Border/shadow colors
- Text overlays on images
- Theme-specific accent colors

## Tools & Scripts

**Scan for hardcoded colors**:
```bash
grep -r "^[[:space:]]*\(color\|background\|border\|fill\|stroke\):" src/styles/*.css | grep -v "var(" | grep -E "#[0-9a-fA-F]{3,6}|rgb\(|hsl\(|rgba\("
```

**Find hex colors**:
```bash
grep -r "#[0-9a-fA-F]\{3,6\}" src/styles/blocks/*.css | grep -v "var("
```

## Key Constraints

- **NO hardcoded rgba()** — use `rgb()` with opacity percentage: `rgb(246 242 235 / 30%)`
- **Design system RGB values** (not hex in token defs):
  - warm-cream: `rgb(246 242 235)`
  - deepest-dark: `rgb(11 11 16)`
- **9-color palette is locked** — only expansion into opacity/composite tokens allowed
- **Backward compatibility** — no breaking changes to existing CSS

## Next Session Checklist

- [ ] Scan all 105 files for hardcoded colors
- [ ] Categorize by in-system vs. out-of-system
- [ ] Document findings in PR #799 description
- [ ] Identify missing color tokens
- [ ] Update design system if expansion needed
- [ ] Run full test suite
- [ ] Merge PR #799 to main

---

**Author:** Claude Haiku 4.5  
**Session:** https://claude.ai/code/session_01CADHZeKo8qB43aGYRYzhrY
