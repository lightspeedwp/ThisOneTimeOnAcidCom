/**
 * Tests for AssetMetadata service.
 * Coverage: schema validation, CRUD operations, audit logging, mutation guards,
 * bulk operations, performance metrics, and edge cases.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { AssetMetadata } from '../../../src/admin/types/metadata';
import { AssetMetadataSchema, MetadataValidation } from '../../../src/admin/types/metadata';
import { assetMetadata } from '../../../src/admin/services/assetMetadata';
import { auditLogger } from '../../../src/admin/services/auditLog';

// Mock Netlify Blobs storage
vi.mock('../../../src/admin/services/assetStorage', () => {
  const mockStorage = {
    writeAsset: vi.fn(),
    readAsset: vi.fn(),
    updateMetadata: vi.fn(),
    retireAsset: vi.fn(),
  };
  return { assetStorage: mockStorage };
});

import { assetStorage } from '../../../src/admin/services/assetStorage';

describe('AssetMetadata', () => {
  let mockStorage: typeof assetStorage;

  beforeEach(() => {
    vi.clearAllMocks();
    mockStorage = assetStorage as typeof assetStorage;
    auditLogger.clear();
    (assetMetadata as any).performanceMetrics.clear();
  });

  describe('Metadata Schema Validation', () => {
    it('validates complete metadata with all fields', () => {
      const metadata = {
        assetId: '550e8400-e29b-41d4-a716-446655440000',
        contentHash: 'sha256-abcdef123456',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: ['blog-post'],
        caption: 'Beautiful sunset',
        credits: 'Jane Doe',
        rightsNotes: 'CC-BY-4.0',
        status: 'published',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const validated = AssetMetadataSchema.parse(metadata);
      expect(validated.assetId).toBe(metadata.assetId);
      expect(validated.status).toBe('published');
    });

    it('rejects invalid UUID for assetId', () => {
      const invalid = {
        assetId: 'not-a-uuid',
        contentHash: 'sha256-abc',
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

      expect(() => AssetMetadataSchema.parse(invalid)).toThrow();
    });

    it('rejects invalid MIME type format', () => {
      const invalid = {
        assetId: '550e8400-e29b-41d4-a716-446655440000',
        contentHash: 'sha256-abc',
        filename: 'photo.jpg',
        format: 'not-a-mime-type',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: '',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      expect(() => AssetMetadataSchema.parse(invalid)).toThrow();
    });

    it('provides default values for mutable fields', () => {
      const minimal = {
        assetId: '550e8400-e29b-41d4-a716-446655440000',
        contentHash: 'sha256-abc',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const validated = AssetMetadataSchema.parse(minimal);
      expect(validated.usages).toEqual([]);
      expect(validated.caption).toBe('');
      expect(validated.credits).toBe('');
      expect(validated.status).toBe('draft');
    });
  });

  describe('Mutation Guard Validation', () => {
    it('prevents mutation of immutable fields', () => {
      const updates = {
        assetId: '550e8400-e29b-41d4-a716-446655440000', // immutable
        caption: 'New caption',
      };

      expect(() => MetadataValidation.validateMutableOnly(updates)).toThrow(
        'Cannot mutate immutable field(s): assetId',
      );
    });

    it('allows updates to mutable fields', () => {
      const updates = {
        caption: 'New caption',
        credits: 'New artist',
        usages: ['blog', 'social'],
        status: 'published',
      };

      // Should not throw
      expect(() => MetadataValidation.validateMutableOnly(updates)).not.toThrow();
    });

    it('detects multiple immutable field mutation attempts', () => {
      const updates = {
        contentHash: 'sha256-new', // immutable
        filename: 'new.jpg', // immutable
        caption: 'New caption',
      };

      expect(() => MetadataValidation.validateMutableOnly(updates)).toThrow();
      expect(() => MetadataValidation.validateMutableOnly(updates)).toThrow(
        /contentHash|filename/,
      );
    });
  });

  describe('CRUD Operations', () => {
    const baseMetadata = {
      assetId: '550e8400-e29b-41d4-a716-446655440000',
      contentHash: 'sha256-abc',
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
    } as const;

    it('creates asset metadata with immutable fields', async () => {
      (mockStorage.writeAsset as any).mockResolvedValue({ etag: '"abc"' });

      const created = await assetMetadata.create({
        ...baseMetadata,
      });

      expect(created.assetId).toBe(baseMetadata.assetId);
      expect(created.contentHash).toBe(baseMetadata.contentHash);
      expect(mockStorage.writeAsset).toHaveBeenCalled();
    });

    it('reads asset metadata by ID', async () => {
      const storageMetadata = { ...baseMetadata };
      (mockStorage.readAsset as any).mockResolvedValue({
        metadata: storageMetadata,
        binary: undefined,
        etag: '"abc"',
      });

      const read = await assetMetadata.read(baseMetadata.assetId);

      expect(read.assetId).toBe(baseMetadata.assetId);
      expect(mockStorage.readAsset).toHaveBeenCalledWith(baseMetadata.assetId);
    });

    it('handles missing asset read gracefully', async () => {
      (mockStorage.readAsset as any).mockRejectedValue(new Error('Asset not found'));

      await expect(assetMetadata.read('nonexistent-id')).rejects.toThrow(
        'Failed to read metadata',
      );
    });

    it('updates only mutable fields', async () => {
      const storageMetadata = { ...baseMetadata };
      (mockStorage.readAsset as any).mockResolvedValue({
        metadata: storageMetadata,
        binary: undefined,
        etag: '"abc"',
      });
      (mockStorage.updateMetadata as any).mockResolvedValue({ etag: '"abc"' });

      const updated = await assetMetadata.update(baseMetadata.assetId, {
        caption: 'Beautiful photo',
        status: 'published',
      });

      expect(updated.caption).toBe('Beautiful photo');
      expect(updated.status).toBe('published');
      expect(updated.assetId).toBe(baseMetadata.assetId); // unchanged
      expect(mockStorage.updateMetadata).toHaveBeenCalledWith(
        baseMetadata.assetId,
        expect.objectContaining({ caption: 'Beautiful photo' }),
      );
    });

    it('rejects update with immutable field mutation', async () => {
      const storageMetadata = { ...baseMetadata };
      (mockStorage.readAsset as any).mockResolvedValue({
        metadata: storageMetadata,
        binary: undefined,
        etag: '"abc"',
      });

      await expect(
        assetMetadata.update(baseMetadata.assetId, {
          contentHash: 'sha256-new', // immutable field
          caption: 'New caption',
        } as any),
      ).rejects.toThrow('Cannot mutate immutable field');
    });

    it('retires asset by updating status', async () => {
      const storageMetadata = { ...baseMetadata, status: 'published' };
      (mockStorage.readAsset as any).mockResolvedValue({
        metadata: storageMetadata,
        binary: undefined,
        etag: '"abc"',
      });
      (mockStorage.retireAsset as any).mockResolvedValue({ etag: '"abc"' });

      const retired = await assetMetadata.retire(baseMetadata.assetId);

      expect(retired.status).toBe('retired');
      expect(mockStorage.retireAsset).toHaveBeenCalledWith(baseMetadata.assetId);
    });
  });

  describe('Bulk Operations', () => {
    it('reads multiple assets in parallel', async () => {
      const assetIds = [
        '550e8400-e29b-41d4-a716-446655440001',
        '550e8400-e29b-41d4-a716-446655440002',
        '550e8400-e29b-41d4-a716-446655440003',
      ];

      const mockMetadata = (id: string) => ({
        assetId: id,
        contentHash: 'sha256-abc',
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
      });

      (mockStorage.readAsset as any).mockImplementation((id: string) =>
        Promise.resolve({
          metadata: mockMetadata(id),
          binary: undefined,
          etag: '"abc"',
        }),
      );

      const results = await assetMetadata.readBulk(assetIds);

      expect(results.size).toBe(3);
      expect(results.has(assetIds[0])).toBe(true);
      expect(results.has(assetIds[1])).toBe(true);
      expect(results.has(assetIds[2])).toBe(true);
    });

    it('handles partial failures in bulk read', async () => {
      const assetIds = [
        '550e8400-e29b-41d4-a716-446655440001',
        '550e8400-e29b-41d4-a716-446655440002',
      ];

      (mockStorage.readAsset as any).mockImplementation((id: string) => {
        if (id === assetIds[0]) {
          return Promise.resolve({
            metadata: {
              assetId: id,
              contentHash: 'sha256-abc',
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
            },
            binary: undefined,
            etag: '"abc"',
          });
        }
        // id === assetIds[1] returns error
        return Promise.reject(new Error('Not found'));
      });

      const results = await assetMetadata.readBulk(assetIds);

      expect(results.size).toBe(1);
      expect(results.has(assetIds[0])).toBe(true);
      expect(results.has(assetIds[1])).toBe(false); // skipped due to error
    });
  });

  describe('Audit Logging', () => {
    const baseMetadata = {
      assetId: '550e8400-e29b-41d4-a716-446655440000',
      contentHash: 'sha256-abc',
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

    it('logs create operations with success status', async () => {
      (mockStorage.writeAsset as any).mockResolvedValue({ etag: '"abc"' });

      await assetMetadata.create(baseMetadata);

      const trail = auditLogger.getAuditTrail(baseMetadata.assetId);
      expect(trail.length).toBeGreaterThan(0);
      expect(trail[0].operation).toBe('create');
      expect(trail[0].resultStatus).toBe('success');
    });

    it('logs failed operations with error message', async () => {
      (mockStorage.readAsset as any).mockRejectedValue(new Error('Storage error'));

      try {
        await assetMetadata.read('550e8400-e29b-41d4-a716-446655440000');
      } catch {
        // Expected to fail
      }

      const trail = auditLogger.getAuditTrail('550e8400-e29b-41d4-a716-446655440000');
      expect(trail.length).toBeGreaterThan(0);
      expect(trail[0].resultStatus).not.toBe('success');
      expect(trail[0].resultMessage).toBeDefined();
    });

    it('captures field changes in audit trail', async () => {
      const storageMetadata = { ...baseMetadata };
      (mockStorage.readAsset as any).mockResolvedValue({
        metadata: storageMetadata,
        binary: undefined,
        etag: '"abc"',
      });
      (mockStorage.updateMetadata as any).mockResolvedValue({ etag: '"abc"' });

      await assetMetadata.update(baseMetadata.assetId, {
        caption: 'New caption',
      });

      const trail = assetMetadata.getAuditTrail(baseMetadata.assetId);
      const updateEntry = trail.find((e) => e.operation === 'update');
      expect(updateEntry).toBeDefined();
      expect(updateEntry?.changes).toBeDefined();
      expect('caption' in updateEntry!.changes).toBe(true);
    });
  });

  describe('Performance Metrics', () => {
    it('records performance metrics for CRUD operations', async () => {
      const baseMetadata = {
        assetId: '550e8400-e29b-41d4-a716-446655440000',
        contentHash: 'sha256-abc',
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

      (mockStorage.writeAsset as any).mockResolvedValue({ etag: '"abc"' });

      await assetMetadata.create(baseMetadata);

      const metrics = (assetMetadata as any).getPerformanceMetrics('create');
      expect(metrics).not.toBeNull();
      expect(metrics?.count).toBe(1);
      expect(metrics?.avg).toBeGreaterThanOrEqual(0);
      expect(metrics?.min).toBeGreaterThanOrEqual(0);
      expect(metrics?.max).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Edge Cases', () => {
    it('checks asset existence without throwing', async () => {
      const assetId = '550e8400-e29b-41d4-a716-446655440000';
      (mockStorage.readAsset as any).mockRejectedValue(new Error('Not found'));

      const exists = await assetMetadata.exists(assetId);
      expect(exists).toBe(false);
    });

    it('handles metadata with empty usages array', async () => {
      const metadata = {
        assetId: '550e8400-e29b-41d4-a716-446655440000',
        contentHash: 'sha256-abc',
        filename: 'photo.jpg',
        format: 'image/jpeg',
        createdAt: '2026-01-01T00:00:00Z',
        sizeBytes: 1024,
        usages: [],
        caption: 'Test',
        credits: '',
        rightsNotes: '',
        status: 'draft',
        updatedAt: '2026-01-01T00:00:00Z',
      };

      const validated = AssetMetadataSchema.parse(metadata);
      expect(validated.usages).toEqual([]);
    });

    it('updates metadata with multiple fields simultaneously', async () => {
      const baseMetadata = {
        assetId: '550e8400-e29b-41d4-a716-446655440000',
        contentHash: 'sha256-abc',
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

      (mockStorage.readAsset as any).mockResolvedValue({
        metadata: baseMetadata,
        binary: undefined,
        etag: '"abc"',
      });
      (mockStorage.updateMetadata as any).mockResolvedValue({ etag: '"abc"' });

      const updated = await assetMetadata.update(baseMetadata.assetId, {
        caption: 'New caption',
        credits: 'Jane Doe',
        usages: ['blog', 'social'],
        status: 'published',
      });

      expect(updated.caption).toBe('New caption');
      expect(updated.credits).toBe('Jane Doe');
      expect(updated.usages).toEqual(['blog', 'social']);
      expect(updated.status).toBe('published');
    });
  });
});
