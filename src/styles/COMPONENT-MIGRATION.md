# Component Migration Guide — Phase 3 M3.3

This guide provides step-by-step instructions for refactoring component CSS to use design tokens. It includes migration priority, before/after examples, verification checklists, and rollback procedures.

## Migration Strategy

### Priority Order (High Impact First)

Prioritize components by visual impact and reusability:

1. **Tier 1 — High Priority (Week 1–2)** — Foundation components
   - Button, Link, Badge
   - Card, Container
   - Text/Heading utilities
   - **Impact:** Most visible; used in many places

2. **Tier 2 — Medium Priority (Week 3–4)** — Common patterns
   - Form inputs (Input, Select, Textarea, Checkbox, Radio)
   - Modal, Dialog, Popover
   - Tabs, Accordion
   - **Impact:** Moderate visibility; frequently used

3. **Tier 3 — Low Priority (Week 5+)** — Specialized components
   - Tooltip, Spinner, Progress
   - Breadcrumb, Pagination
   - Specific feature components (Newsletter, ErrorBoundary, etc.)
   - **Impact:** Lower visibility; used selectively

## Migration Steps (Template)

Each component migration follows the same pattern:

### Step 1: Create a Migration Branch

```bash
git checkout -b feat/migrate-{component-name}-to-tokens
```

### Step 2: Identify Hardcoded Values

Open the component CSS and identify all hardcoded values:

```css
/* BEFORE */
.component {
  background-color: #f5f5f5;        /* Hardcoded neutral gray */
  padding: 16px;                     /* Hardcoded spacing */
  color: #1f2937;                    /* Hardcoded text color */
  border-radius: 8px;                /* Hardcoded radius */
  box-shadow: 0 1px 3px rgba(0,0,0,0.1); /* Hardcoded shadow */
  font-size: 14px;                   /* Hardcoded typography */
  font-weight: 600;                  /* Hardcoded weight */
}
```

### Step 3: Map to Tokens

For each hardcoded value, find the matching token from `TOKENS-REFERENCE.md`:

| Hardcoded Value | Semantic Purpose | Token Name | Category |
|-----------------|------------------|------------|----------|
| `#f5f5f5` | Neutral background | `color-neutral-bg` | Color |
| `16px` | Standard padding | `space-md` | Spacing |
| `#1f2937` | Text color | `color-text-primary` | Color |
| `8px` | Medium radius | `radius-md` | Border Radius |
| `0 1px 3px rgba(...)` | Small shadow | `shadow-sm` | Shadow |
| `14px` | Base font size | `font-size-base` | Typography |
| `600` | Medium weight | `font-weight-semibold` | Typography |

### Step 4: Replace with Token Variables

```css
/* AFTER */
.component {
  background-color: var(--color-neutral-bg);
  padding: var(--space-md);
  color: var(--color-text-primary);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
}
```

### Step 5: Verify Visually in Browser

```bash
npm run dev
```

Navigate to component and verify:
- ✅ Colors match design system
- ✅ Spacing is consistent
- ✅ Typography renders correctly
- ✅ Shadows appear as expected
- ✅ Responsive behavior unchanged

### Step 6: Run Tests and Linting

```bash
npm test -- --testPathPattern=ComponentName
npm run lint:css
npm run lint:js
```

### Step 7: Commit and Push

```bash
git commit -m "refactor(component): Migrate {ComponentName} to design tokens

- Replace hardcoded colors with color-* tokens
- Replace hardcoded spacing with space-* tokens
- Replace hardcoded typography with font-* tokens
- Verify visual consistency in browser
- All tests passing

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"

git push -u origin feat/migrate-{component-name}-to-tokens
```

---

## Before/After Examples

### Example 1: Button Component

#### BEFORE
```css
.button {
  display: inline-block;
  padding: 12px 20px;
  background-color: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 200ms ease;
}

.button:hover {
  background-color: #1d4ed8;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}

.button:disabled {
  background-color: #d1d5db;
  color: #9ca3af;
  cursor: not-allowed;
}

.button.secondary {
  background-color: #f3f4f6;
  color: #1f2937;
  border: 1px solid #e5e7eb;
}

.button.secondary:hover {
  background-color: #e5e7eb;
}
```

#### AFTER
```css
.button {
  display: inline-block;
  padding: var(--space-sm) var(--space-md);
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all 200ms ease;
}

.button:hover {
  background-color: var(--color-primary-hover);
  box-shadow: var(--shadow-md);
}

.button:disabled {
  background-color: var(--color-neutral-disabled);
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.button.secondary {
  background-color: var(--color-neutral-bg);
  color: var(--color-text-primary);
  border: 1px solid var(--color-neutral-border);
}

.button.secondary:hover {
  background-color: var(--color-neutral-bg-hover);
}
```

**Benefits:**
- ✅ Consistent hover states
- ✅ Automatic dark mode support
- ✅ Single source of truth for colors
- ✅ Easier to adjust brand colors

---

### Example 2: Card Component

#### BEFORE
```css
.card {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.card-header {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.card-title {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.card-content {
  color: #4b5563;
  font-size: 14px;
  line-height: 1.6;
}

.card-footer {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  text-align: right;
}
```

#### AFTER
```css
.card {
  background-color: var(--color-bg-primary);
  border: 1px solid var(--color-neutral-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  box-shadow: var(--shadow-sm);
}

.card-header {
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--color-neutral-border);
}

.card-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin: 0;
}

.card-content {
  color: var(--color-text-secondary);
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
}

.card-footer {
  margin-top: var(--space-md);
  padding-top: var(--space-md);
  border-top: 1px solid var(--color-neutral-border);
  text-align: right;
}
```

**Benefits:**
- ✅ Cleaner CSS (fewer hardcoded values)
- ✅ Responsive scaling via token updates
- ✅ Typography hierarchy preserved

---

### Example 3: Form Input Component

#### BEFORE
```css
.input {
  display: block;
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  line-height: 1.5;
  color: #1f2937;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  transition: border-color 200ms, box-shadow 200ms;
}

.input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.input:disabled {
  background-color: #f3f4f6;
  color: #9ca3af;
  cursor: not-allowed;
}

.input.error {
  border-color: #dc2626;
}

.input.error:focus {
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
}
```

#### AFTER
```css
.input {
  display: block;
  width: 100%;
  padding: var(--space-xs) var(--space-sm);
  font-size: var(--font-size-base);
  line-height: var(--line-height-normal);
  color: var(--color-text-primary);
  background-color: var(--color-bg-primary);
  border: 1px solid var(--color-neutral-border);
  border-radius: var(--radius-sm);
  transition: border-color 200ms, box-shadow 200ms;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: var(--focus-ring);
}

.input:disabled {
  background-color: var(--color-neutral-bg-disabled);
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.input.error {
  border-color: var(--color-error);
}

.input.error:focus {
  box-shadow: var(--focus-ring-error);
}
```

**Benefits:**
- ✅ Consistent focus states across components
- ✅ Automatic error state styling
- ✅ Accessible focus indicators (via tokens)

---

## Verification Checklist

For each component migration, verify:

### Visual Verification
- [ ] Component renders correctly in light mode
- [ ] Component renders correctly in dark mode
- [ ] All color values are updated
- [ ] All spacing values are updated
- [ ] Typography matches design system
- [ ] Hover/focus states work
- [ ] Disabled state appears correct
- [ ] Responsive behavior unchanged

### Code Quality
- [ ] No hardcoded colors (except special cases)
- [ ] No hardcoded spacing values
- [ ] No hardcoded typography sizes
- [ ] All values use `var(--token-name)` syntax
- [ ] CSS is formatted with Prettier
- [ ] No linting errors
- [ ] No breaking changes to component API

### Testing
- [ ] Unit tests pass
- [ ] Component visual tests pass
- [ ] E2E tests (if applicable) pass
- [ ] No console errors/warnings

### Documentation
- [ ] Component README updated (if exists)
- [ ] Token references documented
- [ ] Migration notes added to commit message
- [ ] Related tokens linked in comments

### Git Workflow
- [ ] Branch named correctly (`feat/migrate-{component}`)
- [ ] Commit message follows convention
- [ ] Single logical commit per component
- [ ] No unrelated changes mixed in

---

## Safety Procedures

### Before Starting

1. **Create a fresh branch from main:**
   ```bash
   git checkout main && git pull
   git checkout -b feat/migrate-{component-name}-to-tokens
   ```

2. **Document baseline:**
   ```bash
   npm test -- --testPathPattern=ComponentName --coverage
   ```

3. **Take a screenshot:** Save browser screenshot for before/after comparison

### During Migration

1. **Make minimal changes:** Only replace hardcoded values, don't refactor structure
2. **Test frequently:** Run tests after each major change
3. **Commit atomically:** One logical commit per component

### Rollback Procedures

If migration fails:

```bash
# Option 1: Discard changes on current branch
git checkout HEAD -- src/components/{ComponentName}

# Option 2: Return to previous commit
git reset --hard HEAD~1

# Option 3: Revert entire branch
git checkout main
git branch -D feat/migrate-{component-name}-to-tokens
```

---

## Common Pitfalls and Solutions

### Pitfall 1: Forgetting to Update All States

Don't just migrate normal state; remember to update:
- `:hover` states
- `:focus` states
- `:disabled` states
- `.active` / `.selected` states
- Responsive breakpoint overrides

### Pitfall 2: Mixing Old and New Values

Don't mix hardcoded values with tokens in the same component:

❌ **Wrong:**
```css
.button {
  color: var(--color-text-primary);
  background: #2563eb; /* Still hardcoded! */
}
```

✅ **Fix:**
```css
.button {
  color: var(--color-text-primary);
  background: var(--color-primary);
}
```

### Pitfall 3: Ignoring Responsive Variants

Don't forget to update media query overrides:

❌ **Wrong:**
```css
.heading {
  font-size: var(--font-size-lg);
}

@media (min-width: 768px) {
  .heading {
    font-size: 32px; /* Still hardcoded! */
  }
}
```

✅ **Fix:**
```css
.heading {
  font-size: var(--font-size-lg);
}

@media (min-width: 768px) {
  .heading {
    font-size: var(--font-size-2xl);
  }
}
```

---

## Migration Checklist Template

Copy this for each component migration:

```markdown
## Component: [ComponentName]

- [ ] Created branch `feat/migrate-{component-name}-to-tokens`
- [ ] Identified all hardcoded values
- [ ] Mapped values to tokens (see mapping table)
- [ ] Replaced hardcoded with `var(--token-name)`
- [ ] Verified visually in browser (light + dark mode)
- [ ] Ran tests: `npm test -- --testPathPattern={Component}`
- [ ] Ran linter: `npm run lint:css`
- [ ] Committed with proper message
- [ ] Pushed to origin
- [ ] All CI checks passing
- [ ] Ready for code review

### Mapping Table
| Hardcoded | Token | Reason |
|-----------|-------|--------|
| ... | ... | ... |

### Notes
- [ ] No breaking changes to component API
- [ ] All states updated (hover, focus, disabled, etc.)
- [ ] No hardcoded values remaining
```

---

**Next Steps:**
1. Start with Tier 1 components (Button, Card, Badge)
2. Use this guide for each component
3. Submit PR when component migration complete
4. After M3.3 merge, component refactoring officially begins
