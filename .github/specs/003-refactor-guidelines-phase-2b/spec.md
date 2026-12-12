---
spec_id: "003-2b"
feature: "guidelines-token-alignment"
parent_spec: "003"
issue: "PHASE-2B"
status: "in-planning"
created: "2026-12-12"
---

# Specification 003 Phase 2b: Guidelines Token Alignment

**Status:** Planning (decisions pending)  
**Parent Spec:** [Specification 003: Refactor Guidelines](../003-refactor-guidelines/spec.md)  
**Branch:** `feat/spec-003-phase-2b-token-alignment` (to create)  
**Created:** 2026-12-12

---

## Overview

**Title:** Align guidelines documentation with Design System v2.0 tokens

**Problem Statement:** The guidelines folder (180 files) contains outdated references to deprecated WordPress token naming (`--wp--preset--*`) and hardcoded colors (#hex values). This causes developers to copy stale token names into new code and prevents the guidelines from demonstrating the new unified design system (v2.0.0, 180+ semantic tokens completed in Specs 008/010).

**Goal:** Update all guidelines to use the new semantic token naming convention (`--color-*`, `--spacing-*`, `--border-*`, `--shadow-*`, etc.) and create a canonical token reference document for future migrations.

**Impact:** High—guidelines are the primary reference for developers; stale token examples cascade through new code.

---

## Scope

### In Scope

**47 files requiring updates:**
- 7 files with deprecated `--wp--preset--*` token references
- 40 files with hardcoded hex/RGB colors

**New deliverables:**
- `guidelines/DESIGN-TOKENS-REFERENCE.md` — Comprehensive old → new token mapping (321 instances)
- Enhanced `DESIGN-SYSTEM-GUIDELINES.md` — Add real examples from updated guidelines

**Reference:** [Audit Report](../003-refactor-guidelines/GUIDELINES-TOKEN-ALIGNMENT-AUDIT.md)

### Out of Scope

- Application code changes (CSS/SCSS/TS/TSX) — only documentation
- Design system v2.0 token definitions — complete in Specs 008/010
- New design token creation — only use existing 180+ v2.0 tokens
- Guidelines consolidation — Spec 003 Phase 2 already complete (Nov 2026)

---

## Requirements

### R1: Old Token Migration (7 files)

**Requirement:** Migrate all files from `--wp--preset--*` naming to v2.0 semantic tokens.

**Affected files:**
```
guidelines/components/TypeformEmbed.md
guidelines/accessibility-report-feb-2025.md
guidelines/wordpress-preset-system.md
guidelines/performance-optimization-report.md
guidelines/responsive/README.md
guidelines/responsive-design.md
guidelines/design-tokens/design-system-reference.md
```

**Example transformation:**
```markdown
❌ OLD:  `--wp--preset--color--neon-pink`
✅ NEW:  `--color-neon-pink`

❌ OLD:  `--wp--preset--spacing--md`
✅ NEW:  `--spacing-md`

❌ OLD:  `--wp--preset--border-radius--xl`
✅ NEW:  `--border-radius-xl`
```

### R2: Hardcoded Color Replacement (40 files)

**Requirement:** Replace all hardcoded hex/RGB colors with design token references.

**Affected files:** (sample)
```
guidelines/color-palette.md
guidelines/components/{Footer, Pagination, ImageGallery, LoadingSpinner, ...}
```

**Example transformation:**
```markdown
❌ OLD:  `#FF006E` (hardcoded neon pink)
✅ NEW:  `--color-neon-pink` (semantic token reference)

❌ OLD:  `rgb(246 242 235)` (hardcoded warm cream)
✅ NEW:  `--color-warm-cream` (semantic token reference)
```

**Strategy:** Per decision D2 (below), use **visual mapping** (match closest v2.0 token) for determinism.

### R3: Design Token Reference Document

**Requirement:** Create `guidelines/DESIGN-TOKENS-REFERENCE.md` with:

1. **Comprehensive token mapping table** (all 321 instances)
   - Old token name
   - New v2.0 token name
   - Semantic purpose
   - Files affected

2. **Quick-reference by category**
   - Colors (neon, neutral, status)
   - Spacing (xs, sm, md, lg, xl, 2xl)
   - Typography (family, size, weight, line-height, letter-spacing)
   - Shadows (sm, md, lg, xl, elevated)
   - Borders (radius, width)
   - Z-index (base, raised, floating, modal, tooltip)
   - Transitions (fast, base, slow)

3. **Usage examples** from updated guidelines files

4. **Migration guide** for developers still using old tokens

### R4: DESIGN-SYSTEM-GUIDELINES.md Enhancement

**Requirement:** Update `.github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md` v2.0.0 to include:

1. **Real guidelines examples** (before/after token usage)
2. **Good/bad pattern demonstrations** from actual component files
3. **Cross-references** to updated guidelines files
4. **Migration path** for legacy token references

### R5: Quality & Verification

**Requirement:** All 47 files pass validation:

1. ✅ Markdown linting (no broken syntax)
2. ✅ Token verification (all references exist in `_design-tokens.scss`)
3. ✅ Color coverage (zero hardcoded colors remaining in `/guidelines`)
4. ✅ Build passes (CI/CD green)
5. ✅ No regressions (all tests pass)

---

## Success Criteria

1. ✅ All 7 files with `--wp--preset--*` tokens migrated to v2.0 semantic naming
2. ✅ All 40 files with hardcoded colors replaced with token references
3. ✅ New `guidelines/DESIGN-TOKENS-REFERENCE.md` created with comprehensive mapping (321 instances)
4. ✅ `DESIGN-SYSTEM-GUIDELINES.md` updated with real examples from guidelines
5. ✅ All 47 files pass markdown linting
6. ✅ All token references verified against design token inventory
7. ✅ Zero hardcoded colors remaining in `guidelines/` folder
8. ✅ Build succeeds; CI/CD green; all tests pass
9. ✅ Audit verification: `guidelines/` fully aligned with v2.0 tokens (re-run audit script confirms 0 old tokens, 0 hardcoded colors)

---

## Assumptions & Dependencies

### Dependencies

✅ **Specs 008 & 010 complete** — Design system v2.0 finalized  
✅ **DESIGN-SYSTEM-GUIDELINES.md v2.0.0** — Available as reference  
✅ **Design token inventory** — `_design-tokens.scss` stable  
✅ **Token names finalized** — No breaking changes expected  

### Assumptions

- **Solo developer:** Ash Shaw (can work autonomously)
- **Guidelines changes are non-breaking** — Documentation-only updates
- **Token mapping is deterministic** — Old → new can be systematically mapped
- **Guidelines content is stable** — No major restructuring during migration
- **Existing tests pass** — No regression risk from token updates

---

## Decisions Required

### **D1: Proceed Now or Defer?**

| Option | Timeline | Rationale | Recommendation |
|--------|----------|-----------|-----------------|
| **Proceed immediately** | 3–4 days (this week) | High impact on guidelines quality; developers reference guidelines daily; prevents stale token propagation | ✅ **RECOMMENDED** |
| **Defer to Q1 2027** | Jan 2027+ | Less urgent than other Q4 work; could batch with other documentation updates | Alternative (lower priority) |

**Decision needed:** Approve immediate start or defer?

---

### **D2: Token Mapping Strategy**

| Strategy | Approach | Example | Recommendation |
|----------|----------|---------|-----------------|
| **Visual Mapping** | Match closest v2.0 token by visual appearance | `#FF006E` → `--color-neon-pink` | ✅ **RECOMMENDED** |
| **Semantic Mapping** | Choose purpose-based token from v2.0 | `#FF006E` → `--color-accent-primary` | Alternative (requires more judgment) |

**Rationale for Visual Mapping:**
- ✅ Deterministic (can be automated/verified)
- ✅ Verifiable against color values
- ✅ Faster execution (less subjectivity)
- ✅ Can be semantically refined later if needed

**Decision needed:** Confirm visual mapping as primary strategy?

---

### **D3: Mapping Document Scope**

| Scope | Effort | Recommendation |
|-------|--------|-----------------|
| **Comprehensive (all 321 instances)** | +3–4 hrs | ✅ **RECOMMENDED** |
| **High-impact examples only (~50 key mappings)** | +1–2 hrs | Alternative (less complete reference) |

**Rationale for Comprehensive:**
- ✅ Single source of truth for future migrations
- ✅ Enables automated token replacement in other projects
- ✅ Minimal additional effort (systematic mapping)
- ✅ Prevents future "which token should I use?" questions

**Decision needed:** Approve comprehensive mapping scope?

---

## Effort Estimate & Timeline

### Work Breakdown

| Task | Files | Effort | Duration |
|------|-------|--------|----------|
| **Old token migration** (R1) | 7 | 3–5 hrs | Day 1 |
| **Hardcoded color replacement** (R2) | 40 | 8–12 hrs | Days 2–3 |
| **Design tokens reference doc** (R3) | 1 | 3–4 hrs | Day 4 (AM) |
| **DESIGN-SYSTEM-GUIDELINES.md update** (R4) | 1 | 2–3 hrs | Day 4 (PM) |
| **Verification & testing** (R5) | — | 2–3 hrs | Day 4 (final) |
| **TOTAL** | **47** | **18–27 hrs** | **3–4 days** |

### Recommended Sequence

**Day 1:** Old token migration (7 files) + verification
- Files: TypeformEmbed.md, accessibility-report, wordpress-preset-system, etc.
- Deliverable: All 7 files using v2.0 tokens; linting passes

**Days 2–3:** Hardcoded color replacement (40 files) + linting
- Files: color-palette, Footer, Pagination, ImageGallery, etc.
- Deliverable: All 40 files using token references; zero hex colors

**Day 4 (Morning):** Design tokens reference doc (R3)
- Create `guidelines/DESIGN-TOKENS-REFERENCE.md` with 321-instance mapping
- Deliverable: Comprehensive mapping doc ready for publication

**Day 4 (Afternoon):** DESIGN-SYSTEM-GUIDELINES.md update (R4) + final verification (R5)
- Update master reference with real examples
- Run audit verification; confirm zero old tokens, zero hardcoded colors
- Build passes; CI/CD green
- Deliverable: Spec Phase 2b complete; ready for PR review

---

## Implementation Plan

**See:** [plan.md](./plan.md) (to be generated post-specification)

**Outline:**
1. Create feature branch: `feat/spec-003-phase-2b-token-alignment`
2. Day 1 work: Old token migration (7 files)
3. Days 2–3 work: Hardcoded color replacement (40 files)
4. Day 4 work: Reference docs + enhancement + verification
5. Final: Commit, push, create PR for review

---

## Related Documents

- **Audit Report:** [GUIDELINES-TOKEN-ALIGNMENT-AUDIT.md](../003-refactor-guidelines/GUIDELINES-TOKEN-ALIGNMENT-AUDIT.md)
- **Design System v2.0:** [DESIGN-SYSTEM-GUIDELINES.md](../../docs/design-system/DESIGN-SYSTEM-GUIDELINES.md)
- **Token Inventory:** [DESIGN-TOKEN-INVENTORY.md](../../docs/design-system/DESIGN-TOKEN-INVENTORY.md)
- **Parent Spec 003:** [spec.md](../003-refactor-guidelines/spec.md)
- **CSS Migration (Spec 008):** [008-css-migration-phase2](../008-css-migration-phase2/)
- **Token Modernization (Spec 010):** [010-css-token-modernization](../010-css-token-modernization/)

---

## Specification Status

**Current:** ⏳ **Planning (decisions pending)**

**Approval Gate:** All three decisions (D1, D2, D3) must be confirmed before Phase 2b implementation begins.

**Next Step:** See [Decision Confirmation](#next-steps) below.

---

## Next Steps

1. **Review this spec** ← You are here
2. **Confirm decisions D1–D3** (see sections above)
3. **Lock decisions** in this spec
4. **Generate plan.md** with detailed task breakdown
5. **Begin implementation** on `feat/spec-003-phase-2b-token-alignment` branch

---

*Specification created: 2026-12-12*  
*Ready for decision review and approval*
