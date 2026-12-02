/**
 * Gallery query service for asset filtering, pagination, and sorting.
 * Handles list operations with comprehensive filtering and sorting support.
 */

import type { AssetMetadata } from '../types/metadata';
import { assetMetadata } from './assetMetadata';

export interface ListAssetFilter {
  status?: 'draft' | 'published' | 'retired';
  type?: string;
  usage?: string;
  search?: string;
}

export interface ListAssetOptions {
  offset?: number;
  limit?: number;
  sort?: 'created_at' | 'updated_at' | 'filename';
  sortDir?: 'asc' | 'desc';
  filter?: ListAssetFilter;
}

export interface ListAssetResult {
  assets: AssetMetadata[];
  total: number;
  offset: number;
  limit: number;
  hasMore: boolean;
}

/**
 * Validates and normalizes pagination parameters.
 */
function validatePagination(offset?: number, limit?: number): { offset: number; limit: number } {
  const normalizedOffset = Math.max(0, offset ?? 0);
  const normalizedLimit = Math.min(100, Math.max(1, limit ?? 20));
  return { offset: normalizedOffset, limit: normalizedLimit };
}

/**
 * Checks if asset matches all filters.
 */
function matchesFilters(asset: AssetMetadata, filter?: ListAssetFilter): boolean {
  if (!filter) return true;

  if (filter.status && asset.status !== filter.status) return false;
  if (filter.type && asset.format !== filter.type) return false;
  if (filter.usage && !asset.usages.includes(filter.usage)) return false;
  if (filter.search) {
    const searchLower = filter.search.toLowerCase();
    const matchesAny =
      asset.filename.toLowerCase().includes(searchLower) ||
      asset.caption.toLowerCase().includes(searchLower) ||
      asset.credits.toLowerCase().includes(searchLower);
    if (!matchesAny) return false;
  }

  return true;
}

/**
 * Sorts assets by specified field.
 */
function sortAssets(
  assets: AssetMetadata[],
  sortBy: 'created_at' | 'updated_at' | 'filename' = 'created_at',
  direction: 'asc' | 'desc' = 'desc',
): AssetMetadata[] {
  const sorted = [...assets].sort((a, b) => {
    let aVal: string | number;
    let bVal: string | number;

    switch (sortBy) {
      case 'created_at':
        aVal = new Date(a.createdAt).getTime();
        bVal = new Date(b.createdAt).getTime();
        break;
      case 'updated_at':
        aVal = new Date(a.updatedAt).getTime();
        bVal = new Date(b.updatedAt).getTime();
        break;
      case 'filename':
        aVal = a.filename.toLowerCase();
        bVal = b.filename.toLowerCase();
        break;
    }

    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  return sorted;
}

class MediaGalleryService {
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
   * List assets with filtering, sorting, and pagination.
   * Note: Phase 2c uses in-memory filtering. Phase 2d will add backend search.
   */
  async listAssets(options?: ListAssetOptions): Promise<ListAssetResult> {
    const startTime = performance.now();

    try {
      const { offset, limit } = validatePagination(options?.offset, options?.limit);

      // Phase 2c: In-memory filtering (will be replaced by backend search in Phase 2d)
      // For now, return empty list as a placeholder
      // Real implementation will query from storage layer
      const allAssets: AssetMetadata[] = [];

      // Apply filters
      const filtered = allAssets.filter((asset) => matchesFilters(asset, options?.filter));

      // Apply sorting
      const sorted = sortAssets(filtered, options?.sort ?? 'created_at', options?.sortDir ?? 'desc');

      // Apply pagination
      const paginatedAssets = sorted.slice(offset, offset + limit);

      const durationMs = performance.now() - startTime;
      this.recordMetric('listAssets', durationMs);

      return {
        assets: paginatedAssets,
        total: sorted.length,
        offset,
        limit,
        hasMore: offset + limit < sorted.length,
      };
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('listAssets', durationMs);
      throw new Error(`Failed to list assets: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  /**
   * Get asset detail with optional binary retrieval.
   */
  async getAssetDetail(assetId: string, includeBinary: boolean = false): Promise<{
    metadata: AssetMetadata;
    binary?: ArrayBuffer;
  }> {
    const startTime = performance.now();

    try {
      const metadata = await assetMetadata.read(assetId);

      let binary: ArrayBuffer | undefined;
      if (includeBinary) {
        // Phase 2c: Placeholder for binary retrieval
        // Real implementation will fetch from storage
        binary = undefined;
      }

      const durationMs = performance.now() - startTime;
      this.recordMetric('getAssetDetail', durationMs);

      return { metadata, binary };
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('getAssetDetail', durationMs);
      throw new Error(
        `Failed to get asset detail: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  /**
   * Update asset metadata (mutable fields only).
   */
  async updateAssetMetadata(
    assetId: string,
    updates: Partial<Omit<AssetMetadata, 'assetId' | 'contentHash' | 'filename' | 'format' | 'createdAt' | 'sizeBytes'>>,
  ): Promise<AssetMetadata> {
    const startTime = performance.now();

    try {
      const updated = await assetMetadata.update(assetId, updates as any);

      const durationMs = performance.now() - startTime;
      this.recordMetric('updateAssetMetadata', durationMs);

      return updated;
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('updateAssetMetadata', durationMs);
      throw new Error(
        `Failed to update asset metadata: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  /**
   * Retire asset (soft delete).
   */
  async retireAsset(assetId: string): Promise<AssetMetadata> {
    const startTime = performance.now();

    try {
      const retired = await assetMetadata.retire(assetId);

      const durationMs = performance.now() - startTime;
      this.recordMetric('retireAsset', durationMs);

      return retired;
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('retireAsset', durationMs);
      throw new Error(`Failed to retire asset: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  /**
   * Get available filter options (for UI dropdowns).
   */
  async getFilterOptions(): Promise<{
    statuses: string[];
    types: string[];
  }> {
    return {
      statuses: ['draft', 'published', 'retired'],
      types: [
        'image/jpeg',
        'image/png',
        'image/webp',
        'video/mp4',
        'application/pdf',
        'application/json',
      ],
    };
  }
}

export const mediaGallery = new MediaGalleryService();
