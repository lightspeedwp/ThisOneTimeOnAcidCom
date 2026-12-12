import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  LRUCache,
  SearchResultCache,
  MetadataCache,
  generateCacheKey,
} from '../../../src/admin/services/cacheService';

describe('LRUCache', () => {
  let cache: LRUCache<string, string>;

  beforeEach(() => {
    cache = new LRUCache(3, 1000);
  });

  it('stores and retrieves values', () => {
    cache.set('key1', 'value1');
    expect(cache.get('key1')).toBe('value1');
  });

  it('returns null for missing keys', () => {
    expect(cache.get('nonexistent')).toBeNull();
  });

  it('evicts oldest entries when capacity exceeded', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');
    cache.set('key3', 'value3');
    cache.set('key4', 'value4'); // Should evict key1

    expect(cache.get('key1')).toBeNull();
    expect(cache.get('key4')).toBe('value4');
  });

  it('marks accessed entries as most recently used', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');
    cache.set('key3', 'value3');

    cache.get('key1'); // Access key1, making it most recently used
    cache.set('key4', 'value4'); // Should evict key2, not key1

    expect(cache.get('key1')).toBe('value1');
    expect(cache.get('key2')).toBeNull();
  });

  it('removes expired entries on get', () => {
    cache = new LRUCache(10, 100); // 100ms TTL
    cache.set('key1', 'value1');

    expect(cache.get('key1')).toBe('value1');

    vi.useFakeTimers();
    vi.advanceTimersByTime(150); // Wait for expiry

    expect(cache.get('key1')).toBeNull();

    vi.useRealTimers();
  });

  it('invalidates specific keys', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');

    cache.invalidate('key1');

    expect(cache.get('key1')).toBeNull();
    expect(cache.get('key2')).toBe('value2');
  });

  it('invalidates all entries', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');

    cache.invalidateAll();

    expect(cache.get('key1')).toBeNull();
    expect(cache.get('key2')).toBeNull();
  });

  it('reports cache size correctly', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');

    expect(cache.size()).toBe(2);
  });
});

describe('SearchResultCache', () => {
  let cache: SearchResultCache;

  beforeEach(() => {
    cache = new SearchResultCache();
  });

  it('caches search results', () => {
    const query = { query: 'sunset', limit: 20, offset: 0 };
    const results = [
      {
        assetId: 'asset-1',
        relevanceScore: 0.95,
        matchingFields: ['caption'],
      },
    ];

    cache.set(query, results);
    expect(cache.get(query)).toEqual(results);
  });

  it('returns null for uncached queries', () => {
    const query = { query: 'sunset', limit: 20, offset: 0 };
    expect(cache.get(query)).toBeNull();
  });

  it('distinguishes queries by offset', () => {
    const query1 = { query: 'sunset', limit: 20, offset: 0 };
    const query2 = { query: 'sunset', limit: 20, offset: 20 };
    const results1 = [{ assetId: 'asset-1', relevanceScore: 0.95, matchingFields: ['caption'] }];
    const results2 = [{ assetId: 'asset-2', relevanceScore: 0.90, matchingFields: ['filename'] }];

    cache.set(query1, results1);
    cache.set(query2, results2);

    expect(cache.get(query1)).toEqual(results1);
    expect(cache.get(query2)).toEqual(results2);
  });

  it('invalidates all cached results', () => {
    const query = { query: 'sunset', limit: 20, offset: 0 };
    const results = [{ assetId: 'asset-1', relevanceScore: 0.95, matchingFields: ['caption'] }];

    cache.set(query, results);
    cache.invalidate();

    expect(cache.get(query)).toBeNull();
  });

  it('reports cache statistics', () => {
    const query = { query: 'sunset', limit: 20, offset: 0 };
    cache.set(query, []);

    const stats = cache.stats();
    expect(stats.cached).toBe(1);
    expect(stats.maxSize).toBe(100);
  });
});

describe('MetadataCache', () => {
  let cache: MetadataCache;

  beforeEach(() => {
    cache = new MetadataCache();
  });

  it('caches metadata by asset ID', () => {
    const metadata = {
      assetId: 'asset-1',
      filename: 'photo.jpg',
      contentHash: 'hash123',
      format: 'jpg',
      sizeBytes: 1024000,
      createdAt: new Date(),
      status: 'published' as const,
      usages: [],
      caption: '',
      credits: '',
      rightsNotes: '',
      updatedAt: new Date(),
    };

    cache.set('asset-1', metadata);
    expect(cache.get('asset-1')).toEqual(metadata);
  });

  it('invalidates specific asset', () => {
    const metadata = {
      assetId: 'asset-1',
      filename: 'photo.jpg',
      contentHash: 'hash123',
      format: 'jpg',
      sizeBytes: 1024000,
      createdAt: new Date(),
      status: 'published' as const,
      usages: [],
      caption: '',
      credits: '',
      rightsNotes: '',
      updatedAt: new Date(),
    };

    cache.set('asset-1', metadata);
    cache.invalidate('asset-1');

    expect(cache.get('asset-1')).toBeNull();
  });

  it('invalidates all metadata', () => {
    const metadata1 = {
      assetId: 'asset-1',
      filename: 'photo1.jpg',
      contentHash: 'hash1',
      format: 'jpg',
      sizeBytes: 1024000,
      createdAt: new Date(),
      status: 'published' as const,
      usages: [],
      caption: '',
      credits: '',
      rightsNotes: '',
      updatedAt: new Date(),
    };

    const metadata2 = {
      assetId: 'asset-2',
      filename: 'photo2.jpg',
      contentHash: 'hash2',
      format: 'jpg',
      sizeBytes: 2048000,
      createdAt: new Date(),
      status: 'published' as const,
      usages: [],
      caption: '',
      credits: '',
      rightsNotes: '',
      updatedAt: new Date(),
    };

    cache.set('asset-1', metadata1);
    cache.set('asset-2', metadata2);

    cache.invalidateAll();

    expect(cache.get('asset-1')).toBeNull();
    expect(cache.get('asset-2')).toBeNull();
  });
});

describe('generateCacheKey', () => {
  it('generates key for endpoint without params', () => {
    const key = generateCacheKey('/api/media');
    expect(key).toBe('/api/media');
  });

  it('generates consistent key with params', () => {
    const key1 = generateCacheKey('/api/media', { limit: 20, offset: 0 });
    const key2 = generateCacheKey('/api/media', { limit: 20, offset: 0 });

    expect(key1).toBe(key2);
  });

  it('distinguishes keys by param values', () => {
    const key1 = generateCacheKey('/api/media', { limit: 20, offset: 0 });
    const key2 = generateCacheKey('/api/media', { limit: 20, offset: 20 });

    expect(key1).not.toBe(key2);
  });

  it('sorts params for consistent key generation', () => {
    const key1 = generateCacheKey('/api/media', { limit: 20, offset: 0 });
    const key2 = generateCacheKey('/api/media', { offset: 0, limit: 20 });

    expect(key1).toBe(key2);
  });
});

