/**
 * Asset metadata CRUD service.
 * Implements create, read, update, and retire operations with audit logging.
 */

import type { AssetStorage, AssetStorageMetadata } from '../types/storage';
import { assetStorage } from './assetStorage';
import type { AssetMetadata, AssetMetadataUpdate } from '../types/metadata';
import { AssetMetadataSchema, MetadataValidation, ImmutableMetadataSchema } from '../types/metadata';
import { auditLogger, type OperationType } from './auditLog';

/**
 * Maps storage layer metadata to domain metadata type.
 */
function fromStorageMetadata(storage: AssetStorageMetadata): AssetMetadata {
  return {
    assetId: storage.assetId,
    contentHash: storage.contentHash,
    filename: storage.filename,
    format: storage.format,
    createdAt: storage.createdAt,
    sizeBytes: storage.sizeBytes,
    usages: storage.usages,
    caption: storage.caption,
    credits: storage.credits,
    rightsNotes: storage.rightsNotes,
    status: storage.status as 'draft' | 'published' | 'retired',
    updatedAt: storage.updatedAt,
  };
}

/**
 * Maps domain metadata to storage layer format.
 */
function toStorageMetadata(metadata: AssetMetadata): AssetStorageMetadata {
  return {
    assetId: metadata.assetId,
    contentHash: metadata.contentHash,
    filename: metadata.filename,
    format: metadata.format,
    createdAt: metadata.createdAt,
    sizeBytes: metadata.sizeBytes,
    usages: metadata.usages,
    caption: metadata.caption,
    credits: metadata.credits,
    rightsNotes: metadata.rightsNotes,
    status: metadata.status,
    updatedAt: metadata.updatedAt,
  };
}

/**
 * Wraps storage operations with audit logging.
 */
async function withAudit<T>(
  this: AssetMetadataService,
  assetId: string,
  operation: OperationType,
  fn: () => Promise<{ before?: AssetMetadata; after?: AssetMetadata; result: T }>,
): Promise<{ result: T; auditEntry: ReturnType<typeof auditLogger.logOperation> }> {
  let before: AssetMetadata | undefined;
  let after: AssetMetadata | undefined;
  let result: T | undefined;
  let error: Error | undefined;

  try {
    // Load current state if updating (use private storage read to avoid nested audits)
    if (operation === 'update' || operation === 'retire') {
      try {
        const current = await this.readFromStorage(assetId);
        before = current;
      } catch {
        // Asset might not exist yet
      }
    }

    // Execute operation
    const opResult = await fn();
    before = opResult.before || before;
    after = opResult.after;
    result = opResult.result;
  } catch (err) {
    error = err instanceof Error ? err : new Error(String(err));
  }

  // Log regardless of success/failure
  const auditEntry = auditLogger.logOperation({
    assetId,
    operation,
    before,
    after,
    error,
  });

  if (error) {
    throw error;
  }

  return { result: result as T, auditEntry };
}

class AssetMetadataService {
  private performanceMetrics = new Map<string, number[]>();

  private recordMetric(operation: string, durationMs: number): void {
    if (!this.performanceMetrics.has(operation)) {
      this.performanceMetrics.set(operation, []);
    }
    this.performanceMetrics.get(operation)?.push(durationMs);
  }

  getPerformanceMetrics(operation: string): {
    avg: number;
    min: number;
    max: number;
    count: number;
  } | null {
    const metrics = this.performanceMetrics.get(operation);
    if (!metrics || metrics.length === 0) return null;
    return {
      avg: metrics.reduce((a, b) => a + b, 0) / metrics.length,
      min: Math.min(...metrics),
      max: Math.max(...metrics),
      count: metrics.length,
    };
  }

  /**
   * Read metadata directly from storage without audit logging.
   * Used internally to avoid nested audit entries.
   */
  private async readFromStorage(assetId: string): Promise<AssetMetadata> {
    const { metadata } = await (assetStorage as AssetStorage).readAsset(assetId);
    return fromStorageMetadata(metadata);
  }

  /**
   * Create new asset metadata.
   * Immutable fields set at creation time.
   */
  async create(metadata: Omit<AssetMetadata, 'updatedAt'>): Promise<AssetMetadata> {
    const startTime = performance.now();

    try {
      const { result, auditEntry } = await withAudit.call(this, metadata.assetId, 'create', async () => {
        // Validate complete metadata
        const validated = AssetMetadataSchema.parse({
          ...metadata,
          updatedAt: new Date().toISOString(),
        });

        // Store in persistent layer
        const storageMetadata = toStorageMetadata(validated);
        await (assetStorage as AssetStorage).writeAsset(storageMetadata, {
          data: new ArrayBuffer(0), // Placeholder, actual binary written by upload service
          mimeType: validated.format,
          size: validated.sizeBytes,
        });

        return { after: validated, result: validated };
      });

      const durationMs = performance.now() - startTime;
      this.recordMetric('create', durationMs);

      return result;
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('create', durationMs);
      throw new Error(`Failed to create metadata: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  /**
   * Read single asset metadata.
   */
  async read(assetId: string): Promise<AssetMetadata> {
    const startTime = performance.now();

    try {
      const { result, auditEntry } = await withAudit.call(this, assetId, 'read', async () => {
        const { metadata } = await (assetStorage as AssetStorage).readAsset(assetId);
        const domainMetadata = fromStorageMetadata(metadata);
        return { after: domainMetadata, result: domainMetadata };
      });

      const durationMs = performance.now() - startTime;
      this.recordMetric('read', durationMs);

      return result;
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('read', durationMs);
      throw new Error(`Failed to read metadata: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  /**
   * Read multiple assets (bulk operation).
   */
  async readBulk(assetIds: string[]): Promise<Map<string, AssetMetadata>> {
    const startTime = performance.now();
    const results = new Map<string, AssetMetadata>();

    // Load all in parallel
    const promises = assetIds.map(async (id) => {
      try {
        const metadata = await this.read(id);
        results.set(id, metadata);
      } catch {
        // Skip missing assets in bulk read
      }
    });

    await Promise.all(promises);

    const durationMs = performance.now() - startTime;
    this.recordMetric('readBulk', durationMs);

    return results;
  }

  /**
   * Update metadata (mutable fields only).
   * Immutable fields are protected and cannot be changed.
   */
  async update(assetId: string, updates: AssetMetadataUpdate): Promise<AssetMetadata> {
    const startTime = performance.now();

    try {
      const { result, auditEntry } = await withAudit.call(this, assetId, 'update', async () => {
        // Load current metadata
        const current = await this.readFromStorage(assetId);

        // Validate updates (only mutable fields)
        MetadataValidation.validateMutableOnly(updates);
        const validatedUpdates = MetadataValidation.validateUpdate(updates);

        // Merge safely
        const updated = MetadataValidation.mergeUpdates(current, validatedUpdates);

        // Store updated metadata
        const storageMetadata = toStorageMetadata(updated);
        await (assetStorage as AssetStorage).updateMetadata(assetId, {
          usages: updated.usages,
          caption: updated.caption,
          credits: updated.credits,
          rightsNotes: updated.rightsNotes,
          status: updated.status,
          updatedAt: updated.updatedAt,
        });

        return { before: current, after: updated, result: updated };
      });

      const durationMs = performance.now() - startTime;
      this.recordMetric('update', durationMs);

      return result;
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('update', durationMs);
      throw new Error(`Failed to update metadata: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  /**
   * Retire asset (soft delete via status update).
   * Preserves metadata and binary for archive.
   */
  async retire(assetId: string): Promise<AssetMetadata> {
    const startTime = performance.now();

    try {
      const { result, auditEntry } = await withAudit.call(this, assetId, 'retire', async () => {
        // Load current metadata (use private storage read to avoid nested audits)
        const current = await this.readFromStorage(assetId);

        // Update status to retired
        const updated = MetadataValidation.mergeUpdates(current, { status: 'retired' });

        // Store updated metadata
        await (assetStorage as AssetStorage).retireAsset(assetId);

        return { before: current, after: updated, result: updated };
      });

      const durationMs = performance.now() - startTime;
      this.recordMetric('retire', durationMs);

      return result;
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('retire', durationMs);
      throw new Error(`Failed to retire metadata: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  /**
   * Check if asset metadata exists.
   */
  async exists(assetId: string): Promise<boolean> {
    try {
      await this.read(assetId);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get audit trail for asset.
   */
  getAuditTrail(assetId: string): ReturnType<typeof auditLogger.getAuditTrail> {
    return auditLogger.getAuditTrail(assetId);
  }
}

export const assetMetadata = new AssetMetadataService();
