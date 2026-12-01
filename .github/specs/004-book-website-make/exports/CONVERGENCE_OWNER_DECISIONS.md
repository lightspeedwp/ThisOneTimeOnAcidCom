# Convergence: Owner Decision Confirmations

**Date**: 2026-12-01  
**Task**: T154 — Ash reviews and confirms 8 pending color/contrast decisions  
**Source**: `exports/PHASE_2_EXECUTION_LOG.md` "Owner decisions" section (recorded 2026-11-26)

---

## Pending Decisions (Awaiting Ash Confirmation)

All decisions below are **PROPOSED** pending confirmation from project owner (Ash). Record Ash's selection for each decision in the checkbox below.

| ID | Decision | Proposal | Ash's Selection | Rationale |
|----|----------|----------|-----------------|-----------|
| **D-1** | Tertiary text color | Tan (11.72:1 AAA contrast) | [ ] ✅ Confirmed / [ ] 🔄 Override | _To be filled by Ash_ |
| **D-2** | Error text + icon color | Cream error text; pink stays on icon/border | [ ] ✅ Confirmed / [ ] 🔄 Override | _To be filled by Ash_ |
| **D-3** | Primary button styling | Dark fill, cream label, pink border | [ ] ✅ Confirmed / [ ] 🔄 Override | _To be filled by Ash_ |
| **D-4** | Purple constraint | Only for large text (≥24px) and non-text accents | [ ] ✅ Confirmed / [ ] 🔄 Override | _To be filled by Ash_ |
| **L-2** | Light theme palette | On-palette colors (no derived colours) | [ ] ✅ Confirmed / [ ] 🔄 Override | _To be filled by Ash_ |
| **L-3** | Light theme role mapping | (Part of whole light-theme mapping, deferred from spec.md) | [ ] ✅ Confirmed / [ ] 🔄 Override | _To be filled by Ash_ |

---

## Background Context

**Source Document**: `exports/PHASE_2_EXECUTION_LOG.md` (Prompts 1, 2A, 2B delivered 2026-11-20)

**AAA Compliance Note** (from Prompt 2A findings):
- After CodeRabbit review, navigation hover/active text and input placeholders were moved to **AAA-passing palette colours** (7:1 contrast minimum)
- Remaining AAA gaps are these 8 decisions above
- **Trade-off**: Higher AAA compliance vs. designer aesthetic preference

**Earlier Corrections** (applied in Prompt 2A):
- ✅ Fixed: `prefers-color-scheme` theme switching (now respects saved preferences)
- ✅ Fixed: 2 off-palette colours corrected
- ✅ Fixed: Inaccurate "AAA 7:1" claims removed
- ✅ Fixed: 1.11:1 input border corrected
- ✅ Fixed: Missing type scale added

---

## Decision Process

1. Ash reviews each decision above (context: contrast ratios, design intent, accessibility impact)
2. For each decision:
   - [ ] **Confirm**: Accept proposal (record ✅ Confirmed)
   - [ ] **Override**: Provide alternative selection (record 🔄 Override + details)
3. Document rationale for each override in this file
4. Upon all 6 decisions confirmed/selected, update task T154 checkbox
5. Lock decisions in design system implementation

---

## Already-Locked Decisions (Confirmed in PHASE_2_EXECUTION_LOG.md 2026-11-26)

These 8 decisions WERE confirmed:

| ID | Decision | Status |
|----|----------|--------|
| **C1-2 / C2B-1** | 8-item menu, existing order | ✅ Locked |
| **C1-4** | Canonical origin `https://thisonetimeonacid.com` | ✅ Locked |
| **C1-5** | `/ebook` hidden from both sitemaps, `noindex` until access protection confirmed | ✅ Locked |

**Reference**: See `exports/PHASE_2_EXECUTION_LOG.md` for details.

---

## Still Pending (Awaiting Confirmation in This File)

The 6 decisions in the table above (D-1, D-2, D-3, D-4, L-2, L-3) remain **PENDING** confirmation. This file serves as the official record once Ash confirms.

---

## Next Steps After Confirmation

1. Upon all 8 decisions confirmed: Update T154 checkbox ✅
2. Trigger Phase 11 implementation authorization
3. Design tokens v2.0.0 locked with confirmed color decisions (Gap 1 implementation begins)
4. Header component built per confirmed color scheme (Gap 2 implementation begins)
5. All 3 implementation gaps proceed to execution

---

**To Ash**: Please fill in the checkboxes and rationale column above, then confirm T154 is complete. This locks the design system for Phase 11 implementation.
