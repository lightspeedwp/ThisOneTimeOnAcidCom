# VS Code Configuration — Design Token IDE Integration

This folder contains VS Code configuration for seamless design token integration with IDE autocomplete, IntelliSense, and linting enforcement.

## Overview

The configuration provides:
- **25+ SCSS snippets** for token shortcuts
- **IntelliSense setup** for token discovery and hover documentation
- **Stylelint enforcement** to catch hardcoded values
- **Prettier formatting** to maintain consistent code style

## Files

### `snippets/scss.json`

Contains 25+ SCSS snippets organized by token category:

| Snippet | Prefix | Purpose |
|---------|--------|---------|
| Color tokens | `color-bg-primary-dark`, `color-accent-pink` | Insert CSS variable for colors |
| Spacing tokens | `spacing-xs`, `spacing-md`, `spacing-lg` | Insert CSS variable for spacing |
| Typography tokens | `font-size-base`, `font-weight-bold` | Insert CSS variable for fonts |
| Shadows | `shadow-md`, `shadow-lg` | Insert box-shadow tokens |
| Borders | `border-radius-md` | Insert border-radius tokens |
| Transitions | `transition-base` | Insert animation duration tokens |
| Patterns | `token-color`, `token-spacing` | Template snippets for common patterns |
| Import | `tokens-import` | Complete import of all token files |

### `settings.json`

Configures VS Code for token-based development:

**Features:**
- ✅ Stylelint validation on save
- ✅ Prettier auto-formatting on save
- ✅ SCSS/CSS intellisense enabled
- ✅ Token autocomplete suggestions
- ✅ Hover documentation for tokens
- ✅ Quick code actions for linting fixes

**Configuration:**
- Formatter: Prettier
- Linter: Stylelint
- Auto-fix on save: Enabled
- Format on paste: Enabled
- Format on save: Enabled

## Usage

### VS Code Snippets

1. **Open an SCSS or CSS file**
2. **Type snippet prefix** (e.g., `color-accent-pink`)
3. **Press Tab or Enter** to insert the full token variable

**Example workflow:**

```scss
/* Type snippet prefix */
color-accent-pink

/* Expands to */
color: var(--color-accent-pink);

/* Cursor is positioned for next value */
padding: color-accent-pink
         ↑ type 'spacing-md' and press Tab
/* Expands to */
padding: var(--spacing-md);
```

### IntelliSense & Hover Documentation

1. **Hover over any token variable** to see documentation
2. **Type `var(--` to trigger token autocomplete**
3. **Select from dropdown** to insert token

**Example:**
```scss
background-color: var(--
                      ↑ autocomplete shows all --color-* tokens
```

### Auto-Fix on Save

Stylelint automatically fixes linting violations when you save:
- ❌ Hardcoded color → ✅ Replaced with token
- ❌ Invalid spacing → ✅ Replaced with token
- ❌ Unknown variables → ✅ Warnings in problems panel

## Setup Instructions

### 1. Install Required Extensions

Install these VS Code extensions for full functionality:

- **[Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)**
- **[Stylelint](https://marketplace.visualstudio.com/items?itemName=stylelint.vscode-stylelint)**
- **[SCSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=mrmlnc.vscode-scss)** (optional)

### 2. Enable Workspace Settings

This configuration is committed to `.vscode/settings.json` and applies to all users cloning the repository.

**To verify:**
```bash
# Check if settings are loaded
# In VS Code: Command Palette → Preferences: Open Workspace Settings (JSON)
# Should see token-related configuration
```

### 3. Test Snippets

1. Create a test file: `test.scss`
2. Type `color-accent-pink` and press Tab
3. Should expand to `var(--color-accent-pink)`

### 4. Test Auto-Fix

1. Create a file with hardcoded color: `test.scss`
2. Add: `color: #e94b8e;` (hardcoded pink)
3. Save the file
4. Stylelint should auto-fix to: `color: var(--color-accent-pink);`

## Troubleshooting

### Snippets Not Triggering

**Problem:** Autocomplete doesn't show snippets  
**Solution:**
1. Check file type is `.scss` or `.css`
2. Restart VS Code (Ctrl+Shift+P → Reload Window)
3. Verify snippets extension is installed

### Linting Not Auto-Fixing

**Problem:** Stylelint errors remain after save  
**Solution:**
1. Check `.stylelintrc.json` configuration is present
2. Verify stylelint extension is installed
3. Restart VS Code
4. Run: `npm run lint:css --fix` manually

### Token Variables Not in Autocomplete

**Problem:** `var(--` doesn't suggest tokens  
**Solution:**
1. Ensure SCSS IntelliSense extension installed
2. Add JSDoc comments to `_tokens.scss` files
3. Restart VS Code language server (Ctrl+Shift+P → Reload Window)

### Settings Not Applying

**Problem:** Formatting/linting settings ignored  
**Solution:**
1. Check workspace is open (not just a folder)
2. Verify `.vscode/settings.json` exists
3. Run: Ctrl+Shift+P → Preferences: Open Workspace Settings
4. Reload VS Code

## Related Documentation

- **Token Reference:** [`src/styles/TOKEN_TAXONOMY.md`](../src/styles/TOKEN_TAXONOMY.md)
- **Styling Guide:** [`src/styles/README.md`](../src/styles/README.md)
- **Linting Config:** [`.stylelintrc.json`](../.stylelintrc.json)
- **Prettier Config:** [`.prettierrc`](../.prettierrc)

## Tips & Tricks

**🚀 Speed up token usage:**
- Use snippet prefixes for common tokens (saves typing)
- Enable "Format on Paste" to auto-fix pasted code
- Use Quick Fix (Ctrl+. / Cmd+.) to fix linting violations

**📚 Learning:**
- Read TOKEN_TAXONOMY.md to understand all available tokens
- Use snippets while learning token naming conventions
- Watch how auto-fix transforms hardcoded values to tokens

**⚙️ Customization:**
- Add more snippets to `snippets/scss.json` for team preferences
- Modify `settings.json` to change formatting/linting rules
- Create `.vscode/extensions.json` to recommend to team

---

**Last Updated:** 2026-12-04  
**Design System Version:** v2.0.0  
**IDE Integration:** Phase 3 M3.2
