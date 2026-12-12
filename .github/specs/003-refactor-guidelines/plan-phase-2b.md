# Specification 003 Phase 2b: Implementation Plan

**Status:** Ready for execution  
**Decisions Locked:** D1 (proceed), D2 (visual mapping), D3 (comprehensive)  
**Timeline:** 3–4 days (18–27 hours)  
**Branch:** `feat/spec-003-phase-2b-token-alignment`

---

## Overview

This plan provides a day-by-day breakdown of the token alignment work across 47 guideline files. Using **visual mapping strategy**, we'll systematically:

1. **Day 1:** Migrate old `--wp--preset--*` tokens (7 files)
2. **Days 2–3:** Replace hardcoded colors with tokens (40 files)
3. **Day 4:** Create reference docs + verify + finalize

---

## Day 1: Old Token Migration (7 files)

**Goal:** Update all files using deprecated `--wp--preset--*` naming to v2.0 tokens  
**Effort:** 3–5 hours  
**Output:** All 7 files using new semantic tokens; linting passes

### Files to Update (Priority Order)

| File | Old Tokens | Action |
|------|-----------|--------|
| `guidelines/components/TypeformEmbed.md` | 6 wp--preset refs | Migrate all to `--color-*`, `--border-*`, `--shadow-*` |
| `guidelines/design-tokens/design-system-reference.md` | 15+ wp--preset refs | Update all references; add v2.0 equivalents |
| `guidelines/responsive-design.md` | 4 wp--preset refs | Update spacing/spacing references |
| `guidelines/responsive/README.md` | 3 wp--preset refs | Update spacing references |
| `guidelines/wordpress-preset-system.md` | Major content | Rewrite to reference v2.0 instead of old WordPress tokens |
| `guidelines/accessibility-report-feb-2025.md` | 2 wp--preset refs | Update color/spacing references |
| `guidelines/performance-optimization-report.md` | 1 wp--preset ref | Update single reference |

### Token Mapping Reference (Day 1)

```markdown
OLD → NEW MAPPING

Color Tokens:
--wp--preset--color--neon-pink → --color-neon-pink
--wp--preset--color--neon-cyan → --color-neon-cyan
--wp--preset--color--neutral-50 → --color-warm-cream (or semantic variant)
--wp--preset--color--neutral-900 → --color-deepest-dark

Spacing Tokens:
--wp--preset--spacing--xs → --spacing-xs
--wp--preset--spacing--sm → --spacing-sm
--wp--preset--spacing--md → --spacing-md
--wp--preset--spacing--lg → --spacing-lg
--wp--preset--spacing--xl → --spacing-xl

Border Tokens:
--wp--preset--border-radius--sm → --border-radius-sm
--wp--preset--border-radius--lg → --border-radius-lg
--wp--preset--border-radius--xl → --border-radius-xl

Shadow Tokens:
--wp--preset--shadow--card → --shadow-md (or appropriate level)
--wp--preset--shadow--elevated → --shadow-lg
```

### Day 1 Checklist

- [ ] TypeformEmbed.md — 6 tokens migrated ✓
- [ ] design-system-reference.md — 15+ tokens migrated ✓
- [ ] responsive-design.md — 4 tokens migrated ✓
- [ ] responsive/README.md — 3 tokens migrated ✓
- [ ] wordpress-preset-system.md — rewritten for v2.0 ✓
- [ ] accessibility-report-feb-2025.md — 2 tokens migrated ✓
- [ ] performance-optimization-report.md — 1 token migrated ✓
- [ ] All 7 files pass linting ✓
- [ ] git diff shows only token name changes (no content changes) ✓

---

## Days 2–3: Hardcoded Color Replacement (40 files)

**Goal:** Replace hardcoded hex/RGB colors with v2.0 token references  
**Effort:** 8–12 hours (spread across 2 days)  
**Output:** All 40 files using token references; zero hardcoded colors

### Visual Color Mapping (D2: Visual Strategy)

Using **color-first matching**: map each hex value to its nearest v2.0 token.

```markdown
Neon Colors (Exact Match):
#FF006E → --color-neon-pink
#00F5FF → --color-neon-cyan
#FFFF00 → --color-neon-yellow
#39FF14 → --color-neon-green
#BC13FE → --color-neon-purple

Warm Colors (Semantic):
#f6f2eb → --color-warm-cream
#8B6F47 → --color-warm-brown
#D4A574 → --color-warm-tan

Dark Colors:
#0a0a0a → --color-deepest-dark
#1a1a1a → --color-dark-purple (or deepest-dark variant)

Neutral/Transparent:
rgb(246 242 235) → --color-warm-cream
rgba(0 0 0 / X%) → var(--color-deepest-dark) with opacity
```

### Files by Category (40 Total)

#### **Color Palette Docs (1 file)**
- [ ] `guidelines/color-palette.md` — 5 hex colors → token names

#### **Component Guidelines (25 files)**
- [ ] `guidelines/components/Footer.md` — 3–5 colors
- [ ] `guidelines/components/Pagination.md` — 2–3 colors
- [ ] `guidelines/components/ImageGallery.md` — 2–3 colors
- [ ] `guidelines/components/LoadingSpinner.md` — 1–2 colors
- [ ] `guidelines/components/ShareComponent.md` — 2–3 colors
- [ ] `guidelines/components/Logo.md` — 2–3 colors
- [ ] `guidelines/components/BlogCard.md` — 3–4 colors
- [ ] `guidelines/components/SocialLinks.md` — 2–3 colors
- [ ] `guidelines/components/Header.md` — 3–4 colors
- [ ] `guidelines/components/ColorfulIcons.md` — 1–2 colors
- [ ] `guidelines/components/SearchBar.md` — 2–3 colors
- [ ] `guidelines/components/HeroSection.md` — 3–5 colors
- [ ] `guidelines/components/Modal.md` — 2–3 colors
- [ ] `guidelines/components/CategoryFilter.md` — 1–2 colors
- [ ] [15 more component files] — ~2–3 colors each

#### **Design/Pattern Docs (14 files)**
- [ ] Various design and pattern guidelines — 1–3 colors each

### Day 2–3 Workflow

**Per file (avg 10–15 min):**
1. Open file in editor
2. Find all hex/rgb color instances: `grep -E "#[0-9a-fA-F]{6}|rgb\("`
3. For each color:
   - Match to v2.0 token using color mapping table
   - Replace `#FF006E` with `` `--color-neon-pink` ``
   - Replace `rgb(246 242 235)` with `` `var(--color-warm-cream)` ``
4. Save and move to next file
5. Lint: `npm run lint:markdown` (verify no syntax errors)

### Day 2–3 Checklist

- [ ] Category 1: Color palette docs (1 file) ✓
- [ ] Category 2: Component guidelines (25 files) ✓
- [ ] Category 3: Design/pattern docs (14 files) ✓
- [ ] All 40 files pass linting ✓
- [ ] Grep confirms zero remaining hardcoded colors: `grep -r "#[0-9a-fA-F]" guidelines/ | grep -v "token\|example\|reference" | wc -l` = 0 ✓
- [ ] git diff shows only color replacements ✓

---

## Day 4: Reference Docs + Verification + Finalization

**Goal:** Create token mapping reference, update master docs, verify completeness  
**Effort:** 7–10 hours  
**Output:** Phase 2b complete; PR ready for review

### Day 4 Morning: Create Token Mapping Doc

**Task:** Create `guidelines/DESIGN-TOKENS-REFERENCE.md`

**Structure:**

```markdown
# Design Tokens Reference — Migration & Usage Guide

[1] Quick Reference by Category
    - Colors (Neon, Warm, Dark, Neutral)
    - Spacing (XS–2XL)
    - Typography (Family, Size, Weight, Line-Height, Letter-Spacing)
    - Shadows (SM–XL, Elevated)
    - Borders (Radius, Width)
    - Z-Index (Base, Raised, Floating, Modal, Tooltip)
    - Transitions (Fast, Base, Slow)
    - Easing (Linear, Ease-In, Ease-Out, Ease-In-Out)

[2] Complete Old → New Token Mapping (321 instances)
    - Table with: Old token | New token | Category | Used in files

[3] Usage Examples (from updated guidelines)
    - Before/after examples from real component files
    - Shows good token usage patterns

[4] Migration Guide
    - For developers still seeing old tokens in legacy code
    - How to identify and replace stale references
```

**Effort:** 3–4 hours (systematic table building from grep results)

### Day 4 Afternoon: Update Master Reference

**Task:** Enhance `DESIGN-SYSTEM-GUIDELINES.md` with examples

**Changes:**
1. Add real-world examples from updated guidelines
2. Show good/bad token usage patterns
3. Cross-reference updated guidelines files
4. Add migration path section

**Effort:** 2–3 hours

### Day 4 Final: Verification & Validation

**Verification Checklist:**

- [ ] **Token Coverage:** Grep for remaining old tokens
  ```bash
  grep -r "wp--preset" guidelines/ | wc -l  # Should be 0
  ```

- [ ] **Hardcoded Colors:** Grep for hex/rgb values
  ```bash
  grep -rE "#[0-9a-fA-F]{6}|rgb\(" guidelines/ | grep -v "token\|example\|reference" | wc -l  # Should be 0
  ```

- [ ] **Linting:** All files pass markdown linting
  ```bash
  npm run lint:markdown guidelines/  # Should pass
  ```

- [ ] **Token Validity:** All referenced tokens exist in `_design-tokens.scss`
  ```bash
  # For each token used, verify it exists in design system
  ```

- [ ] **Build Success:** Full build passes
  ```bash
  npm run build  # Should succeed
  ```

- [ ] **No Regressions:** All tests pass
  ```bash
  npm test  # Should pass
  ```

- [ ] **Git Status:** Clean working directory
  ```bash
  git status  # Only spec/ changes
  ```

### Day 4 Checklist

- [ ] `guidelines/DESIGN-TOKENS-REFERENCE.md` created ✓
- [ ] DESIGN-SYSTEM-GUIDELINES.md updated with examples ✓
- [ ] Zero old tokens remaining ✓
- [ ] Zero hardcoded colors remaining ✓
- [ ] All markdown linting passes ✓
- [ ] Build succeeds ✓
- [ ] All tests pass ✓
- [ ] git status clean ✓

---

## Final Steps (Day 4 EOD)

1. **Commit all changes:**
   ```bash
   git add .github/specs/003-refactor-guidelines-phase-2b/
   git add guidelines/
   git add .github/docs/design-system/
   git commit -m "feat: align 47 guidelines with design system v2.0 tokens"
   ```

2. **Push to remote:**
   ```bash
   git push -u origin feat/spec-003-phase-2b-token-alignment
   ```

3. **Create pull request:**
   - Title: "feat: Align 47 guidelines with Design System v2.0 tokens"
   - Description: Link to spec.md, explain changes, reference audit report
   - Mark as DRAFT (ready for review)

4. **Update CATALOG.md:**
   - Mark Spec 003 Phase 2b as COMPLETE
   - Note: 47 files updated, all decisions locked, Phase 2b merged

---

## Success Metrics

| Metric | Target | Verification |
|--------|--------|--------------|
| Old tokens migrated | 7/7 files | grep finds 0 wp--preset tokens |
| Hardcoded colors replaced | 40/40 files | grep finds 0 hex/rgb colors |
| Token mapping doc | Comprehensive (321 instances) | DESIGN-TOKENS-REFERENCE.md exists |
| Master reference updated | ✓ | DESIGN-SYSTEM-GUIDELINES.md includes examples |
| Linting | All pass | `npm run lint:markdown` succeeds |
| Build | Passes | `npm run build` succeeds |
| Tests | All pass | `npm test` succeeds |
| Timeline | 3–4 days | Completed by EOD Day 4 |

---

## Contingencies

| Risk | Mitigation |
|------|-----------|
| Token mapping ambiguity | Use visual mapping (D2 decision); when unsure, match closest color value |
| Missing token in v2.0 | Log the gap; use closest semantic token; flag in Phase 3 for token creation |
| Linting failures | Fix immediately; don't proceed to next file until lint passes |
| Build regression | Revert last change; investigate; fix root cause before continuing |
| Timeline slip | Prioritize Days 1–2 (old tokens + colors); defer reference docs if needed |

---

## Related Documents

- **Specification:** [spec.md](./spec.md)
- **Tasks:** [tasks.md](./tasks.md) (generated post-plan approval)
- **Audit Report:** [../003-refactor-guidelines/GUIDELINES-TOKEN-ALIGNMENT-AUDIT.md](../003-refactor-guidelines/GUIDELINES-TOKEN-ALIGNMENT-AUDIT.md)
- **Design System v2.0:** [../../docs/design-system/DESIGN-SYSTEM-GUIDELINES.md](../../docs/design-system/DESIGN-SYSTEM-GUIDELINES.md)

---

**Plan Status:** ✅ Ready for execution  
**Start Date:** 2026-12-12 (today)  
**Expected Completion:** 2026-12-16 (Day 4)
