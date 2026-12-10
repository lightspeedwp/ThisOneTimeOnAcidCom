# Specification 009: Clarifications & Owner Decisions

**Status:** Ready for Owner Decision  
**Reviewed:** 2026-12-04  
**Owner:** @ashley  

---

## Identified Ambiguities

### 1. Deprecated Token Handling ⏳ OWNER DECISION NEEDED

**Ambiguity:**  
When a token is deprecated (e.g., old color name replaced by new one), should it remain in `_tokens.scss` with a deprecation marker, or be completely removed?

**Options:**

| Option | Approach | Pros | Cons |
|--------|----------|------|------|
| **A: Keep + Mark** | Deprecated tokens remain in `_tokens.scss` with `@deprecated` comment | Existing code doesn't break; clear migration path | Adds clutter; potential confusion |
| **B: Remove** | Delete deprecated tokens after migration period | Clean codebase; forces adoption | Breaking change; migration required |
| **C: Separate File** | Move deprecated tokens to `_tokens-deprecated.scss` | Clear separation; can remove later | Requires import management |

**Recommendation:** **Option A (Keep + Mark)**  
Rationale: Preserves backward compatibility during transition phase; allows graceful deprecation with migration guides; easier for developers to find old tokens and update.

**Proposed Implementation:**
```scss
// _tokens.scss
// DEPRECATED: Use $color-primary-dark instead (removed in v3.0.0)
$color-primary-old: #2d1b69;
```text

**Decision:** ⏳ Awaiting Ashley's approval (Q1 2027 planning phase)

---

### 2. Pre-commit Hook Severity 🔴 OWNER DECISION NEEDED

**Ambiguity:**  
Should pre-commit hook violations block commits (hard error) or allow commits with warnings (soft warning)?

**Options:**

| Option | Behavior | Dev Experience | Risk |
|--------|----------|-----------------|------|
| **A: Block** | `pre-commit lint` fails → commit blocked | Forces compliance; prevents violations entering codebase | Dev friction; workaround pressure (--no-verify) |
| **B: Warn** | `pre-commit lint` warns → commit allowed | Lightweight; developers can decide | Violations still enter; CI re-runs needed |
| **C: Tiered** | Errors block, warnings allow | Flexible enforcement | Complex configuration |

**Recommendation:** **Option A (Block)**  
Rationale: 897 violations must not propagate; CI catch is too late (re-run credits wasted); pre-commit enforcement is gold standard; `--no-verify` is intentional bypass and logged.

**Proposed Implementation:**
```bash
# .git/hooks/pre-commit
npm run lint:styles:strict
# Exit 1 if failures found
```text

**Decision:** ⏳ Awaiting Ashley's approval (Q1 2027 planning phase)

---

### 3. Third-Party CSS Violation Scope 🔵 OWNER DECISION NEEDED

**Ambiguity:**  
Should violation audits include third-party CSS (node_modules, vendor prefixes, external stylesheets)?

**Options:**

| Option | Scope | Audit Count | Maintainability |
|--------|-------|-------------|-----------------|
| **A: Codebase Only** | Only `src/styles/`, component CSS, local overrides | 897 violations (current estimate) | Easy; we control code |
| **B: Include Vendor** | Add third-party CSS violations | 1500+ violations (est.) | Hard; we don't control vendor code |
| **C: Exclude Vendor** | Explicitly ignore `node_modules/`, `dist/`, external | 897 violations + clear scope | Clearest; best practice |

**Recommendation:** **Option C (Exclude Vendor)**  
Rationale: 897 violations are in codebase we own; vendor code is not our responsibility; linting config must exclude node_modules to avoid noise; CI check focuses on codebase compliance.

**Proposed Implementation:**
```json
// .stylelintrc.json
{
  "ignoreFiles": ["node_modules/**", "dist/**", "public/**"]
}
```text

**Decision:** ⏳ Awaiting Ashley's approval (Q1 2027 planning phase)

---

### 4. Spec 008 → Spec 009 Timeline ⏰ OWNER DECISION NEEDED

**Ambiguity:**  
Should Spec 008 (SASS Architecture) be completed before Spec 009 (Token Enforcement), or can they run in parallel?

**Options:**

| Option | Timeline | Dependencies | Risk |
|--------|----------|--------------|------|
| **A: Sequential** | Spec 008 → (complete) → Spec 009 starts | Clear phases; Spec 008 output feeds Spec 009 | 10–12 weeks total; delays token enforcement |
| **B: Parallel** | Spec 008 & Spec 009 overlap (weeks 2–6) | Shared token definitions; must sync | 6–8 weeks total; coordination needed |
| **C: Spec 009 After** | Spec 009 starts after Spec 008 merges | Spec 008 is prerequisite; Spec 009 is layer on top | 8–10 weeks; sequential but efficient |

**Recommendation:** **Option B (Parallel with Sync Points)**  
Rationale:
- Spec 008 creates `_tokens.scss` structure (Weeks 1–2)
- Spec 009 begins Week 2 (once structure exists)
- Token definitions stay in sync via shared source
- Both can merge to main by end of Week 6
- Saves 2–4 weeks vs. sequential

**Proposed Sync Points:**
- **Week 1–2:** Spec 008 creates SCSS structure; Spec 009 finalizes token audit
- **Week 3:** Both teams align on token naming convention
- **Week 4–5:** Spec 008 compiles tokens; Spec 009 refactors stylesheets
- **Week 6:** Integration testing; both merge to main

**Decision:** ⏳ Awaiting Ashley's approval (Q1 2027 planning phase)

---

## Resolved Clarifications

### ✅ Design System v2.0.0 is Canonical

**Question:** Are the 116 tokens from Spec 004 final and correct?  
**Resolution:** ✅ **YES**  
**Evidence:** Spec 004 is locked (PR #699 merged); Design System v2.0.0 is production-ready.  
**Action:** No changes to token values; Spec 009 enforces them as-is.

---

### ✅ Violation Count: 897

**Question:** How did we arrive at 897 violations?  
**Resolution:** Preliminary audit in Phase 2 (Spec 004 implementation) identified this number.  
**Evidence:** Based on `grep` patterns for hardcoded colors, spacing values, undeclared variables.  
**Action:** Formal audit in Phase 2 (Spec 009) will confirm and categorize.

---

### ✅ Scope: All Stylesheets

**Question:** Which stylesheets need refactoring?  
**Resolution:** All CSS/SCSS files in `src/styles/`, component scopes, and Tailwind overrides.  
**Evidence:** Spec 009 scope includes all three categories.  
**Action:** Audit will produce file-by-file violation report.

---

### ✅ Success Criteria: <5 Violations

**Question:** Why <5 instead of zero?  
**Resolution:** Pragmatic allowance for edge cases or build-time-generated rules.  
**Evidence:** Industry standard permits minimal legacy violations during migration.  
**Action:** Any remaining violations will be documented and tracked for future cleanup.

---

### ✅ Timeline: 6 Weeks

**Question:** Is 6 weeks realistic for 897 violations?  
**Resolution:** ✅ **YES** (with parallel Spec 008 work and automation).  
**Breakdown:**
- Phase 1 (Setup): 1 week (token file + linting config)
- Phase 2 (Audit): 1 week (automated violation detection)
- Phase 3 (Refactor): 2 weeks (find-replace + manual edge cases)
- Phase 4 (CI + Docs): 1 week (GitHub Actions + documentation)
- Phase 5 (Validation): 1 week (audit confirmation + sign-off)

**Action:** Schedule Q1 2027 work; confirm team availability.

---

## Decisions Awaiting Owner (@ashley)

| ID | Decision | Timeline | Impact |
|----|----------|----------|--------|
| **D1** | Deprecated token handling (keep/remove/separate) | Before Phase 1 | Low (can change later) |
| **D2** | Pre-commit hook severity (block/warn) | Before Phase 1 | High (affects developer workflow) |
| **D3** | Third-party CSS scope (include/exclude) | Before Phase 2 audit | Medium (audit scope) |
| **D4** | Spec 008/009 timeline (sequential/parallel) | Before kickoff | High (resource planning) |

---

## Recommended Next Steps

1. **Ashley reviews this clarifications document** (2 days)
   - Make decisions on D1–D4
   - Approve or propose alternatives

2. **Record decisions in DECISIONS.md** (1 day)
   - Rationale for each choice
   - Implementation notes

3. **Proceed to `/speckit-plan`** (immediately after)
   - Create implementation roadmap
   - Detail each phase with deliverables

4. **Run `/speckit-tasks`** (after plan approval)
   - Break into assignable work items
   - Estimate effort per task

---

## Implementation Notes

### Pre-commit Hook Example (Option A)

```bash
#!/bin/bash
# .git/hooks/pre-commit

echo "🔍 Checking CSS token compliance..."
npm run lint:styles:strict

if [ $? -ne 0 ]; then
  echo "❌ CSS linting failed. Fix violations or run 'git commit --no-verify' (not recommended)."
  exit 1
fi

echo "✅ CSS tokens compliant. Proceeding with commit."
exit 0
```text

### Linting Config Example (Option C)

```json
// .stylelintrc.json
{
  "extends": "stylelint-config-standard-scss",
  "ignoreFiles": ["node_modules/**", "dist/**", "public/**"],
  "rules": {
    "color-no-hex": [true, {
      "severity": "error",
      "message": "Use design token instead of hex color"
    }],
    "scss/no-global-function-calls": ["error"],
    "scss/dollar-variable-pattern": "^[a-z]([a-z0-9-]*)?$"
  }
}
```text

### Deprecation Pattern Example (Option A)

```scss
// _tokens.scss

// ACTIVE TOKENS
$color-primary: #2d1b69;
$color-primary-dark: #1a0f40;

// DEPRECATED TOKENS (removed in v3.0.0)
// @deprecated Use $color-primary instead (available until 2027-06-30)
$color-primary-old: #2d1b69; // Same value; migration period for existing code

// Migration guide in TOKENS.md:
// - $color-primary-old → $color-primary (before 2027-06-30)
```text

---

## References

- Spec 004: Design System v2.0.0 (token definitions)
- Spec 008: SASS Architecture (SCSS structure)
- stylelint documentation: https://stylelint.io/docs
- Pre-commit hook guide: https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks

---

*Clarifications complete: 2026-12-04*  
*Next: Owner decision on D1–D4 (2–3 days)*  
*Then: `/speckit-plan` → `/speckit-tasks`*
