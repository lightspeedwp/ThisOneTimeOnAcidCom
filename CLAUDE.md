# CLAUDE.md — ThisOneTimeOnAcidCom

> Repository-specific AI instructions for ThisOneTimeOnAcidCom. Read the
organisation-wide guidance first:
> -
[lightspeedwp/.github/CLAUDE.md](https://github.com/lightspeedwp/.github/blob/develop/CLAUDE.md)
> -
[lightspeedwp/.github/AGENTS.md](https://github.com/lightspeedwp/.github/blob/develop/AGENTS.md)
> - [Repository Root AGENTS.md](AGENTS.md) — Follow these rules for all
work in this session

## 🎨 Design System Guidance

**Primary Reference:** Read these before CSS/design token work:

1. **[DESIGN-SYSTEM-GUIDELINES.md](/.github/docs/design-system/DESIGN-SYSTEM-GUIDELINES.md)** (Master Reference)
   - Unified naming convention across SCSS, CSS, JS/TS, JSON, Markdown
   - 180+ tokens organized by 8 categories
   - Usage patterns for all file types
   - Enforcement rules & validation

2. **[DESIGN-TOKEN-INVENTORY.md](/.github/docs/design-system/DESIGN-TOKEN-INVENTORY.md)** (Complete Catalog)
   - All 180+ tokens with RGB values
   - Quick reference by category
   - WCAG compliance notes

3. **[DESIGN-SYSTEM-MIGRATION-ROADMAP.md](/.github/specs/008-css-migration-phase2/DESIGN-SYSTEM-MIGRATION-ROADMAP.md)** (Timeline)
   - Specs 008/009/010 consolidated roadmap
   - Locked decisions & success metrics
   - Implementation dependencies

**Key Principle:** Always use design tokens or CSS variable names in all files (SCSS, CSS, JS/TS, JSON, Markdown). Never hardcode colors, spacing, or typography values.

---

## 📊 Specification Catalog Maintenance

**Purpose:** Keep [.github/specs/CATALOG.md](./.github/specs/CATALOG.md) as the **single source of truth** for all 9 canonical specifications, their status, dependencies, and next actions.

**Key Principle:** Specification sprawl is the enemy. Without active maintenance, duplicate specs accumulate, blocking decisions pile up, and developers don't know which spec to implement. This catalog prevents that.

### Registry Consolidation (Dec 11, 2026)

**Issue Resolved:** Spec 008 numbering conflict (5 specs claimed same ID) and 15 orphaned/duplicate specs causing registry confusion.

**Action Taken:**
- ✅ Archived 15 orphaned/duplicate specs to `.github/specs/archive/`
- ✅ Identified canonical Spec 008 as `008-css-migration-phase2` (CSS Migration & Page Design Alignment)
- ✅ Consolidated Spec 006 variants (4 folders) into Spec 005
- ✅ Cleaned root-level spec folders (now 9 canonical specs only)
- ✅ Documented consolidation in [archive/CONSOLIDATION_LOG.md](./.github/specs/archive/CONSOLIDATION_LOG.md)

**Result:**
- **Canonical Specs:** 9 (001–005, 007–010)
- **Archived Specs:** 15 (deprecated, consolidated, orphaned)
- **Next Available Spec ID:** 012 (Spec 011 reserved for infrastructure cascade work)
- **Archive Location:** `.github/specs/archive/{orphaned,consolidated,deprecated}/`

**Reference:** [Consolidation Log](./.github/specs/archive/CONSOLIDATION_LOG.md) explains each decision and provides historical context.

### When to Update

1. **Monthly Sync (1st of each month)** — Refresh status across all active specs
2. **After Status Changes** — Spec phase completes, decision locks, or new duplicate discovered
3. **Before Q Planning** — Align roadmap with current spec state
4. **On Annual Review (Jan 1)** — Deep audit to consolidate duplicates and retire stale specs

### How to Update (Systematic Process)

1. **Status Check** — Read first 50 lines of each active spec.md for current phase
2. **% Complete Calculation** — Count tasks completed vs. total (from tasks.md if available)
3. **Dependencies Review** — Verify blocking dependencies are still correct
4. **Parallelization Analysis** — Identify any new parallel-safe specs
5. **Update Matrix** — Refresh status matrix rows with new data
6. **Identify Blockers** — Flag any specs stalled >60 days without decision
7. **Commit** — `git commit -m "chore: update CATALOG.md spec status (monthly sync)"`

### Key Responsibilities

- **Catalog is owned by:** Ash Shaw (ashley@lightspeedwp.agency)
- **Updates can be made by:** Any developer/agent working on specs
- **Can be read by:** Everyone (reference-only; no permissions needed)
- **Breaking changes require:** Owner decision + amendment to DECISIONS-ROADMAP.md

### File Organization Rule

**`.github/specs/` root contains ONLY:**
- `CATALOG.md` ← This file (source of truth)

**Everything else in subfolders:**
- Specification folders: `001-repo-governance-layout-and-agentic-workflows/`, `002-media-library/`, etc.
- Governance decisions: `001-repo-governance/decisions/` ← DECISIONS-ROADMAP.md, etc.
- Governance handoff: `001-repo-governance/handoff/` ← HANDOFF-SPEC-001-TO-NEXT.md, etc.
- CSS migration reference: `008-css-migration/` ← DESIGN-SYSTEM-MIGRATION-ROADMAP.md

**Design system docs (`.github/docs/design-system/`):**
- `DESIGN-SYSTEM-GUIDELINES.md` ← 180+ tokens, master reference
- `DESIGN-TOKEN-INVENTORY.md` ← Token catalog with RGB values
- `DESIGN-TOKEN-INVENTORY.md` ← Token catalog with RGB values

### Related Documentation

- **[CATALOG.md](./.github/specs/CATALOG.md)** — Full status matrix + parallelization roadmap
- **[DECISIONS-ROADMAP.md](./.github/specs/001-repo-governance/decisions/DECISIONS-ROADMAP.md)** — All approved governance decisions (SPEC-001–STYLE-001)
- **[HANDOFF-SPEC-001-TO-NEXT.md](./.github/specs/001-repo-governance/handoff/HANDOFF-SPEC-001-TO-NEXT.md)** — State at end of Phase 9

---

## 🔄 Maintaining CATALOG.md — Future Sessions

### Quick Start: Create New Chat with Master Prompt

**When:** Monthly (1st of each month), after spec phase completion, or before Q planning  
**Where:** New Claude Code session at [claude.ai](https://claude.ai)  
**Time:** ~2 hours for full audit; 30 min for incremental updates

#### Step 1: Create New Chat with Full Master Prompt

1. Open **New Chat** at [claude.ai/code](https://claude.ai/code)
2. **Paste the entire prompt below** into the message box
3. Press **Send** — the new session inherits full context and runs the audit

#### Master Prompt for CATALOG.md Refresh

```markdown
# Task: Refresh CATALOG.md Specification Status — Monthly Audit

## Context
Single source of truth for all 19 specifications needs quarterly/monthly refresh.
Previous audit: `.github/specs/CATALOG.md` (Dec 10, 2026).

## Branch & PR Strategy
- **Branch name:** `docs/spec-catalog-monthly-refresh` (or add date: `docs/spec-catalog-refresh-2027-01`)
- **PR title:** Chore: Update CATALOG.md spec status (monthly refresh)
- **Target:** main

## Phase 1: Status Analysis (Using `/speckit-analyze`)

Run `/speckit-analyze` on each spec folder to extract:
1. **Status** (Planned, In Progress, Complete, Blocked)
2. **% complete** (task count: X/Y from tasks.md)
3. **Dependencies** (what blocks, what this blocks)
4. **Parallelization** (can run with which other specs)
5. **Next actionable step** (what happens next)

**Specs to analyze (priority order):**
- Active specs with recent changes (from git log)
- Specs marked "Blocked" or ">60 days since last update"
- Specs with new phases or decisions since last refresh
- All remaining specs (cycle through every ~3 months)

## Phase 2: CATALOG.md Refresh

Update `.github/specs/CATALOG.md` with:

1. **Status Matrix** — Refresh rows for changed specs only
   - Update: Status, % Complete, Phase, Dependencies
   - Identify new parallelization opportunities
   
2. **Recommended Next Actions** — Priority 1–3
   - What 3 specs should start this cycle
   - What's blocked and why
   - Timeline for Q1 2027 alignment

3. **Last Updated Timestamp** — `<!-- Updated: 2027-01-XX -->`

## Phase 3: Validation & Commit

- Verify no broken links in CATALOG.md
- Confirm all spec folders referenced exist
- Run `npm run validate:branch-name -- --branch docs/spec-catalog-monthly-refresh`
- Commit: `git commit -m "chore: update CATALOG.md spec status (monthly refresh)"`
- Create draft PR (do not merge unless all checks pass)

## Success Criteria

- ✅ All active specs analyzed with `/speckit-analyze`
- ✅ CATALOG.md rows updated with fresh status/% complete
- ✅ Dependencies and parallelization reviewed
- ✅ Next actions identified for 3 priority specs
- ✅ No broken links or missing specs
- ✅ Branch validated before push
- ✅ PR ready for review

## Additional Notes
- **For incremental updates:** Only analyze specs with recent changes (check git log)
- **For annual deep audit (Jan 1):** Run full analysis on all 19 specs
- **If duplicates found:** Flag in "Recommended Next Actions" for consolidation
```

#### Step 2: Monitor the Session

The new session will:
1. ✅ Analyze each spec with `/speckit-analyze`
2. ✅ Rebuild CATALOG.md status matrix
3. ✅ Identify blockers and parallelization opportunities
4. ✅ Create PR #XXX ready for review
5. ✅ Notify you when complete

---

### Monthly Maintenance Workflow

**Timeline:** 1st of each month (or trigger on demand)

```bash
# Every month on day 1 at 09:00 UTC:
# 1. Create new chat with Master Prompt (above)
# 2. Session runs full analysis (2 hours)
# 3. PR created: docs/spec-catalog-monthly-refresh → main
# 4. Review and merge (5 min)
```

**Typical monthly rhythm:**
- **Week 1:** Refresh CATALOG.md (1st of month)
- **Week 2–4:** Execute work from "Recommended Next Actions"
- **End of month:** Prep next month's priority specs

---

### For Incremental Updates (Between Monthly Cycles)

When a spec phase completes or a decision locks **between months**, run a quick update:

**Quick 30-min Update Template:**

```markdown
# Task: Incremental CATALOG.md Update — Spec Phase Change

## Changed Spec(s)
- Spec 008: Phase 1 → Phase 2 (hex replacements starting)
- Spec 010: Completed → Archive

## Branch
- **Name:** `docs/spec-catalog-update-spec-008-phase-2`
- **PR title:** Chore: Update CATALOG.md — Spec 008 Phase 2 start

## Steps
1. Run `/speckit-analyze .github/specs/008-css-migration-phase2`
2. Update CATALOG.md row: Status, % Complete, Phase, Next Step
3. Review dependencies: Does this unblock Spec 005?
4. Commit: `git commit -m "chore: update CATALOG.md — Spec 008 to Phase 2"`
5. Create PR (auto-merge OK if all checks pass)

## Success
- ✅ Spec 008 row updated
- ✅ Blocking dependencies reviewed
- ✅ No other changes to CATALOG.md
```

---

### Catalog Ownership & Permissions

| Role | Responsibility |
|------|-----------------|
| **Owner** | Ash Shaw (ashley@lightspeedwp.agency) — approved decisions, breaking changes |
| **Maintainers** | Any agent/developer working on specs — incremental updates, monthly refresh |
| **Readers** | Everyone — reference-only, no permissions needed |

**When You Need Owner Approval:**
- Major restructuring of CATALOG.md layout
- Retiring 3+ duplicate specs
- Changing file organization rules
- Amending DECISIONS-ROADMAP.md

---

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

## 👤 Solo Development

**This project is maintained by a single developer (Ash Shaw).** All work is done individually without team coordination. Adjust planning and timelines accordingly:
- No team handoffs or dependencies
- Solo code review (self-review before merge)
- Flexible scheduling (can pause/resume at any time)
- Prioritize high-impact work over completeness

## Branch check before work

Follow `AGENTS.md` → **Branch check before every task** before editing files,
including when invoking Spec Kit skills. Use your exact supplied or approved
branch name, validate it before creation and validate the checked-out branch
before edits. Read `.agents/skills/branch-validation/SKILL.md` and
`.agents/roles/branches-agent.md`; do not create agent/session branch names or
put unrelated work on the current branch. Keep the existing Lefthook checks
enabled for commits and pushes.

## 🎯 Active Initiatives

### Specification 004: Book Website Navigation — Complete ✅

**Status:** ✅ Merged to main (v1.0.0 release)  
**Branch:** `feat/spec-004-implementation` (merged)  
**PR:** #699 (merged Dec 3, 2026)  
**Release Date:** 2026-12-02  
**Spec:** `.github/specs/004-book-website-navigation/`

**Three Deliverables Implemented & Merged:**

1. ✅ **Prompt 1 (Navigation Exposure):** Navigation exposure rules with dual-layer noindex enforcement, 8-item menu (removed /events, /speaking, /media), canonical domain migration (thisonetimeonacid.com), HTTP X-Robots-Tag headers, sitemap exclusions.

2. ✅ **Prompt 2A (Design Baseline):** Design system v2.0.0 with 116 CSS variables, 9-color palette (deepest-dark, dark-purple, lighter-dark, warm-cream, warm-tan, warm-brown, accent-pink, accent-yellow, accent-purple), typography tokens (Space Grotesk + Inter), theme switching infrastructure.

3. ✅ **Prompt 2B (Navigation Component):** Responsive navigation with drawerReducer state machine. Desktop (≥1024px) inline navigation 24px gap, tablet (768–1023px) inline wrap 8px/16px gap, mobile (<768px) toggle button + fixed drawer (80vw max 320px). Full WCAG 2.2 AA/AAA compliance: aria-current, 44×44px min sizes, 6:1+ focus contrast, keyboard navigation with focus containment, inert region management.

**Quality Gates Passed:**
- ✅ All 1169 tests passing
- ✅ Build validation passing
- ✅ Drift detection: no configuration drift
- ✅ CodeRabbit: all 4 issues resolved
- ✅ CI checks passing
- ✅ Merged to main on Dec 3, 2026

**Status:** ✅ COMPLETE (no further action required)

---

### Specification 002: Media Library — Provider Evaluation (Q1 2027)

**Status:** 📋 Planning (evaluation Jan 13–27, 2027)  
**Branch:** `feat/spec-002-provider-eval` (to create)  
**Spec:** `.github/specs/002-media-library/`  
**Decision Date:** Jan 25, 2027  
**Timeline:** 15-day evaluation with 6 phases

**Provider Decision (LOCKED):**
- 🥇 **Primary:** Git LFS + CDN ($500–1K/year for 100GB)
  - Cost leader (5–8x cheaper than alternatives)
  - Version control audit trail (critical for Spec 005 reader access)
  - Portable (no vendor lock-in)
  - Team-familiar (Git-based workflow)
  
- 🥈 **Fallback:** Netlify Blobs ($5–8K/year for 100GB)
  - Only if Git LFS team adoption friction unmanageable
  - 48-hour pivot plan if LFS SLA/adoption fails
  
- 🥉 **Alternative:** Cloudinary (not recommended)
  - Overkill for TOA use case; expensive ($2.5–3.5K/year)

**Evaluation Framework:**
- Phase 1 (Days 1–2): Framework setup + asset preparation
- Phase 2 (Days 3–5): Git LFS+CDN testing (primary focus)
- Phase 3 (Days 6–8): Netlify Blobs testing (fallback)
- Phase 4 (Days 9–11): Cloudinary testing (alternative)
- Phase 5 (Days 12–14): Analysis & recommendation lock
- Phase 6 (Day 15): Spec 002 update + Phase 2b issues

**Success Criteria:**
- ✅ All 3 providers tested (upload, retrieval, cost, adoption)
- ✅ Metrics normalized across providers
- ✅ Decision locked by Jan 25
- ✅ Spec 002 updated by Jan 27
- ✅ Phase 2b issues filed for Feb start

**Budget:** $1–2K/year (Git LFS+CDN primary) or $5–8K (Netlify fallback)

---

### Specification 005: Reader Access — Planning (Q1 2027)

**Status:** 📋 Planning (research Feb 1–28, 2027)  
**Timeline:** Spec 005 `spec.md` ready by Feb 28  
**Implementation:** March 2027 start (after Spec 002 decision)

**Research Questions:**
- Authentication: GitHub login? Email? Anonymous?
- Access control: Public read? Private chapters? Bookmarks?
- Display format: Web view? PDF export? Print-friendly?
- Metadata tracking: Reading progress? Annotations? Sharing?
- Integration: With media library? Asset rendering in reader context?

**Next:** Schedule Feb 1 research kickoff with Ash

---

### Specification 008: CSS Migration & Page Design Alignment (Phase 2) — Complete ✅

**Status:** ✅ Tiers 1–3 complete (105/105 CSS files migrated)  
**Branch:** `feat/spec-008-tier1-pages`  
**PR:** #791 (ready for review/merge)  
**Spec:** `.github/specs/008-css-migration-phase2/`  
**Solo Developer:** Ash Shaw

**Completion Summary:**
- ✅ **Tier 1 (15 files):** Primary content pages — homepage, about, contact, events, press, etc.
- ✅ **Tier 2 (30 files):** Secondary pages — portfolio, blog, timeline, components, theme UI
- ✅ **Tier 3 (60 files):** Utility pages — ebook, galleries, modals, animations, helpers
- ✅ All 105 CSS files migrated to design system v2.0 tokens
- ✅ 1,690 unit tests passing
- ✅ CSS linting clean; no visual regressions
- ✅ 4 responsive breakpoints verified (320px, 768px, 1024px, 1366px)
- ✅ WCAG 2.2 AA compliance verified

**Migration Approach:**
- In-system colors only: mapped pure white/black to design tokens (warm-cream RGB, deepest-dark RGB)
- Preserves decorative out-of-system colors (neon glows) for future design system extension
- Maintains opacity values: `rgb(246 242 235 / X%)`
- Zero hardcoded colors from 9-color palette; all mapped to tokens

**Pending (PR #799):**
- Final audit for any remaining hardcoded color values
- Identify gaps in color variables for decorative colors
- Create new color tokens if design system needs extension
- Ensure 100% token coverage across all 105 files

**Quality Gates:**
- ✅ All 1,690 tests passing
- ✅ CSS linting passed
- ✅ Build validation passed
- ✅ No configuration drift
- ✅ WCAG 2.2 AA/AAA compliance

**Current Status (Dec 10, Update 2):**
- ✅ Completed: Hardcoded color audit (1,312 instances identified)
  - 416 hex color instances
  - 896 RGB/RGBA color instances
- ✅ Completed: Added 50+ RGB design token variants to `_design-tokens.scss`
- ✅ Completed: Created 3-phase remediation strategy
  - Phase 1: Safe hex replacements (~220 instances)
  - Phase 2: RGB opacity variants (~100 instances)
  - Phase 3: Review custom/decorative colors (~50 instances)
- ✅ Completed: Documentation committed to spec directory
  - HARDCODED-COLOR-AUDIT.md
  - REMEDIATION-STRATEGY.md
  - CLARIFICATION-AUDIT-FINDINGS.md
  - IMPLEMENTATION-PLAN-PHASE-123.md
  - TASK-BREAKDOWN-PHASES-1-3.md (41 actionable tasks)
- ⏳ In Progress: Phase 1 remediation (safe hex replacements)
  - Branch: `feat/spec-008-hard-coded-audit`
  - PR: #792 (draft, audit & tokens ready)
  - Next: Begin remediating top 5 high-impact files

**Decision:** ✅ **PROCEED with Phase 1 remediation Dec 11**  
**Approval:** Locked (Claude + Ash)  
**Next:** Complete Phase 1 hex replacements by Dec 12; merge PR #792 to main by Dec 15

---

### Specification 010: CSS Token Modernization — Complete ✅

**Status:** ✅ Complete (all 5 phases delivered)  
**Branch:** `main` (merged Dec 10, 2026)  
**PRs:** #784 (Phase 3), #788 (Phase 4), #789 (Phase 5)  
**Spec:** `.github/specs/010-css-token-modernization/`

**All Phases Complete:**

1. ✅ **Phase 1:** Semantic CSS naming convention (12 categories, 116+ tokens)
2. ✅ **Phase 2:** Backward-compatible alias layer in `_globals.scss`
3. ✅ **Phase 3:** 128 CSS/SCSS files migrated (4,096+ variables)
   - Removed brutalist theme entirely
   - All token categories: colors, spacing, typography, shadows, borders, z-index, gradients
4. ✅ **Phase 4:** 8 React/TypeScript components updated (38 hardcoded references → semantic)
   - Components: ThemeProvider, ThemeSwitcher, SectionCard, NeonPulseWrapper, SocialLinks, BlogMegaMenu, PortfolioMegaMenu, StyleGuidePage, JournalSinglePage, TimelinePage
5. ✅ **Phase 5:** Complete testing & validation
   - 1,690+ unit tests passing
   - 8 key pages visual regression tested
   - Performance baseline documented
   - WCAG 2.2 AA accessibility compliance verified

**Token Migration (Before → After):**
- `--wp--preset--color--neon-pink` → `--color-neon-pink`
- `--wp--preset--spacing--md` → `--spacing-md`
- `--wp--preset--font-size--lg` → `--font-size-lg`

**Quality Gates All Passing:**
- ✅ Build validation (2–3s, zero errors/warnings)
- ✅ All tests passing (1,690+ suite)
- ✅ Pre-commit/pre-push hooks validated
- ✅ CI/CD workflows passing
- ✅ No breaking changes (backward-compatible via aliases)

**Documentation:**
- ✅ Naming convention guide (`.github/specs/010-css-token-modernization/NAMING-CONVENTION.md`)
- ✅ Migration path & breaking changes (`.github/specs/010-css-token-modernization/MIGRATION-PATH.md`)
- ✅ Full test, build, visual, and performance results captured

**Decision:** ✅ **SPEC 010 COMPLETE** (Dec 10, 2026)  
**Approval:** Locked (Claude + Ash)  
**Next:** Available for deployment or integration with other specs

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

| ID | Feature | Link | Status | Decision |
|---|---------|------|--------|----------|
| 004 | Book Website Navigation | [Spec](./.github/specs/004-book-website-navigation/) | ✅ Complete (v1.0.0) | 🔒 Merge to main (Dec 3) |
| 002 | Media Library | [Spec](./.github/specs/002-media-library/) | 📋 Evaluation (Jan 13–27) | 🔒 Git LFS+CDN primary |
| 005 | Reader Access | [Spec](./.github/specs/005-reader-access/) | 📋 Planning (Feb 2027) | 🔒 Research Feb 1–28 |
| 001 | Repository Governance & Agentic Workflows | [Spec](./.github/specs/001-repo-governance-layout-and-agentic-workflows/) | ✅ Complete (v1.0.0) | — |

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

## 🎯 Current Work & Locked Decisions

### Decision Approvals (Locked Dec 3, 2026)

| Decision | Status | Timeline | Details |
|----------|--------|----------|---------|
| **D1: Merge Spec 004** | ✅ **LOCKED** | Dec 3–5, 2026 | PR #699 → main, tag v1.0.0 |
| **D2: Spec 002 Evaluation** | ✅ **LOCKED** | Jan 13–27, 2027 | 15-day provider evaluation |
| **D2a: Primary Provider** | ✅ **LOCKED** | Jan 25, 2027 | Git LFS+CDN ($1–2K/year) |
| **D2b: Fallback** | ✅ **LOCKED** | Jan 26, 2027 | Netlify Blobs (if friction) |
| **D3: Spec 005 Planning** | ✅ **LOCKED** | Feb 1–28, 2027 | Research & spec draft |
| **D8: Annual Budget** | ✅ **LOCKED** | — | $1–2K/year (Spec 002) |

### Immediate Actions (This Week)

1. **Merge Spec 004** (Dec 3–5)
   - Review PR #699 (1–2 hrs)
   - Merge to main
   - Tag v1.0.0
   - Update CHANGELOG.md
   - Close related issues (#680–#690)

2. **Prep Spec 002 Evaluation** (Dec 3–Jan 10)
   - Set up provider sandboxes (GitHub LFS, Netlify, Cloudinary)
   - Prepare test assets (5 files, ~1MB)
   - Build evaluation harness (Node.js timing + cost calc)
   - Document API credentials (secure vault)

3. **Archive Old Work** (Dec 3)
   - Close Phase 2 governance issues
   - Close T011 Figma Make (superseded by Spec 002)
   - Archive old decision working docs

### Next Steps

**Week 1 (Dec 3–10):**
1. ✅ Merge Spec 004 to main
2. ✅ Archive Phase 2 + T011
3. ✅ Begin Spec 002 prep (provider sandboxes, test assets)

**Week 2–4 (Dec 10–Jan 10):**
4. ✅ Finalize evaluation harness
5. ✅ Confirm team availability for Jan 13–27

**Q1 2027 (Jan 13–Feb 28):**
6. ✅ Execute Spec 002 evaluation (Jan 13–27, 15 days)
7. ✅ Lock provider decision (Jan 25)
8. ✅ Merge Spec 002 update + Phase 2b issues (Jan 27)
9. ✅ Begin Spec 005 research (Feb 1–28)
10. ✅ Start Phase 2b implementation (Feb 1, parallel to Spec 005)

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
Last updated: 2026-12-03  
Decisions locked: D1, D2, D2a, D2b, D3, D8
