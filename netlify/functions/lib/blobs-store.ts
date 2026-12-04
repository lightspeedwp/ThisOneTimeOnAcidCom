/**
 * T006: Netlify Blobs Storage Adapter with TTL Support
 *
 * Enhanced storage adapter for Netlify Blobs with time-to-live (TTL) support.
 * Provides automatic expiry for verification tokens (24h) and sessions (30d).
 *
 * Uses: @netlify/blobs v11.1.6 (already installed)
 */

import { getStore as getNetlifyStore } from '@netlify/blobs';

export interface BlobStoreOptions {
  ttlSeconds?: number;
}

export interface BlobWriteResult {
  modified: boolean;
  etag?: string;
}

export interface StoredValue<T> {
  data: T;
  expiresAt: string; // ISO 8601 UTC timestamp
  createdAt: string; // ISO 8601 UTC timestamp
}

/**
 * Calculate TTL in seconds from a Date.
 * Returns positive number of seconds until expiry, or 0 if already expired.
 */
function calculateTtlSeconds(expiresAt: Date): number {
  const secondsUntilExpiry = Math.floor((expiresAt.getTime() - Date.now()) / 1000);
  return Math.max(0, secondsUntilExpiry);
}

/**
 * Check if a stored value with expiresAt timestamp has expired.
 */
function isExpired(expiresAt: string): boolean {
  return new Date() > new Date(expiresAt);
}

/**
 * Enhanced Blobs store with TTL support.
 */
export class BlobsStore {
  private store: ReturnType<typeof getNetlifyStore>;
  private storeName = 'reader-access';

  constructor() {
    try {
      this.store = getNetlifyStore({ name: this.storeName });
    } catch (error) {
      throw new Error(
        `Failed to initialize Netlify Blobs store: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Store a value with TTL support.
   * Value is wrapped with expiresAt timestamp for verification.
   *
   * @param key - Storage key (e.g., 'token:abc123' or 'session:def456')
   * @param value - Data to store
   * @param expiresAt - When this value should expire
   * @returns Write result with modification status
   */
  async setWithTtl<T>(
    key: string,
    value: T,
    expiresAt: Date
  ): Promise<BlobWriteResult | void> {
    const now = new Date();
    const stored: StoredValue<T> = {
      data: value,
      expiresAt: expiresAt.toISOString(),
      createdAt: now.toISOString(),
    };

    const json = JSON.stringify(stored);
    return this.store.set(key, json);
  }

  /**
   * Retrieve a value and check expiry.
   * Returns null if key doesn't exist or has expired.
   *
   * @param key - Storage key
   * @returns Stored data or null if expired/missing
   */
  async getWithTtl<T>(key: string): Promise<T | null> {
    const json = await this.store.get(key);

    if (!json) {
      return null;
    }

    try {
      const stored = JSON.parse(json) as StoredValue<T>;

      // Check expiry
      if (isExpired(stored.expiresAt)) {
        // Clean up expired data
        await this.delete(key).catch(() => {
          /* Ignore cleanup errors */
        });
        return null;
      }

      return stored.data;
    } catch {
      // Invalid JSON - treat as missing
      return null;
    }
  }

  /**
   * Store a raw value without TTL metadata.
   * Use for data that doesn't need automatic expiry.
   */
  async set(key: string, value: unknown): Promise<BlobWriteResult | void> {
    const json = typeof value === 'string' ? value : JSON.stringify(value);
    return this.store.set(key, json);
  }

  /**
   * Retrieve a raw value without TTL checking.
   * Use for data stored with set() not setWithTtl().
   */
  async get<T>(key: string): Promise<T | null> {
    const json = await this.store.get(key);

    if (!json) {
      return null;
    }

    try {
      return JSON.parse(json) as T;
    } catch {
      // If not JSON, return as-is
      return json as T;
    }
  }

  /**
   * Delete a key from storage.
   */
  async delete(key: string): Promise<void> {
    return this.store.delete(key);
  }

  /**
   * List keys with optional prefix filtering.
   * Useful for cleanup and debugging.
   */
  async list(options?: { prefix?: string }): Promise<string[]> {
    const result = await this.store.list(options);
    return result.keys || [];
  }

  /**
   * Check if a key exists and hasn't expired (for TTL-stored values).
   */
  async existsAndValid<T>(key: string): Promise<boolean> {
    const value = await this.getWithTtl<T>(key);
    return value !== null;
  }
}

/**
 * Convenience factory to get a singleton BlobsStore instance.
 * Handles initialization errors gracefully.
 */
let singleton: BlobsStore | null = null;

export function getStore(): BlobsStore {
  if (!singleton) {
    singleton = new BlobsStore();
  }
  return singleton;
}

// TTL Constants (in seconds)
export const TTL = {
  VERIFICATION_TOKEN: 24 * 60 * 60, // 24 hours
  SESSION_TOKEN: 30 * 24 * 60 * 60, // 30 days
  TEMPORARY_DATA: 60 * 60, // 1 hour (for temp records)
} as const;

/**
 * Key format helpers for consistent namespacing.
 */
export const BlobKeys = {
  verificationToken: (token: string) => `verify:${token}`,
  sessionToken: (token: string) => `session:${token}`,
  subscriber: (email: string, source: string) => `subscriber:${source}:${email}`,
  temporaryData: (id: string) => `temp:${id}`,
} as const;
