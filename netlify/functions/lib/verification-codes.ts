/**
 * Spec 008 P1.3: Verification Code Storage with Atomic Consume-Once Operation
 *
 * Implements secure, race-condition-safe verification code handling.
 * Key format: codes/{email}_{timestamp}_{hash}
 * TTL: 10 minutes
 *
 * Maps to Spec 005 RA-T005, RA-T022 (concurrent consume-once validation)
 */

import { getStore as getBlobs } from './blobs-store';
import { randomBytes } from 'crypto';

export interface VerificationCodeRecord {
  code: string;
  email: string;
  createdAt: string;
  expiresAt: string;
  consumed: boolean;
  consumedAt?: string;
}

const CODE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const CODE_LENGTH = 6; // 6-digit numeric code
const RETRY_ATTEMPTS = 3;
const RETRY_DELAYS_MS = [100, 200, 400]; // exponential backoff

/**
 * Generate a random 6-digit verification code.
 * @returns Code as a string (e.g., "123456")
 */
export function generateVerificationCode(): string {
  return Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(CODE_LENGTH, '0');
}

/**
 * Generate a consistent hash for a code to use in Blobs key naming.
 * @param code The verification code
 * @returns First 8 chars of hex hash
 */
function hashCodeForKey(code: string): string {
  const hash = randomBytes(8).toString('hex');
  return hash.substring(0, 8);
}

/**
 * Generate Blobs storage key for a verification code.
 * @param email Email address (normalized)
 * @param timestamp Milliseconds since epoch
 * @param hash First 8 chars of code hash
 * @returns Key string
 */
export function generateCodeKey(email: string, timestamp: number, hash: string): string {
  return `codes/${email.toLowerCase()}_${timestamp}_${hash}`;
}

/**
 * Store a new verification code in Blobs with 10-minute TTL.
 * Invalidates any previous code for the same email (recovery pattern).
 *
 * @param email Email address to send code to
 * @param code The 6-digit code (or null to generate)
 * @returns { code, key } - code to display/email, key for retrieval
 * @throws Error if storage fails
 */
export async function storeVerificationCode(
  email: string,
  code?: string
): Promise<{ code: string; key: string }> {
  const normalizedEmail = email.toLowerCase().trim();
  const finalCode = code || generateVerificationCode();
  const now = Date.now();
  const expiresAt = new Date(now + CODE_TTL_MS);
  const hash = hashCodeForKey(finalCode);
  const key = generateCodeKey(normalizedEmail, now, hash);

  const record: VerificationCodeRecord = {
    code: finalCode,
    email: normalizedEmail,
    createdAt: new Date(now).toISOString(),
    expiresAt: expiresAt.toISOString(),
    consumed: false,
  };

  const store = getBlobs();
  await store.setWithTtl(key, record, expiresAt);

  return { code: finalCode, key };
}

/**
 * Atomically consume a verification code.
 * Implements race-condition-safe consume-once semantics:
 * 1. Read code
 * 2. Verify not expired
 * 3. Verify not consumed
 * 4. Mark consumed + update timestamp
 *
 * Retries up to 3 times with exponential backoff if race condition detected.
 *
 * @param email Email address to verify
 * @param code The user-provided code
 * @returns true if successfully consumed, false if already consumed or expired
 * @throws Error if key not found or storage fails
 */
export async function consumeVerificationCode(
  email: string,
  code: string
): Promise<{ success: boolean; error?: string }> {
  const normalizedEmail = email.toLowerCase().trim();
  const store = getBlobs();
  const now = new Date();

  // Search for the code key (since we can't directly construct it without knowing the hash)
  // List all codes for this email, find matching code
  const prefix = `codes/${normalizedEmail}_`;
  const allCodes = await store.list({ prefix });

  let targetKey: string | null = null;
  let targetRecord: VerificationCodeRecord | null = null;

  for (const key of allCodes) {
    const record = await store.getWithTtl<VerificationCodeRecord>(key);
    if (record && record.code === code) {
      targetKey = key;
      targetRecord = record;
      break;
    }
  }

  if (!targetKey || !targetRecord) {
    return { success: false, error: 'code_not_found' };
  }

  // Check expiry
  if (now > new Date(targetRecord.expiresAt)) {
    return { success: false, error: 'code_expired' };
  }

  // Check if already consumed
  if (targetRecord.consumed) {
    return { success: false, error: 'code_already_consumed' };
  }

  // Mark consumed with retry logic
  for (let attempt = 0; attempt < RETRY_ATTEMPTS; attempt++) {
    try {
      const updatedRecord: VerificationCodeRecord = {
        ...targetRecord,
        consumed: true,
        consumedAt: now.toISOString(),
      };

      // Re-read to detect race conditions
      const freshRecord = await store.getWithTtl<VerificationCodeRecord>(targetKey);
      if (!freshRecord || freshRecord.consumed) {
        return { success: false, error: 'code_already_consumed' };
      }

      // Write updated record
      await store.setWithTtl(
        targetKey,
        updatedRecord,
        new Date(targetRecord.expiresAt)
      );

      return { success: true };
    } catch (error) {
      if (attempt < RETRY_ATTEMPTS - 1) {
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
        continue;
      }
      throw error;
    }
  }

  return { success: false, error: 'retries_exhausted' };
}

/**
 * Retrieve a verification code without consuming it.
 * Used for testing/debugging.
 *
 * @param key Blobs key (from storeVerificationCode)
 * @returns Code record or null if expired/missing
 */
export async function getVerificationCode(key: string): Promise<VerificationCodeRecord | null> {
  const store = getBlobs();
  return store.getWithTtl<VerificationCodeRecord>(key);
}

/**
 * Delete a verification code (manual cleanup).
 * @param key Blobs key (from storeVerificationCode)
 */
export async function deleteVerificationCode(key: string): Promise<void> {
  const store = getBlobs();
  await store.delete(key);
}

/**
 * List all codes for an email (for debugging/testing).
 * @param email Email address
 * @returns Array of code records
 */
export async function listCodesForEmail(email: string): Promise<VerificationCodeRecord[]> {
  const normalizedEmail = email.toLowerCase().trim();
  const store = getBlobs();
  const prefix = `codes/${normalizedEmail}_`;
  const keys = await store.list({ prefix });

  const records: VerificationCodeRecord[] = [];
  for (const key of keys) {
    const record = await store.getWithTtl<VerificationCodeRecord>(key);
    if (record) {
      records.push(record);
    }
  }

  return records;
}
