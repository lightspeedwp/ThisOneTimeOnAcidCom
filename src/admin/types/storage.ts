/**
 * Storage interface and types for asset management.
 * Defines versioned path strategy, metadata persistence, and atomic operations.
 */

export interface StoragePathConfig {
  version: string;
  assetId: string;
  filename: string;
}

export interface AssetBinary {
  data: ArrayBuffer;
  mimeType: string;
  size: number;
}

export interface AssetStorageMetadata {
  // Immutable fields
  assetId: string;
  contentHash: string;
  filename: string;
  format: string;
  createdAt: string;
  sizeBytes: number;

  // Mutable fields
  usages: string[];
  caption: string;
  credits: string;
  rightsNotes: string;
  status: 'draft' | 'published' | 'retired';
  updatedAt: string;
}

export interface StorageWriteOptions {
  /**
   * ETag for conditional writes (optimistic locking).
   * If provided and ETag doesn't match current value, write is rejected.
   */
  ifMatch?: string;
  /**
   * Retry strategy for transient failures.
   * Default: exponential backoff (100ms→200ms→400ms, max 3 retries)
   */
  maxRetries?: number;
}

export interface StorageReadOptions {
  /**
   * Include full binary content in response.
   * Default: false (metadata only)
   */
  includeBinary?: boolean;
}

/**
 * AssetStorage interface defines atomic storage operations.
 * Uses path-based versioning for future migration strategy.
 * All binary/metadata pairs are stored as separate keys for consistency.
 */
export interface AssetStorage {
  /**
   * Write asset binary and metadata atomically.
   * Binary → `/assets/v1/{assetId}/{filename}`
   * Metadata → `/assets/v1/{assetId}/metadata.json`
   */
  writeAsset(
    metadata: AssetStorageMetadata,
    binary: AssetBinary,
    options?: StorageWriteOptions,
  ): Promise<{ etag: string }>;

  /**
   * Read asset metadata and optionally binary.
   */
  readAsset(
    assetId: string,
    options?: StorageReadOptions,
  ): Promise<{ metadata: AssetStorageMetadata; binary?: AssetBinary; etag: string }>;

  /**
   * Update metadata only (immutable fields protected).
   * Returns new ETag for optimistic locking.
   */
  updateMetadata(
    assetId: string,
    updates: Partial<Omit<AssetStorageMetadata, 'assetId' | 'contentHash' | 'filename' | 'format' | 'createdAt' | 'sizeBytes'>>,
    options?: StorageWriteOptions,
  ): Promise<{ etag: string }>;

  /**
   * Retire asset (soft delete via status update).
   * Sets status to 'retired', preserves binary data for archive.
   */
  retireAsset(assetId: string, options?: StorageWriteOptions): Promise<{ etag: string }>;

  /**
   * List assets with pagination and filtering.
   * Offset-based pagination (default limit 20, max 100).
   */
  listAssets(params: {
    offset?: number;
    limit?: number;
    status?: 'draft' | 'published' | 'retired';
    type?: string;
  }): Promise<{ assets: AssetStorageMetadata[]; total: number; hasMore: boolean }>;

  /**
   * Check if asset exists and get metadata only.
   */
  existsAsset(assetId: string): Promise<boolean>;

  /**
   * Delete asset binary (administrative only, keeps metadata).
   * Used for lifecycle management, not normal operations.
   */
  deleteBinary(assetId: string): Promise<void>;
}

/**
 * Performance baseline targets for storage operations.
 * Used to validate implementation meets requirements.
 */
export const STORAGE_PERFORMANCE_TARGETS = {
  writeBinaryMs: 100,
  writeMetadataMs: 50,
  readBinaryMs: 100,
  readMetadataMs: 25,
  listOperationMs: 500,
};

/**
 * Versioning strategy allows future migrations without code changes.
 * Current: v1 uses path-based organization
 * Future: v2+ can use different encoding/structure
 */
export const STORAGE_VERSION = 'v1';
