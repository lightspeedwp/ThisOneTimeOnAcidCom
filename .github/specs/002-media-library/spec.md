# Feature Specification: TOA Media Library

**Feature Branch**: `002-media-library`

**Created**: 2026-10-17

**Revised**: 2026-12-01 (rescoped — Figma recovery withdrawn)

**Status**: Specification Complete — Implementation Active

**Input**: User request: "Draft the TOA media-library specification using GitHub
Spec Kit. Repository: lightspeedwp/ThisOneTimeOnAcidCom. Requested feature
prefix: 002. Proposed feature name: 002-media-library"

**Revision input (2026-12-01)**: "Update the spec to remove the Figma importer
scripts. I am considering Netlify Blobs or other Netlify data storage. There
are in fact no media files on the live site; nothing needs to be imported from
Figma Make. The images were from the site thisonetimeonacid.com was duplicated
from (ashshaw.makeup)."

---

## Revision Summary (2026-12-01)

The first version of this specification assumed 56 original TOA assets could be
recovered from Figma Make. The owner has confirmed that assumption is wrong:

- The live site has **no media files**.
- The 56 `figma:asset/…` references found in `src/` were inherited from
  **ashshaw.makeup** when this site was duplicated. They are not TOA assets and
  must not be imported, catalogued or published as TOA content.
- There is **nothing to recover**. The media library is a new (greenfield)
  library for original TOA assets that will be added from now on.

What changed as a result:

| Area                               | Before                                    | After                                                |
| ---------------------------------- | ----------------------------------------- | ---------------------------------------------------- |
| Goal                               | Recover and catalogue 56 Figma assets     | Define a media library for new TOA assets            |
| User Story 1                       | Asset recovery from Figma Make            | Add and catalogue a new asset                        |
| User Story 5                       | Figma extraction capability               | **Removed**                                          |
| FR-001, FR-005                     | Figma extraction, unrecoverable-asset log | **Removed** (IDs retired, not reused)                |
| SC-001, SC-005                     | 40–50 of 56 recovered; Figma assessment   | **Removed**; replaced by SC-008, SC-009              |
| Storage provider                   | GitHub + Netlify (Git LFS) approved       | **Reopened**; Netlify Blobs is the leading candidate |
| Inherited `figma:asset` references | "Preserve until replaced"                 | Treat as placeholders to remove (see FR-019)         |

Code removed in the same change: `scripts/extract-figma-assets.js`,
`scripts/test-figma-access.js`, `scripts/validate-extracted-assets.js`,
`scripts/update-catalogue-recovery.js`, their tests
(`scripts/__tests__/test-figma-access.test.js`,
`tests/extract-figma-assets.test.mjs`), the T011 test report and the
`recovered-assets/` pilot data.

Kept on purpose: `scripts/figma-asset-register.mjs` and
`scripts/figma-asset-loader.mjs` (a Node loader that lets
`scripts/export-to-markdown.ts` resolve `figma:asset/…` import specifiers), the
`figma-asset-resolver` plugin in `vite.config.ts` and
`src/app/components/figma/ImageWithFallback.tsx`. These are not importers; they
keep the build working while inherited references still exist. Their removal
belongs to FR-019.

> **Downstream artefacts are out of date.** `plan.md`, `tasks.md`,
> `research.md`, `data-model.md`, `quickstart.md`, `contracts/` and
> `checklists/` were generated from version 1.1 and still describe Figma
> recovery. Regenerate them with `/speckit-clarify` → `/speckit-plan` →
> `/speckit-tasks` once the questions below are answered.

---

## Overview

This specification defines a media library for original ThisOneTimeOnAcid
assets (images, vectors, branded materials, book artwork). It covers how an
asset is added, identified, described, stored, served and retired, and how the
library supports both the website and future book publishing.

**Scope Boundary**: This specification covers the _definition phase_
(requirements, catalogue schema, storage evaluation, validation approach).
_Implementation_ (provider set-up, upload tooling, build integration,
operational runbooks) follows in separate Linear issues.

---

## User Scenarios & Testing _(mandatory)_

### User Story 1 — Add and Catalogue a New Asset (Priority: P1)

As a content owner, I need to add an original TOA asset to the library with a
stable identifier, provenance and usage metadata so that it can be referenced
from the website or book without depending on a file path or storage provider.

**Why this priority**: The library starts empty. The first useful outcome is
being able to add one real asset correctly.

**Independent Test**: Add one sample asset through the agreed workflow, then
confirm its catalogue entry validates against the schema and the asset can be
retrieved by its ID.

**Acceptance Scenarios**:

1. **Given** an original TOA asset and its known metadata, **When** it is added
   to the library, **Then** it receives a unique, stable asset ID and a
   catalogue entry with dimensions, format, provenance and rights status.

1. **Given** some metadata is unknown (credits, rights), **When** the entry is
   created, **Then** the field is marked `unknown` and nothing is invented.

1. **Given** an asset with the same content already exists, **When** it is
   added again, **Then** the duplicate is detected and the owner decides
   whether to keep it as a variant or reject it.

---

### User Story 2 — Catalogue Schema and Provenance Model (Priority: P1)

As a content owner, I need a clearly defined schema describing what metadata is
captured for each asset (asset ID, provenance, format, dimensions, original vs.
derivative status, usage rights, alt text, captions, print-quality assessment)
so that metadata is captured consistently and can move between providers.

**Why this priority**: The schema is the contract between upload, storage,
website and book publishing. Without it, metadata is inconsistent from the
first asset onwards.

**Independent Test**: Apply the schema to a small set of sample TOA assets
(minimum 5) and confirm every mandatory field is populated or explicitly marked
`unknown`.

**Acceptance Scenarios**:

1. **Given** the schema, **When** it is applied to the sample assets, **Then**
   all mandatory fields are populated or marked `unknown` without data
   invention.

1. **Given** the schema includes relationships, **When** original → derivative
   and asset → usage links are recorded, **Then** there are no circular
   references.

1. **Given** an asset whose provenance points to ashshaw.makeup or another
   non-TOA source, **When** validation runs, **Then** the entry is rejected.

---

### User Story 3 — Storage and Delivery Evaluation (Priority: P1)

As a project planner, I need to compare storage options on Netlify (Netlify
Blobs, Git-tracked files with the Netlify Image CDN, and an external provider
such as Cloudinary as a control) against defined criteria so that I can choose
a provider with evidence, not assumptions.

**Why this priority**: The previous approval (Git LFS via Netlify) is no
longer a safe assumption (see Contradictions §1). Storage now has to be chosen
before upload tooling can be planned. Raised from P2 to P1.

**Independent Test**: Run the same workflow (upload, tag, retrieve, resize,
delete, restore) against each shortlisted option with 3–5 sample assets and
record results in a comparison matrix.

**Acceptance Scenarios**:

1. **Given** shortlisted options, **When** the sample workflow runs, **Then**
   upload, retrieval, image transformation and deletion results are recorded
   per option.

1. **Given** each option's pricing and limits, **When** they are checked
   against current documentation (not free-tier assumptions), **Then** hidden
   costs or limits are listed.

1. **Given** print use is in scope, **When** print requirements are assessed,
   **Then** each option's support for 300 DPI originals, PDF and CMYK files is
   documented.

1. **Given** Netlify Blobs is shortlisted, **When** it is evaluated, **Then**
   the evaluation covers deploy-context isolation, access control, consistency,
   backup/export and the lack of an editing UI (see Netlify Blobs Notes).

---

### User Story 4 — Validation and Handoff (Priority: P2)

As a project lead, I need a defined validation approach (broken-reference
detection, metadata completeness, format checks) and an operational runbook so
that bad assets do not reach the website or book pipeline and the team can
maintain the library after go-live.

**Why this priority**: Validation keeps the library trustworthy as it grows.

**Independent Test**: Run the validation checks against the sample assets and
walk through the draft runbook.

**Acceptance Scenarios**:

1. **Given** catalogue entries exist, **When** broken-reference detection runs,
   **Then** every asset ID referenced by the website resolves to a stored asset.

1. **Given** the inherited `figma:asset/…` references, **When** the reference
   scan runs, **Then** each one is reported as a placeholder to remove, not as
   a missing TOA asset.

1. **Given** the runbook, **When** the team adds, tags, publishes, retires and
   restores an asset, **Then** each task completes without ambiguity.

---

### Edge Cases

- What happens when an asset's provenance or rights are unknown?
- How are assets marked for print handled when only a web-resolution file
  exists?
- How is a retired asset kept from being reused while old references still
  exist?
- What happens if two people upload the same asset (last write wins in Netlify
  Blobs)?
- How is production data protected from Deploy Previews when the store is
  site-scoped?
- How is the library restored if a store is deleted by mistake?

---

## Requirements _(mandatory)_

### Functional Requirements

#### Asset Intake

- **FR-001**: _Retired (2026-12-01)._ Figma Make extraction is out of scope;
  there is nothing to extract.
- **FR-002**: System MUST give each asset a unique, stable identifier that is
  independent of storage provider or file path.
- **FR-003**: Intake MUST distinguish original artwork from derivatives and
  variant formats.
- **FR-004**: Intake MUST record print suitability (original resolution, colour
  space, format).
- **FR-005**: _Retired (2026-12-01)._ There are no unrecoverable assets to log.
- **FR-019**: Intake MUST accept only original TOA assets. Inherited
  ashshaw.makeup `figma:asset/…` references MUST NOT be imported; they are
  removed or replaced by TOA assets during implementation (TOA-285).
- **FR-020**: Intake MUST detect duplicate uploads (for example by content
  hash) before storing a new asset.

#### Metadata and Catalogue

- **FR-006**: Catalogue schema MUST define and enforce fields for: asset ID,
  original/derivative status, provenance, dimensions, format(s), usage
  context(s), alt text, captions, credits/rights, print-suitability flag.
- **FR-007**: Catalogue MUST support asset relationships (original ↔
  derivative, asset ↔ published usage) without inventing unknown links.
- **FR-008**: Catalogue MUST NOT invent credits, rights or source identifiers;
  unknown or unverified data is marked explicitly.
- **FR-009**: Catalogue storage location MUST be defined and validated for
  access and durability. Candidates: Git-tracked JSON, Netlify Blobs metadata
  plus a JSON index, or Netlify DB. _Note_: Netlify Blobs metadata is limited to
  2 KB per object, so the full catalogue entry likely cannot live in blob
  metadata alone.

#### Storage and Delivery Evaluation

- **FR-010**: Evaluation MUST compare shortlisted options using sample TOA
  assets and current pricing, not free-tier assumptions.
- **FR-011**: Evaluation MUST check cost, storage limits, concurrent editing
  and how assets are added (CLI, upload function, admin UI).
- **FR-012**: Evaluation MUST be kept separate from approval (evaluation
  informs a recommendation; approval is the owner's decision).
- **FR-013**: Evaluation MUST document print-quality support (formats,
  resolution, colour space) per option.
- **FR-021**: Evaluation MUST document how each option serves images to the
  website, including whether the Netlify Image CDN can transform them.
- **FR-022**: Evaluation MUST document backup, export and restore for each
  option, including how to leave the provider later.
- **FR-023**: If Netlify Blobs is chosen, the design MUST define how Deploy
  Previews are kept from writing to or deleting production assets, and how
  read and write access is gated (Blobs has no built-in access control).

#### Validation and Handoff

- **FR-014**: Validation MUST include broken-reference detection and format
  checks. Visual comparison applies only to derivatives against their own
  original (there is no prior website to compare against).
- **FR-015**: Validation MUST verify catalogue metadata completeness before an
  asset is published.
- **FR-016**: Operational handoff MUST include a runbook for: add asset, tag
  asset, publish, retire asset, restore from backup.
- **FR-017**: Operational guidance MUST document maintenance procedures and
  escalation paths for asset-related issues.

#### Boundaries and Exclusions

- **FR-018**: This specification covers _definition_ of the catalogue schema,
  storage evaluation and validation approach. **[NOT INCLUDED]**: upload
  tooling, responsive-image processing, build-system integration, removal of
  inherited references, or provider set-up (implementation issues TOA-284,
  TOA-285, TOA-286).

---

### Key Entities

#### Asset

A single media item (image, vector, design file, branded material).

**Attributes**:

- `asset_id`: Unique stable identifier, independent of storage provider
- `original_or_derivative`: `original` | `derivative` | `variant`
- `provenance`: Source (for example "commissioned from X", "photographed by
  Y", "created in Z"); must be a TOA source
- `format`: File format (PNG, SVG, JPEG, WebP, PDF, etc.)
- `dimensions`: Width × height in pixels; print resolution if relevant
- `content_hash`: Hash of the file, used for duplicate detection
- `print_suitable`: Boolean, with notes on resolution and colour space
- `usages`: Contexts where the asset is used (website hero, book cover, social)
- `alt_text`: Accessibility description
- `caption`: Human-readable label
- `credits`: Creator, artist or source attribution
- `rights_notes`: Licensing, usage restrictions or verification status
- `lifecycle_status`: `draft` | `published` | `retired`
- `storage_ref`: Provider-specific location (for example a Blobs store and
  key); never used as the public identifier
- `created_at`: When catalogued
- `updated_at`: Last modified

Removed from v1.1: `recovery_status`, `recovery_method` (no recovery exists).

#### AssetRelationship

Links between assets (original ↔ derivative, asset ↔ published usage).

**Attributes**:

- `source_asset_id`: The origin asset
- `target_asset_id`: The asset that derives from or uses the source
- `relationship_type`: `derived_from` | `variant_of` | `used_in` |
  `replaced_by`
- `notes`: Extra context (format change, scaling notes)

#### StorageOption

A candidate for storing and serving assets.

**Attributes**:

- `name`: Option name (Netlify Blobs, Git + Netlify Image CDN, Cloudinary)
- `storage_limits`: Object size, total storage, key and metadata limits
- `cost_model`: Included in plan, usage-based, tiered, etc.
- `formats_supported`: File formats
- `delivery`: How assets reach the browser (function, CDN, Image CDN)
- `access_control`: Built-in or provided by our own function
- `editing_workflow`: CLI, upload function, admin UI
- `backup_export`: How data is exported or restored
- `print_quality_notes`: Support for print workflows
- `integration_complexity`: Estimated effort to integrate

#### ValidationResult

Findings from validation runs.

**Attributes**:

- `asset_id`: Asset checked
- `check_type`: `broken_reference` | `metadata_completeness` |
  `format_validation` | `derivative_comparison` | `provenance_check`
- `status`: `pass` | `fail` | `partial` | `unverifiable`
- `details`: Specific finding
- `severity`: `critical` | `high` | `low`

---

## Netlify Blobs Notes (input to US3)

Netlify Blobs is the leading candidate because the site is already on Netlify
and `@netlify/blobs` is already a dependency, used by the reader-access
functions (`netlify/lib/reader-access/store.ts`). Facts the evaluation must
account for:

| Topic          | Fact                                                      | Implication for the media library                                          |
| -------------- | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| Object size    | Up to 5 GB per object                                     | Fine for print-resolution originals                                        |
| Metadata       | Up to 2 KB per object                                     | Full catalogue entry needs a separate index (FR-009)                       |
| Scope          | `getStore()` stores are shared by **all** deploy contexts | A Deploy Preview can overwrite or delete production assets (FR-023)        |
| Access control | None built in; the serving function is the gate           | Writes and any private reads need an authenticated function                |
| Consistency    | Eventual by default; updates propagate within 60 seconds  | Use strong consistency for upload-then-read flows                          |
| Concurrency    | Last write wins; `onlyIfNew` / `onlyIfMatch` only         | Use `onlyIfNew` to avoid overwriting assets; do not keep counters in Blobs |
| Expiry         | No server-side TTL                                        | Retirement is a catalogue status, not automatic deletion                   |
| Delivery       | Served through our own function or edge function          | Caching headers and Image CDN use must be designed and tested              |
| Editing        | No admin UI; Netlify CLI or our own upload function       | Content owner needs a simple upload path                                   |
| Local dev      | Netlify Dev uses a sandboxed local store                  | Cannot read production assets locally                                      |
| Backup         | Deleting a site-scoped store is manual and permanent      | A backup/export routine is required (FR-022)                               |

Options to compare against Blobs:

- **Git-tracked files + Netlify Image CDN**: simplest; assets are versioned and
  reviewable; repository size grows with every original, so it suits small web
  images better than print masters. Netlify Large Media (Git LFS on Netlify) is
  deprecated, so it should not be planned on — confirm current status during
  evaluation.
- **Netlify DB** (for the catalogue only): suitable if catalogue queries become
  relational; not for binary files.
- **Cloudinary** (control option): hosted UI, transformations and CDN; adds an
  external account and cost.

A likely shape, to be confirmed by evaluation: **binaries in Netlify Blobs,
catalogue as Git-tracked JSON** (reviewable in pull requests, validated against
the schema in CI), delivered through a function with long-lived cache headers.

---

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: _Retired (2026-12-01)._ Replaced by SC-008.
- **SC-002**: Catalogue schema is validated against at least 5 sample TOA
  assets with every mandatory field populated or marked `unknown`.
- **SC-003**: Storage evaluation covers at least 2 options (including Netlify
  Blobs) with the same sample workflow, documented cost, limits, delivery,
  backup and print support.
- **SC-004**: Validation approach is defined and tested against the sample
  assets, with a draft runbook delivered.
- **SC-005**: _Retired (2026-12-01)._ Figma extraction is out of scope.
- **SC-006**: Specification includes requirement-to-issue traceability and
  separates definition work from implementation work.
- **SC-007**: All clarification questions critical to downstream decisions are
  answered or explicitly preserved for owner confirmation.
- **SC-008**: One real TOA asset completes the full workflow (add → catalogue →
  store → serve → retire → restore) on the chosen option.
- **SC-009**: The reference scan lists all inherited `figma:asset/…` references
  so TOA-285 can plan their removal; zero are imported into the library.

---

## Assumptions

- **Greenfield library**: The live site has no TOA media; the library starts
  empty.
- **Inherited references are not TOA content**: All 56 `figma:asset/…`
  references came from ashshaw.makeup (confirmed by the owner, 2026-12-01).
- **Netlify hosting continues**: The site stays on Netlify, so Netlify-native
  storage is preferred unless evaluation shows a blocker.
- **Print requirements exist**: Print baseline stays at 300 DPI, RGB/CMYK,
  PNG/PDF (carried over from clarification Q2, 2026-11-09); owner to confirm
  it still applies now the 56-asset target is gone.
- **Provider-independent IDs**: Asset IDs never encode the storage location.
- **Non-invention rule**: Missing metadata is marked `unknown`, never invented.

---

## Clarifications

### Session 2026-11-09 (partly superseded)

- Q: Which storage provider and visual editing workflow are approved for
  planning? → A: GitHub + Netlify (Option A). **Superseded 2026-12-01** —
  reopened as Q4.
- Q: What is the realistic count of recoverable assets and minimum
  print-quality baseline? → A: 40–50 of 56 assets, 300 DPI, RGB/CMYK, PNG/PDF.
  **Asset count withdrawn 2026-12-01** (nothing to recover); print baseline
  kept pending Q6.
- Q: What is the intended sequence between definition, validation and
  implementation phases? → A: Parallel execution with coordinated validation
  (Option B). Still valid.

### Session 2026-12-01

- Q: Are there TOA media files to import from Figma Make? → A: No. The live
  site has no media; the Figma Make images belong to ashshaw.makeup. Figma
  importer scripts and tests deleted; US5, FR-001, FR-005, SC-001 and SC-005
  retired.
- Q4: Storage option for asset binaries? → A: **Netlify Blobs** (Option A).
  Already a project dependency; deploy-preview isolation via `getDeployStore()`
  protects production; no vendor lock-in. Bitwise storage in Blobs, catalogue
  in Git JSON (Q5).
- Q5: Where does the catalogue live? → A: **Git-tracked JSON** (Option A).
  Catalogue is governance metadata, not volatile state; portable, auditable,
  reviewable in PRs; enables content governance via git history.
- Q6: Does the print baseline still apply? → A: **Web-only for now** (Option B).
  TOA is digital-first; no current print requirement. Defer print spec to a
  separate issue (P2 future work) if publishing becomes a requirement.
- Q7: Who adds assets, and how? → A: **Content owner (Ash) adds assets**. Phase
  1: CLI via `netlify blobs:set` for testing. Phase 2+: authenticated upload form
  in private `/admin` dashboard. Workflow: add asset → Blobs → update
  catalogue.json → PR review → merge → production sync. Access control: Blobs
  private; delivery through `/api/assets/{assetId}` endpoint.

### Open Questions (owner decision required)

#### Q4: Storage option for asset binaries

**✅ RESOLVED: Option A — Netlify Blobs**

| Option | Decision                                                     | Implications                                                                                          |
| ------ | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| A      | **✅ Netlify Blobs** (approved 2026-12-01)                   | Already a dependency; needs an upload function, access gating, preview isolation and a backup routine |
| B      | ~~Git-tracked files + Netlify Image CDN~~                    | ~~Simplest; repository grows with each original; weak for large print masters~~                       |
| C      | ~~Evaluate A and B (and Cloudinary as control) before choosing~~ | ~~TOA-284 waits for evaluation results~~                                                              |

#### Q5: Where does the catalogue live?

**✅ RESOLVED: Option A — Git-tracked JSON**

| Option | Decision                                           | Implications                                                           |
| ------ | -------------------------------------------------- | ---------------------------------------------------------------------- |
| A      | **✅ Git-tracked JSON** validated in CI (approved 2026-12-01) | Reviewable in pull requests; versioned; fits current Spec Kit workflow |
| B      | ~~JSON index stored in Netlify Blobs~~                 | ~~Editable at runtime; no review trail; last write wins~~                  |
| C      | ~~Netlify DB~~                                         | ~~Queryable; adds a database for a small catalogue~~                       |

#### Q6: Does the print baseline still apply?

**✅ RESOLVED: Option B — Web-only for now**

| Option | Decision                                         | Implications                                                             |
| ------ | ------------------------------------------------ | ------------------------------------------------------------------------ |
| A      | ~~Yes — 300 DPI, RGB/CMYK, PNG/PDF for book assets~~ | ~~Storage must hold large originals; Blobs' 5 GB limit is fine; Git is not~~ |
| B      | **✅ Web-only for now** (approved 2026-12-01); print later (P2) | Smaller files; reduces scope; Blobs is efficient for web                       |

#### Q7: Who adds assets, and how?

**✅ RESOLVED: Content Owner via Phased Approach**

| Option | Decision                                     | Implications                                 |
| ------ | -------------------------------------------- | -------------------------------------------- |
| A      | ~~Developers only, via Netlify CLI or a script~~ | ~~No UI to build; slower for the content owner~~ |
| B+     | **✅ Content owner (Ash) with phased tooling** (approved 2026-12-01) | Phase 1: CLI (`netlify blobs:set`); Phase 2+: authenticated `/admin` upload form |

---

## Requirement-to-Issue Traceability

### Definition Phase (this specification covers)

| Requirement                                             | Linear Issue(s)  | Relationship                                                                                    |
| ------------------------------------------------------- | ---------------- | ----------------------------------------------------------------------------------------------- |
| **Asset intake (FR-002–004, FR-019–020)**               | TOA-277          | Intake rules and ID scheme                                                                      |
| **Catalogue schema (FR-006–009)**                       | TOA-277, TOA-283 | TOA-277 defines; TOA-283 finalises after sample validation                                      |
| **Reference handling (FR-002, FR-007, FR-014, FR-019)** | TOA-278          | Reference mapping and removal plan for inherited placeholders                                   |
| **Storage evaluation (FR-010–013, FR-021–023)**         | TOA-276          | Netlify Blobs vs. alternatives                                                                  |
| **Validation approach (FR-014–016)**                    | TOA-279, TOA-282 | TOA-279 defines; TOA-282 validates against sample TOA assets (rescoped from "recovered assets") |

### Implementation Phase (NOT this specification)

| Requirement                                | Linear Issue(s) | Scope                                                                                         |
| ------------------------------------------ | --------------- | --------------------------------------------------------------------------------------------- |
| **Provider set-up**                        | TOA-284         | Retitle suggested: "Configure media storage on Netlify" (was "Configure Git LFS and Netlify") |
| **Build integration & reference clean-up** | TOA-285         | Delivery, image transformation, removal of inherited `figma:asset` references                 |
| **Operational handover**                   | TOA-286         | Runbook, backup/restore, sign-off                                                             |

### Withdrawn

| Issue                                                                 | Reason                              |
| --------------------------------------------------------------------- | ----------------------------------- |
| **TOA-8** — Restore original Figma artwork                            | No TOA artwork exists in Figma Make |
| **TOA-280** — Evaluate Figma skills and agent-assisted asset recovery | Nothing to recover                  |

### Related but Outside Scope

- **TOA-269** (parent): Media-library strategy; rename from "…and asset
  recovery" is suggested.

---

## Contradictions and Unresolved Tensions

### 1. Earlier provider approval relied on Git LFS

**Evidence**: Q1 (2026-11-09) approved "GitHub + Netlify" on the basis of Git
LFS. Netlify Large Media (Netlify's Git LFS service) is deprecated, and the
owner is now considering Netlify Blobs.

**Resolution Required**: Answer Q4.

### 2. Historical reports describe Figma recovery

**Evidence**: `.github/reports/toa-media-library/` (inventory, pilot plan,
T010/T011 reports, strategy report) assumes 56 recoverable assets.

**Resolution Required**: Keep as historical record, or add a superseded note.
Not used as evidence for this revision.

### 3. Schema definition vs. finalisation

**Evidence**: TOA-277 "Define" and TOA-283 "Finalise" overlap.

**Resolution**: Unchanged from v1.1 — TOA-283 refines TOA-277 after sample
validation.

---

## Convergence (2026-12-01)

**✅ Specification converged into implementation phase.**

- ✅ Q4–Q7 all owner-approved (storage: Netlify Blobs; catalogue: Git JSON; scope: web-only; workflow: phased)
- ✅ Phase 1 implementation pushed to PR #672 (netlify/functions/ and netlify/lib/media/)
- ⏳ Downstream artifacts (plan.md, research.md, data-model.md, tasks.md) marked for regeneration post-approval
- ⏳ Linear issues TOA-284–TOA-286 begin; TOA-8 and TOA-280 withdrawn

**Status transition**: Draft → Implementation Active.

---

## Next Steps (archived)

1. ~~Owner answers Q4–Q7~~ ✅ Resolved 2026-12-01.
2. Regenerate downstream artifacts post-PR-review (plan.md, research.md, data-model.md, contracts/, quickstart.md) via `/speckit-plan`.
3. Regenerate tasks.md via `/speckit-tasks`.
4. Update Linear: withdraw TOA-8 and TOA-280; activate TOA-284–286.

---

## References

### Linear Issues

- **Parent**: [TOA-269 — Media library strategy and asset
  recovery](https://linear.app/lightspeedwp/issue/TOA-269)
- **TOA-8** — [Restore original Figma
  artwork](https://linear.app/lightspeedwp/issue/TOA-8) _(withdrawn)_
- **TOA-276** — [Evaluate media storage and publishing
  workflows](https://linear.app/lightspeedwp/issue/TOA-276)
- **TOA-277** — [Define the asset catalogue and provenance
  model](https://linear.app/lightspeedwp/issue/TOA-277)
- **TOA-278** — [Design the import and reference-migration
  workflow](https://linear.app/lightspeedwp/issue/TOA-278)
- **TOA-279** — [Define media-library validation and
  handoff](https://linear.app/lightspeedwp/issue/TOA-279)
- **TOA-280** — [Evaluate Figma skills and agent-assisted asset
  recovery](https://linear.app/lightspeedwp/issue/TOA-280) _(withdrawn)_
- **TOA-282** — [Validate recovered
  assets](https://linear.app/lightspeedwp/issue/TOA-282)
- **TOA-283** — [Finalise the asset catalogue
  schema](https://linear.app/lightspeedwp/issue/TOA-283)
- **TOA-284** — [Configure Git LFS and
  Netlify](https://linear.app/lightspeedwp/issue/TOA-284)
- **TOA-285** — [Implement the image migration
  pipeline](https://linear.app/lightspeedwp/issue/TOA-285)
- **TOA-286** — [Validate readiness and operational
  handover](https://linear.app/lightspeedwp/issue/TOA-286)

### Repository

- `netlify/lib/reader-access/store.ts` — existing Netlify Blobs usage
- `.github/reports/toa-media-library/` — historical audit (pre-revision)
- [Netlify Blobs documentation](https://docs.netlify.com/build/data-and-storage/netlify-blobs/)

---

**Version**: 2.0-complete | **Created**: 2026-10-17 | **Clarified**: 2026-11-09 |
**Revised**: 2026-12-01 | **Converged**: 2026-12-01 | **Status**: Implementation Active
