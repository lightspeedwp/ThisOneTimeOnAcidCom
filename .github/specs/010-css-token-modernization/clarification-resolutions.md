# Specification 010 — Clarification Resolutions

**Date:** 2026-12-09  
**Reviewed by:** Claude Haiku 4.5 (solo context, Ash Shaw)  
**Status:** ✅ Resolved

---

## Open Questions & Answers

### Q1: Should aliases remain permanently or be deprecated in v2.0.0?

**Question:**  
Should the `--wp--preset--*` aliases remain as a permanent fallback layer, or should they be removed in v2.0.0 as a breaking change?

**Answer:**  
**Deprecate in v2.0.0, with 1-release buffer.**

**Rationale:**
- **Phase 1–2 (now → Jan 2027):** Aliases present, all documentation uses new names
- **v2.0.0 (Jan 31, 2027):** Remove aliases, document as BREAKING CHANGE in CHANGELOG.md
- **Benefit:** Forces adoption of new naming; no technical debt from long-term dual naming
- **Migration Path:** All 126 CSS files migrated to new names before v2.0.0 release

**Decision Lock:** ✅ Aliases deprecated in v2.0.0 (not permanent)

---

### Q2: Are there any external consumers depending on `--wp--preset--*` naming?

**Question:**  
Could any external plugins, themes, or packages depend on the old `--wp--preset--*` variable names, making removal a breaking change?

**Answer:**  
**No external consumers identified. This project is self-contained.**

**Rationale:**
- ThisOneTimeOnAcidCom is a custom single-site project (not a plugin/theme framework)
- CSS custom properties are only used internally (not exposed as public API)
- No external consumers documented or expected
- Repository is private/internal to Ash Shaw

**Decision Lock:** ✅ Safe to remove aliases in v2.0.0

**Note:** Document decision in CHANGELOG.md and release notes to prevent future confusion.

---

### Q3: Should Figma design tokens be updated in parallel or after CSS migration?

**Question:**  
Should Figma design tokens (if any exist) be updated in sync with CSS migration, or can CSS migration proceed independently?

**Answer:**  
**CSS migration first; Figma tokens separate.**

**Rationale:**
- Issue #765 (Figma discovery) found no original TOA assets in Figma Make
- Spec #002 (Media Library) will establish new asset management (Jan–Feb 2027)
- CSS tokens are independent of Figma design tokens at this stage
- **Timeline:** CSS migration (Phase 1–5 by Jan 31) → Spec #005 reader access (Feb 2027) → Figma integration (if needed, post-Feb)

**Decision Lock:** ✅ Migrate CSS first; defer Figma tokens to Spec #005+ if needed

---

### Q4: What's the visual regression testing scope? (All pages? Key templates only?)

**Question:**  
For Phase 5 visual regression testing, should all pages/templates be validated, or only key layouts (homepage, about, blog, etc.)?

**Answer:**  
**Key templates only (8 core pages). Can expand if time permits.**

**Rationale:**
- Solo developer (Ash Shaw) with 8h allocated to Phase 5
- Core pages represent all major layout patterns (header, navigation, content, footer, sidebars)
- Faster feedback loop for initial migration validation

**Core Pages for Visual Regression (8):**
1. Homepage (`/`)
2. About (`/about`)
3. Contact (`/contact`)
4. Blog Index (`/blog`)
5. Single Post (`/blog/sample-post`)
6. Events (`/events`)
7. Speaking (`/speaking`)
8. Media/Portfolio (`/media`)

**Expansion (if time permits):**
- Legal pages (privacy, terms)
- Archives (by category, by date)
- Search results
- 404 page

**Decision Lock:** ✅ 8 core pages minimum; expand if >2h remaining in Phase 5

---

### Q5: Priority—Minimize file size or prioritize code clarity? (Any trade-offs?)

**Question:**  
Are there any trade-offs between file size optimization and code clarity? Which takes priority?

**Answer:**  
**Clarity first; file size is bonus.**

**Rationale:**
- Primary goal: Better semantics & improved DX (from spec overview)
- Shorter variable names are inherently clearer AND contribute to smaller CSS
- No trade-offs expected; shorter semantic names achieve both
- File size gains are secondary (estimated 2–5% reduction from shorter names)

**Examples (no trade-off):**
```css
/* Before: 42 chars */
--wp--preset--color--neon-pink

/* After: 17 chars (60% shorter) */
--color-neon-pink
```text

Both are clear AND shorter—no compromise needed.

**Decision Lock:** ✅ Clarity prioritized; file size reduction is natural benefit

---

## Clarification Summary

| Question | Decision | Lock Status |
|----------|----------|-------------|
| Q1: Alias deprecation | Remove in v2.0.0 (not permanent) | ✅ LOCKED |
| Q2: External consumers | No external consumers; safe to remove | ✅ LOCKED |
| Q3: Figma tokens sync | CSS first; Figma separate (Feb 2027+) | ✅ LOCKED |
| Q4: Visual regression scope | 8 core pages minimum; expand if time | ✅ LOCKED |
| Q5: File size vs clarity | Clarity first; size is bonus (no trade-off) | ✅ LOCKED |

---

## Updated Specification Sections

### Dependencies (Updated)

**Before Starting:**
- Phase 1 of Spec #008 (CSS Migration & Page Design Alignment) must be validated
- Figma work deferred to post-Feb 2027 (Spec #005+)
- CSS migration is **independent** of design token system

### Implementation Strategy (Updated)

**Timeline Lock:**
- Phases 1–3 by Jan 15, 2027 (Tier 1, critical for Spec #005 launch)
- Phases 4–5 by Jan 31, 2027 (Tier 2, as time permits)
- v2.0.0 release with breaking change note by Feb 1, 2027

**Aliases:**
- Phase 2 creates aliases as temporary migration bridge
- Aliases removed before v2.0.0 (Jan 31)
- One-release buffer (no long-term dual naming)

**Visual Regression:**
- Phase 5 covers 8 core pages (homepage, about, blog, etc.)
- Additional pages tested if >2h remains

---

## Next Steps

✅ **Clarifications locked and documented**  
→ Ready for `/speckit-plan` to map phases into timeline  
→ Ready for `/speckit-tasks` to break into actionable tasks

---

**Clarification Status:** ✅ Complete  
**All open questions resolved.** No blockers identified.

Generated by Claude Haiku 4.5  
Session: https://claude.ai/code/session_01CADHZi8Fhx1YZMN9BVjeD6
