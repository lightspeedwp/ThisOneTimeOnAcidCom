/**
 * Search index service for asset discovery.
 * Builds and queries an in-memory index on asset metadata.
 * Phase 2d will add backend search service with persistence.
 */

import type { AssetMetadata } from '../types/metadata';
import type { SearchIndexEntry, SearchQuery, SearchResult, SearchResultsPage } from '../types/search';
import {
  SearchIndexEntrySchema,
  tokenizeText,
  calculateRelevanceScore,
  combineRelevanceScores,
  IndexStatsSchema,
} from '../types/search';

/**
 * In-memory search index (Phase 2c).
 * Phase 2d will migrate to backend search service (Meilisearch, Elasticsearch, etc).
 */
class SearchIndexService {
  private index: Map<string, SearchIndexEntry> = new Map();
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
   * Build or update search index entry for an asset.
   * Called when asset metadata is created or updated.
   */
  async indexAsset(metadata: AssetMetadata): Promise<void> {
    // Combine searchable fields
    const searchText = [metadata.filename, metadata.caption, metadata.credits]
      .filter((text) => text && text.length > 0)
      .join(' ');

    // Create index entry
    const entry: SearchIndexEntry = {
      assetId: metadata.assetId,
      searchText,
      filename: metadata.filename,
      caption: metadata.caption,
      credits: metadata.credits,
      type: metadata.format,
      status: metadata.status,
      usages: metadata.usages,
      createdAt: metadata.createdAt,
      updatedAt: metadata.updatedAt,
      relevanceScore: 0, // Set during search
    };

    // Validate entry
    const validated = SearchIndexEntrySchema.parse(entry);

    // Store in index
    this.index.set(metadata.assetId, validated);
  }

  /**
   * Remove asset from search index (e.g., on deletion).
   */
  async removeAssetFromIndex(assetId: string): Promise<void> {
    this.index.delete(assetId);
  }

  /**
   * Search assets with full-text search and filtering.
   */
  async search(query: SearchQuery): Promise<SearchResultsPage> {
    const startTime = performance.now();

    try {
      // Get all indexed entries
      const entries = Array.from(this.index.values());

      // Filter by status
      let filtered = entries;
      if (query.status) {
        filtered = filtered.filter((entry) => entry.status === query.status);
      }

      // Filter by type
      if (query.type) {
        filtered = filtered.filter((entry) => entry.type === query.type);
      }

      // Filter by usage
      if (query.usage) {
        filtered = filtered.filter((entry) => entry.usages.includes(query.usage));
      }

      // Full-text search
      let results: SearchResult[] = [];
      if (query.query && query.query.trim().length > 0) {
        const searchQuery = query.query.trim().toLowerCase();
        const tokens = tokenizeText(searchQuery);

        // Calculate relevance scores
        results = filtered
          .map((entry) => {
            // Score against each field
            const scores = {
              filename: tokens.reduce(
                (sum, token) => sum + calculateRelevanceScore(token, entry.filename, 'filename'),
                0,
              ) / tokens.length,
              caption: tokens.reduce(
                (sum, token) => sum + calculateRelevanceScore(token, entry.caption, 'caption'),
                0,
              ) / tokens.length,
              credits: tokens.reduce(
                (sum, token) => sum + calculateRelevanceScore(token, entry.credits, 'credits'),
                0,
              ) / tokens.length,
            };

            const relevanceScore = combineRelevanceScores(scores);

            return {
              assetId: entry.assetId,
              filename: entry.filename,
              relevanceScore,
              highlights: relevanceScore > 0 ? tokens : [],
              type: entry.type,
              status: entry.status,
            };
          })
          .filter((result) => result.relevanceScore > 0)
          .sort((a, b) => b.relevanceScore - a.relevanceScore);
      } else {
        // No search query, return all filtered results
        results = filtered.map((entry) => ({
          assetId: entry.assetId,
          filename: entry.filename,
          relevanceScore: 0,
          type: entry.type,
          status: entry.status,
        }));
      }

      // Calculate facets from filtered results
      const typeFacets = new Map<string, number>();
      const statusFacets = new Map<string, number>();
      const usageFacets = new Map<string, number>();

      filtered.forEach((entry) => {
        typeFacets.set(entry.type, (typeFacets.get(entry.type) ?? 0) + 1);
        statusFacets.set(entry.status, (statusFacets.get(entry.status) ?? 0) + 1);
        entry.usages.forEach((usage) => {
          usageFacets.set(usage, (usageFacets.get(usage) ?? 0) + 1);
        });
      });

      // Apply pagination
      const offset = query.offset ?? 0;
      const limit = Math.min(query.limit ?? 20, 100);
      const paginatedResults = results.slice(offset, offset + limit);

      const durationMs = performance.now() - startTime;
      this.recordMetric('search', durationMs);

      return {
        results: paginatedResults,
        total: results.length,
        offset,
        limit,
        hasMore: offset + limit < results.length,
        facets: {
          types: Array.from(typeFacets.entries()).map(([value, count]) => ({ value, count })),
          statuses: Array.from(statusFacets.entries()).map(([value, count]) => ({ value, count })),
          usages: Array.from(usageFacets.entries()).map(([value, count]) => ({ value, count })),
        },
      };
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('search', durationMs);
      throw new Error(`Search failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  /**
   * Get index statistics for monitoring.
   */
  async getIndexStats(): Promise<ReturnType<typeof IndexStatsSchema.parse>> {
    const entries = Array.from(this.index.values());
    const totalAssets = entries.length;
    const indexedAssets = entries.length; // All are indexed in Phase 2c
    const avgRelevanceScore =
      entries.length > 0
        ? entries.reduce((sum, e) => sum + e.relevanceScore, 0) / entries.length
        : 0;

    return IndexStatsSchema.parse({
      totalAssets,
      indexedAssets,
      lastUpdated: new Date().toISOString(),
      avgRelevanceScore,
      indexHealth: totalAssets > 0 ? indexedAssets / totalAssets : 0,
    });
  }

  /**
   * Rebuild entire index from metadata array.
   * Used for initialization and periodic reconciliation.
   */
  async rebuildIndex(assets: AssetMetadata[]): Promise<{ indexed: number; failed: number }> {
    const startTime = performance.now();

    try {
      // Clear existing index
      this.index.clear();

      // Index all assets
      let indexed = 0;
      let failed = 0;

      for (const asset of assets) {
        try {
          await this.indexAsset(asset);
          indexed++;
        } catch (err) {
          // Log error but continue processing
          failed++;
        }
      }

      const durationMs = performance.now() - startTime;
      this.recordMetric('rebuildIndex', durationMs);

      return { indexed, failed };
    } catch (err) {
      const durationMs = performance.now() - startTime;
      this.recordMetric('rebuildIndex', durationMs);
      throw new Error(
        `Index rebuild failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  /**
   * Check index consistency against expected assets.
   * Phase 2c: simple count check. Phase 2d: full audit with sync.
   */
  async checkConsistency(expectedAssetIds: Set<string>): Promise<{
    consistent: boolean;
    missing: string[];
    extra: string[];
  }> {
    const indexedIds = new Set(this.index.keys());

    // Find missing (in expected but not in index)
    const missing = Array.from(expectedAssetIds).filter((id) => !indexedIds.has(id));

    // Find extra (in index but not in expected)
    const extra = Array.from(indexedIds).filter((id) => !expectedAssetIds.has(id));

    return {
      consistent: missing.length === 0 && extra.length === 0,
      missing,
      extra,
    };
  }

  /**
   * Clear the entire index (testing only).
   */
  clear(): void {
    this.index.clear();
  }
}

export const searchIndex = new SearchIndexService();
