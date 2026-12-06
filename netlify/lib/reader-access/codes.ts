// Verification code generation and validation
// Six-digit numeric codes; stored hashed
// Expire after 24 hours; five wrong attempts to limit guessing

import { randomInt, scryptSync, randomBytes, timingSafeEqual } from 'crypto';

export interface VerificationCode {
  codeHash: string; // Salted hash; plain code never stored
  salt: string; // Base64-encoded salt for validation
  createdAt: string; // ISO timestamp
  expiresAt: string; // created_at + 24 hours
  attemptCount: number;
  maxAttempts: number; // 5
}

export const CODE_EXPIRY_MINUTES = 24 * 60; // 1440 minutes = 24 hours
const MAX_ATTEMPTS = 5;
const SALT_BYTES = 16;
const HASH_BYTES = 32;

export function generateCode(): string {
  // Generate 6-digit numeric code using cryptographically secure randomness
  return randomInt(0, 1000000)
    .toString()
    .padStart(6, '0');
}

export function hashCode(code: string, salt: Buffer = randomBytes(SALT_BYTES)): {
  hash: string;
  salt: string;
} {
  // Derive key using scrypt with salt; store both for validation
  const derived = scryptSync(code, salt, HASH_BYTES);
  return {
    hash: derived.toString('base64'),
    salt: salt.toString('base64'),
  };
}

export function verifyCode(plainCode: string, storedHash: string, salt: string): boolean {
  // Recalculate hash with same salt and compare (constant-time comparison)
  const saltBuffer = Buffer.from(salt, 'base64');
  const { hash } = hashCode(plainCode, saltBuffer);
  const computed = Buffer.from(hash, 'base64');
  const expected = Buffer.from(storedHash, 'base64');
  return computed.length === expected.length && timingSafeEqual(computed, expected);
}

/**
 * Build the stored record for a verification code.
 *
 * Pass the code that will be emailed: the stored hash must be derived from
 * that exact value or the reader's code can never verify.
 */
export function createVerificationCode(plainCode: string = generateCode()): VerificationCode {
  const salt = randomBytes(SALT_BYTES);
  const { hash } = hashCode(plainCode, salt);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + CODE_EXPIRY_MINUTES * 60 * 1000);

  return {
    codeHash: hash,
    salt: salt.toString('base64'),
    createdAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
    attemptCount: 0,
    maxAttempts: MAX_ATTEMPTS,
  };
}

export function isCodeExpired(expiresAt: string): boolean {
  return new Date() >= new Date(expiresAt);
}

export function isCodeLimited(attemptCount: number, maxAttempts: number = MAX_ATTEMPTS): boolean {
  return attemptCount >= maxAttempts;
}
