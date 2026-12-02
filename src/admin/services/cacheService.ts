/**
 * Cache Service — LRU caching for search results, metadata, and responses
 * T033: Performance optimization layer for 5-10x search acceleration
 */

import { AssetMetadata, SearchQuery, SearchResult } from '../types';

interface CacheEntry<T> {
  value: T;
  timestamp: number;
  ttl: number;
}

export class LRUCache<K, V> {
  private cache: Map<K, CacheEntry<V>>;
  private maxSize: number;
  private defaultTTL: number;

  constructor(maxSize: number = 100, defaultTTL: number = 5 * 60 * 1000) {
    this.cache = new Map();
    this.maxSize = maxSize;
    this.defaultTTL = defaultTTL;
  }

  get(key: K): V | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Check if expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    // Move to end (most recently used)
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.value;
  }

  set(key: K, value: V, ttl?: number): void {
    // Remove if exists (to update position)
    this.cache.delete(key);

    // Add new entry
    this.cache.set(key, {
      value,
      timestamp: Date.now(),
      ttl: ttl || this.defaultTTL,
    });

    // Evict oldest if over capacity
    if (this.cache.size > this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
  }

  invalidate(key: K): void {
    this.cache.delete(key);
  }

  invalidateAll(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }
}

/**
 * Search Result Cache — 5-10x faster repeated searches
 * Invalidates on asset update/retire
 */
export class SearchResultCache {
  private cache: LRUCache<string, SearchResult[]>;

  constructor() {
    this.cache = new LRUCache<string, SearchResult[]>(100, 5 * 60 * 1000);
  }

  cacheKey(query: SearchQuery): string {
    return JSON.stringify({
      q: query.query,
      limit: query.limit,
      offset: query.offset,
    });
  }

  get(query: SearchQuery): SearchResult[] | null {
    return this.cache.get(this.cacheKey(query));
  }

  set(query: SearchQuery, results: SearchResult[]): void {
    this.cache.set(this.cacheKey(query), results);
  }

  invalidate(): void {
    this.cache.invalidateAll();
  }

  stats() {
    return {
      cached: this.cache.size(),
      maxSize: 100,
    };
  }
}

/**
 * Metadata Cache — Faster metadata lookups
 */
export class MetadataCache {
  private cache: LRUCache<string, AssetMetadata>;

  constructor() {
    this.cache = new LRUCache<string, AssetMetadata>(500, 10 * 60 * 1000);
  }

  get(assetId: string): AssetMetadata | null {
    return this.cache.get(assetId);
  }

  set(assetId: string, metadata: AssetMetadata): void {
    this.cache.set(assetId, metadata);
  }

  invalidate(assetId: string): void {
    this.cache.invalidate(assetId);
  }

  invalidateAll(): void {
    this.cache.invalidateAll();
  }
}

/**
 * Cache Control Headers — Leverages CDN for 2-3x read acceleration
 */
export interface CacheControlOptions {
  maxAge: number;
  sMaxAge?: number;
  public?: boolean;
  private?: boolean;
  revalidate?: boolean;
}

export const CACHE_HEADERS = {
  // Immutable asset data (never changes)
  IMMUTABLE_ASSET: {
    'Cache-Control': 'public, max-age=31536000, immutable',
    'ETag': true,
  },
  // Metadata (changes on PATCH/DELETE)
  MUTABLE_METADATA: {
    'Cache-Control': 'private, max-age=300, must-revalidate',
    'ETag': true,
  },
  // List responses (changes on PATCH/DELETE)
  LIST_RESPONSE: {
    'Cache-Control': 'private, max-age=60, must-revalidate',
    'ETag': true,
  },
  // Search results (changes on update)
  SEARCH_RESPONSE: {
    'Cache-Control': 'private, max-age=120, must-revalidate',
    'ETag': true,
  },
  // No cache (always fresh)
  NO_CACHE: {
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
  },
};

export function getCacheControlHeader(options: CacheControlOptions): string {
  const parts = [];

  if (options.public) parts.push('public');
  if (options.private) parts.push('private');

  parts.push(`max-age=${options.maxAge}`);

  if (options.sMaxAge) parts.push(`s-maxage=${options.sMaxAge}`);
  if (options.revalidate) parts.push('must-revalidate');

  return parts.join(', ');
}

/**
 * Response Cache Key Generator — Deterministic caching by endpoint + params
 */
export function generateCacheKey(
  endpoint: string,
  params?: Record<string, any>
): string {
  const base = endpoint;
  if (!params || Object.keys(params).length === 0) return base;

  const sorted = Object.keys(params)
    .sort()
    .map((key) => `${key}=${JSON.stringify(params[key])}`)
    .join('&');

  return `${base}?${sorted}`;
}

