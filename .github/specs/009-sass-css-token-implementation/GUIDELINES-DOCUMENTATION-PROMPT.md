# Spec 009 Task: Update Design Guidelines for Token Enforcement

**Spec:** SASS/CSS Token Enforcement & Compliance
**Task:** Document and update design guidelines aligned with token naming strategy
**Timeline:** Phase 2a (Weeks 5–10, parallel to Phase 1 completion)
**Branch Strategy:** `docs/spec-009-design-guidelines-tokens`
**Output:** `src/styles/GUIDELINES.md` + updates to `src/styles/NAMING.md`

---

## 🎯 Task Statement

**What:** Create comprehensive design guidelines that document all 116 design tokens and their usage patterns, aligned with the new semantic-first naming strategy from Phase 1B-1.

**Why:** Teams need clear, visual guidance on when and how to use tokens. Guidelines become the source of truth for design system adoption, reducing decision-making friction and ensuring consistency.

**Success:** Guidelines are production-ready, with visual examples for every token category, responsive patterns documented, and clear migration paths from old CSS → new tokens.

---

## 📋 Scope: What Gets Documented

### 1. **Color Tokens (40 total)**
Document all colors in four subcategories:

**Primary Semantic Colors (12)**
- `$color-accent-primary` → Usage: buttons, links, focus states
  - Visual swatch showing #FF1493
  - Example: Primary action button
  - Hover/focus/active states documented
  - Accessibility contrast ratio (4.5:1+)

**Background Colors (8)**
- `$color-bg-dark` → Main page background
- `$color-bg-input` → Form input backgrounds
- Document light/dark mode variants (if applicable)

**Text Colors (10)**
- `$color-text-primary` → Main body text (#FFFFFF)
- `$color-text-secondary` → Secondary text (lighter gray)
- Hierarchy: primary → secondary → tertiary → muted

**Border & Stroke Colors (10)**
- `$color-border-input` → Form borders
- `$color-border-accent` → Accent borders (magenta outlines)
- Document on different backgrounds

### 2. **Spacing Tokens (20 total)**
Document both fixed scale and component-specific:

**Fixed Spacing Scale (14)**
- `$spacing-0` through `$spacing-64`
- Visual scale showing all sizes side-by-side
- Real-world usage: "Use $spacing-24 for card gaps"
- Responsive variants:
  - Mobile (default): $spacing-24
  - Tablet (768px+): $spacing-32
  - Desktop (1024px+): $spacing-40

**Component-Specific Spacing (6)**
- `$spacing-button-horizontal: 12px`
- `$spacing-input-padding: 12px 16px`
- When to use component-specific vs. scale

### 3. **Typography Tokens (25 total)**
Document font families, sizes, weights, line-heights:

**Font Families (3)**
- `$typography-font-display: 'Space Grotesk'` → Headings
- `$typography-font-body: 'Inter'` → Body text
- `$typography-font-mono: 'Courier'` → Code
- Real-world usage example for each

**Font Sizes (10)**
- `$typography-size-xs` through `$typography-size-6xl`
- Rendered examples at each size
- Responsive scaling per breakpoint:
```text
  Desktop:  48px H1
  Tablet:   36px H1
  Mobile:   28px H1
```text
**Font Weights (4)**
- 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- When to use each weight
- Visual showing weight difference

**Line Heights (5)**
- 1.2 (tight), 1.5 (normal), 1.6 (relaxed), 1.8 (loose), 1.75 (body)
- Best practices: body text 1.6+, headings 1.2–1.4

**Letter Spacing (3)**
- Tight, normal, loose
- When letter-spacing helps readability

### 4. **Shadow Tokens (8 total)**
Document drop shadows and accent glows:

- `$shadow-sm` → Small subtle shadow (cards)
  - Value: `0 1px 2px rgba(0, 0, 0, 0.05)`
  - Usage: Minimal elevation

- `$shadow-focus` → Focus outline shadow
  - Value & visual showing focus state
  - Accessibility: high contrast for visibility

- `$shadow-accent-primary` → Magenta glow
  - Used for focus indicators on dark backgrounds
  - Value: `0 0 20px rgba(255, 20, 147, 0.4)`

### 5. **Border Tokens (8 total)**
Document radius and width:

**Border Radius (6)**
- `$border-radius-none: 0`
- `$border-radius-sm: 4px` → Subtle
- `$border-radius-md: 8px` → Standard
- `$border-radius-full: 9999px` → Pill buttons
- Visual showing each with example components

**Border Width (2)**
- `$border-width-thin: 1px` → Default
- `$border-width-thick: 2px` → Emphasis

### 6. **Transition Tokens (8 total)**
Document animation timings and easing:

**Durations (4)**
- `$transition-duration-fast: 150ms` → Hover effects
- `$transition-duration-normal: 200ms` → Standard
- `$transition-duration-slow: 300ms` → Important transitions
- `$transition-duration-slower: 500ms` → Modal appears

**Easing Functions (4)**
- `ease-in` → Exiting (speeding up)
- `ease-out` → Entering (slowing down)
- `ease-in-out` → Both directions (smooth)
- `linear` → Constant speed

### 7. **Z-Index Tokens (8 total)**
Document stacking context:

```text
Layering Stack (documentation):
  $z-index-sticky: 100         (Sticky headers)
  $z-index-fixed-nav: 1050     (Fixed navigation)
  $z-index-drawer: 1040        (Navigation drawer)
  $z-index-dropdown: 1000      (Dropdowns)
  $z-index-modal-overlay: 1999 (Modal backdrop)
  $z-index-modal: 2000         (Modal dialog)
  $z-index-popover: 3000       (Popovers)
  $z-index-tooltip: 4000       (Tooltips)
```text
---

## 🎨 Documentation Format & Visual Examples

Each token section should include:

### **Template for Each Token**

```markdown
#### $color-accent-primary

**Purpose:** Primary action color used for buttons, links, and focus states
**Value:** #FF1493
**Category:** Color → Semantic → Accent

**Visual Swatch**
[Color box showing #FF1493]

**Usage Examples**
- Primary button background
- Link text color
- Focus outline on dark backgrounds

**Accessibility**
- Contrast ratio vs. white: 4.5:1 ✅ (WCAG AA)
- Contrast ratio vs. dark bg: 6:1+ ✅ (WCAG AAA)

**Responsive Variants**
- Mobile: same (#FF1493)
- Desktop: same (#FF1493)

**Code Example**
\`\`\`scss
.button-primary {
  background-color: $color-accent-primary;
  color: $color-text-primary;

  &:hover {
```text
background-color: $color-accent-primary-hover;
```text
  }

  &:focus {
```text
outline: 2px solid $color-accent-primary-focus;
```text
  }
}
\`\`\`

**Related Tokens**
- $color-accent-primary-hover
- $color-accent-primary-active
- $color-accent-primary-focus
```text
---

## 📐 Responsive Patterns Documentation

Document how tokens change across breakpoints:

### **Responsive Spacing Pattern**
```markdown
## Responsive Spacing

Tokens scale with breakpoints:

| Element | Mobile | Tablet | Desktop |

|---------|--------|--------|---------|
| Section padding | $spacing-16 (16px) | $spacing-24 (24px) | $spacing-40 (40px) |

| Card gap | $spacing-16 | $spacing-24 | $spacing-24 |
| Button padding | $spacing-button-vertical (12px) | 12px | 12px |

**How to implement:**
\`\`\`scss
.section {
  padding: $spacing-16; // Mobile first

  @media (min-width: 768px) {
```text
padding: $spacing-24; // Tablet
```text
  }

  @media (min-width: 1024px) {
```text
padding: $spacing-40; // Desktop
```text
  }
}
\`\`\`

**Using CSS custom properties:**
\`\`\`scss
:root {
  --section-padding: #{$spacing-16};

  @media (min-width: 768px) {
    --section-padding: #{$spacing-24};
  }

  @media (min-width: 1024px) {
    --section-padding: #{$spacing-40};
  }
}

.section {
  padding: var(--section-padding);
}
\`\`\`
```text
---

## 🔄 Migration Path: Old CSS → New Tokens

Document how to migrate from hardcoded values:

### **Before (Old CSS)**
```css
.button {
  background-color: #FF1493;
  color: #FFFFFF;
  padding: 12px 24px;
  border-radius: 32px;
  font-size: 16px;
  font-weight: 700;
  transition: background-color 200ms ease-in-out;
}
```text
### **After (New Tokens)**
```scss
.button {
  background-color: $color-accent-primary;
  color: $color-text-primary;
  padding: $spacing-button-vertical $spacing-button-horizontal;
  border-radius: $border-radius-full;
  font-size: $typography-size-base;
  font-weight: $typography-weight-bold;
  transition: background-color $transition-duration-normal $transition-easing-in-out;
}
```text
**Migration steps for each file:**
1. Identify hardcoded values (colors, spacing, typography)
2. Find matching token from NAMING.md
3. Replace value with token variable
4. Test in browser (should look identical)
5. Run stylelint to verify no hardcoded values remain

---

## ✅ Quality Gates & Validation

Document validation requirements:

### **Completeness Checklist**
- [ ] All 40 color tokens documented with visual swatches
- [ ] All 20 spacing tokens documented with scale visualization
- [ ] All 25 typography tokens documented with rendered examples
- [ ] All 8 shadow tokens documented with visual previews
- [ ] All 8 border tokens documented (radius + width)
- [ ] All 8 transition tokens documented with timing examples
- [ ] All 8 z-index tokens documented with layering diagram
- [ ] Responsive variants documented for 3+ breakpoints
- [ ] Migration examples for each category
- [ ] Accessibility notes (contrast ratios, touch targets)
- [ ] Real-world usage examples for each token

### **Style Validation**
- [ ] All examples render correctly in browser
- [ ] Code examples compile without errors
- [ ] Screenshots/visuals are high quality (2x devicePixelRatio)
- [ ] Color swatches match actual rendered values
- [ ] Font rendering matches live site

### **Accuracy Validation**
- [ ] Token values match NAMING.md exactly
- [ ] Usage descriptions match actual component implementations
- [ ] Responsive breakpoints match SCSS media queries (768px, 1024px)
- [ ] Code examples follow project conventions
- [ ] Accessibility contrast ratios verified with aXe/WAVE

---

## 🔧 Integration with IDE Tooling & Stylelint

Document how tokens integrate with developer tools:

### **Stylelint Enforcement**
```markdown
## Stylelint Configuration

The project enforces token usage with stylelint rules:

**Rule: No hardcoded colors**
\`\`\`
color: #FF1493;        ❌ Error: Use $color-accent-primary
color: $color-accent-primary; ✅ Pass
\`\`\`

**Rule: No hardcoded spacing**
\`\`\`
padding: 24px;         ❌ Error: Use $spacing-24
padding: $spacing-24;  ✅ Pass
\`\`\`

**Rule: Valid token names only**
\`\`\`
$my-custom-blue: #0000FF;  ❌ Error: Use semantic naming
$color-accent-primary: #FF1493; ✅ Pass
\`\`\`

**To run stylelint:**
\`\`\`bash
npm run lint:styles    # Check all SCSS files
npm run lint:styles:fix # Auto-fix violations
\`\`\`
```text
### **IDE Autocomplete**
```markdown
## VS Code Intellisense

VS Code automatically suggests tokens in SCSS files:

1. Start typing: `$color-`
2. Autocomplete shows: `$color-accent-primary`, `$color-bg-dark`, etc.
3. Hover shows token value: `#FF1493`
4. Click to insert token

**Configuration:** `src/styles/_tokens.scss` exports all tokens for IDE discovery.
```text
---

## 📂 File Structure

This documentation will live in:

```text
src/styles/
├── NAMING.md              ← Token naming convention (Phase 1B-1)
├── GUIDELINES.md          ← This documentation (Phase 2a)
├── _tokens.scss           ← SCSS variables (Phase 1C-1)
├── _theme-light.scss      ← Light theme mappings (Phase 1C-2)
├── _theme-dark.scss       ← Dark theme mappings (Phase 1C-2)
├── DEPRECATIONS.md        ← Deprecation strategy
└── ...

.github/specs/009-sass-css-token-implementation/
├── spec.md                ← Spec requirements
├── plan.md                ← Implementation plan
├── tasks.md               ← Task breakdown
├── GUIDELINES-DOCUMENTATION-PROMPT.md  ← This prompt
└── checklists/
```text
└── quality-validation.md
```text
```text
---

## 🚀 Branch & PR Strategy

**Branch Name:** `docs/spec-009-design-guidelines-tokens`
**Validation:** `npm run validate:branch-name -- --branch docs/spec-009-design-guidelines-tokens`

**PR Title:** "docs: Add design guidelines for 116 design tokens (Spec 009 Phase 2a)"

**PR Description Template:**

```markdown
## Summary
Add comprehensive design guidelines documenting all 116 tokens aligned with Spec 008 naming strategy. Includes visual examples, responsive patterns, migration path, and IDE/stylelint integration.

## Motivation & Context
Spec 008 defines the token naming convention. Spec 009 Phase 2a needs comprehensive guidelines so teams understand when and how to use each token. This unblocks Phase 2b (token enforcement with stylelint).

## File Edit Plan

| File | Change | Purpose |

|------|--------|---------|
| `src/styles/GUIDELINES.md` | New | Comprehensive token documentation (40+ pages) |

| `src/styles/NAMING.md` | Modify | Add cross-references to GUIDELINES.md |
| `.github/specs/009-sass-css-token-implementation/GUIDELINES-DOCUMENTATION-PROMPT.md` | Archive | Completed task documentation |

## Testing
- [ ] All 116 tokens documented with examples
- [ ] All code examples render correctly in browser
- [ ] Responsive patterns tested at 375px, 768px, 1440px
- [ ] Accessibility contrast ratios verified (4.5:1+ for text)
- [ ] Migration examples tested (old CSS → new tokens)
- [ ] Stylelint integration documented and working

## Checklist
- [ ] Branch name validated
- [ ] All quality gates passed (completeness, style, accuracy)
- [ ] PR follows template format
- [ ] No broken links in documentation

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```text
---

## ⏱️ Implementation Timeline

**Phase 2a: Weeks 5–10**

| Week | Milestone | Tasks |

|------|-----------|-------|
| 5 | Color & Spacing | Document colors (40) + spacing (20) with visuals |

| 6 | Typography & Shadows | Document typography (25) + shadows (8) with examples |
| 7 | Borders & Transitions | Document borders (8) + transitions (8) + z-index (8) |

| 8 | Responsive & Migration | Document responsive patterns + migration guide |
| 9 | Validation & IDE | Document stylelint enforcement + IDE tooling |

| 10 | Quality Review | Final review, accessibility validation, polish |

---

## 🎯 Success Criteria

✅ **Task Complete When:**
1. `src/styles/GUIDELINES.md` created with all 116 tokens documented
2. Each token has: purpose, value, visual example, usage example, code snippet
3. All responsive variants documented (mobile, tablet, desktop)
4. Migration path documented with before/after examples
5. Stylelint + IDE integration documented
6. All quality gates passed (completeness, accuracy, accessibility)
7. PR merged to main, ready for Phase 2b (enforcement)

---

## 📚 Related Documentation

- [Spec 008: SASS Design System Migration](./spec.md) — Token creation
- [NAMING.md](../../src/styles/NAMING.md) — Token naming convention
- [Spec Kit Workflow](../.github/CLAUDE.md) — SpecKit-based task workflow
- [Stylelint Configuration](../../.stylelintrc.js) — Token enforcement rules

---

**Task Owner:** @ashley
**Start:** Phase 2a (Week 5+)
**Deadline:** Phase 2a end (Week 10)
**Status:** 📋 Specification Ready

