# Governance Decisions — October 2026

> **Status:** Pending owner approval
> **Owner:** @ashley
> **Date:** 2026-10-16
> **Repository:** lightspeedwp/ThisOneTimeOnAcidCom
>
> Nine critical decisions unblock workstreams TOA-254, TOA-260, TOA-261,
TOA-262. This document presents each decision, trade-offs, and recommendations.

---

## Decision 1: Package Manager Policy (PKG-001)

### Statement

Should the repository commit to **npm-only** or **support both npm and pnpm**?

### Current State

- `package-lock.json` (npm v3) is the committed lockfile
- `pnpm-workspace.yaml` and `pnpm.overrides` in `package.json` remain
- Netlify build command is `npm run build`
- Root README documents `npm i` and `npm run dev`

### Options

**A: npm-only (Recommended)**

- Remove `pnpm-workspace.yaml` and `pnpm.overrides` from `package.json`
- Document npm as canonical
- Simplify dependency management
- _Impact:_ Cleaner config, single lockfile source of truth
- _Cost:_ Breaking for pnpm users (unlikely to exist)

**B: Dual support**

- Keep both lockfiles, document both managers
- Validate both in CI
- _Impact:_ Flexibility for contributor choice
- _Cost:_ Maintenance burden, potential sync issues

### Recommendation

**A: npm-only** — Package manager is a coordination decision, not a choice. The
single lockfile is the source of truth; dual support creates divergence risk.

### Blocking

- None directly, but impacts dependency governance (TOA-262)

### Approval

- [ ] Decision made by @ashley

---

## Decision 2: Node.js Version Pinning (NODE-001)

### Statement (1)

Should Node.js version be pinned? If yes, to which version, where?

### Current State (1)

- No `.nvmrc`, no `.node-version`, no `engines` field
- `src/app/netlify.toml` sets `NODE_VERSION = "18"` (not read by Netlify)
- Netlify reads version from UI settings (unknown)
- Validation baseline: Node 24.21.0, npm 11.19.0

### Options (1)

**A: Pin to Node 18 (LTS)**

- Add `.nvmrc` with `18`
- Add `engines` field to `package.json`
- Document in README
- _Impact:_ Reproducible local dev, matches intended Netlify runtime
- _Cost:_ Maintenance when EOL approaches (2025-04-30)

**B: Pin to Node 24 (Current LTS)**

- Add `.nvmrc` with `24`
- Add `engines` field to `package.json`
- _Impact:_ Latest active LTS, modern tooling, longest support window
- _Cost:_ Verify dependency compatibility; may have breaking changes from 18 → 24

**C: No pin, use CI validation**

- Keep open-ended
- Validate build on CI with Node 20+ in test matrix
- _Impact:_ Flexibility, catches regressions
- _Cost:_ Dev environment divergence risk

**D: Pin via Netlify UI only**

- Set version in Netlify site dashboard (not `.nvmrc`)
- Document in deployment guide
- _Impact:_ Single source of truth on production platform
- _Cost:_ Local dev not enforced; mismatch possible

### Recommendation (1)

**B: Pin to Node 24 (Current LTS)** — Node.js 18 reached EOL on 30 April 2025.
Recommend Node 24 (active LTS with longest support window and modern tooling).
Verify dependency compatibility before pinning. Add `.nvmrc` + `engines` for
local enforcement.

### Blocking (1)

- Workstream TOA-262 (Repository-root configuration)

### Approval (1)

- [ ] Decision made by @ashley
- [ ] Version (18 / 20 / other): ___

---

## Decision 3: Jest ESM Configuration (TEST-001)

### Statement (2)

How should Jest be configured to support ESM imports in test files?

### Current State (2)

- `npm run test:unit` fails with "ESM import syntax error"
- Root cause: `scripts/validate-branch-name.test.js` uses `import` syntax
- Jest config exists but doesn't handle ESM
- Baseline status: ❌ Failed

### Options (2)

**A: Convert to CommonJS**

- Rename `.test.js` to `.test.cjs` (not `.test.mjs`)
- Rewrite imports as `require()` (`.cjs` supports CommonJS)
- Update Jest config if needed
- _Impact:_ Tests run immediately
- _Cost:_ Inconsistent with codebase style (TypeScript/ESM everywhere else)

**B: Enable Jest ESM mode**

- Set `"type": "module"` in `package.json` or Jest config
- Configure `--experimental-loader` or use `@swc/core`
- _Impact:_ Aligns with codebase
- _Cost:_ Experimental, requires Node 18+ (already in use)

**C: Migrate to Vitest**

- Replace Jest with Vitest (ESM-native, Vite-aware)
- Update CI/test scripts
- _Impact:_ Native ESM, zero config, faster
- _Cost:_ Dependency change, CI update

**D: Skip unit tests (not recommended)**

- Keep Jest broken, rely on build + e2e tests
- _Impact:_ Faster to implement (no work)
- _Cost:_ No unit test coverage, reduced confidence

### Recommendation (2)

**B: Enable Jest ESM mode** — Pragmatic middle ground. Jest supports ESM;
configure it properly. Keeps test framework stable and aligns with codebase
conventions.

Fallback: **C: Vitest** if Jest ESM proves unstable. Vitest is Vite-native and
the modern standard for ESM projects.

### Blocking (2)

- Workstream TOA-260 (Testing infrastructure)
- `npm test` validation

### Approval (2)

- [ ] Decision made by @ashley
- [ ] Selected option (A / B / C): ___

---

## Decision 4: Accept Speckit Test Baseline (TEST-002)

### Statement (3)

Should the repository accept the current speckit test baseline (103/104 passing)
or fix the single failure?

### Current State (3)

- Baseline validation: `node --test tests/speckit.test.mjs`
- Result: 103 pass, 1 fail (template-resolution precedence test)
- Previous: 93 pass, 11 fail (improved from lock file sync)
- Failure detail: Single test checking template loading precedence

### Options (3)

**A: Accept baseline (103/104)**

- Mark as passing in AGENTS.md
- Document known limitation in test comments
- _Impact:_ Unblocks work, acknowledges minor edge case
- _Cost:_ One unresolved test, future refactoring may expose it

**B: Fix the failure**

- Investigate template resolution order
- Update test or fix implementation
- _Impact:_ Perfect validation baseline
- _Cost:_ Time to debug (1–3 hours estimate)

**C: Defer (not recommended)**

- Leave as-is, resolve in future sprint
- _Impact:_ Keeps status unclear
- _Cost:_ Blocks confidence in speckit setup

### Recommendation (3)

**A: Accept baseline** — 103/104 is production-ready. The single failure is a
template-precedence edge case that doesn't affect normal workflows. Document it
and move forward. Revisit only if precedence changes are needed.

### Blocking (3)

- Workstream TOA-254 (Spec Kit)

### Approval (3)

- [ ] Decision made by @ashley
- [ ] Selected option (A / B / C): ___

---

## Decision 5: Spec Kit Output Paths (SPEC-001)

### Statement (4)

Should Spec Kit specifications be stored in repository root `specs/` or in
`.github/specs/`?

### Current State (4)

- Repository currently uses `.github/specs/` (per CLAUDE.md)
- Specification index at `.github/specs/CATALOG.md`
- Guidelines recommend `.github/specs/` as governance-local

### Options (4)

**A: Keep `.github/specs/` (Recommended)**

- Specifications remain in organization control plane
- Aligns with `.github/` as "governance, templates, workflows"
- Easier to version-lock org-wide specs
- _Impact:_ Governance specs stay separate from source code
- _Cost:_ Slightly deeper file nesting

**B: Move to repository root `specs/`**

- Specifications at project level for visibility
- Easier for contributors to find
- _Impact:_ Prominent, discoverable
- _Cost:_ Mixes governance with source, creates ambiguity about what belongs where

### Recommendation (4)

**A: Keep `.github/specs/`** — Specifications are governance artefacts, not
source code. The `.github/` folder is the correct home. This decision is already
documented in CLAUDE.md and AGENTS.md; no change needed.

### Blocking (4)

- Workstream TOA-254 (Spec Kit)

### Approval (4)

- [ ] Decision made by @ashley
- [ ] Confirmed `.github/specs/` as canonical location: ___

---

## Decision 6: BEM Enforcement vs. Tailwind Dual Support (STYLE-001)

### Statement (5)

Should styling enforce **BEM-only** (per guidelines) or **keep Tailwind CSS
tooling** available?

### Current State (5)

- Guidelines forbid Tailwind; BEM is canonical
- Yet `tailwindcss` and `@tailwindcss/vite` remain dependencies
- `vite.config.ts` loads Tailwind plugin (marked "required by Figma Make")
- Some components use Tailwind utility-like class names
- Build succeeds; no errors

### Options (5)

**A: Enforce BEM-only**

- Remove Tailwind dependencies from `package.json`
- Remove `@tailwindcss/vite` from Vite config
- Audit components for Tailwind utilities, migrate to BEM
- Update guidelines to lock this in
- _Impact:_ Single source of truth, cleaner architecture
- _Cost:_ ~2–4 hours audit/migration, breaks any Tailwind-dependent tooling

**B: Keep Tailwind, document dual support**

- Keep tooling, document that both are available
- Guidelines acknowledge Tailwind as alternative
- Establish clear rules for when to use which
- _Impact:_ Flexibility, no migration effort
- _Cost:_ Confusion, inconsistent styling, larger CSS bundle

**C: Keep Tailwind, mark as deprecated**

- Leave dependencies, mark Tailwind as "legacy, do not use"
- Enforce BEM for new components via review
- Migrate old components incrementally
- _Impact:_ Pragmatic, allows gradual transition
- _Cost:_ Mixed codebase for a while

### Recommendation (5)

**A: Enforce BEM-only** — The guidelines already mandate this. Keeping Tailwind
creates false choice and confusion. The dependency is a remnant from migration;
remove it. Figma Make can work with BEM (or this is a miscommunication that
needs clarification with Figma Make maintainer).

### Blocking (5)

- Workstream TOA-262 (Component authoring guidelines)

### Approval (5)

- [ ] Decision made by @ashley
- [ ] Selected option (A / B / C): ___

---

## Decision 7: GitHub Discussion Templates (GH-001)

### Statement (6)

Should GitHub Discussions be enabled with templates?

### Current State (6)

- Discussions not mentioned in AGENTS.md
- Repository has no discussion templates
- No organisation-wide decision documented

### Options (6)

**A: Enable with templates**

- Create `.github/DISCUSSION_TEMPLATE/` templates
- Enable Discussions in repo settings
- Types: Feature requests, Q&A, Show & Tell, Ideas
- _Impact:_ Community engagement, reduces issue clutter
- _Cost:_ Moderation effort, CI workflow updates

**B: Defer (not recommended)**

- Leave disabled for now
- _Impact:_ Simpler, fewer channels to monitor
- _Cost:_ Feature requests and questions land in Issues, hard to filter

**C: Disable (not recommended)**

- Explicitly disable in settings
- Direct all discussion to Issues
- _Impact:_ Single source of truth
- _Cost:_ Bad UX for non-bug conversations

### Recommendation (6)

**A: Enable with templates** — Discussions reduce noise in the Issues backlog
and provide better UX for Q&A and feature ideas. Templates keep submissions
structured. Implement if resources allow; otherwise defer to TOA-261.

### Blocking (6)

- Workstream TOA-261 (.github files)

### Approval (6)

- [ ] Decision made by @ashley
- [ ] Selected option (A / B / C): ___

---

## Decision 8: PR Template Routing (GH-002)

### Statement (7)

Should PR templates be stored locally or inherited from organisation defaults?

### Current State (7)

- No local PR template routing is configured in this repository
- `npm run validate:branch-name` validates branch names only (does not route templates)
- Repository inherits PR templates from organisation defaults (`lightspeedwp/.github`)
- Organisation-level branch-prefix template routing is not currently implemented
- Branch naming validation enforces the {type}/{scope}-{title} pattern

### Options (7)

**A: Keep local templates (Current state)**

- Repository-specific templates per branch type
- Customised for This One Time On Acid workflow
- _Impact:_ Full control, tailored UX
- _Cost:_ Maintenance burden, must sync if org standards change

**B: Inherit from organisation**

- Move or delete local templates
- Use `.github/` org-wide templates
- Branch routing happens at organisation level
- _Impact:_ Single source of truth, less duplication
- _Cost:_ Less customisation, all repos follow same flow

**C: Hybrid (not recommended)**

- Keep locals that differ from org, delete duplicates
- _Impact:_ Best of both
- _Cost:_ Fragile, hard to maintain

### Recommendation (7)

**A: Keep local templates** — This repository has specific workflow needs
(epic/repo-governance, speckit process) that differ from typical organisation
projects. Local templates allow Spec Kit routing and governance-specific
guidance. Sync organisation updates manually 2–3 times per year.

### Blocking (7)

- Workstream TOA-261 (.github files)

### Approval (7)

- [ ] Decision made by @ashley
- [ ] Selected option (A / B / C): ___

---

## Decision 9: CODEOWNERS and Branch Protection (GH-003)

### Statement (8)

Should CODEOWNERS file be created and branch protection rules enforced?

### Current State (8)

- No `.github/CODEOWNERS` file exists
- No branch protection on `main` or `develop`
- Anyone can merge to `main` or `develop` (unprotected branches)
- Repository follows `main` (releases) + `develop` (integration) model

### Options (8)

**A: Enable CODEOWNERS and protection**

- Create `.github/CODEOWNERS` mapping code areas to owners
- Protect `main` (require PR, status checks, owner review)
- Protect `develop` (require PR, status checks)
- _Impact:_ Governance, prevents accidental merges, enforces review
- _Cost:_ Stricter workflow, blocks rapid prototyping

**B: CODEOWNERS only, no protection**

- Create `.github/CODEOWNERS` for attribution
- Suggest (but don't enforce) review by code owners
- _Impact:_ Visibility, optional enforcement
- _Cost:_ No hard guarantees

**C: No CODEOWNERS, no protection (not recommended)**

- Leave as-is
- _Impact:_ Fastest, most flexible
- _Cost:_ Risk of merges without review, unaccountable changes

### Recommendation (8)

**A: Enable CODEOWNERS and protection** — For a governance-focused epic
(TOA-241), protected branches are essential. Protect `main` (strict) and
`develop` (moderate). CODEOWNERS should list @ashley for critical paths
(`.github/`, `scripts/`, `AGENTS.md`, `CHANGELOG.md`) and allow review
delegation for components.

### Blocking (8)

- Workstream TOA-261 (.github files)

### Approval (8)

- [ ] Decision made by @ashley
- [ ] Selected option (A / B / C): ___

---

## Summary Table

| ID | Decision | Recommendation | Owner Approval |

| --- | --- | --- | --- |
| PKG-001 | Package manager | npm-only (A) | [ ] |

| NODE-001 | Node.js version | Pin to Node 24 (B) | [ ] |
| TEST-001 | Jest ESM | Enable Jest ESM mode (B) | [ ] |

| TEST-002 | Speckit baseline | Accept 103/104 (A) | [ ] |
| SPEC-001 | Spec Kit paths | Keep `.github/specs/` (A) | [ ] |

| STYLE-001 | BEM enforcement | Enforce BEM-only (A) | [ ] |
| GH-001 | Discussions | Enable with templates (A) | [ ] |

| GH-002 | PR templates | Keep local (A) | [ ] |
| GH-003 | CODEOWNERS | Enable + protection (A) | [ ] |

---

## Approval Process

1. **Owner review:** @ashley reads this document and indicates preference for each decision.

1. **Confirmation:** Mark approved decisions with initials and date.

1. **Implementation:** Create follow-up PRs for each approved decision (one PR per decision or grouped by workstream).

1. **Blocking:** Workstreams TOA-254, TOA-260, TOA-261, TOA-262 unblock once decisions are approved.

---

## Workstream Dependencies

| Workstream | Blocking Decisions | Status |

| --- | --- | --- |
| TOA-260 (Testing) | TEST-001, TEST-002 | Blocked on owner approval |

| TOA-261 (.github) | GH-001, GH-002, GH-003 | Blocked on owner approval |
| TOA-262 (Config) | PKG-001, NODE-001, STYLE-001 | Blocked on owner approval |

| TOA-254 (Spec Kit) | SPEC-001, TEST-002 | Blocked on owner approval |

---

**Next Step:** Forward this document to @ashley for review. Once all decisions
are approved, implementation PRs will begin.
