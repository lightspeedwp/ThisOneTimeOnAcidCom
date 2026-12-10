# Validation Checklist & Operational Runbook

| **Version**: 2.0 | **Updated**: 2026-12-01 | **Status**: Ready for Implementation (TOA-282, TOA-286) |

## Purpose

Define validation approach (provenance check, duplicate detection, metadata completeness, format validation, broken reference detection) so assets are verified before publication and the team has a runbook for ongoing maintenance (FR-014–017, US4).

**Scope**: This document defines:
1. Validation _process_ and _criteria_ (Sections 1-3)
2. Operational guidance for adding, publishing, retiring assets (Sections 4-5)

It does NOT execute validation (TOA-282 performs pilot validation; TOA-286 handles operational handover and training).

**Input**: Specification from [spec.md](../spec.md) v2.0 (FR-014–017), catalogue schema from [catalogue-schema.json](catalogue-schema.json), data model from [data-model.md](../data-model.md)

---

## 1. Validation Checks (Before Publication)

For an asset to move from `draft` to `published`, it MUST pass all checks below. Checks are run in sequence; stop on critical failure.

### Check 1: Provenance Validation (Critical)

**Purpose**: Reject any asset whose provenance references non-TOA sources (FR-019, US2 scenario 3).

**Rule**: Provenance MUST reference a TOA source only.

**Reject if** `provenance` contains:
- `ashshaw.makeup` or its variants
- External stock photo platforms (Unsplash, Pexels, Shutterstock, Getty Images, Pixabay, Depositphotos, Adobe Stock, etc.)
- Third-party design tools or repositories not owned by TOA (Figma, Canva, Adobe Creative Cloud, without TOA creator noted)
- Generic placeholders ("unknown origin", "stock image", "from the internet")
- Non-English text that translates to "unknown" or placeholder

**Accept if** `provenance` reads:
- "Original TOA artwork" or specific creator (Ash Shaw, collaborators)
- "Commissioned from [verified individual/vendor]" with vendor name
- "Photographed by [TOA team member]"
- "Created in [tool] by [TOA creator]"
- "Public domain" (if confirmed)

**Action on Fail**:
- Set `status: "fail"`, `severity: "critical"`, `details: "Provenance references non-TOA source: [source]. Entry rejected per FR-019."`
- **Block publication**; content owner must correct provenance or reject upload
- Do not proceed to other checks

**Action on Pass**:
- Set `status: "pass"`, `severity: "low"`, `details: "Provenance verified as TOA source: [source]."`
- Proceed to Check 2

---

### Check 2: Duplicate Detection (High Priority)

**Purpose**: Flag identical files before storing a new asset (FR-020, US1 scenario 3).

**Rule**: Compare SHA-256 hash of incoming asset against all existing catalogue entries.

**Method**:
1. Compute `content_hash = SHA-256(incoming_file)`
2. Query catalogue: `SELECT asset_id FROM assets WHERE content_hash = incoming_hash`
3. If match found: proceed to Flag action below
4. If no match: proceed to Check 3

**Action on Match Found**:
- Set `status: "fail"`, `severity: "high"`, `details: "Duplicate content_hash detected. Existing asset: [asset_id]. Content owner must decide: variant (new asset_id + relationship) or reject upload."`
- **Do not block publication**; flag for content owner review
- Content owner decides:
  - **Variant**: Accept upload as `asset_id: NEW_UUID`, create `AssetRelationship(source_asset_id: EXISTING, target_asset_id: NEW, relationship_type: "variant_of")`
  - **Reject**: Discard upload; do not create catalogue entry

**Action on No Match**:
- Set `status: "pass"`, `severity: "low"`, `details: "No duplicate content_hash found in catalogue."`
- Proceed to Check 3

---

### Check 3: Metadata Completeness (High Priority)

**Purpose**: Verify all mandatory fields are populated or explicitly marked `"unknown"` (FR-015, US2).

**Mandatory Fields**:
- `asset_id`: assigned (UUID v4) ✓
- `content_hash`: present (64 hex chars) ✓
- `original_or_derivative`: one of `"original"`, `"derivative"`, `"variant"` ✓
- `provenance`: present and TOA source (see Check 1) ✓
- `format`: present MIME type (e.g., `"image/png"`) ✓
- `dimensions`: object with `{width, height, unit}` OR literal string `"unknown"` ✓
- `print_suitable`: boolean (`true` or `false`) ✓
- `alt_text`: non-empty string OR literal string `"unknown"` ✓
- `lifecycle_status`: at least `"draft"` ✓

**Method**:
1. For each mandatory field, check: is it populated OR explicitly `"unknown"`?
2. Count: `mandatory_fields_populated`, `mandatory_fields_missing`, `mandatory_fields_unknown`
3. If any field is `null` / empty string / falsy (excluding `false`): FAIL

**Action on Fail**:
- Set `status: "fail"`, `severity: "high"`, `details: "Mandatory field missing: [field_name]. Populate or mark 'unknown' per FR-008."`
- **Block publication**; content owner must correct or defer field (mark `"unknown"`)

**Action on Pass**:
- Set `status: "pass"`, `severity: "low"`, `details: "All mandatory fields populated or marked unknown. Metadata completeness: [X]/9 fields populated, [Y] marked unknown."`
- Proceed to Check 4

---

### Check 4: Format Validation (High Priority)

**Purpose**: Verify MIME type, dimensions, and file integrity (FR-004, FR-006).

**Method**:
1. *_MIME Type Check__: Does `format` match a standard MIME type (image/_, application/pdf, etc.)?
2. **Dimension Check**: If dimensions is an object, are `width`, `height`, and `unit` all present and numeric (width > 0, height > 0)?
3. **File Integrity Check**: Does the stored file (in `storage_ref`) exist and have matching `content_hash`? (Verify during Blobs upload)

**Action on Fail**:
- Set `status: "fail"`, `severity: "critical"`, `details: "Format validation failed. Issue: [MIME type unsupported / dimensions invalid / file corrupted]"`
- **Block publication**; content owner must fix format or dimensions

**Action on Pass**:
- Set `status: "pass"`, `severity: "low"`, `details: "Format valid. MIME: [format], dimensions: [width]x[height] [unit], file integrity verified."`
- Proceed to Check 5

---

### Check 5: Broken Reference Detection (Conditional)

**Purpose**: Verify that published asset IDs referenced by website or book pages actually exist in the catalogue (FR-014).

**Scope**: This check applies ONLY if the asset is already referenced by website or book (i.e., moving from `draft` to `published` with existing usage). For new assets being added for future use, this check is skipped.

**Method**:
1. Scan website source (`src/`) and book config for references to this `asset_id` (e.g., `{assetId}`, `asset_id`, `src="assets/{id}"`)
2. For each reference found, confirm: `asset_id` exists in catalogue AND `lifecycle_status` ≠ `"draft"`
3. If reference found but `asset_id` doesn't exist: FAIL
4. If reference found but `lifecycle_status` = `"draft"`: PARTIAL (warning, not critical)

**Action on Fail**:
- Set `status: "fail"`, `severity: "critical"`, `details: "Broken reference detected. Asset [asset_id] referenced by [page/component] but catalogue entry missing or draft. Resolve reference before publish."`
- **Block publication**

**Action on Pass / N/A**:
- Set `status: "pass"`, `severity: "low"`, `details: "No broken references found (or asset not yet referenced)."`
- Proceed to Check 6

---

### Check 6: Alt Text Verification (Mandatory for Published)

**Purpose**: Verify accessibility compliance (WCAG 2.2 AA) before publication.

**Method**:
1. If `lifecycle_status` → `"published"`: `alt_text` MUST be present and meaningful, not generic
2. If `alt_text` = `"unknown"`: content owner must complete before moving to published, OR explicitly defer (keep as `"draft"` for now)
3. Check length: max 125 characters (WCAG guideline); longer alt text suggests over-description or caption misuse

**Action on Fail**:
- Set `status: "fail"`, `severity: "high"`, `details: "Alt text missing or marked 'unknown'. Complete before publishing or keep asset as 'draft'."`
- **Block publication to `published` state**

**Action on Pass**:
- Set `status: "pass"`, `severity: "low"`, `details: "Alt text present and meets WCAG 2.2 AA guidelines: '[alt_text]'."`
- Asset ready for publication

---

## 2. Validation Workflow (Sequence & Decision Tree)

```text
┌─────────────────────────────────────────┐
│ Asset Staged for Publication Review     │
└──────────────┬──────────────────────────┘
               │
               ▼
         ┌──────────────┐
         │ Provenance   │  (Critical)
         │ Check        │
         └──┬───────┬───┘
            │       │
         Pass│      │Fail
            │       └──────────────────────────┐
            │                                  │
            ▼                                  ▼
       ┌──────────────┐              [Block Publication]
       │ Duplicate    │              Log: FR-019 violation
       │ Detection    │              Owner Action: Correct or Reject
       └──┬───────┬───┘
          │       │
       Pass│      │Match
          │       └───────────────┐
          │                       │
          ▼                       ▼
     ┌──────────────┐    [Flag for Review]
     │ Metadata     │    Decision: Variant or Reject
     │ Completeness │    Log: Duplicate detected
     └──┬───────┬───┘    Proceed: Assuming Variant accepted
        │       │
     Pass│      │Fail
        │       └──────────────────────────┐
        │                                  │
        ▼                                  ▼
   ┌──────────────┐              [Block Publication]
   │ Format       │              Log: Mandatory field missing
   │ Validation   │              Owner Action: Complete or Defer
   └──┬───────┬───┘
      │       │
   Pass│      │Fail
      │       └──────────────────────────┐
      │                                  │
      ▼                                  ▼
 ┌──────────────┐              [Block Publication]
 │ Broken       │              Log: Format/integrity issue
 │ Reference    │              Owner Action: Reformat or Reupload
 └──┬───────┬───┘
```text
│       │
```text
 Pass│      │Fail (if refs exist)
```text
│       └──────────────────────────┐
```text
```text
│                                  │
```text
```text
▼                                  ▼
```text
┌──────────────┐              [Block Publication]
│ Alt Text     │              Log: Broken reference
│ Verification │              Owner Action: Resolve reference
└──┬───────┬───┘
   │       │
Pass│      │Fail
   │       └──────────────────────────┐
   │                                  │
   ▼                                  ▼
┌──────────────────────┐  [Block Publication to Published]
│ ✅ Ready to Publish  │  Log: Alt text missing
│                      │  Owner Action: Complete alt text
│ lifecycle_status →   │                or Keep as Draft
│ "published"          │
└──────────────────────┘
```text
---

## 3. Validation Result Logging

Each check creates a `ValidationResult` record (see data-model.md § ValidationResult). Record structure:

```json
{
  "result_id": "UUID",
  "asset_id": "asset-UUID",
| "check_type": "provenance_check | duplicate_detection | metadata_completeness | format_validation | broken_reference | alt_text_verification", |
| "status": "pass | fail | partial", |
| "severity": "critical | high | low", |
  "details": "Human-readable explanation",
  "timestamp": "ISO-8601",
  "run_id": "batch-identifier (optional)"
}
```text
**Stored In**: Git-tracked JSON file (e.g., `.github/assets/validation-reports.json` or per-asset reports)

---

## 4. Operational Runbook: Asset Lifecycle

### 4.1 Adding a New Asset (Intake)

**Actors**: Content Owner (Ash Shaw)

**Prerequisites**:
- Asset file ready (image, vector, etc.)
- Metadata prepared: provenance, dimensions, alt_text, credits, rights_notes (if known)
- Catalogue schema accessible: [catalogue-schema.json](catalogue-schema.json)

**Steps**:

1. **Prepare Asset File**
   - Export or finalize image file (PNG, SVG, JPEG, WebP, PDF)
   - Verify file integrity (not corrupted)
   - Record dimensions (width × height in pixels, or unit)
   - Compute or note content hash (will be computed at upload)

2. **Gather Metadata** (Fill in template)
```text
   - Provenance: [TOA source or commissioned from X]
   - Format: [MIME type, e.g., image/png]
   - Dimensions: { width: N, height: M, unit: "px" }
   - Print Suitable: [true/false] (default: false for web)
   - Alt Text: [125 char description or "unknown" to defer]
   - Caption: [optional label]
   - Credits: [creator name or "unknown"]
   - Rights Notes: [license or "unknown"]
   - Usages: [optional contexts, e.g., website.hero]
```text
3. **Upload Asset to Netlify Blobs** (Phase 1: CLI)
```bash
   netlify blobs:set toamedia:ASSET_FILENAME asset_file_path
   # Returns: storage_ref (note it)
```text
4. **Generate Asset ID**
```bash
   asset_id=$(uuidgen)  # Generates UUID v4
| content_hash=$(sha256sum asset_file_path | cut -d' ' -f1) |
```text
5. **Create Catalogue Entry**
   - Add record to `.github/assets/catalogue.json`:
```json
   {
     "asset_id": "UUID",
     "content_hash": "SHA-256",
     "original_or_derivative": "original",
     "provenance": "...",
     "format": "image/png",
     "dimensions": { "width": 1920, "height": 1080, "unit": "px" },
     "print_suitable": false,
     "alt_text": "unknown",
     "caption": "...",
     "credits": "...",
     "rights_notes": "...",
     "usages": [],
     "lifecycle_status": "draft",
     "storage_ref": "netlify-blobs://toamedia/ASSET_FILENAME",
     "created_at": "ISO-8601 now",
     "updated_at": "ISO-8601 now"
   }
```text
6. **Commit and Open PR**
```bash
   git add .github/assets/catalogue.json
   git commit -m "Add asset: [caption or asset_id]"
   git push origin feature/add-asset-{date}
   # Open PR for review
```text
7. **Review & Approve** (maintainer)
   - Verify provenance is TOA source
   - Check metadata completeness
   - Approve and merge to `main`
   - Asset is now `draft` in production

---

### 4.2 Publishing an Asset (Transition to Published)

**Actors**: Content Owner (Ash Shaw) + Maintainer (team lead)

**Prerequisites**:
- Asset is in `draft` state in catalogue
- All validation checks passed (see Section 1)
- Alt text completed or explicitly deferred

**Steps**:

1. **Run Pre-Publish Validation** (automated or manual)
   - Execute all validation checks (1-6 above)
   - Review results; ensure all pass
   - If any critical checks fail, return to asset owner for correction

2. **Update Catalogue Entry**
   - Change `lifecycle_status`: `"draft"` → `"published"`
   - Verify `updated_at` timestamp is current

3. **Commit and PR**
```bash
   git add .github/assets/catalogue.json
   git commit -m "Publish asset: [asset_id or caption]"
   git push origin feature/publish-asset-{date}
   # Open PR; request approval from maintainer
```text
4. **Approval & Merge**
   - Maintainer confirms validation results in PR
   - Merges to `main`
   - Deploy to production: asset now live

5. **Verification**
   - Confirm asset is served via `/api/assets/{asset_id}` endpoint (TOA-284)
   - Verify alt text renders in HTML output
   - Check website/book references resolve (broken reference detection)

---

### 4.3 Retiring an Asset (Transition to Retired)

**Actors**: Content Owner (Ash Shaw) + Maintainer (team lead)

**Triggers**:
- Asset is superseded by newer version
- Asset has accessibility or legal issues
- Asset format no longer supported

**Prerequisites**:
- Asset is currently `published`
- All website/book references catalogued (see Check 5: Broken Reference Detection)

**Steps**:

1. **Identify References**
   - Scan codebase for all asset_id references (search `src/` and config files)
   - Log references in validation report or asset notes

2. **Plan Migration**
   - For each reference:
     - Is there a replacement asset? (create or update it)
     - If not, what should the placeholder be? (e.g., default image, text fallback)
   - Document migration plan in PR description

3. **Update Catalogue Entry**
   - Change `lifecycle_status`: `"published"` → `"retired"`
   - Add note to `rights_notes` or PR: "Retired on [date]; references migrated to [replacement asset]"
   - Verify `updated_at` timestamp is current

4. **Update References**
   - In website source (`src/`), replace `asset_id` with:
     - `replacement_asset_id` (if replacement exists), OR
     - Placeholder (e.g., default image), OR
     - Remove reference (if no longer needed)
   - Verify no broken references remain

5. **Commit and PR**
```bash
   git add .github/assets/catalogue.json src/...
   git commit -m "Retire asset [asset_id]; migrate to [replacement or note]"
   git push origin feature/retire-asset-{date}
   # Open PR with migration plan
```text
6. **Review & Merge**
   - Maintainer confirms all references migrated
   - Merges to `main`
   - Deploy to production

7. **Post-Retirement**
   - Asset remains in catalogue for audit trail (do not delete)
   - If restore is needed within X days (migration window), `restore_asset()` can move back to `published`
   - After migration window (e.g., 30 days), asset can be archived or deleted (decided in TOA-286)

---

### 4.4 Restoring an Asset (Optional; Transition from Retired to Published)

**Actors**: Maintainer (team lead) only

**Prerequisites**:
- Asset is currently `retired`
- Restoration was decided (e.g., migration completed, decision reversed)
- Fallback plan was tested (no broken references)

**Steps**:

1. **Verify Migration Completion**
   - Confirm that all previous references have been migrated to replacement assets
   - Run broken reference detection to ensure no dangling references to this asset

2. **Update Catalogue Entry**
   - Change `lifecycle_status`: `"retired"` → `"published"` (or `"draft"` if still under review)
   - Add note to `rights_notes`: "Restored on [date]; reason: [brief explanation]"
   - Verify `updated_at` timestamp is current

3. **Commit and PR**
```bash
   git add .github/assets/catalogue.json
   git commit -m "Restore asset [asset_id]: [reason]"
   git push origin feature/restore-asset-{date}
   # Open PR; justify restoration
```text
4. **Review & Merge**
   - Maintainer confirms restoration reasoning
   - Merges to `main`
   - Deploy to production

---

## 5. Troubleshooting & Escalation

### Issue: "Provenance references non-TOA source"
**Resolution**:
- Asset owner confirms the actual source; if TOA, update provenance to correct value
- If non-TOA, reject upload; asset cannot be added to TOA catalogue (FR-019)

### Issue: "Duplicate content_hash detected"
**Resolution**:
- Asset owner decides:
  - **Variant**: Upload as new asset_id; create `AssetRelationship(variant_of)`
  - **Reject**: Discard; use existing asset instead

### Issue: "Mandatory field missing"
**Resolution**:
- Asset owner populates missing field, OR
- Explicitly marks field as `"unknown"` (acceptable if approved)
- Resubmit asset for validation

### Issue: "Alt text missing"
**Resolution**:
- Asset owner writes alt text before publication
- Or keeps asset in `draft` state until alt text ready
- Cannot publish without alt text (WCAG 2.2 AA compliance)

### Issue: "Broken reference detected"
**Resolution**:
- Identify which website/book page references the asset
- Confirm reference is correct (asset_id match)
- If reference is wrong, correct it in source
- If asset is correct but page is under development, keep asset `draft` until page is ready

### Issue: "File upload failed or corrupted"
**Resolution**:
- Recompute content_hash and storage_ref
- Check file integrity (file not truncated, still readable)
- Re-upload to Netlify Blobs
- If persistent, escalate to infrastructure team

### Escalation Path
1. Asset owner → Content owner (Ash Shaw): metadata/provenance issues
2. Content owner → Maintainer (team lead): validation failures, reference conflicts
3. Maintainer → Infrastructure team: storage/delivery issues (TOA-284 owner)

---

## 6. Maintenance Schedule

### Weekly
- Monitor for failed uploads or validation errors
- Respond to asset owner questions

### Monthly
- Run catalogue-wide validation (all published assets)
- Export/backup catalogue and assets (FR-022, TOA-286)
- Review retired assets; decide on permanent deletion or archival

### Quarterly
- Review asset usage and engagement
- Plan seasonal content (new campaigns, book updates)
- Assess storage usage vs. limits

---

| **Version**: 2.0 | **Updated**: 2026-12-01 | **Status**: Ready for Pilot Validation (TOA-282) and Operational Handover (TOA-286) |

**Reference**: `.github/specs/002-media-library/spec.md` v2.0 (FR-014–017, US4)
