# Specification 003: Guidelines Audit Report
**Date:** 2026-12-12  
**Auditor:** Claude Haiku 4.5  
**Scope:** Design System Token Alignment (v2.0)

---

## Executive Summary

**Spec 003 Status:** ✅ **COMPLETE** (marked 2026-11-20, PR #638 merged)

**BUT:** Guidelines content is **STALE** relative to design system v2.0 (Specs 008/010). 

**Finding:** Guidelines use deprecated WordPress token naming (`--wp--preset--*`) and hardcoded colors when they should reference the new unified design tokens (`--color-*`, `--spacing-*`, etc., per DESIGN-SYSTEM-GUIDELINES.md v2.0.0).

---

## Audit Results

### 📊 Guidelines Inventory

| Metric | Count |
|--------|-------|
| **Total guideline files** | 180 |
| **Files with OLD wp--preset tokens** | 7 |
| **Files with hardcoded hex colors** | 40 |
| **Files referencing "design system"** | 42 |
| **Files needing token updates** | ~47 (7 + 40) |

---

## 🔴 Critical Findings

### 1. OLD Token References (7 files)

These files still reference deprecated `--wp--preset--*` naming:

```
guidelines/components/TypeformEmbed.md
guidelines/accessibility-report-feb-2025.md
guidelines/wordpress-preset-system.md
guidelines/performance-optimization-report.md
guidelines/responsive/README.md
guidelines/responsive-design.md
guidelines/design-tokens/design-system-reference.md
```

**Example (TypeformEmbed.md, line 72):**
```markdown
❌ `--wp--preset--color--neutral-50` - Light mode background
✅ `--color-primary-bg-light` (or similar semantic token)
```

---

### 2. Hardcoded Hex Colors (40 files)

These files hardcode colors instead of using design tokens:

```
guidelines/color-palette.md
guidelines/components/Footer.md
guidelines/components/Pagination.md
guidelines/components/ImageGallery.md
guidelines/components/LoadingSpinner.md
guidelines/components/ShareComponent.md
guidelines/components/Logo.md
guidelines/components/BlogCard.md
guidelines/components/SocialLinks.md
guidelines/components/Header.md
guidelines/components/ColorfulIcons.md
guidelines/components/SearchBar.md
guidelines/components/HeroSection.md
guidelines/components/Modal.md
guidelines/components/CategoryFilter.md
[... 25 more files]
```

**Example (color-palette.md, lines 11–16):**
```markdown
❌ Neon Pink: #FF006E
❌ Neon Cyan: #00F5FF
❌ Neon Yellow: #FFFF00
❌ Neon Green: #39FF14
❌ Neon Purple: #BC13FE

✅ Should reference: --color-neon-pink, --color-neon-cyan, etc.
   (defined in Specs 008/010 design tokens)
```

---

## 📋 Mapping: OLD → NEW Token Names

**Design System v2.0 (from DESIGN-SYSTEM-GUIDELINES.md):**

```markdown
### Naming Convention Format:
{category}-{semantic}[-{theme}][-{variant}][-{scale}]

### Examples:
❌ OLD: --wp--preset--color--neon-pink
✅ NEW: --color-neon-pink (or --color-accent-pink depending on semantic role)

❌ OLD: --wp--preset--color--neutral-50
✅ NEW: --color-primary-bg-light (or --color-secondary-text-light)

❌ OLD: --wp--preset--spacing--md
✅ NEW: --spacing-md

❌ OLD: --wp--preset--border-radius--xl
✅ NEW: --border-radius-xl

❌ OLD: --wp--preset--shadow--card
✅ NEW: --shadow-md (or --shadow-elevated)
```

---

## ⚠️ Scope of Work Required

### Phase 2b: Guidelines Token Alignment

| File Category | Count | Priority | Effort |
|---|---|---|---|
| **Hardcoded colors → tokens** | 40 | 🔴 HIGH | 8–12 hrs |
| **Old wp--preset → new tokens** | 7 | 🔴 HIGH | 3–5 hrs |
| **Design system reference updates** | 42 | 🟡 MEDIUM | 4–6 hrs |
| **Verification & testing** | — | 🟡 MEDIUM | 2–3 hrs |
| **Total estimated effort** | 47 files | — | **17–26 hrs** |

---

## 🎯 Recommended Actions

### Option 1: **Create Spec 003 Phase 2b** (Recommended)
**Purpose:** Formally update guidelines to reference design system v2.0 tokens

**Branch:** `feat/spec-003-phase-2b-token-alignment`  
**PR:** Against `main`  
**Deliverables:**
1. ✅ Migrate 7 files from `--wp--preset--*` to new semantic tokens
2. ✅ Replace 40 hardcoded colors with token references
3. ✅ Update 42 "design system" reference files with v2.0 naming
4. ✅ Create new `guidelines/design-tokens-reference.md` mapping old → new
5. ✅ Update `DESIGN-SYSTEM-GUIDELINES.md` with examples from actual guidelines

**Timeline:** 3–4 days (solo developer)

---

### Option 2: **Create GitHub Issue (Phase 3 Deferral)**
**Purpose:** Log as Phase 3 work (after Specs 008/010 fully live)

**Risk:** Guidelines stay stale; developers may reference old tokens in new work

---

## 📌 Next Steps

**Before proceeding with Phase 2b:**

1. ✅ Confirm this alignment work is in-scope for Spec 003 or separate spec
2. ✅ Review DESIGN-SYSTEM-GUIDELINES.md mapping with Ash Shaw
3. ✅ Prioritize: hardcoded colors first (40 files, broader impact)
4. ✅ Create `/speckit-specify` spec for Phase 2b if proceeding

---

## Supporting References

| Document | Purpose |
|----------|---------|
| `.github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md` | Master v2.0 reference (180+ tokens) |
| `.github/specs/008-css-migration-phase2/` | CSS token migration (now complete) |
| `.github/specs/010-css-token-modernization/` | CSS token naming convention (now complete) |
| `guidelines/design-tokens/design-system-reference.md` | Outdated; uses --wp--preset-- naming |
| `CLAUDE.md` § Design System Guidance | Current token usage requirements |

---

**Audit Status:** ✅ COMPLETE  
**Recommendation:** Proceed with Phase 2b (formal spec + branch) to align guidelines with v2.0 tokens
