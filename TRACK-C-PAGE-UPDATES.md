# Track C: Page Design & Routing Updates (M2.3)

**Status:** In Progress  
**Timeline:** ~20 hours  
**Goal:** Create missing pages, update design to match live site, fix routing

---

## Page 1: WaitlistPage

**Files:**
- `src/app/components/pages/book-site/WaitlistPage.tsx` ⏳ TO CREATE
- Styling: Create new page-specific CSS file or use global styles

**Live Site Reference:** https://thisonetimeonacid.com/waitlist

**Tasks:**
- [ ] C1.1: Determine if WaitlistPage exists (check src/app/components/pages/book-site/)
- [ ] C1.2: If exists, screenshot live site & local version at 3 breakpoints
- [ ] C1.3: If missing, create WaitlistPage.tsx with live site design
- [ ] C1.4: Create WaitlistPage.css (if needed) using SCSS tokens
- [ ] C1.5: Add routing to WaitlistPage in app.tsx or router
- [ ] C1.6: Test responsive layout (mobile, tablet, desktop)
- [ ] C1.7: Verify SEO metadata (title, description, schema)
- [ ] C1.8: Verify all interactive elements work (forms, buttons, links)

**Current Status:** ⏳ Checking if file exists

---

## Page 2: ReadTheDraftPage

**Files:**
- `src/app/components/pages/book-site/ReadTheDraftPage.tsx` ✅ EXISTS
- `src/pages/ReadTheDraftPage.css` ⏳ MAY NEED UPDATE

**Live Site Reference:** https://thisonetimeonacid.com/read-the-draft

**Tasks:**
- [ ] C2.1: Screenshot live site at 3 breakpoints (desktop, tablet, mobile)
- [ ] C2.2: Screenshot local ReadTheDraftPage at same breakpoints
- [ ] C2.3: Compare visual design (colors, spacing, layout, typography)
- [ ] C2.4: Identify style differences vs live site
- [ ] C2.5: Update ReadTheDraftPage.tsx component if needed
- [ ] C2.6: Update ReadTheDraftPage.css to match live design (use SCSS tokens)
- [ ] C2.7: Ensure all tokens are used (no hardcoded values)
- [ ] C2.8: Test responsive at 375px, 768px, 1440px
- [ ] C2.9: Verify forms/CTAs are functional

**Current Status:** ⏳ Ready for verification

---

## Page 3: NewsletterPage

**Files:**
- `src/app/components/pages/book-site/NewsletterPage.tsx` ✅ EXISTS
- `src/pages/NewsletterPage.css` ⏳ MAY NEED UPDATE

**Live Site Reference:** https://thisonetimeonacid.com/newsletter

**Tasks:**
- [ ] C3.1: Screenshot live site at 3 breakpoints
- [ ] C3.2: Screenshot local NewsletterPage at same breakpoints
- [ ] C3.3: Compare visual design
- [ ] C3.4: Identify style differences
- [ ] C3.5: Update NewsletterPage.tsx if needed
- [ ] C3.6: Update NewsletterPage.css to match live design (use SCSS tokens)
- [ ] C3.7: Ensure all tokens are used (no hardcoded values)
- [ ] C3.8: Test responsive layout
- [ ] C3.9: Verify newsletter signup form works

**Current Status:** ⏳ Ready for verification

---

## Task 4: Routing & Navigation

**Files:**
- `src/app/App.tsx` or main routing file
- Verify routing for `/waitlist`, `/read-the-draft`, `/newsletter`
- Verify `/newsletter/thank-you` route exists and works

**Tasks:**
- [ ] C4.1: Verify `/waitlist` route exists
- [ ] C4.2: Verify `/read-the-draft` route exists
- [ ] C4.3: Verify `/newsletter` route exists
- [ ] C4.4: Verify `/newsletter/thank-you` route redirects/displays correctly
- [ ] C4.5: Test all routes load correct components
- [ ] C4.6: Verify navigation links work between pages
- [ ] C4.7: Check routing in navigation component

**Current Status:** ⏳ Ready for verification

---

## Quality Checklist

- [ ] WaitlistPage created (if missing) or verified
- [ ] ReadTheDraftPage matches live design
- [ ] NewsletterPage matches live design
- [ ] All pages render at 3 breakpoints (mobile, tablet, desktop)
- [ ] All pages use 100% token-based styling (no hardcoded values)
- [ ] All routing works correctly
- [ ] `/newsletter/thank-you` routing verified
- [ ] Form submission works on all pages
- [ ] SEO metadata correct on all pages
- [ ] Build passes: `npm run build` (zero errors)
- [ ] Tests pass: `npm test` (1,169 tests)

---

## Effort Estimate

| Task | Hours | Status |
|------|-------|--------|
| WaitlistPage | 3-4 | ⏳ |
| ReadTheDraftPage | 4-5 | ⏳ |
| NewsletterPage | 4-5 | ⏳ |
| Routing & Navigation | 2-3 | ⏳ |
| **TOTAL** | **~20** | ⏳ |

---

## Next: Integration (M2.4)

After Track A, B, and C complete:
- Merge all three branches into integration branch
- Run full build validation
- Visual regression testing at 3 breakpoints
- Final quality check

---

**Branch:** `feat/phase-2-css-migration`  
**Last Updated:** 2026-12-09 18:35 UTC
