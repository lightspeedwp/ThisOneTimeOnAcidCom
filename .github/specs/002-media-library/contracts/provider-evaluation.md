# Provider Evaluation Framework & Decision Record

**Version**: 2.0 | **Updated**: 2026-12-01 | **Status**: Decision Recorded (Q4-Q7 resolved)

## Purpose

Define evaluation criteria and decision framework for assessing storage and publishing workflow candidates. This document records:
1. The evaluation criteria used (FR-010–013, US3)
2. The candidates considered
3. The decisions made (Q4, Q5, Q6, Q7)
4. Rationale for the chosen provider (Netlify Blobs)

**Scope**: This document defines the evaluation _process_ and _criteria_. It also records _decisions_ made in Q4-Q7 (2026-12-01). Provider _implementation_ (set-up, configuration, access control) is out of scope (TOA-284).

**Input**: Specification from [spec.md](../spec.md) v2.0 (FR-010–013, Q4-Q7)

---

## Evaluation Criteria Matrix

### Functional Requirements

| Criterion | Source | Purpose | Weight |
|-----------|--------|---------|--------|
| **Storage Limits** | FR-010 | Supports asset binary storage without size bloat | High |
| **Metadata Support** | FR-009 | Catalogue metadata can be stored/accessed efficiently | High |
| **Cost Model** | FR-011 | Known, transparent, quoted from current pricing (not free-tier assumptions) | High |
| **Delivery & CDN** | FR-021 | Assets reach the browser efficiently; Netlify Image CDN integration possible | High |
| **Access Control** | FR-023 (if Netlify Blobs chosen) | Production data protected from Deploy Previews; authenticated access gating | High |
| **Backup & Export** | FR-022 | Data can be exported, restored, or migrated | Medium |
| **Print Quality Support** | FR-013 | Formats and resolution limits support future print requirements | Medium |
| **Editing Workflow** | Q7 | Content owner can upload assets (Phase 1: CLI; Phase 2+: authenticated form) | Medium |
| **Integration Complexity** | FR-011 | Effort to integrate with build, website delivery, and book publishing | Medium |

---

## Shortlisted Candidates

### Option A: Netlify Blobs

**Overview**: Netlify's native object storage service. Already a project dependency (used in `netlify/lib/reader-access/store.ts`).

#### Key Facts (from spec.md § Netlify Blobs Notes, verified current)

| Aspect | Details |
|--------|---------|
| **Object Size Limit** | Up to 5 GB per object (suitable for print-resolution originals) |
| **Metadata per Object** | 2 KB maximum (full catalogue entry needs separate index per FR-009) |
| **Scope** | Shared by all deploy contexts; `getDeployStore()` provides context-scoped isolation |
| **Access Control** | None built-in; serving function acts as the gate (FR-023: implement authenticated edge function) |
| **Consistency** | Eventual by default; updates propagate within 60 seconds. Use strong consistency for upload-then-read flows. |
| **Concurrency** | Last-write-wins; `onlyIfNew` / `onlyIfMatch` options available (FR-020: use `onlyIfNew` for duplicate detection) |
| **TTL / Expiry** | No server-side TTL; retirement is a catalogue status (not automatic deletion) |
| **Delivery** | Via custom edge function or Netlify's edge functions; requires caching header design |
| **Editing UI** | No admin UI; Netlify CLI (`netlify blobs:set`) or custom upload function (Phase 1: CLI; Phase 2+: form) |
| **Local Dev** | Netlify Dev sandboxes local store; production assets not readable locally |
| **Backup / Export** | Manual routine required: list all keys, download via edge function (FR-022 implementation needed) |

#### Evaluation vs. Criteria

| Criterion | Assessment | Notes |
|-----------|------------|-------|
| **Storage Limits** | ✅ Pass | 5 GB per object fine for print originals; web images much smaller |
| **Metadata Support** | ⚠️ Partial | 2 KB per object too small for full catalogue entry; use separate Git-tracked JSON index (Q5 decision) |
| **Cost Model** | ✅ Pass | Included in Netlify Pro plan; no per-asset cost; egress costs quoted from current docs |
| **Delivery & CDN** | ✅ Pass | Edge function + cache headers designed during TOA-284; Netlify Image CDN integration possible |
| **Access Control** | ✅ Implementable | No built-in control; authenticated edge function gates reads/writes (FR-023 requirement) |
| **Backup & Export** | ✅ Implementable | Manual routine feasible; `getStore().list()` + download function |
| **Print Quality Support** | ✅ Pass | No format/resolution limits; supports print requirements if adopted in Phase 2 |
| **Editing Workflow** | ✅ Pass | Netlify CLI available for Phase 1; custom form for Phase 2+ |
| **Integration Complexity** | ✅ Low | Existing dependency; minimal new infrastructure; leverage edge functions already on Netlify |

#### Advantages

- Already a project dependency; reduces new vendor lock-in
- Shared Netlify infrastructure; no separate account/billing
- 5 GB per object scales to high-resolution print originals
- Deploy preview isolation via `getDeployStore()` protects production
- Can use Netlify Image CDN for web delivery

#### Challenges & Mitigation

| Challenge | Mitigation | Responsibility |
|-----------|-----------|-----------------|
| 2 KB metadata limit | Catalogue stored in Git-tracked JSON (Q5 decision) | TOA-277, TOA-283 define schema; TOA-284 implements index |
| No built-in access control | Authenticated edge function gates access; Blobs private by default | TOA-284 design; TOA-285 implementation |
| Deploy Preview isolation | Use `getDeployStore()` for preview writes; production store via `getStore()` with read-only in previews | TOA-284 architecture |
| Last-write-wins concurrency | Use `onlyIfNew` to prevent overwrites; don't store counters in Blobs | Upload function design (TOA-284) |
| No admin UI | Phase 1: Netlify CLI + manual catalogue edits. Phase 2+: custom authenticated form in `/admin` | Q7 phased approach; TOA-284 Phase 1; separate issue Phase 2 |
| Manual backup routine | Scheduled job exports catalogue + assets monthly (details in operational runbook TOA-286) | TOA-286 responsibility |

---

### Option B: Git-Tracked Files + Netlify Image CDN

**Overview**: Store assets in Git repository (versioned, reviewable in PRs), delivered via Netlify Image CDN.

#### Evaluation vs. Criteria

| Criterion | Assessment | Notes |
|-----------|------------|-------|
| **Storage Limits** | ⚠️ Partial | Repository size grows with each original; fine for small web images, weak for large print masters |
| **Metadata Support** | ✅ Pass | Git history preserves metadata changes; reviewable in PRs |
| **Cost Model** | ✅ Pass | No storage cost outside GitHub; Netlify Image CDN included in Pro plan |
| **Delivery & CDN** | ✅ Pass | Netlify Image CDN native; built-in transformations and caching |
| **Access Control** | ✅ Pass | GitHub branch protection and review workflow; fine-grained access via CI/CD |
| **Backup & Export** | ✅ Pass | Git history is the backup; full versioning and rollback |
| **Print Quality Support** | ⚠️ Weak | Repository growth discourages storing large 300 DPI originals |
| **Editing Workflow** | ⚠️ Partial | Requires git commits; slower for content owner; not user-friendly |
| **Integration Complexity** | ✅ Medium | Netlify Large Media (Git LFS) deprecated; custom image transform pipeline needed |

#### Advantages

- Repository is versioned and auditable (all changes in git history)
- No separate account or vendor dependency
- Netlify Image CDN native; built-in transformations
- Pull request review workflow for governance

#### Challenges

- Repository size bloat with each asset (especially large originals)
- Not suitable for 300 DPI print masters (future Q6 requirement if adopted)
- Requires git commits and CI/CD integration; not friendly to content owner uploading
- Netlify Large Media (Git LFS) is deprecated; would need custom solution

---

### Option C: Cloudinary

**Overview**: Third-party hosted asset management and CDN (included for control comparison).

#### Evaluation vs. Criteria

| Criterion | Assessment | Notes |
|-----------|------------|-------|
| **Storage Limits** | ✅ Pass | No per-object limit; scales to any size |
| **Metadata Support** | ✅ Pass | Native metadata fields; API access |
| **Cost Model** | ⚠️ Partial | Free tier 10 GB; paid plans from ~$99/mo. Need current pricing; don't assume free tier. |
| **Delivery & CDN** | ✅ Pass | Native CDN and transformations |
| **Access Control** | ✅ Pass | Built-in role-based access control |
| **Backup & Export** | ✅ Pass | API-driven export; hosted backups |
| **Print Quality Support** | ✅ Pass | Supports print formats and high-resolution uploads |
| **Editing Workflow** | ✅ Pass | Web dashboard; straightforward for content owner |
| **Integration Complexity** | ⚠️ High | New account, new API integration, potential vendor lock-in |

#### Advantages

- Mature platform with comprehensive features
- Built-in admin dashboard and user-friendly UI
- No repository bloat; dedicated storage
- Strong print quality support

#### Challenges

- Introduces external dependency and vendor lock-in
- New account, billing relationship, and API integration effort
- Not aligned with existing Netlify stack

---

## Decision Record (Q4-Q7)

### Q4: Storage option for asset binaries

**❌ REJECTED**: Option B (Git-tracked files + Netlify Image CDN)
**❌ REJECTED**: Option C (Cloudinary control comparison)
**✅ APPROVED**: **Option A — Netlify Blobs** (2026-12-01)

**Rationale**:
- Already a project dependency; minimizes new infrastructure
- 5 GB per object accommodates print originals if future requirements change
- Deploy preview isolation via `getDeployStore()` protects production (FR-023)
- Low integration complexity; builds on existing Netlify stack
- Known cost (included in Pro plan); transparent egress pricing

**Implications**:
- Requires upload function and authentication layer (TOA-284)
- Requires backup/export routine (FR-022, TOA-286)
- Requires separate Git-tracked JSON catalogue index (Q5)

---

### Q5: Where does the catalogue live?

**❌ REJECTED**: Option B (JSON index in Netlify Blobs)
**❌ REJECTED**: Option C (Netlify DB)
**✅ APPROVED**: **Option A — Git-tracked JSON** (2026-12-01)

**Rationale**:
- Catalogue is governance metadata, not volatile state; portable, auditable, reviewable in PRs
- Fits existing Spec Kit workflow; enables content governance via git history
- JSON validated in CI against schema (data-model.md, catalogue-schema.json)
- Catalogues typically small; Git is efficient

**Implications**:
- Catalogue lives in `.github/assets/catalogue.json` (or similar; exact path in TOA-283)
- Relationships and validation results also Git-tracked JSON
- Asset binaries in Netlify Blobs; metadata in Git
- CI validates catalogue against schema on every commit/PR

---

### Q6: Does the print baseline still apply?

**✅ APPROVED**: **Option B — Web-only for now** (2026-12-01)

**Rationale**:
- TOA is digital-first; no immediate print requirement
- Reduces initial scope; Blobs is efficient for web images
- Print requirements can be evaluated separately if publishing becomes a requirement later (P2 future work, see spec.md § Q6)

**Implications**:
- Phase 1: web-resolution assets only (assume max 2-3 MB per asset)
- `print_suitable` field in schema for future (defaults to `false` or `"deferred"`)
- If print adoption confirmed later, Blobs' 5 GB limit still accommodates 300 DPI originals

---

### Q7: Who adds assets, and how?

**✅ APPROVED**: **Content Owner (Ash) with Phased Approach** (2026-12-01)

**Phased Workflow**:

| Phase | Who | Method | Approval Gate | Timeline |
|-------|-----|--------|---------------|----------|
| **Phase 1 (MVP)** | Ash Shaw (content owner) | Netlify CLI: `netlify blobs:set` | Catalogue entry reviewed in PR | TOA-284 (now) |
| **Phase 2+** | Ash Shaw | Authenticated form UI in private `/admin` dashboard | Same (PR review or workflow approval) | Separate issue (P2) |

**Workflow** (both phases):
1. Content owner prepares asset (image file + metadata)
2. Add asset to Blobs (Phase 1: CLI command; Phase 2: form upload)
3. Update `catalogue.json` with metadata (asset_id, provenance, dimensions, alt_text, etc.)
4. Open PR for review (governance gate)
5. Merge to production → deployed to Netlify
6. Asset live on website

**Implications**:
- Phase 1: no UI needed; CLI and git workflow acceptable for internal testing
- Phase 2: custom form in `/admin` (gated to authenticated owner)
- Access control: Blobs private by default; edge function serves authenticated requests
- Workflow fits existing Spec Kit + Git-based governance

---

## Comparison Table (Summary)

| Criterion | Option A: Netlify Blobs | Option B: Git + Image CDN | Option C: Cloudinary |
|-----------|------------------------|--------------------------|---------------------|
| **Storage Limit** | 5 GB/object; unlimited total | ∞ (Git repo) | ∞ (hosted) |
| **Metadata Support** | 2 KB/object; separate JSON index | Git history | Native API |
| **Cost Model** | Included in Pro | Included in Pro | $99/mo+ (paid) |
| **Delivery** | Edge function + cache | Netlify Image CDN | Native CDN |
| **Access Control** | Gated via function | GitHub branch protection | Built-in RBAC |
| **Backup & Export** | Manual routine needed | Git history | API-driven |
| **Print Support** | ✅ Suitable | ⚠️ Weak (repo bloat) | ✅ Suitable |
| **Editing UI** | CLI (Phase 1); form (Phase 2+) | Git commits | Dashboard |
| **Integration Effort** | Low (existing dependency) | Medium (Git LFS deprecated) | High (new vendor) |
| **Status** | ✅ **Selected** | ❌ Rejected | ❌ Rejected |

---

## Implementation Responsibilities

### TOA-284: Provider Set-Up & Infrastructure

Implement:
- Netlify Blobs store configuration (site-scoped or deploy-context scoped)
- Authentication and access control via edge function (FR-023)
- Caching headers and Image CDN integration if needed
- Initial backup routine skeleton (details in TOA-286)

### TOA-277 / TOA-283: Catalogue Schema Definition & Finalization

Define:
- JSON schema for catalogue entries (see `contracts/catalogue-schema.json`)
- Metadata completeness validation (FR-015)
- Provenance validation rules (FR-019)
- Relationship and validation result schemas

### TOA-282: Validation Against Sample Assets

Test:
- Provenance check against 5+ TOA sample assets
- Duplicate detection (run with 2 identical files)
- Metadata completeness (all mandatory fields or `"unknown"`)
- Broken reference detection

### TOA-286: Operational Handover & Backup Routine

Deliver:
- Operational runbook (add, tag, publish, retire, restore workflow)
- Backup/export procedure (monthly scheduled job)
- Troubleshooting guide
- Sign-off checklist

---

## Notes for Future Decisions

1. **Print Requirement Confirmation** (Q6 follow-up): If book publishing becomes a priority, re-evaluate whether 300 DPI originals should be stored in Blobs or externally. Blobs' 5 GB limit is not a blocker; storage cost and backup strategy are the real considerations.

2. **Catalogue Query Complexity**: If the catalogue grows to 1000+ assets and query needs become complex (e.g., "find all used_in website.hero", "find derivatives of asset X"), evaluate whether Git-tracked JSON is still sufficient or if Netlify DB would be more efficient. Current plan: JSON + simple grep/jq is fine for initial use.

3. **Image Transformation**: If responsive images or format variants become a requirement, design and test Netlify Image CDN integration during TOA-284 (Phase 1) so it's available before Phase 2 UI launch.

4. **Multi-User Editing**: Current Q7 approval is for Ash (content owner) only. If multiple users need editing access in future, design access control and concurrent upload strategy (Blobs' last-write-wins + `onlyIfNew` guard).

---

**Version**: 2.0 | **Decisions Recorded**: 2026-12-01 | **Status**: Ready for Implementation (TOA-284)

**Reference**: `.github/specs/002-media-library/spec.md` v2.0 (Q4-Q7 decisions)
