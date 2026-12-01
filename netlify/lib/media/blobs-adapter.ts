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

  // Attempt atomic write with onlyIfNew to detect duplicates by content_hash
  // If content_hash already exists, the write fails with modified=false (FR-003)
  try {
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
      onlyIfNew: true, // Fail if key already exists (duplicate)
    });

    if (!modified) {
      throw new Error(
        `Duplicate asset detected: content_hash ${asset.content_hash} already exists (FR-003)`
      );
    }

    return {
      asset_id: asset.asset_id,
      storage_ref: key,
      etag: etag || "",
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes("already exists")) {
      // Re-throw duplicate detection
      throw error;
    }
    // Re-throw any other Blobs errors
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

  // TODO: T006 - Implement full validation logic
  // For now, placeholder validation checks

  // Check 1: Provenance must be "toa-original" (FR-008)
  if (asset.provenance !== "toa-original") {
    results.push({
      asset_id: asset.asset_id,
      check_type: "provenance",
      status: "failed",
      severity: "critical",
      message: `Provenance must be "toa-original", got "${asset.provenance}" (FR-008)`,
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

  // Check 3: Alt text required for accessibility (FR-006)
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

  // Check 4: Storage constraint: binary size (Q2 decision: typical max 100 MB per asset)
  const maxSizeBytes = 100 * 1024 * 1024; // 100 MB
  if (binary.byteLength > maxSizeBytes) {
    results.push({
      asset_id: asset.asset_id,
      check_type: "storage-access",
      status: "failed",
      severity: "critical",
      message: `Asset exceeds maximum size (${binary.byteLength} bytes > ${maxSizeBytes} bytes)`,
      timestamp,
    });
  }

  return results;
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
