/**
 * T018: Reader Session Model
 *
 * Represents an authenticated reader session for ebook access.
 * Sessions are created after email verification and persist for 30 days.
 *
 * User Story: US2 - Read the Draft Landing & Ebook Access
 */

import { v4 as uuidv4 } from 'uuid';

export interface ReaderSession {
  id: string; // UUID
  email: string; // max 255 chars, unique
  session_token: string; // 64 char hex, unique
  created_at: string; // ISO 8601 UTC
  expires_at: string; // created_at + 30 days exactly
  verified_at: string; // ISO 8601 UTC (between created_at and now)
  last_activity_at?: string; // ISO 8601 UTC, optional
  source: 'read-the-draft' | 'newsletter'; // which flow created this
  browser_fingerprint?: string; // 128 char optional identifier
}

export function createReaderSession(
  email: string,
  sessionToken: string,
  source: 'read-the-draft' | 'newsletter',
  browserFingerprint?: string
): ReaderSession {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days

  return {
    id: uuidv4(),
    email,
    session_token: sessionToken,
    created_at: now.toISOString(),
    expires_at: expiresAt.toISOString(),
    verified_at: now.toISOString(),
    source,
    browser_fingerprint: browserFingerprint,
  };
}

export function isSessionValid(session: ReaderSession): boolean {
  const now = new Date();
  const expiresAt = new Date(session.expires_at);
  return now < expiresAt;
}

export function getSessionKey(email: string): string {
  return `reader-session:${email}`;
}

export function getSessionTokenKey(sessionToken: string): string {
  return `reader-session:token:${sessionToken}`;
}
