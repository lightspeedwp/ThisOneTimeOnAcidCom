# Track A: CSS Token Compliance Migration Plan

**Status:** In Progress  
**Total Hardcoded Values:** 142 across 6 CSS files  
**Priority Order:** WaitlistThankYouPage → EbookPage → ReadTheDraftThankYouPage → NewsletterThankYouPage → ReadTheDraftPage → NewsletterPage

---

## Token Mapping Reference

### Spacing Tokens (from `_spacing.scss`)
```
0.25rem (4px)   → $spacing-1
0.5rem  (8px)   → $spacing-2
0.75rem (12px)  → $spacing-3
1rem    (16px)  → $spacing-4 / $spacing-md
1.5rem  (24px)  → $spacing-6 / $spacing-lg
2rem    (32px)  → $spacing-8 / $spacing-xl
2.5rem  (40px)  → $spacing-50
3rem    (48px)  → $spacing-60
4rem    (64px)  → $spacing-70
5rem    (80px)  → $spacing-80
```

### Font Size Tokens (from `_typography.scss`)
```
12px (0.75rem) → $font-ui-size-12
14px (0.875rem) → $font-ui-size-14 / $font-body-size-14
16px (1rem) → $font-body-size-16 / $font-ui-size-16
18px (1.125rem) → $font-body-size-18
24px (1.5rem) → $font-heading-size-24
32px (2rem) → $font-heading-size-32
```

### Line Height Tokens
```
1.2 → $line-height-tight
1.5 → $line-height-normal
1.6 → $line-height-relaxed (or 1.75)
```

---

## File Migration Priority

### 1️⃣ WaitlistThankYouPage.css (38 hardcoded values)
**Status:** ⏳ Ready  
**Hardcoded Values:**
- `2rem` (8 occurrences) → `$spacing-8`
- `1rem` (4 occurrences) → `$spacing-4`
- `1.5rem` (4 occurrences) → `$spacing-6`
- `4rem` (1 occurrence) → `$spacing-70`
- `80px`, `60px` → spacing tokens or CSS variables
- Font sizes: `4rem`, `2rem`, `1.3rem`, `1.1rem`, `1rem`, `0.75rem`, `0.95rem`
- Border radius: `8px`, `4px`, `50%` → check token availability

**Next Step:** Begin conversion

---

### 2️⃣ EbookPage.css (33 hardcoded values)
**Status:** Queued after WaitlistThankYouPage  
**Estimated Time:** 4-5 hours

---

### 3️⃣ ReadTheDraftThankYouPage.css (25 hardcoded values)
**Status:** Queued  
**Estimated Time:** 3-4 hours

---

### 4️⃣ NewsletterThankYouPage.css (25 hardcoded values)
**Status:** Queued  
**Estimated Time:** 3-4 hours

---

### 5️⃣ ReadTheDraftPage.css (16 hardcoded values)
**Status:** Queued  
**Estimated Time:** 2-3 hours

---

### 6️⃣ NewsletterPage.css (5 hardcoded values)
**Status:** Queued last (smallest)  
**Estimated Time:** 1 hour

---

## Conversion Strategy

### Step 1: Identify All Hardcoded Values
```bash
grep -E "[0-9]+(px|rem|%|vh|vw)" src/pages/WaitlistThankYouPage.css | grep -v "var("
```

### Step 2: Map to Tokens
Use mapping reference above to create replacements

### Step 3: Convert CSS to SCSS (Optional)
- Change file extension: `.css` → `.scss`
- Use `$variable` syntax instead of `var(--variable)`
- Or keep as CSS and use `var(--variable)` with SCSS variables exported to CSS

### Step 4: Verify Build
```bash
npm run build  # Zero errors expected
npm test       # 1,169 tests should pass
```

### Step 5: Visual Regression Test
- Take screenshot at 3 breakpoints
- Compare against Phase 1 baseline
- Verify no visual regressions

---

## Quality Gates

- [ ] Zero hardcoded spacing values (all using `$spacing-*`)
- [ ] Zero hardcoded font-size values (all using `$font-*`)
- [ ] Build passes: `npm run build` < 3s
- [ ] Tests pass: `npm test` 1,169/1,169
- [ ] Visual parity maintained across 3 breakpoints
- [ ] No CSS compilation errors

---

## Effort Estimate

| File | Lines | Hardcoded | Hours | Status |
|------|-------|-----------|-------|--------|
| WaitlistThankYouPage.css | 176 | 38 | 4 | ⏳ |
| EbookPage.css | ~280 | 33 | 4 | ⏳ |
| ReadTheDraftThankYouPage.css | ~200 | 25 | 3 | ⏳ |
| NewsletterThankYouPage.css | ~190 | 25 | 3 | ⏳ |
| ReadTheDraftPage.css | ~200 | 16 | 2 | ⏳ |
| NewsletterPage.css | ~150 | 5 | 1 | ⏳ |
| **TOTAL** | ~1,196 | **142** | **17** | ⏳ |

**Buffer:** +3 hours for verification, regression testing, and build fixes  
**Track A Total:** ~20 hours ✅

---

## Status Updates

**Last Updated:** 2026-12-09 18:25 UTC  
**Migration Progress:** 0/6 files complete  
**Overall Progress:** ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 0%

---

**Branch:** `feat/phase-2-css-migration`  
**Next:** Start converting WaitlistThankYouPage.css
