# Phase 1 Visual Validation Checklist

**Date:** 2026-12-09  
**Objective:** Verify CSS token migrations render correctly in browser  
**Status:** Ready for validation

---

## Components to Validate

### 1. ErrorBoundary Component ✓ Migrated
**Location:** `src/components/ErrorBoundary.scss`  
**What to Check:**
- [ ] Error boundary displays with correct background gradient (deepest-dark → dark-purple on dark mode)
- [ ] Content card has proper shadow (`--card-shadow`)
- [ ] Error title uses correct text color (`--color-primary-text`)
- [ ] Error message uses secondary text color (`--color-secondary-text`)
- [ ] Primary button: pink background with white text, hover shows darker pink with shadow
- [ ] Secondary button: lighter background, dark text, hover shows lighter state
- [ ] Details summary: proper background color, hover state changes smoothly
- [ ] Error stack: monospace code, correct panel background, border visibility
- [ ] Mobile view: proper responsive padding, button full-width

**How to Trigger:**
```javascript
// In any component: throw new Error("Test error");
// Or navigate to a non-existent route and trigger error boundary
```

### 2. EmptyState Component ✓ Migrated
**Location:** `src/components/EmptyState.scss`  
**What to Check:**
- [ ] Empty state icon floats smoothly (animation: float 3s ease-in-out)
- [ ] Icon respects `prefers-reduced-motion` (no animation on reduced-motion setting)
- [ ] Title uses heading color (`--color-primary-text`)
- [ ] Message uses secondary text color (`--color-secondary-text`)
- [ ] Hint text uses tertiary color and is italicized
- [ ] Button: pink background, white text, proper hover/active states
- [ ] Button minimum height is 44px (accessibility requirement)
- [ ] Mobile view: button becomes full-width, font sizes scale appropriately
- [ ] Dark mode: colors adapt via CSS variables (no dark mode media query override needed)

**How to Trigger:**
```javascript
// Search with no results, or navigate to empty content areas
// Look for components using <EmptyState /> component
```

### 3. Base Styles ✓ Migrated
**Location:** `src/styles/_base.scss`  
**What to Check:**

#### Links
- [ ] Link color: `--nav-link-color` (should match navigation link color)
- [ ] Link hover: smooth transition using `--nav-transition`
- [ ] Link focus: ring color `--nav-focus-ring`, offset `--nav-focus-ring-offset`

#### Form Inputs
- [ ] Input background: `--form-input-bg`
- [ ] Input text: `--form-input-text`
- [ ] Input border: `--form-input-border`
- [ ] Input focus: border color changes to `--form-input-border-focused`
- [ ] Input focus: glow uses semantic color with 20% opacity

#### Buttons
- [ ] Button minimum height: 44px (accessibility)
- [ ] Button font: `--font-ui-weight-600`, `--font-ui-size-14`
- [ ] Button disabled: background `--button-bg-disabled`, text `--button-text-disabled`
- [ ] Button transitions: use `--nav-transition` (200ms ease)

#### Typography
- [ ] Headings (h1–h4): proper `--spacing-lg` or `--spacing-md` bottom margin
- [ ] Paragraphs: `--color-primary-text`
- [ ] Lists: items have `--spacing-md` bottom margin
- [ ] Container: `--spacing-md` or `--spacing-lg` padding

#### Code Blocks
- [ ] `<code>`: background `--color-panel`, padding `--spacing-xs` / `--spacing-sm`
- [ ] `<code>`: border-radius `--radius-tight` (4px)
- [ ] `<pre>`: background `--color-panel`, padding `--spacing-md`
- [ ] `<pre>`: border-radius `--radius-default` (8px)
- [ ] `<pre>`: bottom margin `--spacing-lg`

#### Tables
- [ ] Table cell padding: `--spacing-sm`
- [ ] Table border: `--card-border`
- [ ] Table header: background `--color-panel`
- [ ] Table header font-weight: `--font-heading-weight-600`

#### Images & Borders
- [ ] Image border-radius: `--radius-tight` (4px)
- [ ] Focus rings: color `--nav-focus-ring`, offset `--nav-focus-ring-offset`

---

## Validation Process

### Step 1: Start Dev Server
```bash
cd ThisOneTimeOnAcidCom
npm run dev
```

### Step 2: Check Each Page
- [ ] **Homepage** (/) — Look for buttons, links, spacing
- [ ] **About** (/about) — Check typography, images, containers
- [ ] **Journal** (/journal) — Check empty state if no entries, card styling
- [ ] **Search** (/search) — Check form input focus states
- [ ] **Style Guide** (/style-guide) — Check all component examples

### Step 3: Responsive Breakpoints
Test at each breakpoint:
- [ ] **Mobile** (375px): `max-width: 767px`
  - Buttons full-width in some contexts
  - Proper padding and spacing
  - Text legible and not cramped

- [ ] **Tablet** (768–1023px): Medium layout
  - Two-column layouts start
  - Buttons may be inline again
  - Proper gap spacing

- [ ] **Desktop** (1024px+): Full layout
  - Three+ column layouts
  - Maximum content width
  - Hover states visible

### Step 4: Dark Mode
- [ ] Toggle dark mode: Settings → Appearance → Dark
- [ ] Check colors adapt via CSS variables
- [ ] No hardcoded colors visible (should all be tokens)
- [ ] Background gradients look correct

### Step 5: Accessibility
- [ ] **Keyboard Navigation:** Tab through all interactive elements
  - Focus rings should be visible (`--nav-focus-ring`)
  - Focus ring offset should be clear (`--nav-focus-ring-offset`)
  - Tab order should be logical
  
- [ ] **Focus Contrast:** Use browser DevTools → Accessibility
  - Focus ring contrast ratio ≥ 6:1
  - Text contrast ratio ≥ 4.5:1 (normal), 3:1 (large)
  
- [ ] **Motion Preference:** Settings → Accessibility → Reduce motion
  - Animations should stop (e.g., EmptyState float animation)
  - Page still renders correctly

---

## Common Issues to Watch For

### Color Problems
❌ **Hardcoded colors still visible** → Check if CSS variable is defined
❌ **Wrong color in dark mode** → Check if token has `_dark` variant in dark media query
❌ **Color doesn't change on theme switch** → Verify token is used, not hardcoded value

### Spacing Problems
❌ **Inconsistent padding** → Should use `--spacing-*` tokens, not mixed px values
❌ **Button too small** → Check min-height is at least 44px
❌ **Text too close to edges** → Check container/element padding uses tokens

### Typography Problems
❌ **Font size not responsive** → Check mobile breakpoints use smaller `--font-*-size-*` tokens
❌ **Font weight inconsistent** → Should use `--font-*-weight-*` tokens
❌ **Line height too tight** → Should use `--line-height-*` tokens

### Transition Problems
❌ **Hover state too fast/slow** → Should use `--nav-transition` (200ms ease)
❌ **No hover feedback** → Check transition is on correct property (color, background, etc.)

---

## Sign-Off

| Component | Validator | Status | Notes |
|-----------|-----------|--------|-------|
| ErrorBoundary | — | ⏳ Pending | — |
| EmptyState | — | ⏳ Pending | — |
| Base Styles | — | ⏳ Pending | — |
| Responsive Design | — | ⏳ Pending | — |
| Accessibility | — | ⏳ Pending | — |
| Dark Mode | — | ⏳ Pending | — |

---

## Notes

- **Browser:** Chrome/Edge recommended (best DevTools support)
- **Resolution:** Test at 1920×1080, 1366×768, 768×1024, 375×667
- **Time:** Allow 20–30 minutes for full validation
- **Report:** Document any visual discrepancies in GitHub Issues

---

**Next Steps:**
1. ✅ Wait for tests to complete
2. ⏳ Run dev server
3. ⏳ Validate each component and page
4. ⏳ Update sign-off table
5. ⏳ Document findings (if any issues found)
6. ✅ Proceed to Phase 1b (Legal Pages)

