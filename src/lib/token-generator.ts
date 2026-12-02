/**
 * T005: Token Generator Utility
 *
 * Generates cryptographically secure tokens for email verification and session authentication.
 * Contract: 64 hexadecimal characters (32 random bytes)
 * No sliding window - tokens expire at fixed time
 */

import { randomBytes } from 'crypto';

export interface TokenWithExpiry {
  token: string;
  expiresAt: Date;
}

/**
 * Generate a cryptographically secure 64-character hex token.
 * Uses crypto.randomBytes(32) for secure randomness.
 */
export function generateToken(): string {
  return randomBytes(32).toString('hex');
}

/**
 * Generate a verification token (24-hour expiry).
 * Used for email verification links.
 */
export function generateVerificationToken(): TokenWithExpiry {
  const token = generateToken();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

  return { token, expiresAt };
}

/**
 * Generate a session token (30-day expiry).
 * Used for authenticated reader sessions.
 */
export function generateSessionToken(): TokenWithExpiry {
  const token = generateToken();
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

  return { token, expiresAt };
}

/**
 * Validate token format (must be 64 hex characters).
 * Returns true if valid, false otherwise.
 */
export function isValidTokenFormat(token: string): boolean {
  return typeof token === 'string' && /^[a-f0-9]{64}$/.test(token);
}

/**
 * Check if a token with expiry is still valid.
 * Compares current time against expiresAt timestamp.
 */
export function isTokenExpired(expiresAt: Date): boolean {
  return new Date() > expiresAt;
}

/**
 * Calculate hours until token expiry.
 * Returns 0 if already expired.
 */
export function hoursUntilExpiry(expiresAt: Date): number {
  const msUntilExpiry = expiresAt.getTime() - Date.now();
  if (msUntilExpiry <= 0) return 0;
  return Math.ceil(msUntilExpiry / (60 * 60 * 1000));
}
