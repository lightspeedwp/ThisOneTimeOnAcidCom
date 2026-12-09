# Specification 008: Recommendations Summary

**Date:** 2026-12-09  
**Prepared by:** Claude Haiku 4.5  
**For:** Ash Shaw (product/design decision)  
**Status:** 🟡 Awaiting Approval on Scope

---

## Executive Summary

Spec 008 (CSS Migration & Page Design Alignment - Phase 2) requires a **significant scope revision** based on codebase analysis. The original "5-page" assumption was too narrow for this content-heavy site (80+ pages). Three options are presented below for your decision.

---

## Key Findings

### ✅ Confirmed (Low Risk)
- **CSS Architecture:** SCSS + CSS variables (perfect for token migration)
- **Theme Support:** Already implemented (HTML `data-theme` attribute)
- **Legal Pages:** Already exist (PrivacyPage.tsx, TermsPage.tsx, etc.) — no creation needed
- **Build Tools:** Existing tooling supports all requirements (Vite, PostCSS, Vitest, Playwright)
- **Testing:** 1169 tests already in place; Lighthouse CI ready
- **WCAG Compliance:** AA mandatory, AAA aspirational (industry standard)

### 🚨 Scope Gap (High Impact)
- **Original Scope:** 5 pages (homepage, about, contact, portfolio, services)
- **Actual Pages:** 80+ pages in codebase
- **Recommended Tier 1:** 15 primary pages (homepage, about, contact, legal, journal, events, etc.)
- **Optional Tier 2:** 25+ secondary pages (blog, portfolio, podcasts, videos, etc.)

---

## Three Options for Phase 2

### Option A: Tier 1 Only (RECOMMENDED) ⭐

**Scope:** 15 primary pages (home, about, contact, 5 legal, journal, events, etc.)

**Effort:** 110–125 hours  
**Timeline:** 4–5 weeks (Dec 10, 2026 – Jan 15, 2027)  
**Cost:** Fits within Q1 2027 roadmap

**Workstreams:**
- M2.1: CSS Migration Audit (20–25h) → Establish token patterns
- M2.2: Legal Pages Migration (12–15h) → Update 5 existing legal pages (not create)
- M2.3: Tier 1 Page Updates (40–50h) → 15 primary pages with new CSS
- M2.4: Integration & QA (8–10h) → Cross-page consistency, theme testing, performance audit

**Risk:** Low (focused scope, proven architecture)  
**Parallelization:** Yes (M2.1 & M2.2 in parallel; M2.3 by page group)  
**Release Readiness:** Complete for Feb 1, 2027 (Spec 005 Reader Access launch)

**Recommendation:** ✅ **START HERE** — This is a confident, achievable scope that modernizes the entire primary user journey without overcommitting.

---

### Option B: Tier 1 + Tier 2 (Full Site)

**Scope:** 40+ pages (Tier 1 + all blog, portfolio, podcast, video, event archive pages)

**Effort:** 135–155 hours  
**Timeline:** 6–7 weeks (Dec 10, 2026 – Feb 1, 2027)  
**Cost:** Extends Q1; competes with Spec 005 (Reader Access)

**Workstreams:**
- M2.1: CSS Migration Audit (20–25h) → Same as Option A
- M2.2: Legal Pages Migration (12–15h) → Same as Option A
- M2.3: Full Site Updates (60–80h) → Tier 1 + Tier 2 pages (longer, parallelized by content type)
- M2.4: Integration & QA (10–15h) → Comprehensive cross-site validation

**Risk:** Medium (scope compression, timeline pressure)  
**Parallelization:** Yes (but heavier coordination needed)  
**Release Readiness:** Complete CSS migration across entire site by Feb 1

**When to Choose:** Only if brand consistency across ALL pages is a business requirement before Feb launch.

---

### Option C: Phased Approach (Staged)

**Phase 2a (Dec 10 – Jan 15):** Tier 1 only (Option A)  
**Phase 2b (Jan 16 – Feb 15):** Tier 2 secondary pages (parallel with Spec 005 Reader Access)

**Effort:** 110–125h (Phase 2a) + 25–30h (Phase 2b)  
**Timeline:** 7–8 weeks total (split across two phases)  
**Cost:** Spreads effort; allows prioritization

**Benefit:** De-risks Phase 2a; allows Tier 2 decision based on Phase 2a success  
**When to Choose:** If you want to validate token migration patterns on Tier 1 before committing to Tier 2.

---

## Clarification Resolutions (All 12 Answered)

### Critical Questions (Resolved)

| # | Question | Resolution | Status |
|---|----------|-----------|--------|
| **Q1** | Legal content source & timeline? | Pages already exist; M2.2 = UPDATE not CREATE | ✅ |
| **Q2** | CSS tooling (PostCSS/Tailwind/Emotion)? | SCSS + CSS variables (confirmed in codebase) | ✅ |
| **Q3** | "5 pages" scope accurate? | No; 80+ pages exist; Tier 1 = 15 primary pages | ✅ |

### High-Priority Questions (Resolved)

| # | Question | Resolution | Status |
|---|----------|-----------|--------|
| **Q4** | WCAG AA vs AAA? | AA mandatory; AAA aspirational | ✅ |
| **Q6** | Theme support mandatory? | Yes; already implemented (data-theme attribute) | ✅ |
| **Q7** | Component library scope? | MUI overrides in scope (~4–5h of M2.1) | ✅ |

### Low-Priority Questions (Resolved)

| # | Question | Resolution | Status |
|---|----------|-----------|--------|
| **Q5** | Performance baseline? | Current metrics baseline; <10% regression acceptable | ✅ |
| **Q8** | Responsive breakpoints? | 320px, 768px, 1024px, 1366px (+ print styles) | ✅ |
| **Q9** | Merge strategy? | Single PR per workstream (M2.1 → M2.2 → M2.3 → M2.4) | ✅ |
| **Q10** | Figma sync? | Out-of-scope Phase 2; Phase 3+ work | ✅ |
| **Q11** | Testing coverage? | Existing 1169 tests + Lighthouse CI checks | ✅ |
| **Q12** | Error pages? | Include 404/500 as part of Tier 1 | ✅ |

---

## Decisions Needed from Ash

### Decision 1: Approve Scope (Immediate)

**Question:** Proceed with Option A (Tier 1 only), B (Tier 1+2), or C (Phased)?

**Recommendation:** **Option A (Tier 1)** — confident scope, fits Q1 roadmap, proven architecture.

**Approval Impact:**
- ✅ Option A approved → Proceed to planning immediately
- ✅ Option B approved → Extend timeline; check Spec 005 schedule
- ✅ Option C approved → Run Phase 2a first; Phase 2b decision in Jan

---

### Decision 2: Confirm M2.2 Scope Change

**Question:** Legal pages M2.2 = UPDATE existing pages (not create new)?

**Current Finding:**
- ✅ PrivacyPage.tsx exists (book-site)
- ✅ TermsPage.tsx exists (book-site)
- ✅ PrivacyPolicy.tsx exists (legal)
- ✅ TermsAndConditions.tsx exists (legal)
- ✅ AccessibilityStatementPage.tsx exists (legal)

**Recommendation:** **Yes, update existing** — reduces M2.2 risk and uses live content.

---

### Decision 3: Confirm Timeline

**Question:** Accept 4–5 week timeline (Dec 10 – Jan 15) for Tier 1?

**Current Roadmap Impact:**
- Spec 002 (Media Library evaluation): Jan 13–27 (overlaps M2.3)
- Spec 005 (Reader Access): Planning Feb 1–28
- Phase 2 Tier 1 completion: Jan 15

**Recommendation:** **Yes, 4–5 weeks is achievable** — M2.1 & M2.2 in parallel; M2.3 staged by page group; no blocking dependencies.

---

## Next Steps (Post-Approval)

**When you approve scope (A, B, or C):**

1. ✅ I'll run `/speckit-plan` to create detailed implementation plan
   - File lists per workstream
   - Task breakdown with effort verification
   - Parallelization strategy
   - Milestone schedule

2. ✅ Share plan with team for feasibility review

3. ✅ Run `/speckit-tasks` to decompose into actionable GitHub issues

4. ✅ Begin M2.1 (CSS Migration Audit) on schedule

---

## Recommendation Summary

| Aspect | Recommendation | Confidence |
|--------|---|---|
| **Proceed with Spec 008?** | ✅ Yes | 95% |
| **Scope (A/B/C)?** | ✅ Option A (Tier 1) | 90% |
| **Timeline (4–5 weeks)?** | ✅ Yes | 85% |
| **CSS Architecture ready?** | ✅ Yes (SCSS + tokens confirmed) | 100% |
| **Legal pages UPDATE vs. CREATE?** | ✅ UPDATE existing | 100% |
| **Can start Dec 10?** | ✅ Yes (pending your scope approval) | 95% |

---

## Questions or Concerns?

If you need clarification on any finding, decision, or recommendation, the detailed analysis is in:
- `clarification-questions.md` — All 12 questions
- `clarification-resolutions.md` — All 12 answers + rationale

---

**Prepared by:** Claude Haiku 4.5  
**Branch:** `feat/spec-008-css-migration-phase2`  
**Status:** 🟡 Awaiting Your Scope Approval (D1–D3)

**Ready to proceed?** Reply with:
- ✅ **Option A** (Tier 1 only)
- ✅ **Option B** (Tier 1+2)
- ✅ **Option C** (Phased: 2a then 2b)

