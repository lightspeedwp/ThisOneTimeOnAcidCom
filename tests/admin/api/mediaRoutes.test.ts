/**
 * Tests for Gallery API routes.
 * Coverage: list pagination, filtering, sorting, detail retrieval, updates,
 * retirement, error handling, and performance metrics.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  handleListAssets,
  handleGetAsset,
  handleUpdateAsset,
  handleDeleteAsset,
} from '../../../src/admin/api/mediaRoutes';

// Mock gallery service
vi.mock('../../../src/admin/services/mediaGallery', () => {
  const mockGallery = {
    listAssets: vi.fn(),
    getAssetDetail: vi.fn(),
    updateAssetMetadata: vi.fn(),
    retireAsset: vi.fn(),
  };
  return { mediaGallery: mockGallery };
});

import { mediaGallery } from '../../../src/admin/services/mediaGallery';

describe('Media Routes API', () => {
  const mockAsset = {
    assetId: '550e8400-e29b-41d4-a716-446655440000',
    contentHash: 'sha256-abc',
    filename: 'photo.jpg',
    format: 'image/jpeg',
    createdAt: '2026-01-01T00:00:00Z',
    sizeBytes: 1024,
    usages: ['blog-post'],
    caption: 'Beautiful photo',
    credits: 'Jane Doe',
    rightsNotes: 'CC-BY-4.0',
    status: 'published',
    updatedAt: '2026-01-01T12:00:00Z',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('GET /api/media - List Assets', () => {
    it('lists assets with default pagination', async () => {
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 1,
        offset: 0,
        limit: 20,
        hasMore: false,
      });

      const result = await handleListAssets({});

      expect(result.status).toBe(200);
      expect(result.body.assets).toHaveLength(1);
      expect(result.body.assets[0].assetId).toBe(mockAsset.assetId);
      expect(result.body.offset).toBe(0);
      expect(result.body.limit).toBe(20);
      expect(result.body.hasMore).toBe(false);
    });

    it('respects custom offset and limit', async () => {
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 100,
        offset: 20,
        limit: 10,
        hasMore: true,
      });

      const result = await handleListAssets({ offset: 20, limit: 10 });

      expect(result.body.offset).toBe(20);
      expect(result.body.limit).toBe(10);
      expect(result.body.hasMore).toBe(true);
      expect(mediaGallery.listAssets).toHaveBeenCalledWith(
        expect.objectContaining({ offset: 20, limit: 10 }),
      );
    });

    it('enforces maximum limit of 100', async () => {
      // Values > 100 should be rejected by validation
      const result = await handleListAssets({ limit: 200 });

      expect(result.status).toBe(400);
      expect(result.body.error).toContain('Invalid');
    });

    it('filters by status', async () => {
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 1,
        offset: 0,
        limit: 20,
        hasMore: false,
      });

      await handleListAssets({ status: 'published' });

      expect(mediaGallery.listAssets).toHaveBeenCalledWith(
        expect.objectContaining({
          filter: expect.objectContaining({ status: 'published' }),
        }),
      );
    });

    it('filters by type', async () => {
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 1,
        offset: 0,
        limit: 20,
        hasMore: false,
      });

      await handleListAssets({ type: 'image/jpeg' });

      expect(mediaGallery.listAssets).toHaveBeenCalledWith(
        expect.objectContaining({
          filter: expect.objectContaining({ type: 'image/jpeg' }),
        }),
      );
    });

    it('filters by usage', async () => {
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 1,
        offset: 0,
        limit: 20,
        hasMore: false,
      });

      await handleListAssets({ usage: 'blog-post' });

      expect(mediaGallery.listAssets).toHaveBeenCalledWith(
        expect.objectContaining({
          filter: expect.objectContaining({ usage: 'blog-post' }),
        }),
      );
    });

    it('filters by search term', async () => {
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 1,
        offset: 0,
        limit: 20,
        hasMore: false,
      });

      await handleListAssets({ search: 'photo' });

      expect(mediaGallery.listAssets).toHaveBeenCalledWith(
        expect.objectContaining({
          filter: expect.objectContaining({ search: 'photo' }),
        }),
      );
    });

    it('sorts by created_at descending by default', async () => {
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 1,
        offset: 0,
        limit: 20,
        hasMore: false,
      });

      await handleListAssets({});

      expect(mediaGallery.listAssets).toHaveBeenCalledWith(
        expect.objectContaining({
          sort: 'created_at',
          sortDir: 'desc',
        }),
      );
    });

    it('sorts by updated_at ascending', async () => {
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 1,
        offset: 0,
        limit: 20,
        hasMore: false,
      });

      await handleListAssets({ sort: 'updated_at', sortDir: 'asc' });

      expect(mediaGallery.listAssets).toHaveBeenCalledWith(
        expect.objectContaining({
          sort: 'updated_at',
          sortDir: 'asc',
        }),
      );
    });

    it('handles service errors gracefully', async () => {
      (mediaGallery.listAssets as any).mockRejectedValue(new Error('Service error'));

      const result = await handleListAssets({});

      expect(result.status).toBe(500);
      expect(result.body.error).toBe('Failed to list assets');
    });

    it('returns 400 for invalid query parameters', async () => {
      const result = await handleListAssets({ limit: -1 });

      expect(result.status).toBe(400);
      expect(result.body.error).toContain('Invalid');
    });
  });

  describe('GET /api/media/{assetId} - Get Asset Detail', () => {
    it('returns asset detail with metadata', async () => {
      (mediaGallery.getAssetDetail as any).mockResolvedValue({
        metadata: mockAsset,
        binary: undefined,
      });

      const result = await handleGetAsset(mockAsset.assetId);

      expect(result.status).toBe(200);
      expect(result.body.assetId).toBe(mockAsset.assetId);
      expect(result.body.filename).toBe(mockAsset.filename);
      expect(result.body.caption).toBe(mockAsset.caption);
    });

    it('returns 404 for missing asset', async () => {
      (mediaGallery.getAssetDetail as any).mockRejectedValue(
        new Error('Asset not found'),
      );

      const result = await handleGetAsset('nonexistent-id');

      expect(result.status).toBe(404);
      expect(result.body.error).toBe('Asset not found');
    });

    it('returns 500 for service errors', async () => {
      (mediaGallery.getAssetDetail as any).mockRejectedValue(
        new Error('Database error'),
      );

      const result = await handleGetAsset(mockAsset.assetId);

      expect(result.status).toBe(500);
      expect(result.body.error).toBe('Failed to get asset');
    });

    it('handles empty asset ID', async () => {
      const result = await handleGetAsset('');

      expect(result.status).toBe(400);
      expect(result.body.error).toContain('Invalid');
    });
  });

  describe('PATCH /api/media/{assetId} - Update Asset', () => {
    it('updates asset metadata fields', async () => {
      const updated = { ...mockAsset, caption: 'Updated caption' };
      (mediaGallery.updateAssetMetadata as any).mockResolvedValue(updated);

      const result = await handleUpdateAsset(mockAsset.assetId, {
        caption: 'Updated caption',
      });

      expect(result.status).toBe(200);
      expect(result.body.caption).toBe('Updated caption');
      expect(mediaGallery.updateAssetMetadata).toHaveBeenCalledWith(
        mockAsset.assetId,
        expect.objectContaining({ caption: 'Updated caption' }),
      );
    });

    it('updates multiple fields', async () => {
      const updated = {
        ...mockAsset,
        caption: 'New caption',
        credits: 'New artist',
      };
      (mediaGallery.updateAssetMetadata as any).mockResolvedValue(updated);

      const result = await handleUpdateAsset(mockAsset.assetId, {
        caption: 'New caption',
        credits: 'New artist',
        usages: ['blog', 'social'],
      });

      expect(result.status).toBe(200);
      expect(result.body.caption).toBe('New caption');
      expect(result.body.credits).toBe('New artist');
    });

    it('returns 404 for missing asset', async () => {
      (mediaGallery.updateAssetMetadata as any).mockRejectedValue(
        new Error('Asset not found'),
      );

      const result = await handleUpdateAsset('nonexistent-id', { caption: 'New' });

      expect(result.status).toBe(404);
      expect(result.body.error).toBe('Asset not found');
    });

    it('returns 409 for immutable field mutation', async () => {
      (mediaGallery.updateAssetMetadata as any).mockRejectedValue(
        new Error('Cannot mutate immutable field'),
      );

      const result = await handleUpdateAsset(mockAsset.assetId, {
        contentHash: 'sha256-new',
        caption: 'New caption',
      });

      expect(result.status).toBe(409);
      expect(result.body.error).toContain('immutable');
    });

    it('returns 400 for validation errors', async () => {
      (mediaGallery.updateAssetMetadata as any).mockRejectedValue(
        new Error('Validation error'),
      );

      const result = await handleUpdateAsset(mockAsset.assetId, {
        caption: 'New caption',
      });

      expect(result.status).toBe(400);
      expect(result.body.error).toContain('Validation');
    });
  });

  describe('DELETE /api/media/{assetId} - Retire Asset', () => {
    it('retires asset successfully', async () => {
      const retired = { ...mockAsset, status: 'retired' };
      (mediaGallery.retireAsset as any).mockResolvedValue(retired);

      const result = await handleDeleteAsset(mockAsset.assetId);

      expect(result.status).toBe(200);
      expect(result.body.status).toBe('retired');
      expect(mediaGallery.retireAsset).toHaveBeenCalledWith(mockAsset.assetId);
    });

    it('returns 404 for missing asset', async () => {
      (mediaGallery.retireAsset as any).mockRejectedValue(
        new Error('Asset not found'),
      );

      const result = await handleDeleteAsset('nonexistent-id');

      expect(result.status).toBe(404);
      expect(result.body.error).toBe('Asset not found');
    });

    it('returns 500 for service errors', async () => {
      (mediaGallery.retireAsset as any).mockRejectedValue(
        new Error('Service error'),
      );

      const result = await handleDeleteAsset(mockAsset.assetId);

      expect(result.status).toBe(500);
      expect(result.body.error).toBe('Failed to retire asset');
    });
  });

  describe('Combined Workflows', () => {
    it('supports full browse and edit workflow', async () => {
      // 1. List assets
      (mediaGallery.listAssets as any).mockResolvedValue({
        assets: [mockAsset],
        total: 1,
        offset: 0,
        limit: 20,
        hasMore: false,
      });

      let result = await handleListAssets({ status: 'published' });
      expect(result.status).toBe(200);
      expect(result.body.assets).toHaveLength(1);

      // 2. Get asset detail
      (mediaGallery.getAssetDetail as any).mockResolvedValue({
        metadata: mockAsset,
        binary: undefined,
      });

      result = await handleGetAsset(mockAsset.assetId);
      expect(result.status).toBe(200);

      // 3. Update metadata
      const updated = { ...mockAsset, caption: 'Updated' };
      (mediaGallery.updateAssetMetadata as any).mockResolvedValue(updated);

      result = await handleUpdateAsset(mockAsset.assetId, { caption: 'Updated' });
      expect(result.status).toBe(200);
      expect(result.body.caption).toBe('Updated');
    });

    it('supports retire workflow', async () => {
      // 1. Get asset
      (mediaGallery.getAssetDetail as any).mockResolvedValue({
        metadata: mockAsset,
        binary: undefined,
      });

      let result = await handleGetAsset(mockAsset.assetId);
      expect(result.status).toBe(200);

      // 2. Retire asset
      const retired = { ...mockAsset, status: 'retired' };
      (mediaGallery.retireAsset as any).mockResolvedValue(retired);

      result = await handleDeleteAsset(mockAsset.assetId);
      expect(result.status).toBe(200);
      expect(result.body.status).toBe('retired');
    });
  });
});
