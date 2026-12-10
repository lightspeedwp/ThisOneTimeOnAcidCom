# Specification Catalog

Complete index of all active and archived specifications for
ThisOneTimeOnAcidCom repository governance and feature development.

---

## Active Specifications

| ID | Feature | Title | Status | Owner | Created | Updated | Link |

| --- | --- | --- | --- | --- | --- | --- | --- |
| 001 | repo-governance-toa-241 | Repository Governance, Layout and Agentic Workflows | Complete | @ashley | 2026-10-17 | 2026-11-09 | [.github/specs/001-repo-governance-layout-and-agentic-workflows/](./001-repo-governance-layout-and-agentic-workflows/) |

| 002 | media-library | TOA Media Library Strategy and Asset Recovery | Phase 2c Complete | @ashley | 2026-10-17 | 2026-12-02 | [.github/specs/002-media-library/](./002-media-library/) |
| 003 | guidelines-refactor | Guidelines Refactor (TOA-358) | Implemented | @ashley | 2026-10-24 | 2026-10-24 | [.github/specs/003-refactor-guidelines/](./003-refactor-guidelines/) |

| 004 | book-website-make | Book Website Figma Make Prompt Pack | Draft | @ashley | 2026-11-09 | 2026-11-09 | [.github/specs/004-book-website-make/](./004-book-website-make/) |
| 005 | reader-access | Reader Access: Email Verification, Session Management, Recovery | In Progress (see tasks.md "Remaining to finish") | @ashley | 2026-11-12 | 2026-11-26 | [.github/specs/005-reader-access/](./005-reader-access/) |

| 007 | book-distribution | Book Distribution Pages (Newsletter, Read the Draft, Ebook) | Draft | @ashley | 2026-12-01 | 2026-12-01 | [.github/specs/007-book-distribution-pages/](./007-book-distribution-pages/) |
| 008 | sass-design-system | SASS Design System Migration | Phase 1C Complete | @ashley | 2026-12-02 | 2026-12-10 | [.github/specs/008-sass-design-system-migration/](./008-sass-design-system-migration/) |

| 009 | sass-token-enforcement | SASS/CSS Token Enforcement & Compliance | Draft | @ashley | 2026-12-04 | 2026-12-09 | [.github/specs/009-sass-css-token-implementation/](./009-sass-css-token-implementation/) |
| 010 | performance-scale | Performance & Scale (cascade from Specs 005–007) | Draft | @ashley | 2026-12-03 | 2026-12-04 | [.github/specs/010-performance-scale/](./010-performance-scale/) |

---

## Specification Template

Each specification lives in `.github/specs/{NNN-feature-slug}/` with this
structure:

```text
.github/specs/{NNN-feature-slug}/
├── spec.md               ← Requirements, user stories, acceptance criteria
├── plan.md               ← Technical design, architecture, technology choices
├── research.md           ← Investigation, decisions, rationale
├── tasks.md              ← Actionable task breakdown for implementation
├── checklists/           ← Quality gates and verification requirements
│   ├── requirements.md   ← Specification completeness checklist
│   ├── integration.md    ← Cross-domain consistency checks
│   └── {custom}.md       ← (Optional) reviewer-defined quality checklists
├── contracts/            ← (Optional) API specs, interfaces, test contracts
├── data-model.md         ← (Optional) Entity definitions and relationships
└── quickstart.md         ← (Optional) Integration scenarios and setup guide

```text
**Numbering:** Specifications are numbered sequentially (001, 002, 003…) in the
order they are created. The next new specification will be 009.

---

## How to Use This Catalog

### Find a Specification

1. **Browse the Active Specifications table** above to find by feature name, status, or owner

1. **Click the link** in the rightmost column to open the specification directory

1. **Start with `spec.md`** — it defines requirements and acceptance criteria

### Create a New Specification

Run the Spec Kit workflow in Claude Code:

```text
/speckit-specify

```text
This will:

1. Create a new numbered directory (`.github/specs/{NNN-new-feature}/`)

1. Generate `spec.md` with your requirements

1. Output the path and next steps

Then continue with `/speckit-clarify`, `/speckit-plan`, and `/speckit-tasks` as
needed.

### Archive a Specification

When a specification is complete and delivered (merged to main), move its
directory to `.github/specs/archive/{NNN-feature-slug}/` and update this
catalog, moving the row to an "Archived Specifications" section below.

---

## Related Documentation

- **[Maintenance Procedures](./.github/specs/MAINTENANCE.md)** — How to create, update, and archive specifications
- **[Repository Governance](./.github/CLAUDE.md)** — Branch naming, PR workflow, specification-driven development
- **[Contributing Guide](./CONTRIBUTING.md)** — Contributor workflow and guidelines

---

_Last updated: 2026-12-09_
_Next specification number: 011_
