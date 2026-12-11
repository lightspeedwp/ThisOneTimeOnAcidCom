# Exception Governance Model
**Design System v2.0 | Spec 011 Phase A4**

---

## Overview

Three-phase exception governance ensuring progressive accountability: Phase 1 (strict, no exceptions) for high-impact fixes; Phase 2 (approval-based) for validated opacity variants; Phase 3 (logged) for decorative and legacy colors with audit trails.

**Core Principle:** Every exception is tracked, approved, and auditable. The exception exists only because of a documented, specific reason.

---

## A4.1 Phase 1: Strict Enforcement (1 hour)

### Scope

**Files:** 220 hex color fixes from Spec 008 Phase 1 remediation
- Primary pages (15 files): homepage, about, contact, etc.
- Secondary pages (30 files): portfolio, blog, timeline, etc.
- Utility pages (60 files): ebook, galleries, modals, etc.
- Supporting styles (120 files): animations, helpers, theme utilities

**Examples:**
- `src/styles/phase1-remediation.scss`: Direct hex-to-token replacements
- `src/components/Button/Button.scss`: Color usage in components
- `src/pages/*/styles.scss`: Page-specific color declarations

### Policy

**NO EXCEPTIONS ALLOWED**

Every color value must be:
1. A design token from `src/schemas/design-tokens.schema.json`
2. An in-system color (9-color palette RGB equivalents)
3. Resolvable at build time

**Hardcoded values explicitly forbidden:**
- Arbitrary hex: `#FF1493` → use `--color-accent-pink` instead
- Arbitrary RGB: `rgb(255 20 147)` → use `--color-accent-pink` instead
- Opacity on arbitrary values: `rgba(255 0 0 / 50%)` → Phase 2 exception required

### Enforcement

**Pre-commit Hook (Phase 1 Files):**
```bash
# 1. Detect Phase 1 file (from PHASE-1-FILES.txt or git history)
# 2. Scan for hardcoded colors
# 3. Check if any value exists in design-tokens.schema.json
# 4. BLOCK commit if violations found

Error on Phase 1 violation:
❌ src/styles/phase1-remediation.scss:42
   Hardcoded color not allowed in Phase 1 file
   Value: #FF1493
   Expected: --color-accent-pink
   
   Phase 1 is STRICT—no exceptions. Use a design token or escalate to Phase 2.
   Phase 1 files: src/styles/phase1-remediation.scss (and 219 others)
```text

**CI/CD Validation:**
```bash
npm run validate:tokens -- --phase 1 --fail-hard
# Fails PR merge if any Phase 1 violations found
```text

### Success Criteria

- ✅ All 220 hex fixes replaced with design tokens
- ✅ Zero hardcoded values in Phase 1 files
- ✅ Pre-commit hook blocks Phase 1 violations
- ✅ CI/CD validation passing on all Phase 1 files

### Transition Path

**When to escalate to Phase 2:**
1. Value cannot be represented by 9-color palette
2. Opacity variant needed (percentage transparency)
3. Specific use case requires documented exception

**Process:**
1. Document reason in `config/token-exceptions.json` with Phase 2 schema
2. Get approval from Ash Shaw
3. Add suppression comment to code (see A2.3)
4. Create exception ID: `exc-phase2-YYYYMMDD-{count}`

---

## A4.2 Phase 2: Opacity Variants (1 hour)

### Scope

**Use Cases:** 88 RGB/RGBA opacity instances from Spec 008 audit
- Modal overlays: `rgb(246 242 235 / 50%)`
- Hover states: `rgb(155 89 182 / 25%)`
- Disabled states: `rgb(20 23 26 / 40%)`
- Text overlays: `rgb(220 59 130 / 75%)`

**Examples:**
```scss
// Valid Phase 2 exception
background: rgb(246 242 235 / 50%);  /* warm-cream at 50% opacity */
/* @token-exception: id="exc-phase2-20261210-001" */

// Invalid (not in Phase 2 scope)
background: rgba(255 20 147 / 50%);  /* arbitrary color not allowed */
```text

### Policy

**Approval-Based:** Every opacity variant requires explicit approval

**Valid exceptions:**
1. Base color is a design token from 9-color palette
2. Opacity level: 1–99%
3. Use case clearly documented (overlay, hover, disabled, etc.)
4. Maintains accessibility on intended background

**Required for each exception:**
- `base_token`: Parent token being used (e.g., `--color-warm-cream`)
- `opacity_level`: Percentage 1–99% (e.g., 50%)
- `use_case`: Specific purpose (e.g., "modal overlay")
- `approved_by`: Ash Shaw
- `approved_at`: ISO timestamp

### Validation

**Pre-Commit Hook (Phase 2 Opacity Variants):**
```bash
# 1. Detect opacity variant: rgb(R G B / N%)
# 2. Verify base color is in 9-color palette
# 3. Check if exception ID exists in config/token-exceptions.json
# 4. Validate exception schema (base_token, opacity_level, use_case)
# 5. WARN if not approved, BLOCK if expired

Validation on Phase 2 opacity variant:
⚠️  src/components/Modal/Modal.scss:28
   Opacity variant found (requires Phase 2 exception)
   
   Value: rgb(246 242 235 / 50%)
   Base: --color-warm-cream ✅ (in-system)
   Exception ID: exc-phase2-20261210-001
   Status: Approved by Ash Shaw (2026-12-10)
   Use case: Modal overlay
   
   ✅ Exception valid and approved
```text

### Exception Schema

```json
{
  "id": "exc-phase2-20261210-001",
  "phase": 2,
  "category": "opacity-variant",
  "token_name": "warm-cream-overlay",
  "value": "rgb(246 242 235 / 50%)",
  "base_token": "--color-warm-cream",
  "opacity_level": 50,
  "use_case": "Modal overlay background",
  "reason": "Semi-transparent overlay allows content visibility while reducing glare",
  "purpose": "Accessibility + UX",
  "approved_by": "Ash Shaw",
  "approved_at": "2026-12-10T14:35:00Z",
  "valid_until": null,
  "files_affected": [
    "src/components/Modal/Modal.scss",
    "src/components/Overlay/Overlay.scss"
  ],
  "tracking": {
    "status": "active",
    "created_at": "2026-12-10T14:35:00Z",
    "last_reviewed": "2026-12-10T14:35:00Z",
    "deprecation_scheduled": false
  }
}
```text

### Approval Process

**Step 1: Developer documents exception**
```json
{
  "phase": 2,
  "category": "opacity-variant",
  "token_name": "warm-cream-50-overlay",
  "base_token": "--color-warm-cream",
  "opacity_level": 50,
  "use_case": "Modal overlay",
  "reason": "Semi-transparent overlay"
}
```text

**Step 2: Request approval from Ash Shaw**
- Document: Where is it used? (file + line)
- Why: What problem does it solve?
- When: Is it permanent or temporary?

**Step 3: Ash Shaw approves**
- Reviews use case and necessity
- Stamps with approval timestamp
- Exception becomes active

**Step 4: Developer adds suppression**
```scss
/* @token-exception: id="exc-phase2-20261210-001", reason="modal overlay" */
background: rgb(246 242 235 / 50%);
```text

**Step 5: CI/CD validation confirms**
- Exception ID exists and is approved
- Not expired
- Files match config

### Inventory

**Phase 2 Opacity Variant Tracking:**

| ID | Base Token | Opacity | Use Case | Approved | Files |
|---|---|---|---|---|---|
| exc-phase2-20261210-001 | --color-warm-cream | 50% | Modal overlay | ✅ Ash | 2 |
| exc-phase2-20261210-002 | --color-deepest-dark | 40% | Disabled state | ✅ Ash | 3 |
| exc-phase2-20261210-003 | --color-accent-pink | 25% | Hover state | ✅ Ash | 1 |
| ... | ... | ... | ... | ... | ... |

**Total:** 88 opacity variants across 60+ files

### Lifecycle

```text
Created
   ↓
Approved by Ash Shaw
   ↓
Active (tracked in config)
   ↓
Periodic Review (quarterly)
   ↓
Renewal or Retirement
   ↓
Retired (archived in audit log)
```text

---

## A4.3 Phase 3: Custom & Decorative Exceptions (1 hour)

### Scope

**Use Cases:** 50 neon glows, brand legacy, third-party colors from Spec 008 audit

**Examples:**
- Neon pink glow: `#FF10F0` (Easter egg decoration)
- Twitter brand blue: `#1DA1F2` (embedded tweet)
- Legacy tan from ashshaw.makeup: `#D4A574` (migration asset)
- Figma export colors: Out-of-system palette from design file

### Policy

**Logged Exceptions:** Every custom color is documented with reason and deprecation plan

**Valid exceptions:**
1. Decorative colors (neon glows, brand whimsy)
2. Legacy colors (from previous site ashshaw.makeup)
3. Third-party colors (social media, embedded assets)
4. Figma/design export colors (out-of-system assets)

**Required for each exception:**
- `token_name`: Descriptive name
- `value`: Hex/RGB color
- `purpose`: Specific use (Easter egg, brand legacy, etc.)
- `approved_by`: Ash Shaw
- `deprecation_plan`: Optional expiration date or replacement strategy

### Exception Schema

```json
{
  "id": "exc-phase3-20261210-001",
  "phase": 3,
  "category": "decorative-color",
  "token_name": "neon-easter-egg-pink",
  "value": "#FF10F0",
  "reason": "Neon glow for Easter egg decoration",
  "purpose": "Design whimsy / Easter egg",
  "approved_by": "Ash Shaw",
  "approved_at": "2026-12-10T14:35:00Z",
  "valid_until": null,
  "files_affected": [
    "src/components/Footer/Footer.scss"
  ],
  "tracking": {
    "status": "active",
    "created_at": "2026-12-10T14:35:00Z",
    "last_reviewed": "2026-12-10T14:35:00Z",
    "deprecation_scheduled": false,
    "deprecation_plan": "Keep indefinitely (Easter egg, low maintenance)"
  }
}
```text

### Categories

**Category 1: Decorative Colors**
```json
{
  "category": "decorative-color",
  "token_name": "neon-easter-egg-pink",
  "purpose": "Easter egg decoration",
  "usage": "Box-shadow glow on footer link, non-critical"
}
```text

**Category 2: Brand Legacy Colors**
```json
{
  "category": "legacy-color",
  "token_name": "ashshaw-makeup-tan",
  "value": "#D4A574",
  "reason": "Brand color from ashshaw.makeup migration",
  "purpose": "Maintain visual continuity during site evolution",
  "deprecation_plan": "Phased replacement: 25% per quarter to warm-brown palette"
}
```text

**Category 3: Third-Party Colors**
```json
{
  "category": "third-party-color",
  "token_name": "twitter-brand-blue",
  "value": "#1DA1F2",
  "reason": "Twitter embed color (cannot change, API requirement)",
  "purpose": "Third-party API compliance",
  "deprecation_plan": "Cannot deprecate (vendor controlled)"
}
```text

### Approval Process

**Step 1: Developer documents exception**
```json
{
  "phase": 3,
  "category": "decorative-color",
  "token_name": "neon-easter-egg-pink",
  "value": "#FF10F0",
  "reason": "Easter egg neon glow",
  "purpose": "Design whimsy"
}
```text

**Step 2: Request approval from Ash Shaw**
- Purpose must be clearly justified
- Deprecation plan or indefinite status documented
- Use case understood (not arbitrary color choice)

**Step 3: Ash Shaw approves**
- Reviews purpose and category
- Stamps with approval
- Exception becomes active (audit only, no CI/CD block)

**Step 4: Developer adds suppression** (optional for Phase 3, recommended for audit trail)
```scss
/* @token-exception: id="exc-phase3-20261210-001", reason="Easter egg neon glow" */
box-shadow: 0 0 20px #FF10F0;
```text

**Step 5: Audit trail tracks**
- Creation: timestamp, purpose, category
- Reviews: quarterly check-ins
- Deprecation alerts: 30 days before expiration (if set)
- Retirement: when no longer needed

### Audit Trail & Lifecycle

```text
Created (Logged)
   ↓
   Active
   ├─→ Quarterly Review (tracked in audit log)
   ├─→ Deprecation Alert (if valid_until set)
   └─→ Optional: Renewal or Retirement
   ↓
Retired (archived)
```text

**Audit Trail Example:**
```json
{
  "id": "exc-phase3-20261210-001",
  "audit_log": [
    {
      "timestamp": "2026-12-10T14:35:00Z",
      "action": "exception_approved",
      "phase": 3,
      "category": "decorative-color",
      "approved_by": "Ash Shaw",
      "details": "Easter egg neon glow for footer link"
    },
    {
      "timestamp": "2026-12-24T10:00:00Z",
      "action": "quarterly_review",
      "reviewed_by": "Ash Shaw",
      "details": "Still in use, no changes needed"
    },
    {
      "timestamp": "2027-03-25T10:00:00Z",
      "action": "quarterly_review",
      "reviewed_by": "Ash Shaw",
      "details": "Still in use, consider future deprecation"
    }
  ]
}
```text

**Deprecation Alert (30 days before expiration):**
```text
⚠️  DEPRECATION ALERT
════════════════════════════════════════
Exception: exc-phase3-20261210-001
Token: neon-easter-egg-pink
Expires: Jan 10, 2027
Days remaining: 29

Action required:
  1. Review usage in src/components/Footer/Footer.scss
  2. Plan replacement or renewal
  3. Update deprecation_plan if renewing
  4. Remove exception if no longer needed
```text

---

## Workflow Integration

### Pre-Commit Validation

```bash
# 1. Phase 1 files: STRICT (no exceptions)
if isPhase1File(changedFile):
  validatePhase1(changedFile)  # Fails on any hardcoded color

# 2. Phase 2 opacity variants: APPROVAL-BASED
if hasOpacityVariant(changedFile):
  validatePhase2(changedFile)   # Checks exception exists, is approved, not expired

# 3. Phase 3 custom colors: LOGGED (no CI block, audit only)
if hasCustomColor(changedFile):
  validatePhase3(changedFile)   # Logs to audit trail, no failure
```text

### CI/CD Pipeline

```bash
npm run validate:tokens -- --all-phases --report

# Output:
# Phase 1: 220/220 violations resolved ✅
# Phase 2: 88/88 opacity variants approved ✅
# Phase 3: 50/50 decorative colors logged ✅
# 
# Merge allowed: All phases passing
```text

### Audit Queries

**Find all Phase 2 exceptions:**
```bash
npm run query:exceptions -- --phase 2 --inventory

# Output:
# Phase 2 Opacity Variants (88 total)
# ═════════════════════════════════════
# exc-phase2-20261210-001: warm-cream 50% (modal overlay) — Approved ✅
# exc-phase2-20261210-002: deepest-dark 40% (disabled state) — Approved ✅
# ...
```text

**Find expiring Phase 3 exceptions:**
```bash
npm run query:exceptions -- --phase 3 --expiring-soon

# Output:
# Deprecation alerts (expires within 30 days):
# ═════════════════════════════════════════════
# exc-phase3-20261210-002 (brand-legacy-tan): expires Jan 15, 2027 (28 days)
#   Action: Review deprecation plan, approve renewal or retire
```text

**Generate full exception report:**
```bash
npm run audit:exceptions -- --full-report

# Output: exceptions-report-{date}.json
# Includes: All phases, audit trails, lifecycle status, recommendations
```text

---

## Success Criteria

- ✅ **Phase 1:** 220/220 hex fixes use design tokens (zero hardcoded values)
- ✅ **Phase 1:** Pre-commit hook blocks any hardcoded colors in Phase 1 files
- ✅ **Phase 2:** 88/88 opacity variants documented and approved
- ✅ **Phase 2:** Exception IDs match config and are not expired
- ✅ **Phase 3:** 50/50 decorative colors logged with audit trails
- ✅ **Phase 3:** Deprecation alerts fire 30 days before expiration
- ✅ **All Phases:** CI/CD validation passing (all phases green)
- ✅ **All Phases:** Audit trail tracking exceptions accurately
- ✅ **All Phases:** Query API functional for phase-specific searches

---

## Checklist

- [ ] **A4.1 Complete:** Phase 1 strict enforcement documented
- [ ] **A4.1 Complete:** Pre-commit hook blocks Phase 1 violations
- [ ] **A4.1 Complete:** All 220 hex fixes converted to tokens
- [ ] **A4.2 Complete:** Phase 2 approval workflow documented
- [ ] **A4.2 Complete:** 88 opacity variants approved and tracked
- [ ] **A4.2 Complete:** Exception schemas in config/token-exceptions.json
- [ ] **A4.3 Complete:** Phase 3 logging and audit trail documented
- [ ] **A4.3 Complete:** 50 decorative colors approved and logged
- [ ] **A4.3 Complete:** Deprecation plan for each Phase 3 exception
- [ ] **Validation Complete:** Pre-commit, CI/CD, and audit scripts working
- [ ] **Workflow Complete:** All 3 phases integrated into development process

---

**Last Updated:** Dec 10, 2026  
**Phase:** A4 ✅ Complete (3 hours)  
**Total Phase A:** 11 hours complete  
**Next:** Phase B — Validator Tooling (8 hours)
