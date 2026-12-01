import { getStore, getDeployStore } from "@netlify/blobs";
import type { Asset, ValidationResult } from "./types";

/**
 * Netlify Blobs adapter for media library
 *
 * This adapter abstracts Blobs operations with strong consistency (Q4 decision)
 * and handles:
 * - Asset storage with metadata
 * - Duplicate detection by content_hash
 * - Atomic conditional writes (onlyIfNew, onlyIfMatch)
 * - Catalogue queries and listing
 *
 * Phase 1: Initialize stores and define interface
 * Phase 2+: Implement full CRUD and validation workflows
 */

type BlobsStore = ReturnType<typeof getStore>;

/** Initialize Blobs store for media library with strong consistency (Q4) */
export function initMediaStore(): BlobsStore {
  // Q4 decision: strong consistency for correctness during Phase 1
  // Site-scoped store persists across deploys; shared across all contexts
  // WARNING: Deploy previews read/write production data—never run destructive tests from preview
  return getStore({ name: "toa-media", consistency: "strong" });
}

/** Initialize deploy-specific store for temporary/test data */
export function initDeployStore(): BlobsStore {
  // Deploy-scoped store isolated per deploy; safe for test data and ephemeral uploads
  // Automatically cleaned up when deploy is replaced
  return getDeployStore({ name: "toa-media-deploy", consistency: "strong" });
}

/** Store an asset with metadata and duplicate detection (T003, T004) */
export async function storeAsset(
  store: BlobsStore,
  asset: Asset,
  binary: ArrayBuffer
): Promise<{ asset_id: string; storage_ref: string; etag: string }> {
  // Hierarchical key: lifecycle/asset_id (supports efficient listing by status)
  const key = `${asset.lifecycle_status}/${asset.asset_id}`;
  // Hash index key for deduplication by content_hash (FR-003)
  const hashKey = `hash/${asset.content_hash}`;

  try {
    // Claim hash index atomically before writing asset
    // If hash already exists, onlyIfNew will fail and modified=false
    const { modified: hashClaimed } = await store.set(hashKey, asset.asset_id, {
      onlyIfNew: true,
    });

    if (!hashClaimed) {
      throw new Error(
        `DUPLICATE_ASSET: content_hash ${asset.content_hash} already exists (FR-003)`
      );
    }

    // Now write the actual asset binary
    const { modified, etag } = await store.set(key, binary, {
      metadata: {
        // Metadata must fit in 2 KB per Netlify Blobs constraint
        asset_id: asset.asset_id,
        content_hash: asset.content_hash,
        format: asset.format,
        name: asset.name,
        provenance: asset.provenance,
        lifecycle_status: asset.lifecycle_status,
        created_at: asset.created_at,
        alt_text: asset.accessibility.alt_text,
      },
      onlyIfNew: true, // Fail if lifecycle key already exists
    });

    if (!modified) {
      // Asset key collision (shouldn't happen with UUID, but handle it)
      await store.delete(hashKey); // Cleanup hash index
      throw new Error(`Asset ID ${asset.asset_id} already exists`);
    }

    return {
      asset_id: asset.asset_id,
      storage_ref: key,
      etag: etag || "",
    };
  } catch (error) {
    // If asset write failed after claiming hash, clean up the hash claim
    if (error instanceof Error && !error.message.startsWith("DUPLICATE_ASSET")) {
      try {
        await store.delete(hashKey);
      } catch {
        // Ignore cleanup errors; primary error takes precedence
      }
    }

    // Re-throw error with appropriate classification
    if (error instanceof Error && error.message.startsWith("DUPLICATE_ASSET")) {
      throw error;
    }
    throw new Error(`Failed to store asset ${asset.asset_id}: ${error}`);
  }
}

/** Retrieve an asset by ID with ETag support (T004) */
export async function getAsset(
  store: BlobsStore,
  assetId: string
): Promise<{ data: ArrayBuffer; metadata: Record<string, unknown>; etag: string } | null> {
  // Try all lifecycle states: draft, published, retired
  // This allows retrieval regardless of asset status (useful for admin/auditing)
  const lifecycleStates: Array<"draft" | "published" | "retired"> = [
    "draft",
    "published",
    "retired",
  ];

  for (const status of lifecycleStates) {
    const key = `${status}/${assetId}`;

    try {
      const result = await store.getWithMetadata(key);

      if (result === null) {
        // Key not found in this lifecycle state; try next
        continue;
      }

      return {
        data: result.data as ArrayBuffer,
        metadata: result.metadata || {},
        etag: result.etag || "",
      };
    } catch (error) {
      // Log but don't throw—continue to next lifecycle state
      console.warn(
        `Error retrieving asset ${assetId} from ${status} state:`,
        error
      );
    }
  }

  // Asset not found in any lifecycle state
  return null;
}

/** Check if asset exists by ID (lightweight metadata check only) */
export async function assetExists(
  store: BlobsStore,
  assetId: string
): Promise<boolean> {
  const lifecycleStates: Array<"draft" | "published" | "retired"> = [
    "draft",
    "published",
    "retired",
  ];

  for (const status of lifecycleStates) {
    const key = `${status}/${assetId}`;

    try {
      const metadata = await store.getMetadata(key);
      if (metadata !== null) {
        return true; // Found in this lifecycle state
      }
    } catch (error) {
      // Continue to next state
    }
  }

  return false; // Not found in any lifecycle state
}

/** List all assets in catalogue (pagination support for large catalogues) */
export async function listAssets(
  store: BlobsStore,
  options?: {
    prefix?: string; // e.g., "published/" for filtering by lifecycle
    limit?: number;
  }
): Promise<Array<{ asset_id: string; metadata: Record<string, unknown> }>> {
  const prefix = options?.prefix || "";
  const results: Array<{ asset_id: string; metadata: Record<string, unknown> }> =
    [];
  let count = 0;
  const limit = options?.limit || Infinity;

  try {
    // Blobs list() auto-paginates by default; pass paginate:true for manual control
    const { blobs } = await store.list({
      prefix, // Filter by prefix: "draft/", "published/", "retired/"
    });

    for (const blob of blobs) {
      if (count >= limit) {
        break;
      }

      // Extract asset_id from key: "published/uuid" → "uuid"
      const assetId = blob.key.split("/").pop();
      if (!assetId) {
        continue;
      }

      results.push({
        asset_id: assetId,
        metadata: blob.metadata || {},
      });

      count++;
    }
  } catch (error) {
    throw new Error(`Failed to list assets with prefix "${prefix}": ${error}`);
  }

  return results;
}

/** Validate asset against catalogue schema and storage constraints (T006) */
export async function validateAsset(
  asset: Asset,
  binary: ArrayBuffer
): Promise<ValidationResult[]> {
  const results: ValidationResult[] = [];
  const timestamp = new Date().toISOString();

  // ============================================================================
  // CRITICAL VALIDATION CHECKS (must pass for upload to proceed)
  // ============================================================================

  // Check 1: Provenance must be "toa-original" (FR-008)
  // Reject any inherited or unknown provenance to maintain TOA-only content
  if (asset.provenance !== "toa-original") {
    results.push({
      asset_id: asset.asset_id,
      check_type: "provenance",
      status: "failed",
      severity: "critical",
      message: `Provenance must be "toa-original", got "${asset.provenance}" (FR-008: reject non-TOA sources)`,
      timestamp,
    });
  }

  // Check 2: Lifecycle state must be valid
  const validStates: Array<"draft" | "published" | "retired"> = [
    "draft",
    "published",
    "retired",
  ];
  if (!validStates.includes(asset.lifecycle_status)) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "lifecycle-state",
      status: "failed",
      severity: "critical",
      message: `Invalid lifecycle state "${asset.lifecycle_status}" (must be draft, published, or retired)`,
      timestamp,
    });
  }

  // Check 3: Content hash must be valid SHA-256 (FR-003: duplicate detection)
  if (!asset.content_hash || !/^[a-f0-9]{64}$/.test(asset.content_hash)) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "content-hash",
      status: "failed",
      severity: "critical",
      message: `Invalid content_hash format (must be 64-char hex SHA-256) (FR-003)`,
      timestamp,
    });
  }

  // Check 4: Asset ID must be valid UUID v4
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(asset.asset_id)) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "metadata-schema",
      status: "failed",
      severity: "critical",
      message: `Invalid asset_id format (must be UUID v4)`,
      timestamp,
    });
  }

  // Check 5: Format must be a valid MIME type
  if (!asset.format || !/^[\w-]+\/[\w\-\+\.]+$/.test(asset.format)) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "metadata-schema",
      status: "failed",
      severity: "critical",
      message: `Invalid format (must be MIME type like "image/jpeg", got "${asset.format}")`,
      timestamp,
    });
  }

  // Check 6: Size must match binary length
  if (asset.size_bytes !== binary.byteLength) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "metadata-schema",
      status: "failed",
      severity: "critical",
      message: `Size mismatch: metadata says ${asset.size_bytes} bytes but binary is ${binary.byteLength} bytes`,
      timestamp,
    });
  }

  // ============================================================================
  // HIGH-PRIORITY VALIDATION CHECKS (accessibility & constraints)
  // ============================================================================

  // Check 7: Alt text required for accessibility (WCAG 2.2 AA, FR-006)
  if (!asset.accessibility.alt_text || asset.accessibility.alt_text.trim() === "") {
    results.push({
      asset_id: asset.asset_id,
      check_type: "accessibility",
      status: "failed",
      severity: "high",
      message: "Alt text is required for accessibility (WCAG 2.2 AA, FR-006)",
      timestamp,
    });
  }

  // Check 8: Alt text length reasonable (not empty, not excessive)
  if (
    asset.accessibility.alt_text &&
    (asset.accessibility.alt_text.length < 3 || asset.accessibility.alt_text.length > 500)
  ) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "accessibility",
      status: "failed",
      severity: "high",
      message: `Alt text length invalid (must be 3-500 characters, got ${asset.accessibility.alt_text.length})`,
      timestamp,
    });
  }

  // Check 9: Storage constraint — binary size (Q2 decision: 100 MB max per asset)
  const maxSizeBytes = 100 * 1024 * 1024; // 100 MB
  if (binary.byteLength > maxSizeBytes) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "storage-access",
      status: "failed",
      severity: "critical",
      message: `Asset exceeds maximum size (${binary.byteLength} bytes > ${maxSizeBytes} bytes, Q2 constraint)`,
      timestamp,
    });
  }

  // Check 10: Minimum file size (at least 1 byte)
  if (binary.byteLength === 0) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "storage-access",
      status: "failed",
      severity: "critical",
      message: `Asset is empty (0 bytes)`,
      timestamp,
    });
  }

  // ============================================================================
  // MEDIUM-PRIORITY VALIDATION CHECKS (metadata completeness)
  // ============================================================================

  // Check 11: Timestamps must be valid ISO 8601
  if (!isValidISO8601(asset.created_at)) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "metadata-schema",
      status: "failed",
      severity: "high",
      message: `Invalid created_at timestamp (must be ISO 8601, got "${asset.created_at}")`,
      timestamp,
    });
  }

  if (!isValidISO8601(asset.updated_at)) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "metadata-schema",
      status: "failed",
      severity: "high",
      message: `Invalid updated_at timestamp (must be ISO 8601, got "${asset.updated_at}")`,
      timestamp,
    });
  }

  // Check 12: Image dimensions validation (if present and format is image)
  if (asset.format.startsWith("image/") && asset.dimensions) {
    if (
      asset.dimensions.width <= 0 ||
      asset.dimensions.height <= 0 ||
      asset.dimensions.width > 100000 ||
      asset.dimensions.height > 100000
    ) {
      results.push({
        asset_id: asset.asset_id,
        check_type: "metadata-schema",
        status: "failed",
        severity: "high",
        message: `Invalid dimensions: width=${asset.dimensions.width}, height=${asset.dimensions.height} (must be 1-100000)`,
        timestamp,
      });
    }
  }

  // Check 13: Name field present and reasonable length
  if (!asset.name || asset.name.trim() === "") {
    results.push({
      asset_id: asset.asset_id,
      check_type: "metadata-schema",
      status: "failed",
      severity: "high",
      message: `Asset name is required (must be non-empty)`,
      timestamp,
    });
  }

  if (asset.name && asset.name.length > 1000) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "metadata-schema",
      status: "failed",
      severity: "high",
      message: `Asset name too long (max 1000 characters, got ${asset.name.length})`,
      timestamp,
    });
  }

  // ============================================================================
  // SUMMARY: Return all validation results
  // ============================================================================

  return results;
}

/**
 * Helper: Validate ISO 8601 timestamp format
 */
function isValidISO8601(timestamp: string): boolean {
  if (!timestamp) return false;
  const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;
  if (!isoRegex.test(timestamp)) return false;

  // Also verify it's a valid date
  const date = new Date(timestamp);
  return date instanceof Date && !isNaN(date.getTime());
}

/** Soft-delete: move asset to "retired" lifecycle state */
export async function retireAsset(
  store: BlobsStore,
  assetId: string
): Promise<boolean> {
  // Retrieve the asset from any lifecycle state
  const asset = await getAsset(store, assetId);
  if (!asset) {
    return false; // Asset not found
  }

  try {
    // Move asset from current state to "retired" state
    // For Phase 1, we simulate by updating metadata; full impl in Phase 2+ moves the blob
    const currentStatus = asset.metadata.lifecycle_status as string;
    const oldKey = `${currentStatus}/${assetId}`;
    const newKey = `retired/${assetId}`;

    // Copy to retired location with updated metadata
    const retiredMetadata = {
      ...asset.metadata,
      lifecycle_status: "retired",
      retired_at: new Date().toISOString(),
    };

    await store.set(newKey, asset.data, {
      metadata: retiredMetadata,
    });

    // Delete from old location if different
    if (oldKey !== newKey) {
      await store.delete(oldKey);
    }

    return true;
  } catch (error) {
    console.error(`Failed to retire asset ${assetId}:`, error);
    return false;
  }
}

/** Hard-delete: remove asset from Blobs (admin-only operation) */
export async function deleteAsset(
  store: BlobsStore,
  assetId: string
): Promise<boolean> {
  // Try to delete from all possible lifecycle states
  const lifecycleStates: Array<"draft" | "published" | "retired"> = [
    "draft",
    "published",
    "retired",
  ];

  let deleted = false;

  for (const status of lifecycleStates) {
    const key = `${status}/${assetId}`;

    try {
      await store.delete(key);
      deleted = true;
      console.info(`Deleted asset ${assetId} from ${status} state`);
    } catch (error) {
      // Continue trying other states
    }
  }

  if (!deleted) {
    console.warn(`Asset ${assetId} not found in any lifecycle state`);
    return false;
  }

  return true;
}
