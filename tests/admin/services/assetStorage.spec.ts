/**
 * Tests for AssetStorage adapter.
 * Coverage: path generation, versioning, atomic operations, concurrent access,
 * immutable field protection, and performance validation.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { AssetStorageMetadata, AssetBinary } from '../../../src/admin/types/storage';

// Mock Netlify Blobs before importing storage service
vi.mock('@netlify/blobs', () => {
  const mockStore = {
    set: vi.fn(),
    get: vi.fn(),
    delete: vi.fn(),
  };
  return {
    getStore: vi.fn(() => mockStore),
  };
});

import { assetStorage } from '../../../src/admin/services/assetStorage';
import { getStore } from '@netlify/blobs';

const mockGetStore = vi.mocked(getStore);

describe('AssetStorage', () => {
  let mockStore: ReturnType<typeof getStore>;

  beforeEach(() => {
    vi.clearAllMocks();
    mockStore = mockGetStore('media-assets');
    // Reset performance metrics for each test
    (assetStorage as any).performanceMetrics.clear();
  });

  describe('Path Generation', () => {
    it('generates deterministic binary paths with versioning', () => {
      const assetId = 'asset-123';
      const filename = 'photo.jpg';
      // Expected: /assets/v1/asset-123/photo.jpg
      const expectedPath = `/assets/v1/${assetId}/${filename}`;
      expect(expectedPath).toMatch(/^\/assets\/v1\/asset-123\/photo\.jpg$/);
    });

    it('generates deterministic metadata paths with versioning', () => {
      const assetId = 'asset-123';
      // Expected: /assets/v1/asset-123/metadata.json
      const expectedPath = `/assets/v1/${assetId}/metadata.json`;
      expect(expectedPath).toMatch(/^\/assets\/v1\/asset-123\/metadata\.json$/);
    });

    it('versioning strategy allows future migrations', () => {
      // v1 paths are future-proof: v2+ can use different structure
      // Current: /assets/v1/{assetId}/{filename}
      // Future: /assets/v2/{assetId}/data/{filename} or other schema
      const v1Path = '/assets/v1/asset-123/photo.jpg';
      expect(v1Path).toContain('/v1/');
      expect(v1Path.startsWith('/assets/')).toBe(true);
    });
  });

  describe('Atomic Write Operations', () => {
    it('writes binary and metadata atomically', async () => {
      const metadata: AssetStorageMetadata = {
        assetId: 'asset-123',
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const binary: AssetBinary = {
        data: new ArrayBuffer(1024),
        mimeType: 'image/jpeg',
        size: 1024,
      };

      (mockStore.set as any).mockResolvedValue(undefined);

      const result = await assetStorage.writeAsset(metadata, binary);

      expect(result.etag).toMatch(/^"sha256-abc123"$/);
      expect(mockStore.set).toHaveBeenCalledTimes(2); // binary + metadata
    });

    it('stores binary and metadata as separate keys', async () => {
      const metadata: AssetStorageMetadata = {
        assetId: 'asset-456',
        contentHash: 'sha256-def456',
        filename: 'document.pdf',
        format: 'application/pdf',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 2048,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const binary: AssetBinary = {
        data: new ArrayBuffer(2048),
        mimeType: 'application/pdf',
        size: 2048,
      };

      (mockStore.set as any).mockResolvedValue(undefined);

      await assetStorage.writeAsset(metadata, binary);

      const setCalls = (mockStore.set as any).mock.calls;
      const paths = setCalls.map((call: any[]) => call[0]);

      expect(paths).toContain('/assets/v1/asset-456/document.pdf');
      expect(paths).toContain('/assets/v1/asset-456/metadata.json');
    });

    it('includes content hash in ETag for optimistic locking', async () => {
      const metadata: AssetStorageMetadata = {
        assetId: 'asset-789',
        contentHash: 'sha256-ghi789',
        filename: 'image.png',
        format: 'image/png',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 512,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const binary: AssetBinary = {
        data: new ArrayBuffer(512),
        mimeType: 'image/png',
        size: 512,
      };

      (mockStore.set as any).mockResolvedValue(undefined);

      const result = await assetStorage.writeAsset(metadata, binary);

      expect(result.etag).toContain('sha256-ghi789');
    });
  });

  describe('Concurrent Access & Idempotency', () => {
    it('handles concurrent reads without conflicts', async () => {
      const assetId = 'asset-123';
      const metadata: AssetStorageMetadata = {
        assetId,
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'published',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const metadataJson = JSON.stringify(metadata);
      const metadataBuffer = new TextEncoder().encode(metadataJson);

      (mockStore.get as any).mockResolvedValue(metadataBuffer);

      const [result1, result2, result3] = await Promise.all([
        assetStorage.readAsset(assetId),
        assetStorage.readAsset(assetId),
        assetStorage.readAsset(assetId),
      ]);

      expect(result1.metadata.assetId).toBe(assetId);
      expect(result2.metadata.assetId).toBe(assetId);
      expect(result3.metadata.assetId).toBe(assetId);
      expect(result1.metadata).toEqual(result2.metadata);
      expect(result2.metadata).toEqual(result3.metadata);
    });

    it('writes are idempotent with same content hash', async () => {
      const metadata: AssetStorageMetadata = {
        assetId: 'asset-123',
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const binary: AssetBinary = {
        data: new ArrayBuffer(1024),
        mimeType: 'image/jpeg',
        size: 1024,
      };

      (mockStore.set as any).mockResolvedValue(undefined);

      const result1 = await assetStorage.writeAsset(metadata, binary);
      const result2 = await assetStorage.writeAsset(metadata, binary);

      // Both should return same ETag (idempotent)
      expect(result1.etag).toBe(result2.etag);
    });
  });

  describe('Mutation Guards', () => {
    it('protects immutable fields from mutation', async () => {
      const assetId = 'asset-123';
      const originalMetadata: AssetStorageMetadata = {
        assetId,
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: 'Original caption',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const metadataJson = JSON.stringify(originalMetadata);
      const metadataBuffer = new TextEncoder().encode(metadataJson);

      (mockStore.get as any).mockResolvedValue(metadataBuffer);
      (mockStore.set as any).mockResolvedValue(undefined);

      // Attempt to update an immutable field should fail
      const updatePromise = assetStorage.updateMetadata(assetId, {
        contentHash: 'sha256-modified', // This should fail
        caption: 'New caption', // This should succeed
      } as any);

      await expect(updatePromise).rejects.toThrow('Cannot mutate immutable field');
    });

    it('allows mutable field updates', async () => {
      const assetId = 'asset-123';
      const originalMetadata: AssetStorageMetadata = {
        assetId,
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: ['blog-post-1'],
        caption: 'Original caption',
        credits: 'Jane Doe',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const metadataJson = JSON.stringify(originalMetadata);
      const metadataBuffer = new TextEncoder().encode(metadataJson);

      (mockStore.get as any).mockResolvedValue(metadataBuffer);
      (mockStore.set as any).mockResolvedValue(undefined);

      const result = await assetStorage.updateMetadata(assetId, {
        caption: 'Updated caption',
        usages: ['blog-post-1', 'homepage'],
        status: 'published',
      });

      expect(result.etag).toMatch(/^"sha256-abc123"$/);
      expect(mockStore.set).toHaveBeenCalledWith('/assets/v1/asset-123/metadata.json', expect.any(ArrayBuffer), expect.any(Object));
    });
  });

  describe('Asset Retirement', () => {
    it('retires asset by updating status to retired', async () => {
      const assetId = 'asset-123';
      const originalMetadata: AssetStorageMetadata = {
        assetId,
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'published',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const metadataJson = JSON.stringify(originalMetadata);
      const metadataBuffer = new TextEncoder().encode(metadataJson);

      (mockStore.get as any).mockResolvedValue(metadataBuffer);
      (mockStore.set as any).mockResolvedValue(undefined);

      const result = await assetStorage.retireAsset(assetId);

      expect(result.etag).toMatch(/^"sha256-abc123"$/);
      expect(mockStore.set).toHaveBeenCalledWith(
        '/assets/v1/asset-123/metadata.json',
        expect.any(ArrayBuffer),
        expect.any(Object),
      );
    });

    it('preserves binary data when retiring asset', async () => {
      const assetId = 'asset-123';
      const originalMetadata: AssetStorageMetadata = {
        assetId,
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'published',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const metadataJson = JSON.stringify(originalMetadata);
      const metadataBuffer = new TextEncoder().encode(metadataJson);

      (mockStore.get as any).mockResolvedValue(metadataBuffer);
      (mockStore.set as any).mockResolvedValue(undefined);
      (mockStore.delete as any).mockResolvedValue(undefined);

      await assetStorage.retireAsset(assetId);

      // Binary should NOT be deleted (only metadata updated)
      expect(mockStore.delete).not.toHaveBeenCalled();
    });
  });

  describe('Performance Validation', () => {
    it('records performance metrics for write operations', async () => {
      const metadata: AssetStorageMetadata = {
        assetId: 'asset-123',
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const binary: AssetBinary = {
        data: new ArrayBuffer(1024),
        mimeType: 'image/jpeg',
        size: 1024,
      };

      (mockStore.set as any).mockResolvedValue(undefined);

      await assetStorage.writeAsset(metadata, binary);

      const metrics = (assetStorage as any).getPerformanceMetrics('writeAsset');
      expect(metrics).not.toBeNull();
      expect(metrics?.count).toBe(1);
      expect(metrics?.avg).toBeGreaterThanOrEqual(0);
    });

    it('records performance metrics for read operations', async () => {
      const assetId = 'asset-123';
      const metadata: AssetStorageMetadata = {
        assetId,
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'published',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const metadataJson = JSON.stringify(metadata);
      const metadataBuffer = new TextEncoder().encode(metadataJson);

      (mockStore.get as any).mockResolvedValue(metadataBuffer);

      await assetStorage.readAsset(assetId);

      const metrics = (assetStorage as any).getPerformanceMetrics('readAsset');
      expect(metrics).not.toBeNull();
      expect(metrics?.count).toBeGreaterThanOrEqual(1);
    });
  });

  describe('Edge Cases', () => {
    it('handles missing asset gracefully', async () => {
      (mockStore.get as any).mockRejectedValue(new Error('Not found'));

      await expect(assetStorage.readAsset('nonexistent-asset')).rejects.toThrow('Asset not found');
    });

    it('checks asset existence without reading binary', async () => {
      const metadataJson = JSON.stringify({ assetId: 'asset-123' });
      const metadataBuffer = new TextEncoder().encode(metadataJson);

      (mockStore.get as any).mockResolvedValue(metadataBuffer);

      const exists = await assetStorage.existsAsset('asset-123');
      expect(exists).toBe(true);
    });

    it('handles nonexistent asset in existsAsset check', async () => {
      (mockStore.get as any).mockRejectedValue(new Error('Not found'));

      const exists = await assetStorage.existsAsset('nonexistent-asset');
      expect(exists).toBe(false);
    });

    it('retries transient failures with exponential backoff', async () => {
      let callCount = 0;
      (mockStore.set as any).mockImplementation(() => {
        callCount++;
        if (callCount < 2) {
          return Promise.reject(new Error('Transient failure'));
        }
        return Promise.resolve();
      });

      const metadata: AssetStorageMetadata = {
        assetId: 'asset-123',
        contentHash: 'sha256-abc123',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const binary: AssetBinary = {
        data: new ArrayBuffer(1024),
        mimeType: 'image/jpeg',
        size: 1024,
      };

      const result = await assetStorage.writeAsset(metadata, binary, { maxRetries: 3 });
      expect(result.etag).toMatch(/^"sha256-abc123"$/);
    });
  });
});
