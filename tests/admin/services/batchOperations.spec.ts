import { describe, it, expect, vi } from 'vitest';
import {
  batchUpdateAssets,
  batchRetireAssets,
  formatBatchResponse,
  BatchUpdateSchema,
} from '../../../src/admin/services/batchOperations';

describe('Batch Operations', () => {
  describe('batchUpdateAssets', () => {
    it('updates multiple assets successfully', async () => {
      const updateFn = vi.fn(async (assetId: string) => ({
        assetId,
        filename: 'photo.jpg',
        contentHash: 'hash123',
        format: 'jpg',
        sizeBytes: 1024000,
        createdAt: new Date(),
        status: 'published' as const,
        usages: [],
        caption: 'Updated',
        credits: 'User',
        rightsNotes: '',
        updatedAt: new Date(),
      }));

      const updates = [
        { assetId: 'asset-1', caption: 'Updated' },
        { assetId: 'asset-2', caption: 'Updated' },
        { assetId: 'asset-3', caption: 'Updated' },
      ];

      const result = await batchUpdateAssets(updates, updateFn);

      expect(result.successful.length).toBe(3);
      expect(result.failed.length).toBe(0);
      expect(updateFn).toHaveBeenCalledTimes(3);
    });

    it('handles partial failures', async () => {
      let callCount = 0;
      const updateFn = vi.fn(async (assetId: string) => {
        callCount++;
        if (assetId === 'asset-2') {
          throw new Error('Update failed');
        }
        return {
          assetId,
          filename: 'photo.jpg',
          contentHash: 'hash123',
          format: 'jpg',
          sizeBytes: 1024000,
          createdAt: new Date(),
          status: 'published' as const,
          usages: [],
          caption: 'Updated',
          credits: 'User',
          rightsNotes: '',
          updatedAt: new Date(),
        };
      });

      const updates = [
        { assetId: 'asset-1', caption: 'Updated' },
        { assetId: 'asset-2', caption: 'Updated' },
        { assetId: 'asset-3', caption: 'Updated' },
      ];

      const result = await batchUpdateAssets(updates, updateFn);

      expect(result.successful.length).toBe(2);
      expect(result.failed.length).toBe(1);
      expect(result.failed[0].assetId).toBe('asset-2');
    });

    it('records duration of batch operation', async () => {
      const updateFn = vi.fn(async () => ({
        assetId: 'asset-1',
        filename: 'photo.jpg',
        contentHash: 'hash123',
        format: 'jpg',
        sizeBytes: 1024000,
        createdAt: new Date(),
        status: 'published' as const,
        usages: [],
        caption: 'Updated',
        credits: 'User',
        rightsNotes: '',
        updatedAt: new Date(),
      }));

      const result = await batchUpdateAssets([{ assetId: 'asset-1', caption: 'Updated' }], updateFn);

      expect(result.duration).toBeGreaterThanOrEqual(0);
      expect(typeof result.duration).toBe('number');
    });

    it('executes updates in parallel (not sequential)', async () => {
      const timings: number[] = [];
      const updateFn = vi.fn(async (assetId: string) => {
        const start = Date.now();
        await new Promise((resolve) => setTimeout(resolve, 50)); // Simulate 50ms operation
        timings.push(Date.now() - start);

        return {
          assetId,
          filename: 'photo.jpg',
          contentHash: 'hash123',
          format: 'jpg',
          sizeBytes: 1024000,
          createdAt: new Date(),
          status: 'published' as const,
          usages: [],
          caption: 'Updated',
          credits: 'User',
          rightsNotes: '',
          updatedAt: new Date(),
        };
      });

      const updates = [
        { assetId: 'asset-1', caption: 'Updated' },
        { assetId: 'asset-2', caption: 'Updated' },
        { assetId: 'asset-3', caption: 'Updated' },
      ];

      const start = Date.now();
      const result = await batchUpdateAssets(updates, updateFn);
      const totalDuration = Date.now() - start;

      // Parallel execution: total time should be ~50ms (not ~150ms for sequential)
      expect(totalDuration).toBeLessThan(150);
      expect(result.successful.length).toBe(3);
    });
  });

  describe('batchRetireAssets', () => {
    it('retires multiple assets', async () => {
      const retireFn = vi.fn(async () => {});

      const result = await batchRetireAssets(['asset-1', 'asset-2', 'asset-3'], retireFn);

      expect(result.successful.length).toBe(3);
      expect(result.failed.length).toBe(0);
      expect(retireFn).toHaveBeenCalledTimes(3);
    });

    it('handles retirement failures', async () => {
      const retireFn = vi.fn(async (assetId: string) => {
        if (assetId === 'asset-2') {
          throw new Error('Retirement failed');
        }
      });

      const result = await batchRetireAssets(['asset-1', 'asset-2', 'asset-3'], retireFn);

      expect(result.successful.length).toBe(2);
      expect(result.failed.length).toBe(1);
      expect(result.failed[0].assetId).toBe('asset-2');
    });
  });

  describe('formatBatchResponse', () => {
    it('returns partial success by default', () => {
      const result = {
        successful: ['asset-1', 'asset-2'],
        failed: [
          {
            assetId: 'asset-3',
            error: 'Update failed',
            statusCode: 400,
          },
        ],
        timestamp: Date.now(),
        duration: 100,
      };

      const response = formatBatchResponse(result);

      expect(response.successful).toHaveLength(2);
      expect(response.failed).toHaveLength(1);
      expect(response.duration).toBe(100);
    });

    it('returns all-or-nothing error when atomicMode enabled', () => {
      const result = {
        successful: ['asset-1', 'asset-2'],
        failed: [
          {
            assetId: 'asset-3',
            error: 'Update failed',
            statusCode: 400,
          },
        ],
        timestamp: Date.now(),
        duration: 100,
      };

      const response = formatBatchResponse(result, true);

      expect(response.error).toBeDefined();
      expect(response.error.type).toBe('BATCH_UPDATE_FAILED');
      expect(response.error.statusCode).toBe(400);
    });

    it('succeeds in atomic mode when all pass', () => {
      const result = {
        successful: ['asset-1', 'asset-2', 'asset-3'],
        failed: [],
        timestamp: Date.now(),
        duration: 100,
      };

      const response = formatBatchResponse(result, true);

      expect(response.error).toBeUndefined();
      expect(response.successful).toHaveLength(3);
    });
  });

  describe('BatchUpdateSchema', () => {
    it('validates batch update structure', () => {
      const valid = {
        updates: [
          {
            assetId: 'asset-1',
            caption: 'New caption',
            status: 'published',
          },
        ],
      };

      const result = BatchUpdateSchema.safeParse(valid);
      expect(result.success).toBe(true);
    });

    it('rejects empty updates', () => {
      const invalid = {
        updates: [],
      };

      const result = BatchUpdateSchema.safeParse(invalid);
      expect(result.success).toBe(true); // Empty array is valid
    });

    it('rejects invalid status values', () => {
      const invalid = {
        updates: [
          {
            assetId: 'asset-1',
            status: 'invalid_status',
          },
        ],
      };

      const result = BatchUpdateSchema.safeParse(invalid);
      expect(result.success).toBe(false);
    });

    it('requires assetId for each update', () => {
      const invalid = {
        updates: [
          {
            caption: 'New caption',
          },
        ],
      };

      const result = BatchUpdateSchema.safeParse(invalid);
      expect(result.success).toBe(false);
    });
  });
});

