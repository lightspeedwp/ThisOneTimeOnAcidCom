# Specification 009: Owner Decisions & Approvals

**Status:** ✅ **ALL DECISIONS APPROVED**  
**Approved By:** @ashley  
**Approval Date:** 2026-12-04  
**Effective Date:** Jan 13, 2027 (Spec 009 kickoff)

---

## ✅ Approved Owner Decisions

### Decision D1: Deprecated Token Handling ✅

**Decision:** **OPTION A — Keep + Mark**

**Rationale:**
- Backward compatible during transition
- Developers can migrate at their pace
- Graceful deprecation path
- Can remove in v3.0 (clean break)
- No disruption to current work

**Implementation:**
```scss
// _tokens.scss

// ACTIVE TOKENS
$color-primary: #2d1b69;

// DEPRECATED TOKENS (removed in v3.0.0)
// @deprecated Use $color-primary instead (available until 2027-06-30)
$color-primary-old: #2d1b69; // Migration guide in TOKENS.md

// Migration: $color-primary-old → $color-primary (before 2027-06-30)
```text

**Timeline:** Deprecation policy takes effect Phase 1 (Week 1)

**Documentation:** TOKENS.md will include migration guide for each deprecated token

**Next Review:** v3.0.0 planning (remove deprecated tokens)

---

### Decision D2: Pre-commit Hook Severity ✅

**Decision:** **OPTION A — Block (Strict Enforcement)**

**Rationale:**
- Prevents 897 violations from getting worse
- Stops non-compliant code at source (pre-commit)
- Saves CI re-run credits (CI catch too late)
- Developer can use `--no-verify` for true emergencies (documented)
- Industry best practice for linting enforcement
- Fast feedback loop (local vs. CI wait)

**Implementation:**
```bash
#!/bin/bash
# .git/hooks/pre-commit

echo "🔍 Checking CSS token compliance..."
npm run lint:styles:strict -- --allow-empty-input

LINT_STATUS=$?

if [ $LINT_STATUS -ne 0 ]; then
  echo ""
  echo "❌ CSS linting failed. Violations found:"
  echo ""
  echo "   Run: npm run lint:styles:fix (auto-fixes most issues)"
  echo "   Or: npm run lint:styles (see detailed report)"
  echo ""
  echo "   To bypass (not recommended):"
  echo "   git commit --no-verify"
  echo ""
  exit 1
fi

echo "✅ CSS tokens compliant. Commit allowed."
exit 0
```text

**Bypass Policy:**
- `git commit --no-verify` allowed for emergencies only
- Bypass logged in git history (audit trail)
- Must include rationale in commit message
- Not recommended (pre-commit catch prevents CI delays)

**Timeline:** Pre-commit hook installed Phase 1 (Week 1)

**Monitoring:** Track `--no-verify` usage; investigate pattern if >2% of commits

---

### Decision D3: Third-Party CSS Audit Scope ✅

**Decision:** **OPTION C — Exclude Vendor Code (Focused Scope)**

**Rationale:**
- 897 violations are in OUR codebase (we own these)
- Vendor code (node_modules) is not our responsibility
- Linting config naturally ignores vendor (best practice)
- Cleaner metrics and reporting (only what we control)
- Maintenance burden reduced (no vendor code to fix)
- CI check focuses on codebase compliance (not dependencies)

**Implementation:**
```json
// .stylelintrc.json
{
  "extends": "stylelint-config-standard-scss",
  "ignoreFiles": ["node_modules/**", "dist/**", "public/**"],
  "rules": { /* ... */ }
}
```text

**Audit Scope (897 violations):**
- ✅ `src/styles/` (global styles)
- ✅ `src/components/` (component CSS)
- ✅ Tailwind overrides
- ❌ `node_modules/` (excluded)
- ❌ `dist/` (excluded, build output)
- ❌ `public/` (excluded, static assets)

**Timeline:** Audit scope finalized Phase 2 (Week 2)

**Automation:** `scripts/token-audit.js` will respect .stylelintignore patterns

---

### Decision D4: Spec 008/009 Timeline ✅

**Decision:** **OPTION B — Parallel Execution (Weeks 2–6) with Sync Points**

**Rationale:**
- Saves 2–4 weeks vs. sequential approach
- Spec 008 creates structure (Weeks 1–2); Spec 009 begins Week 2
- Both teams coordinate via shared token definitions
- Both can merge to main by end of Week 6
- Weekly sync points keep teams aligned
- Manageable coordination overhead (1 hr/week)
- Faster time-to-market (token enforcement live sooner)

**Timeline:**

```text
Week 1–2: Setup Phase (Parallel)
├─ Spec 008: Create SCSS structure + compile _tokens.scss
└─ Spec 009: Finalize token naming + build audit script

Week 2–3: Sync Point 1 (Alignment)
├─ Both teams align on token naming conventions
├─ Confirm _tokens.scss is complete and compiles
└─ No conflicts between specs

Week 3–4: Refactoring Phase (Parallel)
├─ Spec 008: Final token compilation + build integration
└─ Spec 009: P1 stylesheet refactoring (200+ violations)

Week 4–5: Sync Point 2 (Integration)
├─ Spec 008: SCSS build working, linting rules active
├─ Spec 009: P2 refactoring (600+ violations)
└─ Coordinate pre-commit hook + CI/CD integration

Week 5–6: Final Push (Parallel)
├─ Spec 008: Final testing + ready to merge
├─ Spec 009: Edge cases + documentation
├─ Sync Point 3: Integration testing
└─ Both merge to main by end of Week 6
```text

**Sync Points (Weekly 1-hour meetings):**

| Week | Agenda | Attendees |
|------|--------|-----------|
| Week 2 | Confirm token naming alignment | Spec 008 Lead + Spec 009 Lead |
| Week 4 | Integration checkpoint (build + linting) | Both teams |
| Week 6 | Final merge coordination | Both teams + Ashley |

**Handoff:**
- Spec 008 → Spec 009: `_tokens.scss` with 116 tokens, compiling
- Spec 009 → Spec 008: Pre-commit hook config, stylelint rules
- Shared: Token definitions stay in sync (single source of truth)

**Risk Mitigation:**
- Weekly sync prevents divergence
- Token definitions reviewed jointly
- Build validation at each sync point
- Rollback plan if conflicts arise (not expected)

**Timeline:** Parallel execution Jan 13 – Feb 24, 2027

**Deliverables:**
- Both Spec 008 & Spec 009 merged to main by Feb 24
- Release v2.1.0 (end of February)

---

## 📋 Decision Approval Summary

| ID | Decision | Option | Owner | Status | Date |
|----|----------|--------|-------|--------|------|
| **D1** | Deprecated Token Handling | A: Keep + Mark | Ashley | ✅ Approved | 2026-12-04 |
| **D2** | Pre-commit Hook Severity | A: Block | Ashley | ✅ Approved | 2026-12-04 |
| **D3** | Third-Party CSS Scope | C: Exclude Vendor | Ashley | ✅ Approved | 2026-12-04 |
| **D4** | Spec 008/009 Timeline | B: Parallel | Ashley | ✅ Approved | 2026-12-04 |

---

## 🎯 Impact Summary

| Decision | Impact | Timeline | Team |
|----------|--------|----------|------|
| **D1: Keep + Mark** | ✅ No disruption<br>✅ Gradual migration | Phase 1–3 | Spec 009 |
| **D2: Block** | ✅ Stronger enforcement<br>✅ Better quality gate | Phase 1 (setup) | Dev team |
| **D3: Exclude Vendor** | ✅ Cleaner metrics<br>✅ Less maintenance | Phase 2 (audit) | Spec 009 |
| **D4: Parallel** | ✅ Saves 2–4 weeks<br>✅ Faster delivery | Jan 13 – Feb 24 | Both specs |

---

## 🚀 Implementation Checklist

**Phase 1 (Weeks 1–2):**
- [ ] D1: Set up _tokens.scss with deprecated token pattern
- [ ] D2: Create pre-commit hook with block behavior
- [ ] D4: Confirm Spec 008 structure matches Spec 009 expectations

**Phase 2 (Week 2):**
- [ ] D3: Run audit with vendor code excluded (897 violations)
- [ ] D4: Sync Point 1 — Align on token naming conventions

**Phase 3–5 (Weeks 3–6):**
- [ ] D2: Test pre-commit hook enforcement with team
- [ ] D4: Weekly sync meetings (Weeks 2, 4, 6)
- [ ] D4: Coordinate Spec 008/009 merge to main (Week 6)

---

## 📝 Communication to Team

**When:** Jan 13, 2027 (Spec 009 Kickoff)

**Message:**
```text
🎯 Spec 009 Owner Decisions Approved

All 4 owner decisions have been approved by Ashley:

✅ D1: Deprecated tokens → Keep + Mark (backward compatible)
✅ D2: Pre-commit hook → Block mode (strong enforcement)
✅ D3: Audit scope → Exclude vendor code (focused metrics)
✅ D4: Timeline → Parallel with Spec 008 (saves 2–4 weeks)

No surprises. Full details in DECISIONS.md.

Kickoff: Monday, Jan 13, 2027
Timeline: 6 weeks (Jan 13 – Feb 24)
Goal: 897 → <5 violations (>99% reduction)
Release: v2.1.0 (end of February)

See you at kickoff! 🚀
```text

---

## 🔄 Decision Review Schedule

| Review | Date | Trigger | Action |
|--------|------|---------|--------|
| **D1 Review** | June 2027 | v3.0 planning | Remove deprecated tokens (if safe) |
| **D2 Review** | March 2027 | Phase 5 sign-off | Analyze --no-verify usage; monitor for patterns |
| **D3 Review** | Ongoing | Each audit | Confirm vendor code properly excluded |
| **D4 Review** | Feb 24, 2027 | Spec merge | Confirm parallel approach worked; lessons learned |

---

## ✅ Ready for Execution

**All decisions approved. Specification 009 is CLEARED FOR LAUNCH.**

- ✅ Owner decisions documented (D1–D4)
- ✅ Implementation approaches defined
- ✅ Timeline confirmed (6 weeks, parallel)
- ✅ Team ready to begin Jan 13, 2027
- ✅ Sync points scheduled (Weeks 2, 4, 6)
- ✅ Rollout communication ready

**Next Step:** Kickoff meeting (Jan 13, 2027)

---

**Approved By:** Ashley  
**Approval Date:** 2026-12-04  
**Specification:** 009-sass-css-token-implementation  
**Branch:** feat/spec-009-sass-token-implementation  
**Status:** ✅ **READY FOR EXECUTION**
