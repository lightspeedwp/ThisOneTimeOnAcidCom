# Spec 008: Day 1 Start Guide (Dec 10)

**Date:** Dec 10, 2026
**Day:** Monday (Week 1 Kickoff)
**Phase:** 1 (Foundation)
**Task:** 1.1 CSS Audit + 2.1 Legal Page Audit
**Duration:** 6–8 hours
**Branch:** `feat/spec-008-css-migration-phase2` (already created ✅)

---

## Morning Routine (30 min)

### Step 1: Review the Plan (5 min)
Before you start coding, read through this quick overview:

**Today's Goal:** Understand what CSS needs to migrate and audit legal pages

**What You're Doing:**
- Analyzing existing CSS across the codebase
- Creating a mapping of old CSS → new design tokens
- Auditing 5 legal pages to understand their styling approach
- Document findings in `.github/reports/CSS-AUDIT-REPORT.md`

**What You're NOT Doing:**
- Not actually migrating CSS yet (that's Phase 1 completion)
- Not refactoring anything (just observing)
- Not writing tests (that comes later)

---

### Step 2: Setup Your Workspace (10 min)

**Terminal 1: Keep this running (monitor for changes)**
```bash
cd /home/user/ThisOneTimeOnAcidCom
npm test                    # Run baseline tests
# Should show: ✅ 1169 tests passing
```text

**Terminal 2: Use this for work**
```bash
cd /home/user/ThisOneTimeOnAcidCom
# You'll do all work here
```text

**Editor:** Open the repo in your editor
- Focus files:
  - `src/styles/*.scss` (design tokens)
  - `src/app/components/pages/` (pages with CSS)
  - `src/pages/*.css` (old CSS files)

---

### Step 3: Confirm You're on the Right Branch (5 min)

```bash
git branch
# Should show: * feat/spec-008-css-migration-phase2

git status
# Should show: On branch feat/spec-008-css-migration-phase2
#              working tree clean
```text

If you're not on the branch:
```bash
git checkout feat/spec-008-css-migration-phase2
```text

---

## Task 1.1: CSS Audit (4–5 hours)

### What You're Looking For

You're doing a **read-only audit**. Don't change anything yet. Just observe and document.

**Key Questions:**
1. What CSS files exist? (count them)
2. What patterns are used? (hardcoded colors, font sizes, spacing)
3. What needs to map to design tokens?
4. What are the edge cases or gotchas?

---

### Step 1: Find All CSS Files (30 min)

**Run this command:**
```bash
find src -name "*.css" -o -name "*.scss" | sort
```text

**Copy the output.** You'll analyze these files.

**Expected output (~15–25 files):**
```bash
src/styles/index.scss
src/styles/_design-tokens.scss
src/styles/_theme.scss
src/styles/_typography.scss
src/styles/_spacing.scss
src/styles/_colors.scss
src/styles/global.css
src/pages/EbookPage.css
src/pages/NewsletterPage.css
... (etc)
```text

---

### Step 2: Categorize CSS Files (1 hour)

Create a simple table in your notes (or in `.github/reports/CSS-AUDIT-REPORT.md`):

| File | Type | Purpose | Has Tokens? | Notes |
|------|------|---------|------------|-------|
| `src/styles/global.css` | Global | Base styles | Partial | Mix of tokens + hex |
| `src/styles/_design-tokens.scss` | Tokens | CSS variables | Yes | 116 variables |
| `src/pages/EbookPage.css` | Page | Page-specific | No | All hardcoded |
| (etc) | | | | |

**Types:**
- **Global:** Applied everywhere (global.css, index.scss)
- **Tokens:** Design system variables (_design-tokens.scss, _theme.scss)
- **Components:** UI components (buttons, cards, forms)
- **Pages:** Page-specific styles (EbookPage.css, etc.)

---

### Step 3: Spot-Check 5 CSS Files for Patterns (2–3 hours)

Pick 5 representative files:
1. `src/styles/global.css` (global baseline)
2. `src/pages/EbookPage.css` (page-specific)
3. One component file (if exists)
4. One with Emotion.js styles (if exists)
5. One from MUI overrides (if exists)

**For each file, ask:**
- What colors are used? (hex values or token references?)
- What font sizes/weights? (hardcoded or token-based?)
- What spacing values? (pixels or token-based?)
- Any shadows, borders, gradients? (hardcoded or token-based?)

**Document 3–5 examples per file:**

```bash
FILE: src/pages/EbookPage.css
---
Example 1: .hero-section { background: #1a1a1a; }
  → Should be: var(--color-dark-primary)

Example 2: h1 { font-size: 32px; font-weight: 700; }
  → Should be: var(--font-heading-size-32) + var(--font-heading-weight-700)

Example 3: .button { padding: 16px 24px; }
  → Should be: var(--spacing-4) var(--spacing-6)

(etc)
```text

---

### Step 4: Identify Edge Cases & Gotchas (1 hour)

As you audit, note any **tricky patterns** that don't map cleanly to tokens:

**Common Gotchas:**
- Gradient backgrounds (how are they stored in tokens?)
- Shadow definitions (layered shadows)
- CSS-in-JS with Emotion.js (convert to CSS variables)
- MUI theme overrides (needs special handling)
- Responsive breakpoints (map to design system breakpoints)
- Keyframe animations (token-based?)

**Example:**
```bash
GOTCHA: MUI theme customization
File: src/styles/mui-theme.js (or wherever)
Issue: MUI uses JS object, not CSS variables
Solution: Extract color values → map to tokens → update theme object
```text

---

### Step 5: Create Audit Report (30 min)

Create file: `.github/reports/CSS-AUDIT-REPORT.md`

**Template:**
```markdown
# CSS Audit Report

## Summary
- Total CSS files: X
- Files using tokens: Y
- Files with hardcoded values: Z
- Estimated migration difficulty: [Low/Medium/High]

## File Breakdown
(Your table from Step 2)

## Pattern Examples
(Your examples from Step 3)

## Edge Cases & Gotchas
(Your gotchas from Step 4)

## Recommendations
1. Focus on global CSS first (biggest impact)
2. MUI overrides need special handling
3. Emotion.js components can reference CSS variables
4. Consider creating utility functions for common patterns

## Next Steps
- Create migration guide (Task 1.2)
- Update global styles (Task 1.3)
- Migrate component styles (Task 1.4)
```text

---

## Task 2.1: Legal Pages Audit (Parallel, 2–3 hours)

**While you're auditing CSS, also do a quick legal pages review:**

**Files to review:**
```bash
src/app/components/pages/book-site/PrivacyPage.tsx
src/app/components/pages/book-site/TermsPage.tsx
src/app/components/pages/legal/PrivacyPolicy.tsx
src/app/components/pages/legal/TermsAndConditions.tsx
src/app/components/pages/legal/AccessibilityStatementPage.tsx
```text

**Quick checklist:**
- [ ] All 5 pages load without errors
- [ ] Current styling approach documented (inline styles? CSS modules? theme?)
- [ ] Any blocker patterns identified
- [ ] Screenshot 1–2 pages for reference

**Document in:** `.github/reports/LEGAL-PAGES-AUDIT.md`

---

## End of Day (30 min – 4:30 PM)

### Before You Leave:

**Step 1: Verify Tests Still Pass**
```bash
npm test
# Should still show: ✅ 1169 tests passing
```text

**Step 2: Commit Your Audit Documents**
```bash
git add .github/reports/CSS-AUDIT-REPORT.md
git add .github/reports/LEGAL-PAGES-AUDIT.md
git commit -m "docs: Phase 1 audit reports (CSS + legal pages analysis)

Task 1.1 + 2.1 complete:
- Audited all CSS files in codebase
- Identified migration patterns and gotchas
- Documented edge cases (MUI, Emotion, responsive)
- Reviewed 5 legal pages, confirmed current approach
- Ready for Phase 1 implementation (Tasks 1.2-1.5)

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZeKo8qB43aGYRYzhrY"
```text

**Step 3: Weekly Checkpoint Note**
```bash
Week 1 (Dec 10-16): Phase 1 Foundation
✅ Dec 10: CSS audit + legal pages audit complete
   - Found X CSS files
   - Y patterns to migrate
   - Z edge cases identified
   - Ready for Tasks 1.2-1.5

Next (Dec 11-15):
  - Create migration guide
  - Update global styles
  - Migrate component styles
  - Validate everything
```text

---

## Tomorrow (Dec 11)

**Start Task 1.2:** Create CSS Migration Guide (2–3 hours)

**You'll write:**
- 5+ example patterns (old → new)
- MUI override strategy
- Testing approach per page
- Gotchas & workarounds

**Use:** Your audit findings from today

---

## Daily Checklist (Print This)

**Every morning:**
- [ ] `npm test` (baseline OK?)
- [ ] Check branch: `git branch` (on feat/spec-008-css-migration-phase2?)
- [ ] Read today's task in SOLO-EXECUTION-PLAN.md
- [ ] Work for ~3–4 hours
- [ ] Commit daily

**Every Friday:**
- [ ] Check progress vs. plan
- [ ] Run full validation: `npm test && npm run lint:css:check && npm run build`
- [ ] Update weekly checkpoint notes

---

## Troubleshooting

**Tests failing?**
- Run: `npm test` to see which tests
- Check: Did you accidentally change something?
- Fix: `git status` to see what changed
- Revert: `git checkout -- .` (if you need to start fresh)

**Can't find CSS files?**
- Run: `find src -name "*.css" -o -name "*.scss" | head -20`
- Or: Search in editor (Ctrl+Shift+F) for `color:` or `background:`

**Confused about a pattern?**
- Check PARALLEL-EXECUTION-PLAN.md (has detailed task descriptions)
- Reference SOLO-EXECUTION-PLAN.md (this week's focus)
- Look at existing migrations in _design-tokens.scss (examples)

---

## Success Criteria (End of Day)

✅ **You'll know Day 1 is complete when:**
- [ ] CSS audit report written (docs/CSS-AUDIT-REPORT.md)
- [ ] Legal pages audit written (docs/LEGAL-PAGES-AUDIT.md)
- [ ] All findings documented with examples
- [ ] Commits made and pushed
- [ ] Tests still passing (1169 ✅)
- [ ] Ready for Task 1.2 tomorrow

---

## You've Got This! 🚀

You have everything you need:
- ✅ Clear plan (SOLO-EXECUTION-PLAN.md)
- ✅ 41 tasks to reference (tasks.md)
- ✅ Quality gates (CHECKLIST.md ✅ APPROVED)
- ✅ All infrastructure ready

**Dec 10 morning:**
1. Run `npm test` (baseline)
2. Start CSS audit
3. Document findings
4. Commit by end of day
5. Ready for Phase 1 completion by Dec 15

**Let's ship it!** 🎯

---

**Timeline Reminder:**
- Week 1 (Dec 10–16): Phase 1 foundation ← YOU ARE HERE
- Weeks 2–5 (Dec 17–Jan 15): Tier 1 pages → v2.0.0 release
- Weeks 6–8 (Jan 16–Feb 5): Tier 2 bonus (if time)
- Weeks 9–10 (Feb 6–15): Integration & merge

Good luck on Day 1! 🚀

