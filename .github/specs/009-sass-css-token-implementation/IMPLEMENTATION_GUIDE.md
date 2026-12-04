# Specification 009: Implementation Guide

**Status:** 🚀 READY TO START (Dec 4, 2026)  
**Timeline:** Dec 4 – Jan 31, 2027 (8 weeks)  
**Goal:** 897 → <5 violations (programmatic enforcement)  
**Branch:** `feat/spec-009-sass-token-implementation`

---

## 🎯 Implementation Overview

This guide provides step-by-step implementation for Spec 009 starting **TODAY (Dec 4)**.

### Key Principles
✅ **Specification alignment** — Code matches requirements  
✅ **Incremental delivery** — Build in phases, test continuously  
✅ **Clear communication** — Document decisions & progress  
✅ **Quality standards** — Meet acceptance criteria  

---

## 📋 Phase 1: Token System Foundation (Weeks 1–2)

### Goal
Create centralized token system with naming conventions, linting rules, and pre-commit hook.

### Deliverables
- ✅ `src/styles/_tokens.scss` (116 tokens)
- ✅ Naming conventions document
- ✅ `.stylelintrc.json` configuration
- ✅ Pre-commit hook script
- ✅ Token reference documentation

### Timeline
**Dec 4–18 (2 weeks, ~28 hours)**

---

## 🚀 START TODAY: Phase 1 Milestone 1.1

### **Task: Create `src/styles/_tokens.scss`**

**Time: 2–3 hours**  
**Effort: M1.1 from spec**  
**Success Criteria:**
- [ ] File created: `src/styles/_tokens.scss`
- [ ] All 116 tokens from Design System v2.0.0
- [ ] Organized by 7 categories
- [ ] File compiles without errors
- [ ] No duplicate token definitions
- [ ] Clear comments for each category

### **Implementation Steps**

#### **Step 1: Create the file (5 min)**
```bash
mkdir -p src/styles
touch src/styles/_tokens.scss
```

#### **Step 2: Add token structure (1.5 hours)**

Refer to `.github/specs/004-book-website-make/spec.md` for Design System v2.0.0 tokens.

**Start with this skeleton:**
```scss
// src/styles/_tokens.scss
// Generated from Spec 004: Design System v2.0.0
// Token naming: $prefix-category-name

// ============================================
// COLORS (40 tokens)
// 9-color palette × 4 shades each
// ============================================

// Deepest dark palette
$color-deepest-dark: #0a0505;
$color-deepest-dark-shade-1: #0d0607;
$color-deepest-dark-shade-2: #101009;
$color-deepest-dark-shade-3: #13120b;

// Dark purple palette
$color-dark-purple: #2d1b69;
$color-dark-purple-shade-1: #3d2a7f;
$color-dark-purple-shade-2: #4d3995;
$color-dark-purple-shade-3: #5d48ab;

// ... (add remaining 7 color palettes)

// Semantic colors
$color-text: $color-deepest-dark;
$color-text-secondary: $color-dark-purple;
$color-background: #ffffff;
$color-background-secondary: #f9f7f4;
$color-border: $color-lighter-dark;
$color-border-secondary: $color-warm-tan;

// ============================================
// SPACING (20 tokens)
// Base unit: 8px
// ============================================

$spacing-unit: 8px;
$spacing-xs: calc($spacing-unit * 0.5);      // 4px
$spacing-sm: $spacing-unit;                   // 8px
$spacing-md: calc($spacing-unit * 2);         // 16px
$spacing-lg: calc($spacing-unit * 3);         // 24px
$spacing-xl: calc($spacing-unit * 4);         // 32px
$spacing-2xl: calc($spacing-unit * 5);        // 40px
$spacing-3xl: calc($spacing-unit * 6);        // 48px
$spacing-4xl: calc($spacing-unit * 8);        // 64px

// ============================================
// TYPOGRAPHY (25 tokens)
// Font families, sizes, weights
// ============================================

$font-family-primary: 'Space Grotesk', sans-serif;
$font-family-secondary: 'Inter', sans-serif;

$font-size-xs: 12px;
$font-size-sm: 14px;
$font-size-base: 16px;
$font-size-lg: 18px;
$font-size-xl: 20px;
$font-size-2xl: 24px;
$font-size-3xl: 32px;
$font-size-heading-1: 48px;
$font-size-heading-2: 36px;
$font-size-heading-3: 28px;

$font-weight-normal: 400;
$font-weight-medium: 500;
$font-weight-semibold: 600;
$font-weight-bold: 700;

$line-height-tight: 1.2;
$line-height-normal: 1.5;
$line-height-relaxed: 1.75;

// ============================================
// SHADOWS (8 tokens)
// Depth levels 1–4
// ============================================

$shadow-depth-1: 0 2px 4px rgba(0, 0, 0, 0.1);
$shadow-depth-2: 0 4px 8px rgba(0, 0, 0, 0.15);
$shadow-depth-3: 0 8px 16px rgba(0, 0, 0, 0.2);
$shadow-depth-4: 0 16px 32px rgba(0, 0, 0, 0.25);

// ============================================
// BORDERS (8 tokens)
// Border radii and widths
// ============================================

$border-radius-small: 4px;
$border-radius-medium: 8px;
$border-radius-large: 12px;
$border-width-thin: 1px;
$border-width-normal: 2px;

// ============================================
// Z-INDEX (8 tokens)
// Stacking context layers
// ============================================

$z-index-base: 0;
$z-index-dropdown: 100;
$z-index-sticky: 200;
$z-index-modal: 1000;
$z-index-tooltip: 1100;

// ============================================
// TRANSITIONS (8 tokens)
// Durations and easing
// ============================================

$transition-duration-fast: 150ms;
$transition-duration-normal: 300ms;
$transition-duration-slow: 500ms;
$transition-easing-ease-in: ease-in;
$transition-easing-ease-out: ease-out;
$transition-easing-ease-in-out: ease-in-out;
```

#### **Step 3: Verify compilation (10 min)**

```bash
npm run build
```

**Expected output:**
```
✅ Build succeeded
✅ No SCSS errors
✅ CSS generated from tokens
```

#### **Step 4: Commit (5 min)**

```bash
git add src/styles/_tokens.scss
git commit -m "feat(spec-009): Create _tokens.scss with 116 design system tokens

Implements Phase 1 Milestone 1.1

Tokens include:
- Colors: 9-color palette × 4 shades (40 tokens)
- Spacing: 8px base unit + scale (20 tokens)
- Typography: fonts, sizes, weights (25 tokens)
- Shadows, borders, z-index, transitions (24 tokens)

All tokens from Design System v2.0.0 (Spec 004).
File compiles successfully without errors.

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CADHZhSt75SRFmLWQ6ABKX"
```

---

## ✅ Verification Checklist

After completing Phase 1 M1.1, verify:

- [ ] File exists: `src/styles/_tokens.scss`
- [ ] All 116 tokens present (count them)
- [ ] 7 categories: colors, spacing, typography, shadows, borders, z-index, transitions
- [ ] No duplicate token definitions
- [ ] Clear comments for each category
- [ ] `npm run build` succeeds
- [ ] No TypeScript/SCSS errors
- [ ] Commit on `feat/spec-009-sass-token-implementation` branch

---

## 📅 Daily Workflow (Weeks 1–2)

### **Monday–Friday Schedule**

**Morning (1–2 hours):**
- Review Phase 1 milestone goals
- Read relevant spec sections
- Plan day's work
- Check git status

**Midday (2–3 hours):**
- Implement milestone task (coding)
- Test as you go
- Commit incremental changes

**Afternoon (1 hour):**
- Code review (self-review)
- Document progress
- Plan next day
- Update progress log

**Evening (optional):**
- Run full test suite
- Double-check acceptance criteria
- Prepare for next phase

---

## 🎯 This Week's Milestones (Dec 4–10)

### **M1.1: Create `_tokens.scss`** ← START HERE
**Days 1–2 (Dec 4–5)**
- [ ] File created with 116 tokens
- [ ] Organized by category
- [ ] Compiles successfully
- **Effort: 3 hours**

### **M1.2: Document Naming Conventions**
**Days 3–4 (Dec 6–7)**
- [ ] `NAMING_CONVENTIONS.md` created
- [ ] Pattern documented: `$prefix-category-name`
- [ ] Examples for each prefix (color, spacing, font, etc.)
- [ ] Do's and don'ts listed
- **Effort: 4 hours**

### **M1.3: Configure stylelint**
**Days 5–6 (Dec 8–9)**
- [ ] `.stylelintrc.json` created
- [ ] 10+ custom rules configured
- [ ] `npm run lint:styles` works
- [ ] Error messages guide developers
- **Effort: 6 hours**

### **M1.4: Pre-commit Hook**
**Day 7 (Dec 10)**
- [ ] `.git/hooks/pre-commit` script created
- [ ] Hook blocks commits with violations
- [ ] `--no-verify` bypass works
- [ ] Tested locally
- **Effort: 4 hours**

### **M1.5: Token Reference (Draft)**
**Days 8–10 (Dec 11–13)**
- [ ] `src/styles/TOKENS.md` drafted
- [ ] All 116 tokens listed
- [ ] Usage examples included
- [ ] Ready for Phase 4 completion
- **Effort: 6 hours**

**Total Week 1: ~23 hours**

---

## 📊 Daily Progress Log

Create a simple log to track progress:

```markdown
# Spec 009 Implementation Progress

## Week 1 (Dec 4–10)

### Dec 4 (Tuesday)
- [ ] M1.1 Start: Create _tokens.scss
- Hours worked: ___
- Blockers: None / [list]
- Status: ON TRACK / BEHIND / AHEAD
- Next: Continue M1.1

### Dec 5 (Wednesday)
- [ ] M1.1 Complete: _tokens.scss ready
- [ ] M1.2 Start: Naming conventions
- Hours worked: ___
- Blockers: None / [list]
- Status: ON TRACK / BEHIND / AHEAD
- Next: Complete M1.2

## Week 2 (Dec 11–18)

### Dec 11 (Tuesday)
- [ ] M1.3 Start: stylelint config
- Hours worked: ___
- Blockers: None / [list]
- Status: ON TRACK / BEHIND / AHEAD
- Next: Continue M1.3

[Continue for each day...]
```

**Save as:** `.github/specs/009-sass-css-token-implementation/PROGRESS_LOG.md`

---

## 🔄 Development Workflow

### **Daily Cycle**

```
1. Read spec requirements ↓
2. Plan day's work (1 milestone per day) ↓
3. Code implementation ↓
4. Test locally (npm run build, npm run lint:styles) ↓
5. Commit changes ↓
6. Verify acceptance criteria ↓
7. Update progress log ↓
8. Plan tomorrow
```

### **Quality Gates**

Each milestone must pass:
- [ ] Code compiles/builds successfully
- [ ] All acceptance criteria met
- [ ] Tests passing (where applicable)
- [ ] Self-reviewed (clear, well-structured)
- [ ] Documented (comments, commit messages)
- [ ] Committed to branch

---

## 🛠️ Tools & Environment

**Ensure you have:**

```bash
# Check Node.js version
node --version  # Should be v20+

# Check npm
npm --version   # Should be v9+

# Install/update dependencies
npm ci

# Verify build works
npm run build   # Should compile without errors

# Verify branch
git branch      # Should show feat/spec-009-sass-token-implementation
```

---

## 📌 Key Files to Reference

| File | Purpose | Location |
|------|---------|----------|
| **spec.md** | Full specification | `.github/specs/009-sass-css-token-implementation/` |
| **plan.md** | 5-phase roadmap | Same directory |
| **tasks.md** | 47 detailed tasks | Same directory |
| **DECISIONS.md** | Owner decisions (D1–D4) | Same directory |
| **Spec 004** | Design System v2.0.0 tokens | `.github/specs/004-book-website-make/` |

---

## 🚨 When You Get Stuck

**Issue: "What tokens should I include?"**
→ Read `.github/specs/004-book-website-make/spec.md` for Design System v2.0.0 definitions

**Issue: "Build fails with SCSS error"**
→ Check syntax: variables must start with `$`, use lowercase snake-case names

**Issue: "Not sure if milestone is done"**
→ Check acceptance criteria in `tasks.md` for that milestone

**Issue: "Need to change a decision (D1–D4)"**
→ Update `DECISIONS.md` with rationale for the change

**Issue: "Running out of time for a phase"**
→ Focus on acceptance criteria (not nice-to-have), move edge cases to next phase

---

## ✅ Ready to Start

**Everything is in place:**
- ✅ Specification approved
- ✅ Decisions locked (D1–D4)
- ✅ Branch ready
- ✅ Dependencies available (Design System v2.0.0 tokens from Spec 004)
- ✅ Build system ready (`npm run build` works)

**What to do NOW:**
1. ✅ Read this implementation guide
2. ✅ Create `src/styles/_tokens.scss`
3. ✅ Add 116 tokens from Design System v2.0.0
4. ✅ Verify `npm run build` succeeds
5. ✅ Commit Phase 1 M1.1
6. ✅ Start Phase 1 M1.2 tomorrow

---

## 📈 Success Metrics

**Daily:**
- [ ] 1–2 milestones completed per day
- [ ] All acceptance criteria met
- [ ] Code compiles successfully
- [ ] Progress logged

**Weekly:**
- [ ] All Phase 1 milestones complete (by Dec 18)
- [ ] Ready to move to Phase 2 (audit)
- [ ] No blockers discovered

**Monthly (by Jan 31):**
- [ ] 897 → <5 violations
- [ ] v2.1.0 released
- [ ] Token enforcement live
- [ ] Team trained

---

## 🎓 Remember

**You've got this:**
- ✅ Clear specification (read it whenever unsure)
- ✅ Detailed plan (follow Phase 1 → Phase 5)
- ✅ Acceptance criteria (know when you're done)
- ✅ Time budget (8 weeks is realistic for 11 days of work)
- ✅ No dependencies (you control the whole scope)

**Keep moving forward.**
Each milestone gets you closer to the goal: programmatic CSS token enforcement.

---

**🚀 Ready to implement? Start with Phase 1 Milestone 1.1 today.**

---

*Implementation guide created: 2026-12-04*  
*Branch: feat/spec-009-sass-token-implementation*  
*Timeline: Dec 4 – Jan 31, 2027 (8 weeks)*  
*Status: READY TO START*
