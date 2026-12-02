# CLAUDE.md — ThisOneTimeOnAcidCom

> Repository-specific AI instructions for ThisOneTimeOnAcidCom. Read the
organisation-wide guidance first:
> -
[lightspeedwp/.github/CLAUDE.md](https://github.com/lightspeedwp/.github/blob/develop/CLAUDE.md)
> -
[lightspeedwp/.github/AGENTS.md](https://github.com/lightspeedwp/.github/blob/develop/AGENTS.md)
> - [Repository Root AGENTS.md](AGENTS.md) — Follow these rules for all
work in this session

## Shared custom skills and roles

Custom skills in `.claude/skills/` link to `.agents/skills/`. Native agent
files in `.claude/agents/` load the canonical instructions in `.agents/roles/`.
Edit the shared source for behaviour changes. Keep Spec Kit-generated skills
in their existing locations. See `.agents/README.md` for the layout.

## Dependency loading and verification limits

The twenty native adapters read their shared role from the repository root;
eight relevant roles now explicitly load required or conditional skills before
action. STOP for missing required sources. Skill loading does not approve
repair, installing dependencies, committing, remote changes or deployment.

Preserve all six individual Claude skill symlinks and the ten installer-owned
Claude Spec Kit skill files. Do not replace the whole skills directory with a
symlink or point generated Claude skills at Codex-generated files. Keep native
slash-command syntax and argument handling. Frontmatter and prose budgets do
not establish permission equivalence with other clients.

Workflow safety sections describe instruction contracts, not host-enforced
write guards. Analyze/converge use non-persisting prerequisite resolution;
converge appends only an approved block after snapshot/branch/path revalidation.
See `.agents/README.md` for runtime and executable-enforcement limits.

## Branch check before work

Follow `AGENTS.md` → **Branch check before every task** before editing files,
including when invoking Spec Kit skills. Use Ash's exact supplied or approved
branch name, validate it before creation and validate the checked-out branch
before edits. Read `.agents/skills/branch-validation/SKILL.md` and
`.agents/roles/branches-agent.md`; do not create agent/session branch names or
put unrelated work on the current branch. Keep the existing Lefthook checks
enabled for commits and pushes.

## 🎯 Active Initiatives

### Specification 004: Book Website Navigation — Complete ✅

**Status:** ✅ Complete (v1.0.0 release)  
**Branch:** `feat/spec-004-implementation` (ready for merge)  
**PR:** #699  
**Release Date:** 2026-12-02  
**Spec:** `.github/specs/004-book-website-navigation/`

**Three Deliverables Implemented:**

1. ✅ **Prompt 1 (Navigation Exposure):** Navigation exposure rules with dual-layer noindex enforcement, 8-item menu (removed /events, /speaking, /media), canonical domain migration (thisonetimeonacid.com), HTTP X-Robots-Tag headers, sitemap exclusions.

2. ✅ **Prompt 2A (Design Baseline):** Design system v2.0.0 with 116 CSS variables, 9-color palette (deepest-dark, dark-purple, lighter-dark, warm-cream, warm-tan, warm-brown, accent-pink, accent-yellow, accent-purple), typography tokens (Space Grotesk + Inter), theme switching infrastructure.

3. ✅ **Prompt 2B (Navigation Component):** Responsive navigation with drawerReducer state machine. Desktop (≥1024px) inline navigation 24px gap, tablet (768–1023px) inline wrap 8px/16px gap, mobile (<768px) toggle button + fixed drawer (80vw max 320px). Full WCAG 2.2 AA/AAA compliance: aria-current, 44×44px min sizes, 6:1+ focus contrast, keyboard navigation with focus containment, inert region management.

**Quality Gates Passed:**
- ✅ All 1169 tests passing
- ✅ Build validation passing
- ✅ Drift detection: no configuration drift
- ✅ CodeRabbit: all 4 issues resolved
  - Focus containment fixed (Tab key wrapping)
  - CSS selector specificity fixed (drawer visibility)
  - ES5 compatibility fixed (no nullish coalescing, optional chaining, for...of)
  - Toggle display fixed (removed duplicate flex declaration)
- ✅ CI checks passing
- ⏱️ Vercel preview: deployment rate-limited (account limit, not code issue)

**Next:** Human code review → merge to main

---

### Phase 2: Repository Restructuring & Canonical Governance Config

Consolidate duplicate governance config files into `lightspeedwp/.github`
(source of truth) and update all workflows to reference canonical files.

- **Status:** ✅ Complete (v1.0.0 release)
- **Branch:** `main` (merged 2026-11-09)
- **Spec:** `.github/specs/001-repo-governance-layout-and-agentic-workflows/`
- **Base Branch Policy:** All work branches derive from `main` (repository default). Figma Make and Netlify default to `main`, making it the canonical source for all feature and integration work.
- **Verification:** All 20 child issues mapped to 5 workstreams; 9 decisions approved and integrated

**Completed:**

- ✅ Workflows fetch canonical `.github/labels.yml`, `.github/issue-types.yml` from `lightspeedwp/.github`
- ✅ labeling-unified.yml updated to fetch labels and labeler configs from canonical org repository
- ✅ Local duplicate governance files removed (not committed to avoid drift)
- ✅ PR template routing via `lightspeedwp/.github` (inherited, no local duplication)
- ✅ Branch strategy updated: all feature work derives from `main` (no develop branch)
- ✅ All verification requirements satisfied:
  - Path consumers updated in workflows and documentation
  - Application behaviour preserved (build ✅, dev ✅, tests ✅)
  - Documentation complete (AGENTS.md, CONTRIBUTING.md, README.md)
  - Test discovery working (npm test:unit passes 608 tests)
  - Spec Kit routing verified (.github/specs/ canonical)
  - CI/CD stability confirmed (all 12 workflows deployed and tested)

### T011: Figma Make Project Access Validation

**Status:** ❌ Withdrawn (2026-12-01)

**Finding:** The Figma Make project only holds assets from ashshaw.makeup, the
site ThisOneTimeOnAcidCom was duplicated from. The live site has no media files,
so nothing is imported from Figma Make. The Figma extraction scripts, their tests
and the `recovered-assets/` pilot data were deleted. Spec 002 now covers a new
media library for original TOA assets.

## 🌳 Repository Structure

```text
ThisOneTimeOnAcidCom/
├── .github/
│   ├── specs/                          # Feature specifications (SpecKit)
│   │   └── 001-repo-governance-layout-and-agentic-workflows/
│   │       ├── spec.md                 # Requirements and acceptance criteria
│   │       ├── plan.md                 # Implementation plan
│   │       ├── tasks.md                # Actionable task breakdown
│   │       └── checklists/
│   │           └── requirements.md     # Quality validation checklist
│   └── workflows/                      # GitHub Actions workflows
│       └── labeling-unified.yml        # Canonical labeling workflow
├── scripts/                            # Node tooling scripts
├── src/
│   ├── styles/
│   │   └── default-shadcn-theme.css   # shadcn/ui theme variables
│   └── ...
├── CLAUDE.md                           # This file (repo-specific guidance)
└── ...

```text

## 🔗 Branch Naming (From lightspeedwp/.github)

**Required pattern:** `{type}/{scope}-{title}`

Examples for this repo:

- ✅ `feat/figma-asset-recovery`
- ✅ `fix/labeling-workflow-routing`
- ✅ `docs/spec-001-phase2-governance`
- ❌ `claude/governance-audit` — FORBIDDEN (Claude Code reserved)
- ❌ `copilot/fix-something` — FORBIDDEN (GitHub Copilot reserved)

**Before pushing:**

```bash
npm run validate:branch-name -- --branch <your-branch>

```text

## 📋 Specification-First Workflow

All feature work follows this sequence:

1. Create branch with correct naming pattern (see Branch Naming above)

1. Run `/speckit-specify` to create `.github/specs/{feature}/spec.md`

1. Complete spec with requirements, success criteria, assumptions

1. Run `/speckit-clarify` to resolve ambiguities

1. Run `/speckit-plan` to create implementation plan

1. Run `/speckit-tasks` to decompose into actionable tasks

1. Implement, commit, push, then create draft PR

### Recent Specifications

| ID | Feature | Link | Status |
|---|---------|------|--------|
| 004 | Book Website Navigation | [Spec](./.github/specs/004-book-website-navigation/) | ✅ Complete (v1.0.0) |
| 001 | Repository Governance & Agentic Workflows | [Spec](./.github/specs/001-repo-governance-layout-and-agentic-workflows/) | ✅ Complete (v1.0.0) |

## 🚀 Key Development Commands

```bash

# Install dependencies

npm ci

# Run all tests

npm test

# Validate branch name

npm run validate:branch-name

# Format code

npm run format

```text

## 🔐 Governance Files (LOCKED)

These files are canonically maintained in `lightspeedwp/.github` and synced to
ThisOneTimeOnAcidCom:

| File | Source | Purpose | Status |
|------|--------|---------|--------|
| `.github/labels.yml` | `lightspeedwp/.github` | Label definitions (158 labels) | 🔒 LOCKED |
| `.github/issue-types.yml` | `lightspeedwp/.github` | Issue type definitions | 🔒 LOCKED |
| `.github/ISSUE_TEMPLATE/*.md` | `lightspeedwp/.github` | Issue templates (26 templates) | 🔒 LOCKED |
| `.github/PULL*REQUEST*TEMPLATE/*.md` | `lightspeedwp/.github` | PR templates (19 templates) | 🔒 LOCKED |

**To request changes:** Open an issue on `lightspeedwp/.github` with
`[LABEL-UPDATE-REQUEST]`, `[ISSUE-TYPE-UPDATE-REQUEST]`, or
`[TEMPLATE-UPDATE-REQUEST]` tag.

## 📝 Coding Standards

- **Language:** UK English (optimise, organisation, colour)
- **JavaScript/TypeScript:** ESLint + Prettier (WordPress Coding Standards
  adapted)
- **CSS:** CSS variables follow shadcn/ui conventions
- **Tests:** Jest for Node.js scripts; use clear, testable scenarios
- **Security:** Validate all input, escape all output, never commit secrets
- **Accessibility:** WCAG 2.2 AA minimum

## 🔄 Workflow Integration

### Labeling Workflow (`labeling-unified.yml`)

The workflow now fetches canonical governance files from `lightspeedwp/.github`
at runtime:

```yaml

- name: Fetch canonical labeler.yml from lightspeedwp/.github
  run: |
    mkdir -p .github
    gh repo clone lightspeedwp/.github /tmp/github-repo -- --depth 1
    cp /tmp/github-repo/labeler.yml .github/labeler.yml

```text

This ensures:

- ✅ No local duplicate configs
- ✅ Single source of truth
- ✅ Automatic sync with org-wide changes
- ✅ No configuration drift

## 🎯 Current Work

### Specification 004 Implementation (Complete) ✅

- ✅ Prompt 1: Navigation Exposure — merged to main
- ✅ Prompt 2A: Design Baseline — merged to main
- ✅ Prompt 2B: Navigation Component — PR #699 ready for merge
- ✅ All CodeRabbit issues resolved (4/4 fixes verified)
- ✅ All CI checks passing
- ⏳ Awaiting human code review and merge approval

### Next Steps

After Spec 004 merges:
1. Plan Spec 005 (Reader Access) implementation
2. Plan Spec 002 (Media Library) Phase 2b
3. Continue incremental feature delivery

## 📚 Related Documentation

- [Specification Catalog](./github/specs/CATALOG.md) — All active specifications
  [lightspeedwp/.github/CLAUDE.md](https://github.com/lightspeedwp/.github/blob/develop/CLAUDE.md)
  — Organisation-wide guidance
  [lightspeedwp/.github/AGENTS.md](https://github.com/lightspeedwp/.github/blob/develop/AGENTS.md)
  — AI agent rules
- `.github/workflows/` — GitHub Actions workflows
- `.github/specs/` — SpecKit feature specifications

---

*Maintained by Claude Haiku 4.5 and team*
Last updated: 2026-12-02
