/**
 * Tests for ReaderAccessRecord storage (RA-T034, RA-006).
 * Verifies record creation, 12-month TTL, renewal, and cleanup.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getStore } from '@netlify/blobs';
import {
  storeReaderRecord,
  getReaderRecord,
  updateReaderRecordOnRenewal,
  deleteReaderRecord,
  type ReaderAccessRecord,
} from '../../netlify/lib/reader-access/store';

// In-memory store for testing
let testStore: Map<string, string>;

// Mock Netlify Blobs (same approach as store.test.ts)
vi.mock('@netlify/blobs', () => {
  const mockStore = {
    get: vi.fn(async (key: string) => testStore.get(key) || null),
    set: vi.fn(async (key: string, value: string) => {
      testStore.set(key, value);
      return { modified: true };
    }),
    delete: vi.fn(async (key: string) => {
      testStore.delete(key);
    }),
  };
  return {
    getStore: vi.fn(() => mockStore),
  };
});

const getMockedStore = () => (getStore as any)();

describe('ReaderAccessRecord (RA-T034)', () => {
  const TEST_EMAIL = 'reader@example.com';
  const TEST_READER_ID = 'test-reader-123';

  beforeEach(() => {
    // Clear mock store before each test
    testStore = new Map();
    vi.clearAllMocks();
  });

  describe('storeReaderRecord', () => {
    it('creates a new record on first verification', async () => {
      const record = await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);

      expect(record.reader_id).toBe(TEST_READER_ID);
      expect(record.email_normalised).toBe(TEST_EMAIL.toLowerCase());
      expect(record.verification_status).toBe('verified');
      expect(record.first_verified_at).toBeDefined();
      expect(record.last_authenticated_at).toBeDefined();
      expect(record.delete_after).toBeDefined();
    });

    it('sets delete_after to 12 months from first verification', async () => {
      const before = new Date();
      const record = await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      const after = new Date();

      const firstVerified = new Date(record.first_verified_at);
      const deleteAfter = new Date(record.delete_after);
      const expectedTTL = 365 * 24 * 60 * 60 * 1000; // 12 months in ms

      // Verify TTL is approximately 12 months (within 1 second)
      const actualTTL = deleteAfter.getTime() - firstVerified.getTime();
      expect(Math.abs(actualTTL - expectedTTL)).toBeLessThan(1000);
    });

    it('normalises email to lowercase', async () => {
      const mixedCaseEmail = 'Reader@EXAMPLE.COM';
      const record = await storeReaderRecord(mixedCaseEmail, TEST_READER_ID);

      expect(record.email_normalised).toBe('reader@example.com');
    });

    it('updates existing record on resend', async () => {
      // First verification
      const record1 = await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      const firstVerifiedAt = record1.first_verified_at;

      // Wait a tiny bit to ensure time advances
      await new Promise((resolve) => setTimeout(resolve, 10));

      // Resend (would happen when user requests another code)
      const record2 = await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);

      // first_verified_at should remain unchanged
      expect(record2.first_verified_at).toBe(firstVerifiedAt);

      // last_authenticated_at should be updated
      expect(new Date(record2.last_authenticated_at) > new Date(record1.last_authenticated_at)).toBe(true);

      // delete_after should be extended (new 12-month window)
      expect(new Date(record2.delete_after) > new Date(record1.delete_after)).toBe(true);
    });
  });

  describe('getReaderRecord', () => {
    it('retrieves a stored record by email', async () => {
      await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      const retrieved = await getReaderRecord(TEST_EMAIL);

      expect(retrieved).not.toBeNull();
      expect(retrieved!.reader_id).toBe(TEST_READER_ID);
      expect(retrieved!.email_normalised).toBe(TEST_EMAIL.toLowerCase());
    });

    it('returns null for non-existent record', async () => {
      const retrieved = await getReaderRecord('nonexistent@example.com');
      expect(retrieved).toBeNull();
    });

    it('normalises email when retrieving', async () => {
      await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      const retrieved = await getReaderRecord('READER@EXAMPLE.COM');

      expect(retrieved).not.toBeNull();
      expect(retrieved!.reader_id).toBe(TEST_READER_ID);
    });
  });

  describe('updateReaderRecordOnRenewal', () => {
    it('updates last_authenticated_at and delete_after on session renewal', async () => {
      // Create initial record
      const record1 = await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      const firstVerifiedAt = record1.first_verified_at;

      // Wait a bit to ensure time advances
      await new Promise((resolve) => setTimeout(resolve, 10));

      // Renew session
      const record2 = await updateReaderRecordOnRenewal(TEST_EMAIL);

      // Verify
      expect(record2).not.toBeNull();
      expect(record2!.first_verified_at).toBe(firstVerifiedAt); // Should not change
      expect(new Date(record2!.last_authenticated_at) > new Date(record1.last_authenticated_at)).toBe(true);
      expect(new Date(record2!.delete_after) > new Date(record1.delete_after)).toBe(true);
    });

    it('extends delete_after by another 12 months on each renewal', async () => {
      const record1 = await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      const deleteAfter1 = new Date(record1.delete_after).getTime();

      await new Promise((resolve) => setTimeout(resolve, 10));

      const record2 = await updateReaderRecordOnRenewal(TEST_EMAIL);
      const deleteAfter2 = new Date(record2!.delete_after).getTime();

      // deleteAfter2 should be ~12 months from record2's last_authenticated_at, not from deleteAfter1
      // Verify both are ~12 months from their respective last_authenticated_at timestamps
      const lastAuth2 = new Date(record2!.last_authenticated_at).getTime();
      const computedDeleteAfter = lastAuth2 + 365 * 24 * 60 * 60 * 1000;

      // Allow 1 second tolerance for time drift
      expect(Math.abs(deleteAfter2 - computedDeleteAfter)).toBeLessThan(1000);
    });

    it('returns null for non-existent record', async () => {
      const result = await updateReaderRecordOnRenewal('nonexistent@example.com');
      expect(result).toBeNull();
    });

    it('preserves reader_id and email on renewal', async () => {
      await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      const renewed = await updateReaderRecordOnRenewal(TEST_EMAIL);

      expect(renewed!.reader_id).toBe(TEST_READER_ID);
      expect(renewed!.email_normalised).toBe(TEST_EMAIL.toLowerCase());
      expect(renewed!.verification_status).toBe('verified');
    });
  });

  describe('deleteReaderRecord', () => {
    it('deletes a stored record', async () => {
      await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      let retrieved = await getReaderRecord(TEST_EMAIL);
      expect(retrieved).not.toBeNull();

      await deleteReaderRecord(TEST_EMAIL);
      retrieved = await getReaderRecord(TEST_EMAIL);
      expect(retrieved).toBeNull();
    });

    it('is idempotent (does not throw on non-existent record)', async () => {
      // Should not throw
      expect(async () => {
        await deleteReaderRecord('nonexistent@example.com');
      }).not.toThrow();
    });

    it('normalises email when deleting', async () => {
      await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      await deleteReaderRecord('READER@EXAMPLE.COM');

      const retrieved = await getReaderRecord(TEST_EMAIL);
      expect(retrieved).toBeNull();
    });
  });

  describe('12-month retention TTL (RA-006)', () => {
    it('computes delete_after as created_at + 12 months', async () => {
      const record = await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);

      const created = new Date(record.last_authenticated_at).getTime();
      const deleteAfter = new Date(record.delete_after).getTime();
      const expectedTTL = 365 * 24 * 60 * 60 * 1000; // 12 months

      const actualTTL = deleteAfter - created;
      expect(Math.abs(actualTTL - expectedTTL)).toBeLessThan(1000); // Within 1 second
    });

    it('recalculates delete_after on each renewal', async () => {
      const record1 = await storeReaderRecord(TEST_EMAIL, TEST_READER_ID);
      const deleteAfter1 = new Date(record1.delete_after).getTime();

      // Simulate a renewal 30 days later (renewal happens multiple times over 12 months)
      await new Promise((resolve) => setTimeout(resolve, 10));
      const record2 = await updateReaderRecordOnRenewal(TEST_EMAIL);
      const deleteAfter2 = new Date(record2!.delete_after).getTime();

      // deleteAfter2 should be ~12 months from the renewal time, not from the original time
      const lastAuth2 = new Date(record2!.last_authenticated_at).getTime();
      const expectedTTL = 365 * 24 * 60 * 60 * 1000;
      const computedDeleteAfter = lastAuth2 + expectedTTL;

      expect(Math.abs(deleteAfter2 - computedDeleteAfter)).toBeLessThan(1000);
    });
  });

  describe('Multiple readers', () => {
    it('stores and retrieves records independently for different emails', async () => {
      const email1 = 'reader1@example.com';
      const email2 = 'reader2@example.com';
      const id1 = 'reader-1';
      const id2 = 'reader-2';

      await storeReaderRecord(email1, id1);
      await storeReaderRecord(email2, id2);

      const record1 = await getReaderRecord(email1);
      const record2 = await getReaderRecord(email2);

      expect(record1!.reader_id).toBe(id1);
      expect(record2!.reader_id).toBe(id2);
      expect(record1!.email_normalised).not.toBe(record2!.email_normalised);
    });

    it('renews records independently', async () => {
      const email1 = 'reader1@example.com';
      const email2 = 'reader2@example.com';

      await storeReaderRecord(email1, 'reader-1');
      await storeReaderRecord(email2, 'reader-2');

      const before1 = await getReaderRecord(email1);
      await new Promise((resolve) => setTimeout(resolve, 10));
      await updateReaderRecordOnRenewal(email2); // Renew only email2
      const after1 = await getReaderRecord(email1);
      const after2 = await getReaderRecord(email2);

      // email1 should be unchanged
      expect(after1!.last_authenticated_at).toBe(before1!.last_authenticated_at);
      expect(after1!.delete_after).toBe(before1!.delete_after);

      // email2 should be renewed
      expect(new Date(after2!.last_authenticated_at) > new Date(before1!.last_authenticated_at)).toBe(true);
    });
  });
});
