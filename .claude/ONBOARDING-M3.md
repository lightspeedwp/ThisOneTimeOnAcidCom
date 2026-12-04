# Developer Onboarding — Phase 3 M3.1–M3.3

Welcome to ThisOneTimeOnAcidCom! This guide helps new developers get up to speed with our design token system (Phase 3) quickly.

## 🚀 Quick Start (10 Minutes)

### 1. Install Dependencies
```bash
npm ci
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Verify Setup
```bash
npm run validate:branch-name -- --branch main
npm test  # Should show 1169+ tests passing
```

✅ **If all three commands succeed, you're ready!**

---

## 📚 Documentation Hierarchy

**Start here and work down based on your role:**

### 👨‍💻 If You're Writing Component CSS
1. **[Developer Workflow Guide](../src/styles/DEVELOPER-WORKFLOW.md)** (20 min)
   - How to find and use tokens
   - IDE snippet patterns
   - Best practices
   - Troubleshooting

2. **[Component Migration Guide](../src/styles/COMPONENT-MIGRATION.md)** (30 min)
   - Refactoring steps
   - Before/after examples
   - Verification checklist

### 🎨 If You're Designing/Reviewing Tokens
1. **[Token Taxonomy Documentation](../src/styles/TOKENS.md)** (25 min)
   - All 180+ tokens documented
   - 100+ usage examples
   - Token naming conventions

2. **[Token Reference](../src/styles/TOKENS-REFERENCE.md)** (reference)
   - Searchable token list
   - Exact CSS values
   - Live color swatches

### 🛠️ If You're Using IDE Snippets
1. **[IDE Integration Guide](../.vscode/SNIPPETS.md)** (10 min)
   - Snippet list (25+ available)
   - Keyboard shortcuts
   - Configuration

---

## ✅ Setup Verification Checklist

Run these commands to verify your environment:

```bash
# 1. Check npm dependencies
npm ci

# 2. Verify build succeeds
npm run build

# 3. Check branch validation
npm run validate:branch-name -- --branch main

# 4. Run test suite
npm test

# 5. Lint code
npm run lint:css
npm run lint:js

# 6. Start dev server
npm run dev
# → Open http://localhost:5173
# → Verify UI renders without errors
```

**All green?** ✅ You're ready to contribute!

---

## 🎯 Common Workflows

### Workflow 1: Use a Token in Your Component

**Goal:** Style a button background with the primary color token

**Steps:**
1. Open `.vscode/settings.json` to verify snippets are enabled
2. In your CSS file, type `tok-color-primary`
3. VS Code autocompletes to `var(--color-primary)`
4. Verify in browser by running `npm run dev`

**Keyboard Shortcut:** Customize in VS Code Keybindings (see IDE guide)

**Reference:** [Developer Workflow Guide](../src/styles/DEVELOPER-WORKFLOW.md#ide-snippet-usage-patterns)

---

### Workflow 2: Find the Right Token

**Goal:** You need a medium-sized shadow but don't know the token name

**Steps:**
1. Open `src/styles/TOKENS-REFERENCE.md`
2. Search for "shadow" (Cmd/Ctrl + F)
3. Find `shadow-md` (medium shadow)
4. Copy and use in your CSS: `box-shadow: var(--shadow-md);`
5. Test in browser with `npm run dev`

**Alternative:** Grep command
```bash
grep -i "shadow" src/styles/TOKENS-REFERENCE.md
```

**Reference:** [Token Reference Guide](../src/styles/TOKENS-REFERENCE.md)

---

### Workflow 3: Refactor Component to Use Tokens

**Goal:** Migrate Button component from hardcoded colors to tokens

**Steps:**
1. Create a migration branch:
   ```bash
   git checkout -b feat/migrate-button-to-tokens
   npm run validate:branch-name  # Verify branch name
   ```

2. Open `src/components/Button.module.css`

3. Replace hardcoded values with tokens:
   - `color: #2563eb` → `color: var(--color-primary)`
   - `padding: 12px` → `padding: var(--space-md)`
   - `border-radius: 6px` → `border-radius: var(--radius-md)`

4. Test in browser:
   ```bash
   npm run dev
   # → Click button, verify styling
   ```

5. Run tests:
   ```bash
   npm test -- --testPathPattern=Button
   ```

6. Commit and push:
   ```bash
   git commit -m "refactor(button): Migrate to design tokens"
   git push -u origin feat/migrate-button-to-tokens
   ```

7. Create pull request on GitHub

**Reference:** [Component Migration Guide](../src/styles/COMPONENT-MIGRATION.md)

---

### Workflow 4: Debug a Token Issue

**Goal:** A button color isn't updating when you switch dark mode

**Problem Diagnosis:**
1. Run dev server: `npm run dev`
2. Open browser DevTools (F12 → Elements tab)
3. Right-click button → "Inspect"
4. Look for `color` property in Computed styles
5. Click the color value to see which file/line defines it

**Common Causes:**
- Token not defined in `src/styles/default-shadcn-theme.css`
- CSS file not importing theme
- Hardcoded color overriding token (remove it!)
- Class selector specificity issue

**Solution Steps:**
1. Check `default-shadcn-theme.css` for token definition
2. Verify CSS file uses `var(--token-name)` syntax
3. Clear browser cache (Cmd/Ctrl + Shift + R)
4. Restart dev server (`npm run dev`)

**Reference:** [Developer Workflow Guide — Troubleshooting](../src/styles/DEVELOPER-WORKFLOW.md#troubleshooting-guide)

---

## 🔗 Key Files & Directories

| Path | Purpose |
|------|---------|
| `src/styles/` | Design tokens & token documentation |
| `src/styles/DEVELOPER-WORKFLOW.md` | Token usage guide |
| `src/styles/COMPONENT-MIGRATION.md` | Component refactoring guide |
| `src/styles/TOKENS.md` | Complete token taxonomy |
| `src/styles/TOKENS-REFERENCE.md` | Searchable token reference |
| `src/styles/default-shadcn-theme.css` | CSS token definitions |
| `.vscode/settings.json` | IDE configuration |
| `.vscode/SNIPPETS.md` | VS Code snippet guide |
| `.claude/ONBOARDING-M3.md` | This file |

---

## 📞 Getting Help

### Quick Answers
- **"How do I find a token?"** → [Developer Workflow Guide — Step 1–4](../src/styles/DEVELOPER-WORKFLOW.md#token-discovery-workflow)
- **"How do I use it in my CSS?"** → [Developer Workflow Guide — Step 5](../src/styles/DEVELOPER-WORKFLOW.md#step-5-use-the-token-in-your-code)
- **"What's the right token for X?"** → [Token Reference](../src/styles/TOKENS-REFERENCE.md) (search with Cmd/Ctrl + F)
- **"My token isn't working"** → [Troubleshooting Guide](../src/styles/DEVELOPER-WORKFLOW.md#troubleshooting-guide)
- **"How do I migrate a component?"** → [Component Migration Guide](../src/styles/COMPONENT-MIGRATION.md)

### Deeper Help
- **Phase 3 Overview:** See `CLAUDE.md` for context on Phase 3 M3.1–M3.4
- **Git Workflow:** See `AGENTS.md` for branch strategy and PR guidelines
- **Build Issues:** Run `npm run build` to see detailed error messages

---

## 🎓 Learning Path

**Complete this in order:**

1. **Day 1:** Complete Quick Start (10 min) ✅
2. **Day 1:** Run Setup Verification Checklist (5 min) ✅
3. **Day 1:** Read Developer Workflow Guide (20 min)
4. **Day 1–2:** Try Common Workflows 1–2 (10 min each)
5. **Day 2–3:** Try Common Workflows 3–4 (30 min each)
6. **Day 3+:** Reference guides as needed

**After this, you'll be able to:**
- ✅ Find any token in the system
- ✅ Use tokens in component CSS
- ✅ Refactor components to use tokens
- ✅ Debug token issues
- ✅ Follow best practices

---

## 🚀 Your First PR

Ready to contribute? Follow this checklist:

1. **Create feature branch:**
   ```bash
   git checkout -b feat/your-feature-name
   npm run validate:branch-name  # Verify naming
   ```

2. **Make your changes:**
   - Use tokens, not hardcoded values
   - Follow Component Migration Guide
   - Run tests: `npm test`
   - Run linter: `npm run lint:css`

3. **Commit with clear message:**
   ```bash
   git commit -m "feat|fix(scope): Your clear commit message"
   git push -u origin feat/your-feature-name
   ```

4. **Create pull request:**
   - GitHub auto-fills PR template
   - Reference related issues
   - Add checklist items

5. **Monitor CI:**
   - Wait for tests to pass
   - Respond to review comments
   - Update branch if needed

**Reference:** See `.github/PULL_REQUEST_TEMPLATE/` for PR guidelines

---

## 📋 Phase 3 Reference

**What is Phase 3?**
Phase 3 is the design token implementation workstream with 4 milestones:

- **M3.1 ✅ Token Taxonomy Documentation** (merged PR #739)
  - 180+ tokens documented with 100+ examples

- **M3.2 ✅ IDE Integration & VS Code Snippets** (ready for review PR #741)
  - 25+ snippets for rapid token insertion
  - Settings & keybindings configured

- **M3.3 🔄 Developer Workflow Guide** (this deliverable)
  - This onboarding file
  - Developer Workflow Guide (token discovery, IDE usage, best practices)
  - Component Migration Guide (step-by-step refactoring)
  - Updated README with cross-references

- **M3.4 ⏳ Deprecation & Migration Guide** (coming next)
  - Guidance for handling deprecated tokens
  - Migration paths for old components

---

## ✨ Next Steps

1. **Complete Quick Start** (if not done already)
2. **Run Setup Verification Checklist**
3. **Read Developer Workflow Guide** (20 min)
4. **Pick a component to refactor** (optional — not required for onboarding)
5. **Ask questions!** (open an issue if something isn't clear)

---

**Welcome aboard!** 🚀

If you have questions or find this guide unclear, please open a GitHub issue with tag `[DOCUMENTATION]` or `[ONBOARDING]`.

**Last updated:** 2026-12-04  
**Phase 3 Status:** M3.3 in progress  
**Related Issues:** #680–#690 (Phase 3 M3 work)
