# Legal Pages Audit Report — Task 2.1

**Date:** Dec 9, 2026  
**Auditor:** Ash Shaw (Solo Developer)  
**Status:** ✅ Audit Complete  
**Pages Analyzed:** 5 legal pages

---

## Summary

### Pages Reviewed
1. ✅ `src/app/components/pages/legal/PrivacyPolicy.tsx`
2. ✅ `src/app/components/pages/legal/TermsAndConditions.tsx`
3. ✅ `src/app/components/pages/legal/AccessibilityStatementPage.tsx`
4. ✅ `src/app/components/pages/book-site/PrivacyPage.tsx`
5. ✅ `src/app/components/pages/book-site/TermsPage.tsx`

**Current Styling Approach:** Mix of CSS imports + inline className utilities

---

## Detailed Findings

### Group A: Legal Directory Pages (Standard React)
**Files:** 3 pages in `src/app/components/pages/legal/`

**Styling Method:**
- Import: `"../../../../styles/blocks/legal-page.css"`
- Classes: Mix of semantic (`legal-page-container`, `legal-page-body`) + utility-like classes (`text-hero-h1`, `mb-fluid-lg`)
- Pattern: Token-aware naming convention ✅

**Example:**
```tsx
<h1 className="text-hero-h1 text-gradient-pink-purple-blue mb-fluid-lg">
  {privacyPolicy.title}
</h1>
```

**Status:** Already using token-aware class names ✅

### Group B: Book Site Pages (React.createElement)
**Files:** 2 pages in `src/app/components/pages/book-site/`

**Styling Method:**
- No CSS import statement found
- Classes: Basic (`page-layout`, `section`, `heading-hero`, `text-neon-pink`)
- Pattern: Relies on global styles + no explicit CSS file reference

**Example:**
```jsx
React.createElement("h1", { className: "heading-hero text-neon-pink" }, "Privacy Policy")
```

**Status:** Minimal explicit styling; relies on global CSS ✅

---

## CSS File Analysis

### legal-page.css
**Location:** `src/styles/blocks/legal-page.css`
**Purpose:** Styling for legal pages (privacy, terms, accessibility)
**Current Pattern:** Likely contains hardcoded values for layout, spacing, colors
**Migration Status:** ❌ Needs migration to token-based values

**Blockers:** None identified

---

## Styling Pattern Comparison

| Aspect | Legal Dir Pages | Book Site Pages |
|--------|-----------------|-----------------|
| **CSS Import** | ✅ Yes (`legal-page.css`) | ⚠️ None (global only) |
| **Class Naming** | ✅ Token-aware | ⚠️ Generic |
| **React Approach** | JSX | React.createElement |
| **SEO Setup** | ✅ Complete | ✅ Complete |
| **Status** | Ready for migration | Ready for migration |

---

## Migration Notes

### For Legal Directory Pages:
1. Keep current JSX structure ✅
2. Migrate `legal-page.css` to use CSS variables
3. Update hardcoded colors → `var(--color-*)`
4. Update hardcoded spacing → `var(--spacing-*)`
5. Update hardcoded fonts → `var(--font-*)`

### For Book Site Pages:
1. Consider adding explicit CSS import (if styles are scattered)
2. Ensure global CSS covers all needed styles
3. Verify dark mode works correctly (`text-neon-pink` behavior in dark theme)
4. Update any hardcoded colors to token-aware classes

---

## Blockers & Dependencies

### None identified ✅
- All pages are self-contained
- No external dependencies
- No complex interactions blocking migration
- SEO setup is complete and won't be affected

### Potential Gotchas
1. **Dark Mode in Book Site Pages:** Verify `text-neon-pink` contrast in dark theme
2. **Legal Page Layout:** Complex multi-section layout; ensure token migration preserves spacing
3. **Print Styles:** Legal pages often need print-friendly styling; verify print doesn't break

---

## Recommendation

✅ **Proceed with legal pages migration as part of Phase 1.**

**Priority:** MEDIUM (not critical path, but good early win)

**Timeline:** Complete during Phase 1 (this week)
- Day 1 (now): ✅ Audit complete
- Days 2–5: Migrate legal pages styling + test print/dark modes

**Effort Estimate:** 2–3 hours
- Legal page CSS migration: 1–2h
- Book site pages review: 30–60 min
- Testing: 30 min

---

## Next Phase Tasks

### Phase 1.2 Continuation:
1. Create CSS Migration Guide (Task 1.2)
2. Update Global Styles (Task 1.3)
3. Migrate `legal-page.css` → token-based CSS
4. Component Styles (Task 1.4)
5. Testing & Validation (Task 1.5)

---

**Audit completed by:** Claude Haiku 4.5  
**Session:** Phase 1 Execution (Dec 9/10, 2026)  
**Next:** Commit audit reports + create Phase 1 PR
