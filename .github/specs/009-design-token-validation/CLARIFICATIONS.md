# Spec 009 Clarifications & Resolutions

**Status:** 📋 CLARIFICATION PHASE  
**Date:** 2026-12-10  
**Spec:** Design Token Validation & CSS Token Implementation Strategy

---

## Q&A: Technical Ambiguities

### Q1: JSON Schema Scope & Metadata

**Question:** What specific metadata should the JSON schema for token definitions capture? Should it include approval workflows, deprecation status, and aliases?

**Answer:** ✅ **YES** — The schema should support:
- **Core metadata:** name, value, category, type (color/spacing/typography/etc.)
- **Compliance metadata:** WCAG contrast ratio, accessibility notes, large-text definitions
- **Relationships:** color contrast pairs, spacing scale position, typography family
- **Lifecycle:** deprecation status (active/deprecated/removed), version introduced, version removed
- **Aliases:** alternate names for backward compatibility (e.g., `color-primary-blue` → `color-accent-blue`)
- **Approval:** proposed-by, approved-by, approved-at, release-version
- **Documentation:** description, usage examples, related tokens

**Trade-off:** More metadata = more maintenance overhead. Start with core + compliance + relationships; add lifecycle/approval/aliases in Phase 2 (Jan 23–31).

**Location:** Schema defined in `.github/specs/009-design-token-validation/design-tokens.schema.json`

---

### Q2: Performance Targets — Feasibility & Flexibility

**Question:** Are the <10s pre-commit and <60s CI targets realistic for linting 105 CSS files and validating JSON schemas?

**Answer:** ✅ **YES, with caveats:**

| Target | Feasibility | Notes |
|--------|-------------|-------|
| **Pre-commit <10s** | ✅ Achievable | Stylelint on changed CSS only (~500ms), branch validation (~100ms), build check (~2s max) = ~3–4s total |
| **CI <60s** | ✅ Achievable | Full linting (CSS/SCSS/JSON/JS) ~20–30s, schema validation ~5–10s, drift detection ~10–15s = ~40–50s total |
| **Flexibility** | ⚠️ One-way | Can't relax targets after Phase 1; must optimize if threshold exceeded |

**Strategy:**
- Profile each tool individually in Dec
- Implement parallel execution where possible (CSS + JSON linting in parallel)
- Use Stylelint's caching mechanism
- Run full CI only on main PRs; skip some checks on feature branches if needed

**Decision:** Lock targets at <10s (pre-commit) and <60s (CI) for Phase 1. If Phase 1 metrics exceed targets by >20%, propose optimization in Phase 2.

---

### Q3: Phase Sequencing — Sequential vs. Parallel

**Question:** Must Phase 1, 2, 3 run sequentially, or can Phase 2–3 run in parallel with Phase 1 hex remediation?

**Answer:** ✅ **SEQUENTIAL is REQUIRED** because:
1. **Phase 1 output** (hex→token mappings) feeds into Phase 2 (RGB opacity decisions)
2. **Phase 2 output** (new RGB tokens added) enables Phase 3 decorative review
3. **Dependency chain:** Phase 1 → Phase 2 → Phase 3 (can't skip or reorder)

**Timeline (Sequential):**
- **Phase 1:** Jan 1–15 (220 hex instances)
- **Phase 2:** Jan 16–23 (100 RGB instances) — starts after Phase 1 merged
- **Phase 3:** Jan 24–31 (50 decorative review) — starts after Phase 2 merged
- **Buffer:** 1–2 days between phases for testing & stabilization

**Decision:** Locked sequential; no parallel execution.

---

### Q4: Exception Registry Location

**Question:** Should the exception registry (decorative colors, brand colors, custom implementations) be centralized in one file or distributed as inline comments near the code?

**Answer:** ✅ **HYBRID APPROACH:**

| Location | Purpose | Use Case |
|----------|---------|----------|
| **Centralized** `.github/specs/009-design-token-validation/EXCEPTIONS.md` | Reference, audit, decision history | Why is this color an exception? Who approved it? |
| **Inline comments** `/* @exception: neon-pink — decorative, not system */` | Documentation, context preservation | Developers understand WHY the color is hardcoded |

**Format:**
```markdown
# Exceptions Registry

## Decorative Colors
- `#FF10F0` (neon-pink): Used for hero section glow effects (not typography/UI)
- `#39FF14` (lime-green): Sparkle animations (time-limited, design intent)

## Brand Colors
- Facebook blue `#1877F2`: Third-party branding (no token equivalent)
- Spotify green `#1DB954`: Third-party branding (no token equivalent)

## Custom Implementations
- `rgb(15 15 15 / X%)`: Custom dark overlay (reviewed: not system color, keep as-is)

Decision: Centralized metadata + inline context comments.
```

**Decision:** Locked hybrid; centralize decisions, document context inline.

---

### Q5: Testing Strategy — Visual Regression Scope

**Question:** What level of visual regression testing is required for hex→token migration? Full screenshot coverage or spot checks?

**Answer:** ✅ **TIERED APPROACH:**

| Phase | Testing Level | Scope |
|-------|----------------|-------|
| **Phase 1 (hex)** | Comprehensive | Full visual regression on 15–20 key pages (homepage, about, contact, blog, etc.) + unit tests |
| **Phase 2 (RGB)** | Spot checks | 5–8 pages with heavy opacity usage + unit tests |
| **Phase 3 (decorative)** | Manual review | Visual inspection of 5–10 decorative color instances + accessibility check |

**Tools:**
- **Jest snapshots** for component tests
- **Percy/Chromatic** for visual regression (optional; manual screenshot comparison if budget limited)
- **axe/WAVE** for accessibility validation

**Decision:** Locked tiered; full regression Phase 1, spot checks Phase 2–3.

---

### Q6: Rollback Plan — Failure Recovery

**Question:** If a phase breaks visual regressions or introduces bugs, what's the rollback procedure?

**Answer:** ✅ **ROLLBACK STRATEGY:**

| Failure Type | Rollback Plan |
|--------------|---------------|
| **Phase 1 (hex) fails** | Revert PR, re-run audit to identify problematic mappings, fix + retry (2–3 day cycle) |
| **Phase 2 (RGB) fails** | Revert PR, review opacity token definitions, adjust precision/format, retry |
| **Phase 3 (decorative) fails** | Cherry-pick exceptions, merge Phase 1–2, defer problematic decorative items |
| **CI validation fails** | Fix validation rules (typo in Stylelint config), re-run PR |
| **Performance exceeds target** | Profile, optimize, or negotiate target relaxation (1–2 day negotiation) |

**Protection:**
- **Pre-merge checks:** All 3 visual regression + unit test suites pass
- **Main branch protection:** No rollback to previous version; fix forward with new PR
- **Commit granularity:** Each phase is 1–2 commits (easy to identify and revert if needed)

**Decision:** Locked rollback procedure; fix forward approach preferred.

---

### Q7: Token Naming Conflicts

**Question:** How to handle cases where multiple tokens could apply to one color? E.g., `#f6f2eb` is both "warm-cream" AND "background-light".

**Answer:** ✅ **PRIORITY PRECEDENCE:**

| Priority | Rule |
|----------|------|
| **1. Semantic** | Use semantic name if primary purpose is UI role (e.g., `color-background-light` over `color-warm-cream`) |
| **2. Primitive** | Fall back to primitive name if semantic doesn't apply (e.g., `color-warm-cream` for decorative use) |
| **3. Alias** | Create alias to support both (e.g., `color-warm-cream` → primary, `color-background-light` → alias) |

**Example:**
```scss
// Primary token (semantic purpose)
--color-background-light: #f6f2eb;

// Alias for backward compatibility
--color-warm-cream: var(--color-background-light);

// Usage in CSS
.card-background { background: var(--color-background-light); }
.decorative-text { color: var(--color-warm-cream); }
```

**Decision:** Locked semantic-first precedence; aliases for compatibility.

---

### Q8: Decorative Color Definition

**Question:** What's the precise definition of "decorative" vs. "in-system" vs. "brand" colors? How to categorize edge cases?

**Answer:** ✅ **CATEGORIZATION RULES:**

| Category | Definition | Examples | Action |
|----------|-----------|----------|--------|
| **In-System** | Core design system colors used for UI/typography/accessibility | `#000` (text), `#fff` (background), `#ff3aae` (accent) | Migrate to tokens |
| **Decorative** | Visual effects, animations, non-critical styling; not core to UI/accessibility | Neon glows, sparkle effects, gradient overlays | Keep hardcoded (exempt) |
| **Brand** | Third-party brand colors; not owned by ThisOneTimeOnAcidCom | Facebook blue, Spotify green | Keep hardcoded (exempt) |
| **Custom** | Edge cases; require manual review | `rgb(15 15 15 / X%)`, custom hover states | Review case-by-case |

**Decision Tree:**
```text
Is it in the design system?
  → YES: Migrate to token
  → NO: Is it a third-party brand?
    → YES: Keep hardcoded (brand exception)
    → NO: Is it a visual effect/animation?
      → YES: Keep hardcoded (decorative exception)
      → NO: Review manually (custom category)
```

**Decision:** Locked categorization rules; decision tree in Phase 1 audit.

---

### Q9: JSON Schema Validation Triggers

**Question:** When should JSON schema validation run? Only on token definition files, or on all JSON in the codebase?

**Answer:** ✅ **SCOPED VALIDATION:**

| Trigger | Files | When | Action |
|---------|-------|------|--------|
| **Pre-commit** | `.github/specs/009-design-token-validation/tokens.json` (new) | Dev commits | Validate schema strictly |
| **CI/CD** | `.github/specs/009-design-token-validation/tokens.json` + `.stylelintrc.json` + config files | PR validation | Validate schema + drift check |
| **Linting** | All JSON in `src/` and `.github/` | On-save (IDE) | Optional; warn on schema violations |

**Strategy:**
- Create centralized `tokens.json` file with all token definitions
- Validate ONLY this file during pre-commit (fast, focused)
- During CI, validate config files + tokens.json + drift detection

**Decision:** Locked scoped validation; tokens.json as source of truth.

---

### Q10: WCAG Compliance Baseline

**Question:** Should all tokens meet WCAG AA contrast, or only color tokens? What about decorative colors?

**Answer:** ✅ **TIERED COMPLIANCE:**

| Token Type | Requirement | Exception |
|------------|-------------|-----------|
| **Color (text/UI)** | WCAG AA minimum (4.5:1 for normal, 3:1 for large) | None — strictly enforced |
| **Color (background)** | WCAG AA minimum (4.5:1 against primary text) | Decorative colors (non-critical) |
| **Color (decorative)** | No minimum | Exempt from validation |
| **Spacing/Typography** | No contrast requirement | N/A |
| **Shadows/Borders** | No contrast requirement | N/A |

**Validation:**
- Pre-commit: Check color tokens against WCAG thresholds
- CI: Full contrast report (pass/warn/fail)
- Phase 3: Audit all decorative colors (inform, don't block)

**Decision:** Locked WCAG AA for UI colors; decorative exempt.

---

## Summary of Resolutions

| # | Issue | Resolution | Decision |
|---|-------|-----------|----------|
| Q1 | JSON schema metadata scope | Support core + compliance + relationships; defer lifecycle/approval/aliases to Phase 2 | ✅ LOCKED |
| Q2 | Performance targets feasibility | <10s pre-commit, <60s CI achievable; profile Phase 1, optimize if needed | ✅ LOCKED |
| Q3 | Phase sequencing | Sequential required (Phase 1 → Phase 2 → Phase 3) | ✅ LOCKED |
| Q4 | Exception registry location | Hybrid: centralized metadata + inline comments | ✅ LOCKED |
| Q5 | Visual regression testing | Tiered: comprehensive Phase 1, spot checks Phase 2–3 | ✅ LOCKED |
| Q6 | Rollback procedure | Fix-forward approach; revert PR if critical failure | ✅ LOCKED |
| Q7 | Token naming conflicts | Semantic-first precedence; aliases for compatibility | ✅ LOCKED |
| Q8 | Decorative color definition | Clear categorization rules + decision tree | ✅ LOCKED |
| Q9 | JSON schema validation triggers | Scoped to tokens.json (pre-commit), config files (CI) | ✅ LOCKED |
| Q10 | WCAG compliance baseline | AA for UI colors; decorative colors exempt | ✅ LOCKED |

---

## Next Step

**Run `/speckit-plan`** to create detailed implementation plan based on these clarified requirements.

---

*Clarifications locked Dec 10, 2026 by Claude Haiku 4.5*
