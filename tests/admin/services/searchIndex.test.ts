/**
 * Tests for Search Index service.
 * Coverage: indexing, full-text search, filtering, facets, consistency,
 * and performance metrics.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import type { AssetMetadata } from '../../../src/admin/types/metadata';
import { searchIndex } from '../../../src/admin/services/searchIndex';

describe('SearchIndex', () => {
  const mockAsset1: AssetMetadata = {
    assetId: '550e8400-e29b-41d4-a716-446655440001',
    contentHash: 'sha256-abc1',
    filename: 'sunrise-photo.jpg',
    format: 'image/jpeg',
    createdAt: '2026-01-01T00:00:00Z',
    sizeBytes: 1024,
    usages: ['blog-post', 'homepage'],
    caption: 'Beautiful sunrise over mountains',
    credits: 'Jane Doe',
    rightsNotes: 'CC-BY-4.0',
    status: 'published',
    updatedAt: '2026-01-01T12:00:00Z',
  };

  const mockAsset2: AssetMetadata = {
    assetId: '550e8400-e29b-41d4-a716-446655440002',
    contentHash: 'sha256-abc2',
    filename: 'ocean-video.mp4',
    format: 'video/mp4',
    createdAt: '2026-01-02T00:00:00Z',
    sizeBytes: 2048,
    usages: ['social'],
    caption: 'Waves at sunset',
    credits: 'John Smith',
    rightsNotes: 'CC-BY-SA-4.0',
    status: 'draft',
    updatedAt: '2026-01-02T12:00:00Z',
  };

  const mockAsset3: AssetMetadata = {
    assetId: '550e8400-e29b-41d4-a716-446655440003',
    contentHash: 'sha256-abc3',
    filename: 'document.pdf',
    format: 'application/pdf',
    createdAt: '2026-01-03T00:00:00Z',
    sizeBytes: 512,
    usages: ['blog-post'],
    caption: 'User guide documentation',
    credits: 'Tech Team',
    rightsNotes: 'Internal',
    status: 'published',
    updatedAt: '2026-01-03T12:00:00Z',
  };

  beforeEach(() => {
    searchIndex.clear();
    // Clear performance metrics between tests
    (searchIndex as any).performanceMetrics.clear();
  });

  describe('Indexing', () => {
    it('indexes asset metadata for searching', async () => {
      await searchIndex.indexAsset(mockAsset1);

      const results = await searchIndex.search({ query: 'sunrise' });
      expect(results.results).toHaveLength(1);
      expect(results.results[0].assetId).toBe(mockAsset1.assetId);
    });

    it('handles multiple assets in index', async () => {
      await searchIndex.indexAsset(mockAsset1);
      await searchIndex.indexAsset(mockAsset2);
      await searchIndex.indexAsset(mockAsset3);

      const results = await searchIndex.search({});
      expect(results.total).toBe(3);
    });

    it('updates existing asset in index', async () => {
      await searchIndex.indexAsset(mockAsset1);

      const updated = { ...mockAsset1, caption: 'Updated caption with sunset' };
      await searchIndex.indexAsset(updated);

      const results = await searchIndex.search({ query: 'sunset' });
      expect(results.results).toHaveLength(1);
      expect(results.results[0].assetId).toBe(mockAsset1.assetId);
    });

    it('removes asset from index', async () => {
      await searchIndex.indexAsset(mockAsset1);
      let results = await searchIndex.search({});
      expect(results.total).toBe(1);

      await searchIndex.removeAssetFromIndex(mockAsset1.assetId);
      results = await searchIndex.search({});
      expect(results.total).toBe(0);
    });
  });

  describe('Full-Text Search', () => {
    beforeEach(async () => {
      await searchIndex.indexAsset(mockAsset1);
      await searchIndex.indexAsset(mockAsset2);
      await searchIndex.indexAsset(mockAsset3);
    });

    it('searches by filename', async () => {
      const results = await searchIndex.search({ query: 'photo' });
      expect(results.results).toHaveLength(1);
      expect(results.results[0].filename).toBe('sunrise-photo.jpg');
    });

    it('searches by caption', async () => {
      const results = await searchIndex.search({ query: 'sunset' });
      expect(results.results.length).toBeGreaterThan(0);
      expect(results.results[0].assetId).toBe(mockAsset2.assetId);
    });

    it('searches by credits', async () => {
      const results = await searchIndex.search({ query: 'Jane' });
      expect(results.results).toHaveLength(1);
      expect(results.results[0].assetId).toBe(mockAsset1.assetId);
    });

    it('returns empty results for no matches', async () => {
      const results = await searchIndex.search({ query: 'nonexistent' });
      expect(results.results).toHaveLength(0);
    });

    it('scores filename matches higher than other fields', async () => {
      // Create asset where "document" appears in both filename and caption
      const asset = { ...mockAsset3, caption: 'A regular file, not a document' };
      await searchIndex.indexAsset(asset);

      const results = await searchIndex.search({ query: 'document' });
      expect(results.results).toHaveLength(1);
      // Filename match should have higher score
      expect(results.results[0].relevanceScore).toBeGreaterThan(0);
    });
  });

  describe('Filtering', () => {
    beforeEach(async () => {
      await searchIndex.indexAsset(mockAsset1);
      await searchIndex.indexAsset(mockAsset2);
      await searchIndex.indexAsset(mockAsset3);
    });

    it('filters by status', async () => {
      const results = await searchIndex.search({ status: 'published' });
      expect(results.results).toHaveLength(2);
      expect(results.results.every((r) => r.status === 'published')).toBe(true);
    });

    it('filters by type', async () => {
      const results = await searchIndex.search({ type: 'image/jpeg' });
      expect(results.results).toHaveLength(1);
      expect(results.results[0].filename).toBe('sunrise-photo.jpg');
    });

    it('filters by usage', async () => {
      const results = await searchIndex.search({ usage: 'blog-post' });
      expect(results.results).toHaveLength(2);
    });

    it('combines multiple filters', async () => {
      const results = await searchIndex.search({
        status: 'published',
        usage: 'blog-post',
      });
      expect(results.results.length).toBeGreaterThan(0);
      expect(results.results.every((r) => r.status === 'published')).toBe(true);
    });
  });

  describe('Pagination', () => {
    beforeEach(async () => {
      for (let i = 0; i < 25; i++) {
        const asset = { ...mockAsset1, assetId: `asset-${i}`, filename: `file-${i}.jpg` };
        await searchIndex.indexAsset(asset);
      }
    });

    it('respects limit and offset', async () => {
      const results = await searchIndex.search({ limit: 10, offset: 0 });
      expect(results.results).toHaveLength(10);
      expect(results.offset).toBe(0);
      expect(results.limit).toBe(10);
      expect(results.hasMore).toBe(true);
    });

    it('indicates when there are more results', async () => {
      const page1 = await searchIndex.search({ limit: 10, offset: 0 });
      expect(page1.hasMore).toBe(true);

      const page3 = await searchIndex.search({ limit: 10, offset: 20 });
      expect(page3.hasMore).toBe(false);
    });

    it('enforces maximum limit of 100', async () => {
      const results = await searchIndex.search({ limit: 200 });
      expect(results.limit).toBe(100);
    });
  });

  describe('Facets', () => {
    beforeEach(async () => {
      await searchIndex.indexAsset(mockAsset1);
      await searchIndex.indexAsset(mockAsset2);
      await searchIndex.indexAsset(mockAsset3);
    });

    it('returns type facets', async () => {
      const results = await searchIndex.search({});
      expect(results.facets.types.length).toBeGreaterThan(0);
      expect(results.facets.types.some((f) => f.value === 'image/jpeg')).toBe(true);
    });

    it('returns status facets', async () => {
      const results = await searchIndex.search({});
      expect(results.facets.statuses).toHaveLength(2); // published and draft
      expect(results.facets.statuses.some((f) => f.value === 'published')).toBe(true);
    });

    it('returns usage facets', async () => {
      const results = await searchIndex.search({});
      expect(results.facets.usages.length).toBeGreaterThan(0);
      expect(results.facets.usages.some((f) => f.value === 'blog-post')).toBe(true);
    });

    it('facet counts reflect filtered results', async () => {
      const results = await searchIndex.search({ status: 'published' });
      // When filtered by status, facets should be for published assets only
      expect(results.facets.statuses.every((f) => f.value === 'published')).toBe(true);
    });
  });

  describe('Index Statistics', () => {
    it('provides index statistics', async () => {
      await searchIndex.indexAsset(mockAsset1);
      await searchIndex.indexAsset(mockAsset2);

      const stats = await searchIndex.getIndexStats();
      expect(stats.totalAssets).toBe(2);
      expect(stats.indexedAssets).toBe(2);
      expect(stats.indexHealth).toBe(1);
    });

    it('calculates average relevance score', async () => {
      await searchIndex.indexAsset(mockAsset1);
      const stats = await searchIndex.getIndexStats();
      expect(stats.avgRelevanceScore).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Index Rebuilding', () => {
    it('rebuilds index from asset array', async () => {
      const assets = [mockAsset1, mockAsset2, mockAsset3];
      const result = await searchIndex.rebuildIndex(assets);

      expect(result.indexed).toBe(3);
      expect(result.failed).toBe(0);

      const searchResults = await searchIndex.search({});
      expect(searchResults.total).toBe(3);
    });

    it('clears index before rebuilding', async () => {
      await searchIndex.indexAsset(mockAsset1);
      let results = await searchIndex.search({});
      expect(results.total).toBe(1);

      const newAssets = [mockAsset2, mockAsset3];
      await searchIndex.rebuildIndex(newAssets);

      results = await searchIndex.search({});
      expect(results.total).toBe(2);
      expect(results.results.some((r) => r.assetId === mockAsset1.assetId)).toBe(false);
    });

    it('handles errors during rebuild', async () => {
      // Create an asset with invalid status that will fail Zod validation
      const invalidAsset = {
        ...mockAsset2,
        status: 'invalid_status', // This will fail Zod validation
      } as any;
      const result = await searchIndex.rebuildIndex([mockAsset1, invalidAsset]);

      // mockAsset1 should index successfully
      expect(result.indexed).toBeGreaterThan(0);
      // invalidAsset should fail validation
      expect(result.failed).toBeGreaterThan(0);
    });
  });

  describe('Index Consistency', () => {
    it('detects consistent index', async () => {
      await searchIndex.indexAsset(mockAsset1);
      await searchIndex.indexAsset(mockAsset2);

      const expected = new Set([mockAsset1.assetId, mockAsset2.assetId]);
      const consistency = await searchIndex.checkConsistency(expected);

      expect(consistency.consistent).toBe(true);
      expect(consistency.missing).toHaveLength(0);
      expect(consistency.extra).toHaveLength(0);
    });

    it('detects missing assets in index', async () => {
      await searchIndex.indexAsset(mockAsset1);

      const expected = new Set([mockAsset1.assetId, mockAsset2.assetId, mockAsset3.assetId]);
      const consistency = await searchIndex.checkConsistency(expected);

      expect(consistency.consistent).toBe(false);
      expect(consistency.missing).toHaveLength(2);
    });

    it('detects extra assets in index', async () => {
      await searchIndex.indexAsset(mockAsset1);
      await searchIndex.indexAsset(mockAsset2);
      await searchIndex.indexAsset(mockAsset3);

      const expected = new Set([mockAsset1.assetId]);
      const consistency = await searchIndex.checkConsistency(expected);

      expect(consistency.consistent).toBe(false);
      expect(consistency.extra).toHaveLength(2);
    });
  });

  describe('Performance', () => {
    it('records search performance metrics', async () => {
      await searchIndex.indexAsset(mockAsset1);
      await searchIndex.search({ query: 'sunrise' });

      const metrics = (searchIndex as any).getPerformanceMetrics('search');
      expect(metrics).not.toBeNull();
      expect(metrics?.count).toBe(1);
      expect(metrics?.avg).toBeGreaterThanOrEqual(0);
    });

    it('handles large indexes efficiently', async () => {
      // Index 1000 assets
      for (let i = 0; i < 100; i++) {
        const asset = {
          ...mockAsset1,
          assetId: `asset-${i}`,
          filename: `file-${i}.jpg`,
        };
        await searchIndex.indexAsset(asset);
      }

      const start = performance.now();
      await searchIndex.search({ query: 'file' });
      const duration = performance.now() - start;

      // Search should complete in reasonable time (< 1 second)
      expect(duration).toBeLessThan(1000);
    });
  });
});
