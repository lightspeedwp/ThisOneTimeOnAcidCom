# Track B: New Pages Design Verification (M2.2)

**Status:** In Progress  
**Timeline:** ~10 hours  
**Goal:** Verify `/terms` and `/privacy` pages match live site design

---

## Page 1: TermsPage

**Files:**
- `src/app/components/pages/book-site/TermsPage.tsx` ✅ EXISTS
- Styling: Uses utility classes from global SCSS system

**Live Site Reference:** https://thisonetimeonacid.com/terms

**Tasks:**
- [ ] B1.1: Screenshot live site at 3 breakpoints (desktop 1440px, tablet 768px, mobile 375px)
- [ ] B1.2: Screenshot local TermsPage at same 3 breakpoints
- [ ] B1.3: Compare visual design (colors, spacing, typography, layout)
- [ ] B1.4: Identify any style differences
- [ ] B1.5: Update TermsPage styling if needed (use SCSS tokens)
- [ ] B1.6: Verify all utility classes use tokens (no hardcoded values)
- [ ] B1.7: Responsive test - ensure mobile/tablet/desktop render correctly

**Current Status:** ⏳ Ready for verification

---

## Page 2: PrivacyPage

**Files:**
- `src/app/components/pages/book-site/PrivacyPage.tsx` ✅ EXISTS
- Styling: Uses utility classes from global SCSS system

**Live Site Reference:** https://thisonetimeonacid.com/privacy

**Tasks:**
- [ ] B2.1: Screenshot live site at 3 breakpoints
- [ ] B2.2: Screenshot local PrivacyPage at same 3 breakpoints
- [ ] B2.3: Compare visual design
- [ ] B2.4: Identify any style differences
- [ ] B2.5: Update PrivacyPage styling if needed (use SCSS tokens)
- [ ] B2.6: Verify all utility classes use tokens (no hardcoded values)
- [ ] B2.7: Responsive test - ensure mobile/tablet/desktop render correctly

**Current Status:** ⏳ Ready for verification

---

## Quality Checklist

- [ ] Both pages render correctly at mobile (375px)
- [ ] Both pages render correctly at tablet (768px)
- [ ] Both pages render correctly at desktop (1440px)
- [ ] Zero hardcoded color values (all using CSS/SCSS tokens)
- [ ] Zero hardcoded spacing values (all using CSS/SCSS tokens)
- [ ] Typography matches live site
- [ ] Layout/grid matches live site
- [ ] All interactive elements work (buttons, links, forms)
- [ ] SEO metadata correct (title, description, schema)
- [ ] Build passes: `npm run build` (zero errors)
- [ ] Tests pass: `npm test` (1,169 tests)

---

## Effort Estimate

| Page | Tasks | Hours | Status |
|------|-------|-------|--------|
| TermsPage | 7 | 4-5 | ⏳ |
| PrivacyPage | 7 | 4-5 | ⏳ |
| **TOTAL** | **14** | **9-10** | ⏳ |

---

## Next: Track C (Page Updates)

See TRACK-C-PAGE-UPDATES.md for `/read-the-draft`, `/waitlist`, `/newsletter` work.

---

**Branch:** `feat/phase-2-css-migration`  
**Last Updated:** 2026-12-09 18:35 UTC
