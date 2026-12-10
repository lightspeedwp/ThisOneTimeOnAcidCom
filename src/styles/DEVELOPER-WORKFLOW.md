# Developer Workflow Guide — Phase 3 M3.1–M3.3

This guide walks you through the developer workflow for using design tokens and CSS variables in ThisOneTimeOnAcidCom. It covers token discovery, IDE snippet usage, best practices, common mistakes, and troubleshooting.

---

## 📖 Master Reference

For comprehensive guidance across all file types, see:

**[DESIGN-SYSTEM-GUIDELINES.md](../../.github/specs/DESIGN-SYSTEM-GUIDELINES.md)**

This master document provides unified token usage patterns across:
- **SCSS** (`$color-primary`, `$spacing-md`)
- **CSS** (`var(--color-primary)`, `var(--spacing-md)`)
- **JavaScript/TypeScript** (import-based token modules)
- **JSON** (structured token configuration)
- **Markdown** (documentation references)

---

## Cross-File-Type Token Usage

### SCSS Example
```scss
$primary-color: var(--color-primary);
$spacing-unit: var(--spacing-md);

.button {
  background-color: $primary-color;
  padding: $spacing-unit;
  &:hover {
    opacity: 0.9;
  }
}
```text

### CSS Example
```css
.button {
  background-color: var(--color-primary);
  padding: var(--spacing-md);
  transition: opacity 200ms ease;
}

.button:hover {
  opacity: 0.9;
}
```text

### JavaScript/TypeScript Example
```typescript
import { tokens } from '@/design-system/tokens';

const buttonStyle = {
  backgroundColor: tokens.colors.primary,
  padding: tokens.spacing.md,
  transition: `opacity 200ms ease`,
};

export const Button = () => (
  <button style={buttonStyle}>Click me</button>
);
```text

### JSON Configuration Example
```json
{
  "components": {
    "button": {
      "backgroundColor": "var(--color-primary)",
      "padding": "var(--spacing-md)",
      "transition": "opacity 200ms ease"
    }
  }
}
```text

### Markdown Documentation Example
```markdown
## Button Component

The button uses `--color-primary` for background and `--spacing-md` for padding.
See [token inventory](../../.github/specs/DESIGN-TOKEN-INVENTORY.md) for all options.
```text

---

## Token Discovery Workflow

### Step 1: Identify Your Need

Start by asking: **What aspect of design do I need?** (color, spacing, typography, sizing, shadow, border radius, etc.)

### Step 2: Find the Right Category

Tokens are organized in three tiers following the semantic naming pattern:

```text
category-semantic-variant
```text

**Common categories:**
- **Color tokens:** `color-*` (primary, secondary, neutral, success, warning, error)
- **Spacing tokens:** `space-*` (xs, sm, md, lg, xl, 2xl, 3xl, etc.)
- **Typography tokens:** `font-*` (family, size, weight, line-height, letter-spacing)
- **Sizing tokens:** `size-*` (component heights, widths)
- **Shadow tokens:** `shadow-*` (sm, md, lg, etc.)
- **Border radius tokens:** `radius-*` (sm, md, lg, full)

### Step 3: Search the Token Reference

Use `src/styles/TOKENS-REFERENCE.md` to find the exact token name and value:

```bash
# Example: Finding a neutral background color
grep -i "neutral" src/styles/TOKENS-REFERENCE.md
```text

### Step 4: Use the Token in Your Code

#### In CSS Files

```css
/* Use CSS variable syntax */
.component {
  background-color: var(--color-neutral-bg);
  padding: var(--space-md);
  font-family: var(--font-family-primary);
  box-shadow: var(--shadow-md);
}
```text

#### In TypeScript/React (via CSS modules)

```typescript
import styles from './MyComponent.module.css';

export const MyComponent = () => (
  <div className={styles.container}>
    Content
  </div>
);
```text

Then in `MyComponent.module.css`:

```css
.container {
  background-color: var(--color-neutral-bg);
  padding: var(--space-md);
}
```text

## IDE Snippet Usage Patterns

### VS Code Snippets

Phase 3 M3.2 provides 25+ VS Code snippets for rapid token insertion. Each snippet is prefixed with `tok-` for easy discovery.

#### Using Snippets

**Method 1: Type the prefix and autocomplete**

```text
tok-color-bg    → ✅ Expands to color background suggestions
tok-space       → ✅ Expands to space category tokens
tok-shadow      → ✅ Expands to shadow tokens
```text

**Method 2: Use the Command Palette**

```text
Cmd/Ctrl + Shift + P → "Insert Snippet" → Type "tok-"
```text

**Method 3: Keyboard shortcut (custom binding)**

Add to `keybindings.json`:

```json
{
  "key": "ctrl+shift+t",
  "command": "editor.action.insertSnippet",
  "when": "editorTextFocus && editorLangId == css"
}
```text

#### Popular Snippets

| Snippet | Expands To | Use Case |
|---------|------------|----------|
| `tok-color-primary` | `var(--color-primary)` | Primary brand color |
| `tok-color-neutral-bg` | `var(--color-neutral-bg)` | Background colors |
| `tok-space-md` | `var(--space-md)` | Medium padding/margin |
| `tok-shadow-md` | `var(--shadow-md)` | Medium depth shadow |
| `tok-radius-md` | `var(--radius-md)` | Medium border radius |
| `tok-font-size-base` | `var(--font-size-base)` | Base typography size |

### Settings File

The `.vscode/settings.json` includes autocomplete configuration:

```json
{
  "editor.suggest.showKeywords": true,
  "editor.snippetSuggestions": "top",
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```text

## Best Practices for Token Selection

### 1. **Always Use Tokens — Never Hardcode Values**

❌ **Bad:**
```css
.button {
  background-color: #2563eb;
  padding: 12px;
  font-size: 16px;
}
```text

✅ **Good:**
```css
.button {
  background-color: var(--color-primary);
  padding: var(--space-md);
  font-size: var(--font-size-base);
}
```text

### 2. **Match Semantic Meaning, Not Visual Similarity**

Don't pick the token that *looks* right — pick the one that *means* right.

❌ **Bad:**
```css
.error-message {
  color: var(--color-secondary); /* Just happened to be red */
}
```text

✅ **Good:**
```css
.error-message {
  color: var(--color-error);
}
```text

### 3. **Use Scale Variants Consistently**

Respect the spacing scale (xs, sm, md, lg, xl). Don't jump scales arbitrarily.

❌ **Bad:**
```css
.card {
  padding: var(--space-xs);
  margin-bottom: var(--space-xl); /* Jarring jump */
}
```text

✅ **Good:**
```css
.card {
  padding: var(--space-md);
  margin-bottom: var(--space-lg);
}
```text

### 4. **Leverage Tokens for Responsive Design**

Combine tokens with media queries for consistent breakpoint handling:

```css
.heading {
  font-size: var(--font-size-lg);
  padding: var(--space-md);
}

@media (min-width: 768px) {
  .heading {
    font-size: var(--font-size-2xl);
    padding: var(--space-lg);
  }
}
```text

### 5. **Use CSS Custom Properties for Variants**

If a component has multiple states, combine tokens with CSS variables:

```css
.button {
  background-color: var(--button-bg-default);
  color: var(--button-text-default);
  transition: all 200ms ease;
}

.button:hover {
  background-color: var(--button-bg-hover);
  color: var(--button-text-hover);
}

.button.disabled {
  background-color: var(--button-bg-disabled);
  color: var(--button-text-disabled);
}
```text

## Common Mistakes and Fixes

### Mistake 1: Using Undefined Tokens

❌ **Wrong:**
```css
.component {
  color: var(--color-blue-500); /* This token doesn't exist */
}
```text

✅ **Fix:**
```css
.component {
  color: var(--color-primary); /* Use actual token */
}
```text

**How to avoid:** Always check `TOKENS-REFERENCE.md` before using a token name.

### Mistake 2: Mixing Tokens and Hardcoded Values

❌ **Wrong:**
```css
.section {
  padding: var(--space-md);
  margin: 20px; /* Hardcoded value breaks consistency */
}
```text

✅ **Fix:**
```css
.section {
  padding: var(--space-md);
  margin: var(--space-lg);
}
```text

### Mistake 3: Ignoring Semantic Naming

❌ **Wrong:**
```css
/* Using color name instead of semantic use */
.warning {
  background-color: var(--color-yellow);
  color: var(--color-black);
}
```text

✅ **Fix:**
```css
/* Using semantic token for the warning state */
.warning {
  background-color: var(--color-warning-bg);
  color: var(--color-warning-text);
}
```text

### Mistake 4: Assuming Token Availability

❌ **Wrong:**
```css
/* Assuming a token exists without verification */
box-shadow: var(--shadow-extra-large);
```text

✅ **Fix:**
```css
/* Verify token exists in TOKENS-REFERENCE.md */
box-shadow: var(--shadow-lg);
```text

### Mistake 5: Over-customizing Component Styles

Don't create component-specific tokens unless necessary. Reuse category tokens:

❌ **Wrong:**
```css
.my-special-button {
  background-color: var(--my-special-button-bg);
  padding: var(--my-special-button-padding);
}
```text

✅ **Good:**
```css
.button.special {
  background-color: var(--color-secondary);
  padding: var(--space-lg) var(--space-xl);
}
```text

## Troubleshooting Guide

### Issue 1: Token Variable Not Recognized in IDE

**Symptom:** IntelliSense shows no autocomplete for `var(--color-*)`

**Solutions:**
1. **Reload VS Code:** Cmd/Ctrl + Shift + P → "Reload Window"
2. **Clear CSS cache:** Delete `.vscode/.vscode-css-language-server` folder
3. **Verify token file exists:** Check `src/styles/default-shadcn-theme.css`
4. **Check workspace settings:** Ensure `.vscode/settings.json` has CSS paths

### Issue 2: Token Not Applied to Component

**Symptom:** Styles use correct token name but CSS doesn't render

**Solutions:**
1. **Check if file uses CSS modules:** Ensure file is `*.module.css`
2. **Verify import in component:** `import styles from './Component.module.css'`
3. **Check class name usage:** Use `className={styles.className}` in React
4. **Clear build cache:** `npm run clean && npm run build`

### Issue 3: Token Name Conflicts in Linting

**Symptom:** Linter complains about undefined CSS variable

**Solutions:**
1. **Run build to generate token definitions:** `npm run build`
2. **Check `.stylelintrc`:** Verify CSS variable rules are configured
3. **Update stylelint config:** Ensure it recognizes `--color-*` prefix
4. **Restart linter:** Close and reopen the file

### Issue 4: Theme Not Switching

**Symptom:** Dark/light mode tokens don't update

**Solutions:**
1. **Check theme toggle HTML:** Verify `data-theme="light"` or `data-theme="dark"` on root
2. **Inspect CSS cascade:** Ensure media query or theme selector is last in file
3. **Clear browser cache:** Force refresh (Cmd/Ctrl + Shift + R)
4. **Verify token definitions:** Check `default-shadcn-theme.css` has both `:root` and `[data-theme="dark"]`

### Issue 5: Token Value Looks Wrong

**Symptom:** Color/spacing looks incorrect even with right token

**Solutions:**
1. **Verify you're using the right token:** Cross-reference with TOKENS-REFERENCE.md
2. **Check component cascade:** Parent styles might be overriding token value
3. **Inspect in DevTools:** Use Elements tab to see computed CSS value
4. **Review token definitions:** Check if token was recently changed in Phase 3 M3.1

## Workflow Summary

1. **Identify your design need** (color, spacing, etc.)
2. **Find token in TOKENS-REFERENCE.md** (or search with IDE)
3. **Use correct CSS syntax** (`var(--token-name)`)
4. **Apply to CSS file** (or via snippets for speed)
5. **Verify in browser** (DevTools → Computed styles)
6. **Report issues** (GitHub issue with token name + expected value)

---

**Next Steps:**
- Read [Component Migration Guide](./COMPONENT-MIGRATION.md) to refactor components
- Check [Token Taxonomy Documentation](./TOKENS.md) for all 180+ tokens
- Use [VS Code Snippets Guide](./SNIPPETS.md) for keyboard shortcuts
