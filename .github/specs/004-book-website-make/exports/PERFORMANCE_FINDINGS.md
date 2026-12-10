# Phase C2: Performance Baseline — Findings

**Date**: 2026-12-02  
**Status**: Initial Baseline Complete  
**Date**: 2026-12-02
**Status**: Initial Baseline Complete
---

## Executive Summary

**Bundle is significantly oversized**. Main `index.js` chunk is **622.37 KB** (199.48 KB gzipped) — well above 500 KB recommendation. Primary culprit: **SearchResultsPage at 298 KB** is bundled into main instead of being lazy-loaded.

| Metric | Current | Target | Status |

|--------|---------|--------|--------|
| **Main Bundle** | 622 KB | < 300 KB | 🔴 2.1× over target |

| **Total Gzip** | 199.5 KB | < 100 KB | 🟡 ~2× over target |
| **Page Load** | 1600–2200ms | < 2000ms | 🟡 Borderline |

---

## Bundle Breakdown (Top Contributors)

| Chunk | Size | Gzip | % of Main | Priority |

|-------|------|------|-----------|----------|
| **SearchResultsPage** | 298 KB | 98 KB | 48% | 🔴 P1 |

| **Main (index)** | 622 KB | 199 KB | 100% | 🔴 P1 |
| **StyleGuidePage** | 79 KB | 19 KB | 13% | 🟡 P2 |

| **hooks** | 75 KB | 25 KB | 12% | 🟡 P2 |
| **EbookPage** | 63 KB | 16 KB | 10% | 🟡 P2 |

---

## Page Load Performance

### Desktop

| Route | Total Size | Load Time |
|-------|-----------|-----------|




| `/` (home) | 29.0 MB | 2208 ms |

| `/the-book` | 26.9 MB | 1678 ms |
| `/read-the-draft` | 26.9 MB | 1589 ms |

| `/style-guide` | 26.9 MB | 1733 ms |

### Mobile

| Route | Total Size | Load Time |




|-------|-----------|-----------|

| `/` (home) | 27.0 MB | 1669 ms |
| `/the-book` | 26.9 MB | 1695 ms |

| `/read-the-draft` | 26.9 MB | 1795 ms |
| `/style-guide` | 26.9 MB | 1764 ms |

**Note**: Large total sizes likely due to Figma asset resolution placeholders in dev mode; production build differs.

---

## Critical Issues

### 1. 🔴 SearchResultsPage Not Code-Split (P1)
- **Issue**: 298 KB page component bundled into main instead of lazy-loaded
- **Impact**: Every user downloads 298 KB even if they never search
- **Solution**: Lazy-load with `React.lazy()` + `<Suspense>`
- **Effort**: 1–2 hours
- **Expected Savings**: ~50% reduction in main chunk (298 KB → 0 KB in main)

### 2. 🔴 Large CSS Bundle (136 KB minified)
- **Issue**: All global CSS included in `index-2gXbnLls.css` (136 KB, 23 KB gzip)
- **Impact**: Global styles loaded for every route
- **Solution**:
  - Audit unused Tailwind classes
  - Use CSS modules for page-specific styles
  - Consider critical CSS extraction
- **Effort**: 2–3 hours
- **Expected Savings**: 30–40 KB

### 3. 🟡 Hooks Bundle (75 KB)
- **Issue**: Custom hooks bundled globally instead of tree-shaking
- **Impact**: Even routes that don't need certain hooks download them
- **Solution**: Ensure exports are ESM and that unused hooks are tree-shaken
- **Effort**: 1–2 hours

### 4. 🟡 CSS-in-JS Library Size
- **Issue**: Design tokens + Tailwind generate large CSS baseline
- **Solution**: Profile exact CSS waste; consider purging unused classes
- **Effort**: 1 hour (audit)

---

## Opportunities Summary

| Opportunity | Potential Savings | Effort | Priority |

|-------------|------------------|--------|----------|
| SearchResultsPage lazy load | ~298 KB | 2h | P1 |

| CSS optimization | ~40 KB | 3h | P1 |
| Hooks tree-shaking | ~20 KB | 2h | P2 |

| Image optimization | Unknown | 2h | P2 |
| **Total Potential** | **~360 KB** | **~9h** | — |

**Target**: Bring main bundle from 622 KB → ~260 KB (58% reduction).

---

## Next Steps (Phase C2b)

1. ✅ Establish baseline (complete)
2. ⏳ Implement SearchResultsPage lazy loading
3. ⏳ Audit & purge unused CSS
4. ⏳ Verify tree-shaking on hooks
5. ⏳ Re-run bundle analysis
6. ⏳ Measure improvement vs. baseline

---

## Measurement Tools

- **Bundle Analysis**: `npm run build` (Vite output)
- **Page Load**: Playwright automation (perf.timing)
- **Code Splitting**: Check `dist/assets/` for chunk distribution
