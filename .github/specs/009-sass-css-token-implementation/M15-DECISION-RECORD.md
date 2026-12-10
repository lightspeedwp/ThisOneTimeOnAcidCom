# Specification 009 — M1.5 Decision Record

**Date:** 2026-12-04  
**Decision Maker:** Ashley Shaw (lightspeedwp)  
**Context:** Phase 2 findings review before M1.5 hardening  
**Status:** ✅ **LOCKED** (approved for M1.5 implementation)

---

## Decisions Made

### Decision 1: Rule Strictness

**Question:** For M1.5 hardened rules, should violations be errors (block commits) or warnings (allow bypass)?

**Decision:** ✅ **All errors (match Phase 1)**

**Rationale:**
- Consistency with Phase 1 enforcement model
- Pre-commit hook blocks all violations, maintains code quality
- Developers can still bypass with `git commit --no-verify` for emergencies
- Clear enforcement signal: "tokens are non-negotiable"
- Prevents backslide into old patterns

**Implementation:**
- New shadow, border, z-index, transition rules → `severity: 'error'`
- Same as Phase 1 color/spacing/font-size rules
- Pre-commit hook configuration unchanged

**Timeline Impact:** None (simpler config)

---

### Decision 2: CSS File Inclusion

**Question:** For M1.5 audit scope, should we include CSS files or keep them deferred to Phase 3?

**Decision:** ✅ **Include CSS files (find violations now)**

**Rationale:**
- Get realistic baseline of actual violations (not just SCSS)
- Phase 1 intentionally excluded CSS; now we know why—they need refactoring
- Pre-commit hook behavior UNCHANGED (still excludes CSS)
  - Developers not blocked when editing CSS files
  - Phase 1 enforcement policy remains stable
- Phase 3 has realistic priority queue with actual violation counts
- Component CSS violations found upfront, not discovered mid-Phase-3

**Implementation:**
- M1.5 audit: scan all 157 CSS/SCSS files (full mode)
- Pre-commit hook: continues to exclude CSS files (no change to Phase 1)
- Phase 3: will refactor CSS violations found by M1.5 audit
- Benefit: Developers can refactor CSS without fear of breaking Phase 1 enforcement

**Timeline Impact:** Adds 1-2 hours to M1.5 audit (acceptable)

---

### Decision 3: Phase 3 Volume & Timeline

**Question:** What's your comfort level with 100-300+ violations flowing into Phase 3?

**Decision:** ✅ **Comfortable (we have buffer time)**

**Rationale:**
- Phase 3 runs Dec 7-10 (8 business days available)
- Average: 10-20 violations per day is manageable
- Expected 100-300+ violations spread across 3 priority levels:
  - P1 (critical): 50-100 violations (3-4 days)
  - P2 (high): 200-300 violations (4-5 days)
  - P3 (fine-tuning): 50-100 violations (1-2 days)
- Realistic and achievable

**Contingency Plan:**
- If violations exceed 400, escalate to Phase 2b (new decision point)
- If Phase 3 slips, Phase 4 (CI/CD) absorbs delay (no hard dependency)

**Timeline Impact:** No change—Phase 3 timeline already accounts for this volume

---

### Decision 4: False Positive Risk Management

**Question:** Should we add extra validation to handle vendor prefixes, CSS modules, and dynamic styles?

**Decision:** ✅ **Yes, add guards upfront**

**Rationale:**
- Vendor prefixes (`-webkit-box-shadow`, `-moz-box-shadow`) are common
- Skipping them prevents false positives from blocking legitimate code
- CSS modules use dynamic classnames; need to handle edge cases
- Upfront validation saves time fixing false positives in Phase 3
- Better developer experience (fewer "why is this flagged?" questions)

**Implementation:**

#### Vendor Prefix Handling
```javascript
// Skip vendor-prefixed properties
function isVendorPrefixed(prop) {
  return prop.startsWith('-webkit-') || 
         prop.startsWith('-moz-') || 
         prop.startsWith('-ms-') ||
         prop.startsWith('-o-');
}

// In rules, skip vendor prefixes
if (isVendorPrefixed(decl.prop)) return; // Don't check
```text

#### CSS Modules & Dynamic Styles
```javascript
// Skip CSS modules (they have different scoping rules)
if (fileIsCSSModule(source)) {
  // Log but don't fail—CSS modules handled in Phase 3
}

// Skip dynamic/generated styles
// (e.g., styles from CSS-in-JS frameworks)
if (valueContainsInterpolation(value)) {
  // Allow ${var}, calc(), etc.
}
```text

#### Test Coverage
- Unit tests for vendor prefix skipping
- Integration tests on real component CSS files
- Edge case tests: calc(), var(), CSS functions

**Timeline Impact:** +2-3 hours development (+4-6 hours total with testing)

---

## Decision Summary Table

| Decision | Option Chosen | Complexity | Impact | Risk Level |
|----------|---------------|-----------|--------|-----------|
| Rule Strictness | All errors | Low | High (strict enforcement) | Low |
| CSS Inclusion | Include (audit only) | Medium | High (realistic scope) | Low |
| Phase 3 Volume | Comfortable | Low | None (expected scope) | Low |
| False Positives | Guards upfront | Medium | High (better UX) | Low |

**Overall Complexity:** Medium  
**Overall Risk:** Low  
**Timeline Impact:** +2-3 hours development

---

## M1.5 Implementation Plan (Updated)

**Based on these decisions:**

### Rules to Build (7 total)

#### Existing (Phase 1 — 3 rules)
1. ✅ Color tokens: `$color-*` → **ERROR**
2. ✅ Spacing tokens: `$spacing-*` → **ERROR**
3. ✅ Font size tokens: `$font-size-*` → **ERROR**

#### New (M1.5 — 4 rules)
4. 🆕 Shadow tokens: `$shadow-*` → **ERROR**
   - Detect: box-shadow, text-shadow
   - Skip: vendor prefixes (`-webkit-box-shadow`)
   - Expected violations: 20-50

5. 🆕 Border tokens: `$border-*` → **ERROR**
   - Detect: border-radius, border-width, border-style
   - Skip: CSS modules, dynamic calc()
   - Expected violations: 30-60

6. 🆕 Z-index tokens: `$z-index-*` → **ERROR**
   - Detect: z-index numeric values
   - Allow: auto, inherit, unset
   - Expected violations: 10-20

7. 🆕 Transition tokens: `$transition-*` → **ERROR**
   - Detect: transition duration/easing
   - Skip: vendor prefixes, CSS functions
   - Expected violations: 20-40

### Audit Scope (Updated)
- ✅ Scan 157 CSS/SCSS files (all source files)
- ✅ Pre-commit hook: unchanged (still excludes CSS)
- ✅ Phase 3: will refactor CSS violations

### Testing & Validation
- ✅ Unit tests for all 7 rules
- ✅ Vendor prefix skipping tests
- ✅ CSS module edge cases
- ✅ Full audit run with new rules
- ✅ No false positives in test suite

### Deliverables (Updated)
1. Enhanced `scripts/stylelint-token-rules.js` (7 rules, guards for false positives)
2. Full audit report with new violation baseline (expected 100-300+)
3. Updated priority queue with P1/P2/P3 breakdown
4. Test coverage suite (unit + integration)
5. M1.5 completion report with actual violation counts

---

## Sign-Off

**Approved by:** Ashley Shaw  
**Date:** 2026-12-04  
**Authority:** Specification Owner  

**Decision Status:** ✅ **LOCKED** (no changes without escalation)

---

## Related Documents

- Phase 2 Findings: `.github/specs/009-sass-css-token-implementation/PHASE-2-FINDINGS.md`
- Implementation Plan: `.github/specs/009-sass-css-token-implementation/plan.md`
- Phase 1 Guide: `.github/specs/009-sass-css-token-implementation/IMPLEMENTATION_GUIDE_PHASE-1-ENFORCEMENT.md`

---

**Next Step:** Begin M1.5 implementation with these decisions locked in.
