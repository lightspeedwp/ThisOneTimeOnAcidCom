/**
 * @vitest-environment jsdom
 * Tests for auth storage utility (T011)
 * Tests token storage, retrieval, and security validations
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  storeToken,
  getToken,
  clearToken,
  hasToken,
} from '../../../src/app/admin/lib/auth-storage';

describe('Auth Storage', () => {
  const TEST_TOKEN = 'test-bearer-token-abc123==';

  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('storeToken', () => {
    it('should store a valid token', () => {
      const result = storeToken(TEST_TOKEN);

      expect(result.success).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should reject empty tokens', () => {
      const result = storeToken('');

      expect(result.success).toBe(false);
      expect(result.error).toContain('non-empty');
    });

    it('should reject non-string tokens', () => {
      const result = storeToken(null as any);

      expect(result.success).toBe(false);
      expect(result.error).toContain('string');
    });

    it('should reject tokens with invalid characters', () => {
      const result = storeToken('token<script>alert("xss")</script>');

      expect(result.success).toBe(false);
      expect(result.error).toContain('invalid');
    });

    it('should reject tokens exceeding max length', () => {
      const longToken = 'a'.repeat(10001);
      const result = storeToken(longToken);

      expect(result.success).toBe(false);
      expect(result.error).toContain('maximum');
    });
  });

  describe('getToken', () => {
    it('should retrieve a stored token', () => {
      storeToken(TEST_TOKEN);
      const result = getToken();

      expect(result.token).toBe(TEST_TOKEN);
      expect(result.error).toBeUndefined();
    });

    it('should return null for missing token', () => {
      const result = getToken();

      expect(result.token).toBeNull();
    });
  });

  describe('clearToken', () => {
    it('should clear stored token', () => {
      storeToken(TEST_TOKEN);
      const clearResult = clearToken();

      expect(clearResult.success).toBe(true);

      const getResult = getToken();
      expect(getResult.token).toBeNull();
    });
  });

  describe('hasToken', () => {
    it('should return true when token exists', () => {
      storeToken(TEST_TOKEN);
      expect(hasToken()).toBe(true);
    });

    it('should return false when no token stored', () => {
      expect(hasToken()).toBe(false);
    });

    it('should handle storage errors gracefully', () => {
      // Mock localStorage to throw
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('Storage error');
      });

      expect(hasToken()).toBe(false);
    });
  });
});
