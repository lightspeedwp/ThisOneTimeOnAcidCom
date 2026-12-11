# Phase C: Token Remediation & Validation Hardening — Roadmap

**Timeline:** Jan 1–28, 2027 (12 hours total)  
**Goal:** Remediate hardcoded colors, enforce validation, establish exception governance lifecycle.

---

## Phase Overview

| Workstream | Hours | Scope | Priority | Timeline |
|-----------|-------|-------|----------|----------|
| **C1: Phase 1 Hardcoded Remediation** | 4 | 220 hex colors across 105 CSS files | CRITICAL | Jan 1–7 |
| **C2: Phase 2 Opacity Governance** | 3 | Approval workflow + exception tracking | HIGH | Jan 8–14 |
| **C3: Phase 3 Decorative Colors** | 2 | Out-of-system color audit + policy | MEDIUM | Jan 15–21 |
| **C4: Validation Enforcement** | 2 | CI/CD merge blocking + build validation | HIGH | Jan 22–28 |
| **C5: Exception Lifecycle Ops** | 1 | Quarterly review automation | LOW | Jan 22–28 |

---

## C1: Phase 1 Hardcoded Remediation (4 hours)

**Goal:** Migrate all 220 high-priority hex colors from Spec 008 audit to design tokens.

### C1.1: Safe Hex Replacement (1.5 hours)
**Deliverable:** Automated hex→token migration script

- Input: `config/PHASE-1-FILES.txt` (225 high-priority files)
- Reference: Spec 008 hardcoded color audit (416 hex instances, 896 RGB/RGBA)
- Output: Mapped hex values → token replacements

**Approach:**
1. Load hex audit data from Spec 008 audit report
2. Match hex colors against design token RGB palette (tolerance ±5)
3. Generate safe replacement suggestions (e.g., `#FF1493` → `var(--color-neon-pink)`)
4. Apply migrations to Phase 1 files

**Success:** 220+ hex replacements validated, 100% palette coverage

### C1.2: RGB Opacity Variant Handling (1.5 hours)
**Deliverable:** Opacity variant tracking + exception creation

- Input: 896 RGB/RGBA instances from audit
- Reference: 50+ RGB design token variants with opacity
- Output: Exception IDs for variants not in schema

**Approach:**
1. Parse RGB(R G B / N%) patterns from code
2. Check if opacity variant exists in schema (config/design-tokens.schema.json)
3. For missing variants: create Phase 2 exceptions (approved_by: "audit")
4. Document variant patterns for schema extension

**Success:** All RGB instances cataloged, exceptions created for gaps

### C1.3: Phase 1 Validation & Merge (1 hour)
**Deliverable:** PR #XXX (Phase 1 remediation) ready for merge

- Run Phase 1 validator: `npm run validate:tokens:phase1`
- Verify: 0 hardcoded colors in Phase 1 files
- Build test: `npm run build` (should pass)
- Pre-commit hooks: all validators green

**Success:** Phase 1 files 100% token-compliant, PR merged to main

---

## C2: Phase 2 Opacity Governance (3 hours)

**Goal:** Establish opacity variant approval workflow + exception lifecycle.

### C2.1: Approval Workflow (1 hour)
**Deliverable:** Approval process documented + tooling updated

- **Who approves?** Ash Shaw (design system owner)
- **Criteria:** Base color in palette? Opacity level justified? Use case clear?
- **Tool:** `npm run manage:exceptions -- approve <exc-id>`
- **Audit:** Approval logged in token-exceptions-audit.json

### C2.2: Exception Tracking & Renewal (1 hour)
**Deliverable:** Exception lifecycle fully operational

- **Valid until:** 90-day renewal cycle (auto-expire, trigger review)
- **Renewal:** `npm run manage:exceptions -- renew <exc-id> <ISO-expiry-date> "Claude Haiku 4.5"`
  - Example: `npm run manage:exceptions -- renew exc-phase2-20250110-001 2026-04-10 "Claude Haiku 4.5"`
- **Deprecation:** `npm run manage:exceptions -- deprecate <exc-id> "Claude Haiku 4.5"`
- **Report:** Quarterly review: `npm run manage:exceptions -- review-quarterly Q1 2027`

### C2.3: Phase 2 CI/CD Integration (1 hour)
**Deliverable:** Phase 2 validation blocking on unapproved exceptions

- Workflow update: Phase 2 violations block merge (non-blocking currently)
- Requirement: All Phase 2 violations must have approved exceptions
- Status check: "Design Token Validation — Phase 2 Exceptions" (optional warning)

---

## C3: Phase 3 Decorative Colors (2 hours)

**Goal:** Audit and policy for out-of-system colors (neon glows, decorative accents).

### C3.1: Decorative Color Audit (0.75 hours)
**Deliverable:** Catalog of out-of-system colors

- Scan Phase 1 files for colors not in 9-color palette
- Examples: neon-pink glow effects, decorative accent gradients, custom hover states
- Document: color value, file, use case, justification
- Output: `reports/decorative-colors-audit.json`

### C3.2: Policy & Schema Extension (1.25 hours)
**Deliverable:** Decorative color policy + design system extension plan

- **Decision:** Keep decorative colors as exceptions or extend design system?
- **Policy:** Maximum N decorative colors per category (define limits)
- **Approval:** Decorative colors require explicit approval (Ash Shaw)
- **Deprecation:** Plan to migrate to formal design system tokens

---

## C4: Validation Enforcement (2 hours)

**Goal:** Make design token validation mandatory in CI/CD.

### C4.1: Merge Blocking Configuration (1 hour)
**Deliverable:** Branch protection rule enforced

- Required status check: "Design Token Validation" (Phase 1)
- Requirement: Pass Phase 1 validation (0 hardcoded colors)
- Setting: `require_status_checks.strict = true` (require base branch up-to-date)
- Testing: Create test PR, verify merge blocked on violations

### C4.2: Build Validation Integration (1 hour)
**Deliverable:** Pre-build token validation

- Vite hook: Run Phase 1 validator before CSS compilation
- Block: If Phase 1 violations found, error exit (exit code 1)
- Blocking: `npm run build` fails if hardcoded colors detected
- Output: Clear error message with remediation steps

---

## C5: Exception Lifecycle Automation (1 hour)

**Goal:** Automate quarterly reviews and exception maintenance.

### C5.1: Scheduled Tasks (1 hour)
**Deliverable:** Automated exception lifecycle jobs

**Tasks:**
1. **Quarterly Review Job** (Runs first day of each quarter)
   - Command: `npm run manage:exceptions -- quarterly-review`
   - Input: config/token-exceptions.json
   - Output: reports/exceptions-quarterly-{YYYY-Q}.md
   - Action: Flag for Ash Shaw review

2. **Auto-Expire Job** (Runs daily at 1am UTC)
   - Find exceptions where `valid_until < today`
   - Update status: `active` → `expired`
   - Log: token-exceptions-audit.json
   - Alert: If >3 exceptions expired, notify Ash Shaw

3. **Renew Reminder Job** (Runs weekly)
   - Find exceptions expiring in <30 days
   - Create GitHub issue: "Review exception renewals for [phase]"
   - Cc: @ashshaw

---

## Phase C Success Criteria

- [ ] All 220 Phase 1 hex colors migrated to tokens (100% coverage)
- [ ] Phase 1 validator shows 0 violations in Phase 1 files
- [ ] All 50+ RGB opacity variants tracked + exceptions created
- [ ] Phase 2 approval workflow operational (all exceptions approved)
- [ ] Phase 3 decorative color audit complete + policy locked
- [ ] Merge blocking enforced: Phase 1 violations block merge
- [ ] Build validation enforced: `npm run build` fails on violations
- [ ] Exception lifecycle automation running (quarterly + daily + weekly jobs)
- [ ] 100% token compliance in Phase 1 files (225/225)

---

## Transition to Phase 2: Implementation (Feb 1+)

**After Phase C completes (Jan 28), Phase 2 begins:**

### Phase 2: Component Token Migration (Feb–Mar 2027)
- Extend tokens to React/TypeScript components
- 8+ component files updated with semantic token references
- ThemeProvider, ThemeSwitcher, SectionCard, NeonPulseWrapper, etc.

### Phase 2 Dependencies
- ✅ Spec 008 Phase 1 remediation (complete)
- ✅ Spec 010 CSS token modernization (complete)
- ✅ Spec 011 Phase A schema (complete)
- ✅ Spec 011 Phase B validators (complete)
- ✅ Spec 011 Phase C remediation (by Jan 28)

---

## Decision Lock (Jan 1, 2027)

| Decision | Status | Details |
|----------|--------|---------|
| **D9: Phase C Go/No-Go** | 🔒 LOCKED | Proceeding Jan 1 |
| **D10: Merge Blocking** | 🔒 LOCKED | Phase 1 violations block merge |
| **D11: Build Validation** | 🔒 LOCKED | Pre-build validation required |
| **D12: Decorative Policy** | 🔒 LOCKED | Approval-based, capped, documented |

---

## Notes

- **Phase 1 files:** 225 files from Spec 008 audit (15 primary, 30 secondary, 60 utility, 120 supporting)
- **Hex audit data:** 416 hex instances mapped to palette in Spec 008
- **RGB audit data:** 896 RGB/RGBA instances, 50+ opacity variants identified
- **Token count:** 180+ tokens across 8 categories (complete in Phase A)
- **Exception capacity:** 100+ exceptions manageable; monitor for > 50 (escalate trend)

---

**Next:** Phase C starts Jan 1, 2027 (after holiday break).  
**Owner:** Ash Shaw (solo development)  
**Status:** Approved & locked Dec 10, 2026
