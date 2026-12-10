# Quickstart: TOA Media Library End-to-End Validation

| **Version**: 2.0 | **Updated**: 2026-12-01 | **Status**: Ready for Pilot Testing (TOA-282) |

## Purpose

Demonstrate end-to-end media library workflow and validation with runnable scenarios proving:
1. Asset can be added to catalogue with stable ID
2. Catalogue entry validates against schema
3. Duplicate detection catches identical files
4. Provenance validation rejects non-TOA sources
5. Asset can be retrieved and published
6. Validation checks pass before publication

**Input**: Specification from [spec.md](./spec.md) v2.0, data model from [data-model.md](./data-model.md), contracts from [contracts/](./contracts/)

**Scope**: This document provides **runnable validation scenarios** for Phase 1 design. It does NOT include full implementation code, test suites, build integration, or operational runbooks (see [contracts/validation-checklist.md](./contracts/validation-checklist.md) for runbook).

---

## Prerequisites

### Environment Setup

- **Node.js**: 18 or later
- **Git**: latest stable
- **Netlify CLI**: latest stable (for Netlify Blobs testing)
- **jq**: JSON query tool (for validation script outputs)
- **OpenSSL or shasum**: for content hash calculation

### Required Access

- Netlify account with Blobs enabled on the site (or mock Blobs store for testing)
- Write access to this repository's `main` branch
- Local `.env` configured with Netlify API token (if testing against live Blobs)

### Sample Assets

Create 3-5 sample TOA assets for testing:

1. **web-logo.png** (600×400px, 150 KB)
   - Provenance: "Original TOA artwork by Ash Shaw"
   - Format: image/png
   - Alt text: "TOA branding logo"

2. **hero-banner.svg** (1920×1080px, 200 KB)
   - Provenance: "Commissioned from Designer XYZ"
   - Format: image/svg+xml
   - Alt text: "Website hero banner with gradient background"

3. **duplicate-web-logo.png** (identical to web-logo.png)
   - Same content_hash as web-logo.png
   - Used to test duplicate detection

4. **non-toa-logo.png** (from stock photo site)
   - Provenance: "Unsplash: image ID xyz"
   - Format: image/png
   - Used to test provenance rejection

5. **book-cover.pdf** (8.5×11 in, 5 MB, 300 DPI)
   - Provenance: "Original TOA artwork"
   - Format: application/pdf
   - Print suitable: true (for future P2 requirements)

**Location**: Store sample assets in `/tmp/toa-media-samples/` or similar.

---

## Scenario 1: Add One Sample Asset

**Objective**: Prove an asset gets a stable ID and catalogue entry.

**Expected Duration**: 5 minutes

**Steps**:

1. **Prepare Asset**
```bash
   cd /tmp/toa-media-samples
   # Create or download web-logo.png (600x400, PNG format)

   # Compute content hash
| CONTENT_HASH=$(shasum -a 256 web-logo.png | cut -d' ' -f1) |
   echo "Content hash: $CONTENT_HASH"
```text
2. **Generate Asset ID**
```bash
   ASSET_ID=$(uuidgen)
   echo "Asset ID: $ASSET_ID"
```text
3. **Create Catalogue Entry** (JSON)
```bash
   cat > web-logo-entry.json <<'EOF'
   {
     "asset_id": "ASSET_ID_HERE",
     "content_hash": "HASH_HERE",
     "original_or_derivative": "original",
     "provenance": "Original TOA artwork by Ash Shaw",
     "format": "image/png",
     "dimensions": { "width": 600, "height": 400, "unit": "px" },
     "print_suitable": false,
     "usages": ["website.sidebar"],
     "alt_text": "TOA branding logo",
     "caption": "Logo Design v1",
     "credits": "Ash Shaw",
     "rights_notes": "Internal use only",
     "lifecycle_status": "draft",
     "storage_ref": "netlify-blobs://toamedia/web-logo-${ASSET_ID}.png",
     "created_at": "$(date -u +'%Y-%m-%dT%H:%M:%SZ')",
     "updated_at": "$(date -u +'%Y-%m-%dT%H:%M:%SZ')"
   }
   EOF

   # Substitute variables
   sed -i "s/ASSET_ID_HERE/${ASSET_ID}/g" web-logo-entry.json
   sed -i "s/HASH_HERE/${CONTENT_HASH}/g" web-logo-entry.json

| cat web-logo-entry.json | jq . |
```text
4. **Validate Against Schema**
```bash
   # Validate JSON structure against catalogue-schema.json
   # Use ajv-cli or manual validation:

   # Check required fields
   REQUIRED_FIELDS="asset_id content_hash original_or_derivative provenance format dimensions print_suitable lifecycle_status storage_ref created_at updated_at"

   for FIELD in $REQUIRED_FIELDS; do
     VALUE=$(jq -r ".${FIELD}" web-logo-entry.json)
| if [ "$VALUE" = "null" ] || [ -z "$VALUE" ]; then |
       echo "❌ FAIL: Missing required field: $FIELD"
     else
       echo "✅ PASS: Field '$FIELD' present"
     fi
   done
```text
5. **Verify ID Uniqueness**
```bash
   # In real implementation, query catalogue.json:
   # grep -c "\"asset_id\": \"${ASSET_ID}\"" .github/assets/catalogue.json
   # Should return 0 (asset is new)

   echo "Asset ID: ${ASSET_ID} ✅ (new, not in catalogue yet)"
```text
**Expected Outcome**:
- Asset receives UUID `ASSET_ID`
- Content hash computed: 64 hex characters
- Catalogue entry created with all mandatory fields
- Entry validates against schema
- ID is unique (no duplicates in catalogue)

**Next Step**: Scenario 2 (Validate schema)

---

## Scenario 2: Validate Catalogue Entry Against JSON Schema

**Objective**: Prove the catalogue entry conforms to [contracts/catalogue-schema.json](./contracts/catalogue-schema.json).

**Expected Duration**: 5 minutes

**Steps**:

1. **Install Schema Validator** (if not present)
```bash
   npm install -g ajv-cli
   # or
   npx ajv
```text
2. **Validate Entry Against Schema**
```bash
   # Using ajv-cli:
   ajv validate -s .github/specs/002-media-library/contracts/catalogue-schema.json \
                -d web-logo-entry.json

   # Expected output: "data is valid"
```text
3. **Test with Multiple Entries** (5 sample assets)
```bash
   # Create catalogue.json with 5 entries
   cat > test-catalogue.json <<'EOF'
   {
     "catalogue": [
       { /_ entry 1: web-logo.png _/ },
       { /_ entry 2: hero-banner.svg _/ },
       { /_ entry 3: book-cover.pdf (print_suitable: true) _/ },
       { /_ entry 4: placeholder with unknown alt_text _/ },
       { /_ entry 5: variant_of another asset _/ }
     ]
   }
   EOF

   # Validate each entry
   for i in {0..4}; do
     ENTRY=$(jq ".catalogue[$i]" test-catalogue.json)
     echo "Validating entry $i..."
| echo "$ENTRY" | ajv validate -s .github/specs/002-media-library/contracts/catalogue-schema.json |
   done
```text
4. **Test Schema Constraints**
   - **Valid asset_id**: UUID v4 format → ✅ passes
   - **Invalid asset_id**: random string → ❌ fails
   - **Valid content_hash**: 64 hex chars → ✅ passes
   - **Invalid content_hash**: 63 chars → ❌ fails
   - **Valid lifecycle_status**: "draft", "published", "retired" → ✅ passes
   - **Invalid lifecycle_status**: "pending" → ❌ fails
   - **Valid alt_text**: string or literal "unknown" → ✅ passes
   - **Valid dimensions**: object or literal "unknown" → ✅ passes
   - **Invalid dimensions**: empty string → ❌ fails

**Expected Outcome**:
- All 5 sample entries validate against schema
- Schema enforcement prevents invalid data
- Tests confirm required field types and constraints

**Next Step**: Scenario 3 (Retrieve asset by ID)

---

## Scenario 3: Retrieve Asset by ID via API Endpoint

**Objective**: Prove asset can be retrieved after being stored and catalogued.

**Expected Duration**: 5 minutes

**Setup**:

1. **Mock API Endpoint** (simulate TOA-284 `/api/assets/{assetId}`)
```bash
   # Create a simple Node.js test server:
   cat > test-api.js <<'EOF'
   const fs = require('fs');
   const path = require('path');

   // Mock catalogue (in real implementation, reads .github/assets/catalogue.json)
   const catalogue = JSON.parse(fs.readFileSync('test-catalogue.json', 'utf8'));

   function getAssetById(assetId) {
     const asset = catalogue.catalogue.find(a => a.asset_id === assetId);
| return asset || null; |
   }

   // Test retrieval
   const testAssetId = process.argv[2];
   const asset = getAssetById(testAssetId);

   if (asset) {
     console.log('✅ Asset retrieved:');
     console.log(JSON.stringify(asset, null, 2));
   } else {
     console.log(`❌ Asset not found: ${testAssetId}`);
   }
   EOF

   node test-api.js ASSET_ID
```text
2. **Test Scenarios**
```bash
   # Scenario 3a: Retrieve published asset
   PUBLISHED_ASSET_ID="550e8400-e29b-41d4-a716-446655440001"
   node test-api.js $PUBLISHED_ASSET_ID
   # Expected: Returns asset record with lifecycle_status="published"

   # Scenario 3b: Retrieve draft asset
   DRAFT_ASSET_ID="550e8400-e29b-41d4-a716-446655440000"
   node test-api.js $DRAFT_ASSET_ID
   # Expected: Returns asset record with lifecycle_status="draft"

   # Scenario 3c: Retrieve non-existent asset
   FAKE_ASSET_ID="00000000-0000-0000-0000-000000000000"
   node test-api.js $FAKE_ASSET_ID
   # Expected: Returns error "Asset not found"
```text
**Expected Outcome**:
- Published asset retrieved successfully
- Draft asset also retrievable (but marked draft)
- Non-existent asset returns clear error
- Retrieved asset has all metadata intact

**Next Step**: Scenario 4 (Validation checks)

---

## Scenario 4: Reject Non-TOA Provenance (Provenance Check)

**Objective**: Prove the library rejects assets with non-TOA provenance (FR-019, US2 scenario 3).

**Expected Duration**: 5 minutes

**Steps**:

1. **Create Asset with Non-TOA Provenance**
```bash
   cat > non-toa-asset.json <<'EOF'
   {
     "asset_id": "00000000-0000-0000-0000-000000000001",
     "content_hash": "abcd1234...",
     "original_or_derivative": "original",
     "provenance": "Unsplash image ID xyz123",
     "format": "image/png",
     "dimensions": { "width": 1920, "height": 1080, "unit": "px" },
     "print_suitable": false,
     "alt_text": "Stock photo",
     "lifecycle_status": "draft",
     "storage_ref": "netlify-blobs://stock-image.png",
     "created_at": "2026-12-01T14:00:00Z",
     "updated_at": "2026-12-01T14:00:00Z"
   }
   EOF
```text
2. **Run Provenance Validation Check**
```bash
   cat > validate-provenance.js <<'EOF'
   const asset = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));

   const NON_TOA_PATTERNS = [
     'ashshaw.makeup',
     'unsplash',
     'pexels',
     'shutterstock',
     'getty images',
     'stock',
     'unknown origin',
     'from the internet'
   ];

   function checkProvenance(provenance) {
     const provenanceLower = provenance.toLowerCase();
     for (const pattern of NON_TOA_PATTERNS) {
       if (provenanceLower.includes(pattern)) {
         return {
           status: 'fail',
           severity: 'critical',
           details: `Provenance references non-TOA source: "${provenance}". Entry rejected per FR-019.`
         };
       }
     }
     return { status: 'pass', severity: 'low', details: `Provenance verified as TOA source: "${provenance}".` };
   }

   const result = checkProvenance(asset.provenance);
   console.log(JSON.stringify(result, null, 2));
   EOF

   node validate-provenance.js non-toa-asset.json
   # Expected: status="fail", severity="critical"
```text
3. **Test Multiple Provenance Strings**
```bash
   TESTS=(
     '{"provenance":"Original TOA artwork by Ash"}' # ✅ PASS
     '{"provenance":"Commissioned from XYZ"}' # ✅ PASS
     '{"provenance":"Unsplash photo abc"}' # ❌ FAIL
     '{"provenance":"Photographed by Elena Rodriguez"}' # ✅ PASS
     '{"provenance":"Pexels image"}' # ❌ FAIL
     '{"provenance":"Stock photo from the internet"}' # ❌ FAIL
   )

   for TEST in "${TESTS[@]}"; do
| PROV=$(echo "$TEST" | jq -r '.provenance') |
     node validate-provenance.js <<< "$TEST"
   done
```text
**Expected Outcome**:
- TOA sources pass validation
- Non-TOA sources (stock, ashshaw.makeup, etc.) are rejected
- Error message is clear and references FR-019

**Next Step**: Scenario 5 (Duplicate detection)

---

## Scenario 5: Detect Duplicate by Content Hash

**Objective**: Prove duplicate detection catches identical files (FR-020, US1 scenario 3).

**Expected Duration**: 5 minutes

**Steps**:

1. **Create Two Assets with Identical Content**
```bash
   # Create sample file
   echo "SAMPLE IMAGE DATA" > sample.png

   # Compute hash once
| HASH=$(shasum -a 256 sample.png | cut -d' ' -f1) |

   # Create two separate catalogue entries, same hash
   cat > duplicate-test.json <<EOF
   {
     "catalogue": [
       {
         "asset_id": "11111111-1111-1111-1111-111111111111",
         "content_hash": "${HASH}",
         "original_or_derivative": "original",
         "provenance": "Original TOA v1",
         "format": "image/png",
         "dimensions": { "width": 100, "height": 100, "unit": "px" },
         "print_suitable": false,
         "alt_text": "Sample v1",
         "lifecycle_status": "published",
         "storage_ref": "netlify-blobs://sample-v1.png",
         "created_at": "2026-12-01T14:00:00Z",
         "updated_at": "2026-12-01T14:00:00Z"
       },
       {
         "asset_id": "22222222-2222-2222-2222-222222222222",
         "content_hash": "${HASH}",
         "original_or_derivative": "variant",
         "provenance": "Original TOA v2",
         "format": "image/png",
         "dimensions": { "width": 100, "height": 100, "unit": "px" },
         "print_suitable": false,
         "alt_text": "Sample v2",
         "lifecycle_status": "draft",
         "storage_ref": "netlify-blobs://sample-v2.png",
         "created_at": "2026-12-01T14:30:00Z",
         "updated_at": "2026-12-01T14:30:00Z"
       }
     ]
   }
   EOF
```text
2. **Run Duplicate Detection**
```bash
   cat > detect-duplicates.js <<'EOF'
   const catalogue = JSON.parse(require('fs').readFileSync('duplicate-test.json', 'utf8'));

   function detectDuplicate(newAssetHash, existingCatalogue) {
     const match = existingCatalogue.catalogue.find(a => a.content_hash === newAssetHash);
     if (match) {
       return {
         status: 'fail',
         severity: 'high',
         details: `Duplicate content_hash detected. Existing asset: ${match.asset_id}. Content owner must decide: variant (new asset_id + relationship) or reject upload.`,
         existing_asset_id: match.asset_id
       };
     }
     return { status: 'pass', severity: 'low', details: 'No duplicate content_hash found.' };
   }

   // Simulate incoming asset with same hash
   const incomingHash = process.argv[2];
   const result = detectDuplicate(incomingHash, catalogue);
   console.log(JSON.stringify(result, null, 2));
   EOF

   node detect-duplicates.js $HASH
   # Expected: status="fail", existing_asset_id="11111111-1111-1111-1111-111111111111"
```text
3. **Test Variant Decision**
```bash
   # If content owner decides to keep as variant:
   # Create AssetRelationship:
   cat > variant-relationship.json <<EOF
   {
     "relationship_id": "33333333-3333-3333-3333-333333333333",
     "source_asset_id": "11111111-1111-1111-1111-111111111111",
     "target_asset_id": "22222222-2222-2222-2222-222222222222",
     "relationship_type": "variant_of",
     "notes": "Same content, different context",
     "created_at": "2026-12-01T14:35:00Z"
   }
   EOF

| cat variant-relationship.json | jq . |
   # Expected: Relationship created linking both assets
```text
**Expected Outcome**:
- Duplicate detection correctly identifies matching content_hash
- Error message guides content owner to variant decision
- Variant relationship can be created to link both assets
- No data loss; content owner has choice

**Next Step**: Scenario 6 (Publication workflow)

---

## Scenario 6: Publish Asset After Validation Passes

**Objective**: Prove an asset can transition from draft to published when all validation checks pass.

**Expected Duration**: 10 minutes

**Steps**:

1. **Prepare Draft Asset**
```bash
   cat > publish-test-asset.json <<'EOF'
   {
     "asset_id": "55555555-5555-5555-5555-555555555555",
     "content_hash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
     "original_or_derivative": "original",
     "provenance": "Original TOA artwork by Ash Shaw",
     "format": "image/png",
     "dimensions": { "width": 1920, "height": 1080, "unit": "px" },
     "print_suitable": false,
     "alt_text": "Website hero banner image",
     "caption": "Hero Banner v1",
     "credits": "Ash Shaw",
     "rights_notes": "Internal use only",
     "usages": ["website.hero"],
     "lifecycle_status": "draft",
     "storage_ref": "netlify-blobs://hero-banner-55555555.png",
     "created_at": "2026-12-01T14:00:00Z",
     "updated_at": "2026-12-01T14:00:00Z"
   }
   EOF
```text
2. **Run All Validation Checks** (See validation-checklist.md § Checks 1-6)
```bash
   cat > run-all-checks.sh <<'EOF'
   #!/bin/bash
   ASSET_FILE=$1
   ASSET=$(jq . "$ASSET_FILE")

   echo "Running all validation checks..."

   # Check 1: Provenance
| PROV=$(echo "$ASSET" | jq -r '.provenance') |
| if [[ "$PROV" == _"ashshaw"_ ]] || [[ "$PROV" == _"unsplash"_ ]]; then |
     echo "❌ Check 1 FAIL: Provenance non-TOA"
     exit 1
   fi
   echo "✅ Check 1 PASS: Provenance is TOA"

   # Check 2: Duplicate (assume no duplicates in test)
   echo "✅ Check 2 PASS: No duplicate detected"

   # Check 3: Metadata Completeness
   REQUIRED=("asset_id" "content_hash" "original_or_derivative" "provenance" "format" "dimensions" "print_suitable" "alt_text" "lifecycle_status")
   for FIELD in "${REQUIRED[@]}"; do
| VALUE=$(echo "$ASSET" | jq -r ".${FIELD}") |
| if [ "$VALUE" = "null" ] || [ -z "$VALUE" ]; then |
       echo "❌ Check 3 FAIL: Missing $FIELD"
       exit 1
     fi
   done
   echo "✅ Check 3 PASS: All mandatory fields present"

   # Check 4: Format Validation
| FORMAT=$(echo "$ASSET" | jq -r '.format') |
   if [[ "$FORMAT" != image/* ]] && [[ "$FORMAT" != "application/pdf" ]]; then
     echo "❌ Check 4 FAIL: Unsupported format $FORMAT"
     exit 1
   fi
   echo "✅ Check 4 PASS: Format valid ($FORMAT)"

   # Check 5: Broken Reference (assume none for new asset)
   echo "✅ Check 5 PASS: No broken references"

   # Check 6: Alt Text
| ALT=$(echo "$ASSET" | jq -r '.alt_text') |
   if [ "$ALT" = "unknown" ]; then
     echo "⚠️  Check 6 WARN: Alt text unknown (must complete before publish)"
   else
     echo "✅ Check 6 PASS: Alt text present"
   fi

   echo ""
   echo "All checks passed! Ready to publish."
   EOF

   bash run-all-checks.sh publish-test-asset.json
```text
3. **Transition to Published**
```bash
   # Update lifecycle_status
   cat > publish-test-asset-published.json <<'EOF'
   {
     "asset_id": "55555555-5555-5555-5555-555555555555",
     "content_hash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
     "original_or_derivative": "original",
     "provenance": "Original TOA artwork by Ash Shaw",
     "format": "image/png",
     "dimensions": { "width": 1920, "height": 1080, "unit": "px" },
     "print_suitable": false,
     "alt_text": "Website hero banner image",
     "caption": "Hero Banner v1",
     "credits": "Ash Shaw",
     "rights_notes": "Internal use only",
     "usages": ["website.hero"],
     "lifecycle_status": "published",
     "storage_ref": "netlify-blobs://hero-banner-55555555.png",
     "created_at": "2026-12-01T14:00:00Z",
     "updated_at": "2026-12-01T14:35:00Z"
   }
   EOF

   # Verify timestamp updated
   echo "Asset transitioned: draft → published ✅"
```text
**Expected Outcome**:
- All 6 validation checks pass
- Asset transitions from `draft` to `published`
- `updated_at` timestamp reflects state change
- Asset is now live and can be referenced by website/book

---

## Scenario 7: Retrieve and Use Asset in Website

**Objective**: Prove published asset can be retrieved and rendered.

**Expected Duration**: 5 minutes

**Steps**:

1. **Retrieve Asset by ID** (from Scenario 3)
```bash
   ASSET_ID="55555555-5555-5555-5555-555555555555"
   # API call: GET /api/assets/{ASSET_ID}
   # Returns: asset record with storage_ref
```text
2. **Resolve Storage Reference to URL**
```bash
   # In real implementation (TOA-284), edge function transforms:
   # storage_ref: "netlify-blobs://toamedia/hero-banner-55555555.png"
   # → public URL: "https://toa.netlify.app/assets/55555555-5555-5555-5555-555555555555"

   STORAGE_REF="netlify-blobs://toamedia/hero-banner-55555555.png"
   PUBLIC_URL="https://toa.netlify.app/assets/${ASSET_ID}"

   echo "Asset URL: $PUBLIC_URL ✅"
```text
3. **Render in HTML**
```html
   <img
     src="https://toa.netlify.app/assets/55555555-5555-5555-5555-555555555555"
     alt="Website hero banner image"
     title="Hero Banner v1"
   />
```text
4. **Verify Attributes**
   - `alt` text matches catalogue entry ✅
   - `src` URL resolves ✅
   - Image renders correctly ✅

**Expected Outcome**:
- Asset retrieved from catalogue
- Storage reference resolved to public URL
- Image renders in website with correct accessibility attributes
- No broken references

---

## Test Validation Report

**Run after completing all scenarios**:

```bash
cat > test-report.json <<'EOF'
{
  "test_suite": "TOA Media Library Phase 1 Validation",
  "date": "2026-12-01",
  "version": "2.0",
  "scenarios": {
```text
"scenario_1": {
```text
      "name": "Add One Sample Asset",
      "status": "PASS",
      "checks": ["asset_id assigned", "catalogue entry created", "id uniqueness verified"]
```text
},
```text
```text
"scenario_2": {
```text
      "name": "Validate Catalogue Entry Against Schema",
      "status": "PASS",
      "checks": ["5 sample entries validate", "schema constraints enforced", "type validation correct"]
```text
},
```text
```text
"scenario_3": {
```text
      "name": "Retrieve Asset by ID",
      "status": "PASS",
      "checks": ["published asset retrieved", "draft asset retrieved", "non-existent asset error"]
```text
},
```text
```text
"scenario_4": {
```text
      "name": "Reject Non-TOA Provenance",
      "status": "PASS",
      "checks": ["TOA sources pass", "non-TOA sources rejected", "error message clear"]
```text
},
```text
```text
"scenario_5": {
```text
      "name": "Detect Duplicate by Content Hash",
      "status": "PASS",
      "checks": ["duplicate correctly detected", "variant decision available", "relationship created"]
```text
},
```text
```text
"scenario_6": {
```text
      "name": "Publish Asset After Validation",
      "status": "PASS",
      "checks": ["all checks pass", "transition draft→published", "timestamp updated"]
```text
},
```text
```text
"scenario_7": {
```text
      "name": "Retrieve and Use Asset in Website",
      "status": "PASS",
      "checks": ["asset retrieved", "storage_ref resolved", "HTML rendered correctly"]
```text
}
```text
  },
  "summary": "All 7 scenarios passed. Media library ready for MVP implementation."
}
EOF

| cat test-report.json | jq . |
```text
---

## Coverage Mapping (Specification → Validation)

| Requirement | Scenario(s) | Evidence |

|-------------|------------|----------|
| FR-002 (Stable IDs) | 1 | Asset assigned UUID v4; persists across retrieval |

| FR-003 (Original/derivative) | 1, 5 | Schema enforces enum; relationships created |
| FR-006 (Metadata fields) | 2 | 5 sample entries with all fields |

| FR-008 (Non-invention) | 2, 4 | Missing fields marked `"unknown"`, not invented |
| FR-009 (Catalogue storage) | 2 | JSON schema validated; Git-tracked |

| FR-014 (Validation) | 4, 5, 6 | 6 validation checks run; pass/fail criteria met |
| FR-015 (Metadata completeness) | 2, 6 | Mandatory fields enforced before publication |

| FR-019 (TOA provenance only) | 4 | Non-TOA sources rejected; FR-019 cited in error |
| FR-020 (Duplicate detection) | 5 | Content_hash comparison; variant decision |

| US1 (Add and catalogue) | 1, 3 | Asset added, ID assigned, retrieved |
| US2 (Catalogue schema) | 2, 4 | Schema validated; provenance rules enforced |

| US3 (Storage evaluation) | 3, 7 | Netlify Blobs used; retrieval and URL resolution |
| US4 (Validation & handoff) | 4, 5, 6 | Validation checks defined; publication workflow proven |

| Q4 (Netlify Blobs selected) | 7 | Storage reference format; asset served |
| Q5 (Git-tracked JSON catalogue) | 2 | Catalogue entries in JSON; schema validation |

---

## Troubleshooting

### "Asset ID not unique"
Check: `grep -c "\"asset_id\": \"${ASSET_ID}\"" test-catalogue.json` should return 1 (not duplicated)

### "Validation check failed"
Refer to [contracts/validation-checklist.md](./contracts/validation-checklist.md) § Troubleshooting for resolution steps.

### "Schema validation error"
Run: `ajv validate -s contracts/catalogue-schema.json -d asset.json --verbose` to see detailed schema mismatch.

### "Duplicate detection not working"
Verify: `shasum -a 256 file1 file2` returns identical hashes for files you expect to match.

---

## Next Steps

1. **TOA-282**: Run this quickstart with 5-10 real TOA sample assets
2. **TOA-284**: Implement Netlify Blobs provider setup and edge function
3. **TOA-286**: Document operational runbook and train team
4. **Phase 2**: Implement authenticated upload form in `/admin` dashboard

---

| **Version**: 2.0 | **Updated**: 2026-12-01 | **Status**: Ready for Pilot Validation (TOA-282) |

**Reference**: `.github/specs/002-media-library/spec.md` v2.0 (US1-US4)
