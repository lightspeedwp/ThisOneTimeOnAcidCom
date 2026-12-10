# Data Model: TOA Media Library

| **Version**: 2.0 | **Scope**: Implementation Phase 1 | **Updated**: 2026-12-01 | **Status**: Implementation Active (Phase 1 complete, PR #672) |

## Overview

This document defines the entities, attributes, relationships and state transitions for the ThisOneTimeOnAcid (TOA) media library. It is the contract between asset intake, storage, website delivery and future book publishing, independent of storage provider or implementation.

**Key principle**: The library starts empty. All assets are original TOA content added from this point onwards. Inherited `figma:asset/…` references from ashshaw.makeup are not imported (see FR-019 in spec.md).

---

## Core Entities

### 1. Asset

A single media item (image, vector, design file, branded material). Each asset receives a unique, stable identifier and metadata describing its origin, format, usage context and rights.

**Primary Key**: `asset_id` (UUID v4, unique across all storage providers)

#### Attributes

| Attribute | Type | Mandatory | Validation & Notes |

|-----------|------|-----------|-------------------|
| `asset_id` | UUID v4 (hex string) | Yes | Unique, stable, assigned at intake. Independent of storage provider or file path. Persists across provider migrations. Assigned by: `crypto.randomUUID()` or similar; never derived from file path or content. |

| `content_hash` | SHA-256 hex string | Yes | Hash of the file contents. Used for duplicate detection (FR-020, US1 scenario 3). Two files with identical `content_hash` represent the same asset or confirmed duplicates/variants. Never empty; always 64 hex characters. |
| `original_or_derivative` | enum: `"original"` \| `"derivative"` \| `"variant"` | Yes | **original**: a TOA creation or commissioned piece. **derivative**: a reformatted or cropped version of an original (e.g., PNG export from SVG). **variant**: a different rendering of the same original (e.g., web vs. high-res). Relationships to source assets recorded in `AssetRelationship`. |

| `provenance` | string | Yes | Source attribution. Examples: "Commissioned from Artist X", "Photographed by Y", "Created in Canva by Ash", "Original TOA artwork". **MUST NOT** reference non-TOA sources (ashshaw.makeup, Unsplash, Pexels, Shutterstock, etc.). Validation rejects non-TOA provenance (FR-019, US2 scenario 3). Never empty string; if unknown, use `"unknown"` (literal). |
| `format` | MIME type string | Yes | File format (e.g., `"image/png"`, `"image/svg+xml"`, `"image/jpeg"`, `"image/webp"`, `"application/pdf"`). Reflects the MIME type of the file stored in `storage_ref`, not post-transformation formats. Canonical MIME types preferred. |

| `dimensions` | object \| `"unknown"` | Yes | For images: `{ width: number, height: number, unit: "px" }`. For print-suitable assets, may include DPI and colour space (e.g., `{ width: 3000, height: 2000, unit: "px", dpi: 300, colour_space: "sRGB" }`). For SVG/scalable formats, width/height may be nominal. If unmeasurable or unknown, use string `"unknown"`. |
| `print_suitable` | boolean | Yes | **true**: the original or a master copy is suitable for print workflows (defined in later phase per Q6). **false**: web-resolution or compressed versions only. When `true`, `dimensions` notes MUST include resolution (DPI) and colour space (sRGB, Adobe RGB, CMYK). Current scope (web-only per Q6) means most TOA assets will be `false` or `"deferred"`. |

| `usages` | array of strings \| `[]` | No | Contexts where the asset is or will be used: `"website.hero"`, `"website.sidebar"`, `"website.post"`, `"book.cover"`, `"book.interior"`, `"social.twitter"`, `"social.instagram"`, etc. Updated as the asset is linked in website or book. No required format; content-owner defined. Empty array by default. |
| `alt_text` | string \| `"unknown"` | Yes if `lifecycle_status` is `"published"` | Accessibility description (WCAG 2.2 AA compliant). Mandatory before `lifecycle_status` moves to `published`. May be `"unknown"` if content owner defers description until publication review. Max 125 characters recommended. Never invented; if unavailable, explicitly mark `"unknown"`. |

| `caption` | string \| `null` | No | Human-readable label or title for the asset (e.g., "TOA Book Cover Sketch v2", "Promo Image 2026"). Distinct from `alt_text`; may be editorial rather than accessibility-focused. May be `null` or empty string. |
| `credits` | string \| `"unknown"` | No | Creator or artist attribution (e.g., "Design by Sarah Chen", "Photography by Elena Rodriguez"). If unknown or not applicable, use `"unknown"` (literal string). NEVER invent credits. Leave empty or use `"unknown"` if unavailable. |

| `rights_notes` | string \| `"unknown"` | No | Licensing, usage restrictions, verification status, or rights holder contact (e.g., "Licensed under CC BY-SA 4.0", "Internal use only", "Rights holder: TBD", "Public domain"). Explicit `"unknown"` if status is unverified. NEVER invent rights claims. |
| `lifecycle_status` | enum: `"draft"` \| `"published"` \| `"retired"` | Yes | **draft**: asset catalogued but not yet approved for website/book use (may have incomplete metadata). **published**: asset is in production, referenced by website or book (all mandatory fields complete, `alt_text` present). **retired**: asset was published, now marked for removal (old references must be migrated before deletion). See State Transitions below. |

| `storage_ref` | string | Yes | Provider-specific location (e.g., `"netlify-blobs://toamedia/asset-{uuid}.png"` or `"s3://bucket/toamedia/{uuid}"`). Used internally to retrieve the file; never exposed as a public identifier. Format defined during provider implementation (TOA-284). Must be non-empty; unique per asset. |
| `created_at` | ISO 8601 timestamp (UTC) | Yes | When the asset was catalogued (not when the original artwork was created). Set at intake. Example: `"2026-12-01T14:30:00Z"`. Automatic server time. |

| `updated_at` | ISO 8601 timestamp (UTC) | Yes | Last time the asset metadata was modified (content_hash, provenance, rights_notes, etc.). Updated on every metadata change. Example: `"2026-12-01T14:30:00Z"`. Automatic server time. |

#### Mandatory Field Rules for Publication

For an asset to move from `draft` to `published`, all of the following must be true:
- `asset_id`: assigned ✓
- `content_hash`: present and unique across catalogue ✓
- `original_or_derivative`: specified (`"original"`, `"derivative"`, or `"variant"`) ✓
- `provenance`: **TOA source only** (validation rejects non-TOA per FR-019) ✓
- `format`: present and valid MIME type ✓
- `dimensions`: present (or explicitly marked `"unknown"` if unmeasurable) ✓
- `print_suitable`: set to `true` or `false` ✓
- `alt_text`: present (or explicitly marked `"unknown"`, to be completed before final publication) ✓
- `lifecycle_status`: at least `"draft"` ✓
- `storage_ref`: assigned ✓

Optional but encouraged:
- `caption`, `credits`, `rights_notes`: populate if known; mark `"unknown"` if not.
- `usages`: populate if contexts are known.

#### Lifecycle State Transitions

```text
NEW ASSET (not yet in catalogue)
     │
     │ add_asset()
     ▼
  ┌──────────┐
  │  DRAFT   │  metadata may be incomplete; alt_text may be unknown
  └────┬─────┘
       │
       │ [metadata complete, alt_text present, validation passes]
       │
       ▼ publish_asset()
  ┌───────────┐
  │ PUBLISHED │  ready for website/book use
  └────┬──────┘
       │
       │ retire_asset()
       ▼
   ┌───────────┐
   │  RETIRED  │  marked for removal; references must migrate
   └───────────┘
       │
       │ restore_asset() [optional, during migration window]
       └──────────────────► PUBLISHED (or DRAFT)
```text
**Transitions**:
- **NEW → DRAFT**: `add_asset()` creates the catalogue entry and assigns `asset_id`. Metadata may be incomplete.
- **DRAFT → PUBLISHED**: `publish_asset()` requires validation pass. All mandatory fields must be populated or explicitly `"unknown"`. Creates a publication record for reference tracking.
- **PUBLISHED → RETIRED**: `retire_asset()` marks asset for removal. Website and book references must be migrated before the asset is deleted. Retired assets remain queryable for a migration window.
- **RETIRED → PUBLISHED** (optional restore): `restore_asset()` is available during the migration window. After final cleanup, deletion is permanent.

---

### 2. AssetRelationship

Links between assets (original ↔ derivative, asset ↔ published usage context). No circular references allowed.

**Primary Key**: `(source_asset_id, target_asset_id, relationship_type)` (composite, unique)

#### Attributes

| Attribute | Type | Mandatory | Validation & Notes |

|-----------|------|-----------|-------------------|
| `relationship_id` | UUID v4 | Yes | Unique record identifier for audit trail. |

| `source_asset_id` | UUID v4 | Yes | The origin or source asset. Must exist in catalogue. |
| `target_asset_id` | UUID v4 | Yes | The derived or dependent asset. Must exist in catalogue. Must differ from `source_asset_id` (no self-relationships). |

| `relationship_type` | enum: `"derived_from"` \| `"variant_of"` \| `"used_in"` \| `"replaced_by"` | Yes | **derived_from**: target is a reformatted or cropped version of source (e.g., SVG → PNG export). **variant_of**: target is a different rendering of source (e.g., web vs. print resolution). **used_in**: source asset is embedded in or used as source for a web page or book section (future: editorial references). **replaced_by**: source is superseded by target; used for retirement workflows. |
| `notes` | string \| `null` | No | Context about the relationship (e.g., "Cropped from original for web hero", "High-res master for print", "Rotated 90° and compressed for social"). May be `null`. |

| `created_at` | ISO 8601 timestamp (UTC) | Yes | When the relationship was recorded. Automatic server time. |

#### Validation Rules

- **No cycles**: If A → B via `"derived_from"`, then B ↛ A.
- **Referential integrity**: Both `source_asset_id` and `target_asset_id` must resolve to valid assets in the catalogue.
- **Consistency**: If asset A has `lifecycle_status` = `"retired"`, downstream usage relationships (A `"used_in"` website page) must be recorded for migration tracking.

---

### 3. ValidationResult

Findings from validation runs. Attached to individual assets or generated as a report across the catalogue.

**Primary Key**: `result_id` (UUID v4, unique)

#### Attributes

| Attribute | Type | Mandatory | Validation & Notes |

|-----------|------|-----------|-------------------|
| `result_id` | UUID v4 | Yes | Unique validation record identifier. |

| `asset_id` | UUID v4 \| `null` | Conditional | The asset checked. If `null`, this is a catalogue-wide or system-level finding (e.g., scan for Figma references). |
| `check_type` | enum: `"provenance_check"` \| `"duplicate_detection"` \| `"metadata_completeness"` \| `"format_validation"` \| `"broken_reference"` \| `"derivative_comparison"` | Yes | Type of validation performed. See Check Type Details below. |

| `status` | enum: `"pass"` \| `"fail"` \| `"partial"` \| `"unverifiable"` | Yes | **pass**: check succeeded. **fail**: check failed; asset cannot proceed. **partial**: some items checked; some skipped (e.g., manual review required). **unverifiable**: check could not run (asset deleted, storage unavailable). |
| `severity` | enum: `"critical"` \| `"high"` \| `"low"` | Yes | **critical**: blocks publication (e.g., non-TOA provenance, broken reference to published asset). **high**: should be resolved (e.g., missing credits, unknown alt_text). **low**: informational (e.g., unused derivative detected). |

| `details` | string | Yes | Specific finding. For pass: "Provenance verified as TOA source". For fail: "Provenance references ashshaw.makeup (non-TOA); entry rejected per FR-019". For partial: "3 of 5 fields complete". |
| `timestamp` | ISO 8601 timestamp (UTC) | Yes | When the check was run. Automatic server time. |

| `run_id` | string \| `null` | No | Identifier for a batch validation run (e.g., `"pre-publish-2026-12-15"` or `"daily-scan-001"`). Links multiple results from one operation. May be `null` for one-off checks. |

#### Check Type Details

**provenance_check**
- Rejects entries with provenance pointing to `ashshaw.makeup`, external stock photo sites, or any non-TOA source.
- Returns `status: "fail"` if rejection rule triggered, `status: "pass"` otherwise.
- Severity: `"critical"` if `status: "fail"` (blocks publication).

**duplicate_detection**
- Compares `content_hash` of incoming asset against all existing assets in catalogue.
- Returns `status: "fail"` if identical hash exists (duplicate detected), `status: "pass"` if hash is unique.
- Severity: `"high"` (flags for content owner decision per US1 scenario 3; not critical but requires human review).

**metadata_completeness**
- Checks that all mandatory fields are populated or explicitly marked `"unknown"`.
- Returns `status: "pass"` if ready for publication, `status: "partial"` if some fields unreviewed, `status: "fail"` if mandatory field is missing/null.
- Severity: `"high"` before publication, `"low"` if already published.

**format_validation**
- Verifies MIME type, dimensions, file integrity. May check DPI/colour space if print-suitable.
- Returns `status: "pass"` if valid, `status: "fail"` if corrupted or unsupported format.
- Severity: `"critical"` for corrupted files, `"high"` for unsupported formats.

**broken_reference**
- Scans website HTML/Markdown and book metadata for asset ID references.
- For each reference found, checks that `asset_id` exists and `lifecycle_status` ≠ `"draft"`.
- Returns `status: "fail"` if any broken reference found, `status: "pass"` if all references resolve.
- Severity: `"critical"` for published references to non-existent assets, `"low"` for draft references.

**derivative_comparison** (future)
- Visual diff of original vs. derivative (not in scope for Phase 1; deferred to Phase 2 or later).

---

### 4. StorageOption

Metadata for evaluating candidate providers. Used in US3 (storage evaluation) and informing provider selection decisions (Q4-Q7 in spec.md).

**Note**: This is a comparison framework entity, not a runtime entity. It is used to document evaluation results, not to store live data about the chosen provider.

**Primary Key**: `name` (provider name; unique)

#### Attributes

| Attribute | Type | Mandatory | Notes |

|-----------|------|-----------|-------|
| `name` | string | Yes | Option name (e.g., "Netlify Blobs", "Git + Netlify Image CDN", "Cloudinary"). |

| `storage_limits` | object | Yes | `{ max_object_size_gb: number, total_storage_gb: number \| null, metadata_per_object_kb: number, key_limit: string }`. Example: Netlify Blobs = `{ max_object_size_gb: 5, total_storage_gb: null, metadata_per_object_kb: 2, key_limit: "variable" }`. |
| `cost_model` | string | Yes | Pricing structure (e.g., "included in Netlify Pro", "usage-based: $0.50/GB egress", "tiered: $99/mo for 100 GB", "free tier with limits"). Must quote current pricing documentation, not assumptions. |

| `formats_supported` | array of strings | Yes | List of MIME types (e.g., `["image/png", "image/jpeg", "image/svg+xml", "application/pdf"]`). |
| `delivery` | string | Yes | How assets reach the browser (e.g., "edge function + cache headers", "CDN with Netlify Image CDN integration", "dedicated CDN with built-in transformations"). |

| `access_control` | string | Yes | Built-in access control or provider-side implementation (e.g., "none built-in; gated through authenticated edge function", "IAM roles", "API key per user"). |
| `editing_workflow` | string | Yes | How content owner adds assets (e.g., "Netlify CLI (`netlify blobs:set`)", "authenticated form UI", "admin dashboard", "GitHub file commits"). |

| `backup_export` | string | Yes | Backup, export and restore procedure (e.g., "manual export via CLI; list all keys and download via function", "API export snapshots", "Git history (for Git-tracked files)", "point-in-time restore from managed backup"). |
| `print_quality_notes` | string | Yes | Support for print workflows (e.g., "No specific limits; 5 GB per object can hold high-res originals", "Best for web; large files add repository size", "Built-in image transformation; custom CMYK workflow required"). Reference to Q6 scope (web-only for now). |

| `integration_complexity` | string | Yes | Estimated implementation effort (e.g., "low: use existing Netlify dependency; set up store, authentication function, backup routine", "medium: integrate Image CDN, design delivery caching", "high: vendor migration, new account, build tooling"). |
| `evaluation_status` | enum: `"pending"` \| `"in_progress"` \| `"complete"` \| `"selected"` \| `"rejected"` | Yes | Workflow status (pending → in_progress → complete → selected or rejected). |

| `selected_on` | ISO 8601 date \| `null` | No | Date this option was selected as the chosen provider (Q4 approval date). `null` if not selected. |
| `notes` | string \| `null` | No | Additional evaluation comments, caveats, risk factors, or decision rationale. |

---

## Key Constraints & Rules

### 1. Provenance Validation (FR-019)

Reject any asset where `provenance` references:
- `ashshaw.makeup` or its variants
- External stock photo platforms (Unsplash, Pexels, Shutterstock, Getty Images, etc.)
- Third-party design tool or repository (Figma, Canva, Adobe Stock) unless created by TOA
- Generic placeholders ("unknown origin", "stock image", "from the internet")

Allowed provenance:
- "Original TOA artwork" or specific creator (Ash, collaborators)
- "Commissioned from [verified individual/vendor]"
- "Photographed by [TOA team member]"
- "Created in [tool] by [TOA creator]"

Validation: Run `provenance_check` on all new assets before they reach `"published"` status.

### 2. Duplicate Detection (FR-020)

Before storing a new asset:
1. Compute SHA-256 hash of file contents.
2. Query catalogue: "Does any existing asset have this `content_hash`?"
3. If yes: return `ValidationResult` with `check_type: "duplicate_detection"`, `status: "fail"`, `severity: "high"`.
4. Content owner decides: keep as `variant` (new `asset_id`, record `AssetRelationship` with `variant_of`), or reject the upload.

### 3. Metadata Completeness (FR-008, FR-015)

**Non-invention rule**: Missing metadata is never invented. Fields are marked:
- `null` or empty string: data not yet collected; must be filled before publication.
- `"unknown"` (literal string in a field or in a notes block): consciously deferred or unverifiable at intake time. Acceptable if approved by content owner.

Example:
```json
{
  "asset_id": "550e8400-e29b-41d4-a716-446655440000",
  "credits": "unknown",
  "rights_notes": "Original artist unknown; assumed public domain or TOA creation."
}
```text
### 4. Storage Provider Independence (FR-002)

`asset_id` is never derived from or coupled to `storage_ref`:
- `asset_id`: stable UUID, assigned at intake, independent of storage location.
- `storage_ref`: provider-specific path or key (e.g., `"netlify-blobs://toamedia/asset-{uuid}.jpg"`), changes if provider changes.

A provider migration must map old `storage_ref` to new, keeping `asset_id` unchanged.

---

## Example JSON Records

### Asset (draft state)
```json
{
  "asset_id": "550e8400-e29b-41d4-a716-446655440000",
  "content_hash": "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3",
  "original_or_derivative": "original",
  "provenance": "Original TOA artwork by Ash",
  "format": "image/svg+xml",
  "dimensions": { "width": 2000, "height": 1500, "unit": "px" },
  "print_suitable": false,
  "usages": [],
  "alt_text": "unknown",
  "caption": "TOA Logo Design v1",
  "credits": "Ash Shaw",
  "rights_notes": "Internal use only",
  "lifecycle_status": "draft",
  "storage_ref": "netlify-blobs://toamedia/550e8400-e29b-41d4-a716-446655440000.svg",
  "created_at": "2026-12-01T14:30:00Z",
  "updated_at": "2026-12-01T14:30:00Z"
}
```text
### Asset (published state)
```json
{
  "asset_id": "550e8400-e29b-41d4-a716-446655440001",
  "content_hash": "b675a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3",
  "original_or_derivative": "original",
  "provenance": "Commissioned from Designer XYZ",
  "format": "image/png",
  "dimensions": { "width": 1920, "height": 1080, "unit": "px" },
  "print_suitable": false,
  "usages": ["website.hero"],
  "alt_text": "TOA branding hero image with gradient background",
  "caption": "Website Hero Banner 2026",
  "credits": "Designer XYZ",
  "rights_notes": "Licensed under CC BY-SA 4.0",
  "lifecycle_status": "published",
  "storage_ref": "netlify-blobs://toamedia/550e8400-e29b-41d4-a716-446655440001.png",
  "created_at": "2026-12-01T14:30:00Z",
  "updated_at": "2026-12-01T15:45:00Z"
}
```text
### AssetRelationship
```json
{
  "relationship_id": "660e8400-e29b-41d4-a716-446655440002",
  "source_asset_id": "550e8400-e29b-41d4-a716-446655440000",
  "target_asset_id": "550e8400-e29b-41d4-a716-446655440001",
  "relationship_type": "derived_from",
  "notes": "SVG original exported to PNG for web delivery at 1920x1080",
  "created_at": "2026-12-01T14:35:00Z"
}
```text
---

## Validation Workflow (Condensed)

Before an asset transitions to `published`:

1. **Provenance Check**: reject if non-TOA source (FR-019). Stop on fail.
2. **Duplicate Detection**: query `content_hash`, flag if match found (FR-020). Flag but do not block; content owner decides.
3. **Metadata Completeness**: all mandatory fields populated or `"unknown"` (FR-015). Stop on fail.
4. **Format Validation**: MIME type, dimensions, file integrity OK.
5. **Alt Text Verification**: present and meets WCAG 2.2 AA standards (WCAG 2.2 AA).

If all pass, asset can move from `draft` to `published`.

---

## Notes for Implementation & Serialization

- These entities will be serialized as **JSON** (Git-tracked `catalogue.json` per Q5) and stored in **Netlify Blobs** (asset binaries per Q4).
- Full catalogue entry cannot fit in Blobs metadata (2 KB limit per object); a separate JSON index (Git-tracked) will store the asset record and link to the blob via `storage_ref`.
- Relationships and validation results may live in the same `catalogue.json` file (simple, reviewable in PRs) or in separate files (`relationships.json`, `validation-reports.json`) depending on query and audit patterns. Decision made during implementation (TOA-284).
- All timestamps are UTC, ISO 8601 format.
- All UUIDs are v4 (random), represented as 36-character hex strings with hyphens.

---

| **Version**: 2.0 | **Updated**: 2026-12-01 | **Spec Reference**: `.github/specs/002-media-library/spec.md` v2.0 | **Status**: Ready for JSON Schema generation and validation testing |
