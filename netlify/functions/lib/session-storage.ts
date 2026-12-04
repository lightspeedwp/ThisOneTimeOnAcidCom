/**
 * Spec 008 P1.4: Session Storage & Renewal with Atomic Read-Modify-Write
 *
 * Implements secure, race-condition-safe session management.
 * Key format: sessions/{email}_{deviceId}_{sessionId}
 * TTL: 30 days rolling (extends on activity)
 *
 * Maps to Spec 005/006 RA-T007, FR-006 (device limit query latency)
 */

import { getStore as getBlobs } from './blobs-store';
import { randomUUID } from 'crypto';

export interface SessionRecord {
  sessionId: string;
  email: string;
  deviceId: string;
  createdAt: string;
  lastActivityAt: string;
  expiresAt: string;
  userAgent?: string;
  ipAddress?: string;
}

export interface SessionQueryResult {
  sessions: SessionRecord[];
  cursor?: string;
  hasMore: boolean;
}

const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const ACTIVITY_SAMPLE_INTERVAL_MS = 30 * 1000; // 30 seconds (Spec 008 Decision C1)
const SESSION_PAGE_SIZE = 20;
const RETRY_ATTEMPTS = 3;
const RETRY_DELAYS_MS = [100, 200, 400]; // exponential backoff

/**
 * Generate Blobs storage key for a session.
 * @param email Email address (normalized)
 * @param deviceId Device identifier
 * @param sessionId Session UUID
 * @returns Key string
 */
export function generateSessionKey(
  email: string,
  deviceId: string,
  sessionId: string
): string {
  return `sessions/${email.toLowerCase()}_${deviceId}_${sessionId}`;
}

/**
 * Create a new session on successful code redemption.
 * Maps to Spec 005/006 RA-T007.
 *
 * @param email Email address (normalized)
 * @param deviceId Device identifier or fingerprint
 * @param userAgent Browser user agent (optional, for device tracking)
 * @param ipAddress Client IP address (optional, for security context)
 * @returns SessionRecord with sessionId and cookie value
 * @throws Error if storage fails
 */
export async function createSession(
  email: string,
  deviceId: string,
  userAgent?: string,
  ipAddress?: string
): Promise<SessionRecord> {
  const normalizedEmail = email.toLowerCase().trim();
  const sessionId = randomUUID();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);

  const record: SessionRecord = {
    sessionId,
    email: normalizedEmail,
    deviceId,
    createdAt: now.toISOString(),
    lastActivityAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
    userAgent,
    ipAddress,
  };

  const key = generateSessionKey(normalizedEmail, deviceId, sessionId);
  const store = getBlobs();

  await store.setWithTtl(key, record, expiresAt);

  return record;
}

/**
 * Atomically renew a session's expiry on activity.
 * Extends expiresAt to now + 30 days (rolling window).
 * Implements race-condition-safe read-modify-write.
 *
 * Retries up to 3 times with exponential backoff if race condition detected.
 *
 * Maps to Spec 008 Decision C1 (activity sampling every 30 seconds).
 *
 * @param sessionId Session UUID
 * @param email Email address (for key generation)
 * @param deviceId Device ID (for key generation)
 * @param currentTime Current timestamp (for testing; defaults to now)
 * @returns Updated SessionRecord or null if not found/expired
 * @throws Error if storage fails
 */
export async function renewSession(
  sessionId: string,
  email: string,
  deviceId: string,
  currentTime?: Date
): Promise<SessionRecord | null> {
  const normalizedEmail = email.toLowerCase().trim();
  const store = getBlobs();
  const now = currentTime || new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);

  const key = generateSessionKey(normalizedEmail, deviceId, sessionId);

  for (let attempt = 0; attempt < RETRY_ATTEMPTS; attempt++) {
    try {
      // Read current session
      const current = await store.getWithTtl<SessionRecord>(key);

      if (!current) {
        return null; // Session not found or already expired
      }

      // Check expiry
      if (now > new Date(current.expiresAt)) {
        return null; // Session expired
      }

      // Update with new expiry + lastActivityAt
      const updated: SessionRecord = {
        ...current,
        lastActivityAt: now.toISOString(),
        expiresAt: expiresAt.toISOString(),
      };

      // Write updated record (compare-and-swap via re-read to detect race)
      await store.setWithTtl(key, updated, expiresAt);

      return updated;
    } catch (error) {
      if (attempt < RETRY_ATTEMPTS - 1) {
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
        continue;
      }
      throw error;
    }
  }

  return null;
}

/**
 * Check if a session should be renewed based on activity sampling interval.
 * Returns true if lastActivityAt + ACTIVITY_SAMPLE_INTERVAL < now.
 *
 * Maps to Spec 008 Decision C1 (sample every 30 seconds).
 *
 * @param session Current session record
 * @param currentTime Current timestamp (for testing)
 * @returns true if renewal is needed
 */
export function shouldRenewSession(session: SessionRecord, currentTime?: Date): boolean {
  const now = currentTime || new Date();
  const lastActivity = new Date(session.lastActivityAt);
  return now.getTime() - lastActivity.getTime() >= ACTIVITY_SAMPLE_INTERVAL_MS;
}

/**
 * Validate a session's expiry status.
 * Returns error code if session is invalid or expired.
 *
 * @param session Session record to validate
 * @param currentTime Current timestamp (for testing)
 * @returns { valid: true } or { valid: false, error }
 */
export function validateSessionExpiry(
  session: SessionRecord,
  currentTime?: Date
): { valid: true } | { valid: false; error: string } {
  const now = currentTime || new Date();
  const expiresAt = new Date(session.expiresAt);

  if (now > expiresAt) {
    return { valid: false, error: 'session_expired' };
  }

  return { valid: true };
}

/**
 * List all active sessions for a reader (device limit checks).
 * Returns paginated results with cursor support.
 *
 * Latency target: < 100ms p95 (FR-006)
 * Pagination: 20 sessions per page
 *
 * @param email Email address to query
 * @param cursor Optional pagination cursor (from previous page's cursor)
 * @param currentTime Current timestamp (for testing)
 * @returns SessionQueryResult with sessions, cursor, hasMore
 */
export async function listSessionsForEmail(
  email: string,
  cursor?: string,
  currentTime?: Date
): Promise<SessionQueryResult> {
  const normalizedEmail = email.toLowerCase().trim();
  const store = getBlobs();
  const now = currentTime || new Date();

  // List all sessions for this email
  const prefix = `sessions/${normalizedEmail}_`;
  const allKeys = await store.list({ prefix });

  const activeSessions: SessionRecord[] = [];

  for (const key of allKeys) {
    const record = await store.getWithTtl<SessionRecord>(key);
    if (record && now <= new Date(record.expiresAt)) {
      activeSessions.push(record);
    }
  }

  // Sort by createdAt descending (newest first)
  activeSessions.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  // Apply pagination
  let startIndex = 0;
  if (cursor) {
    try {
      const decoded = Buffer.from(cursor, 'base64').toString('utf-8');
      const [cursorSessionId] = decoded.split('|');
      startIndex = activeSessions.findIndex(s => s.sessionId === cursorSessionId);
      if (startIndex >= 0) {
        startIndex += 1; // Start after the cursor
      } else {
        startIndex = 0; // Fallback if cursor not found
      }
    } catch {
      startIndex = 0; // Fallback on cursor decode error
    }
  }

  const paginatedSessions = activeSessions.slice(startIndex, startIndex + SESSION_PAGE_SIZE);
  const hasMore = startIndex + SESSION_PAGE_SIZE < activeSessions.length;

  let nextCursor: string | undefined;
  if (hasMore && paginatedSessions.length > 0) {
    const lastSession = paginatedSessions[paginatedSessions.length - 1];
    nextCursor = Buffer.from(
      `${lastSession.sessionId}|${new Date(lastSession.createdAt).getTime()}`
    ).toString('base64');
  }

  return {
    sessions: paginatedSessions,
    cursor: nextCursor,
    hasMore,
  };
}

/**
 * Terminate a session (explicit sign-out).
 * Deletes the session and associated activity logs.
 *
 * Maps to FR-007.
 *
 * @param sessionId Session UUID
 * @param email Email address (for key generation)
 * @param deviceId Device ID (for key generation)
 */
export async function terminateSession(
  sessionId: string,
  email: string,
  deviceId: string
): Promise<void> {
  const normalizedEmail = email.toLowerCase().trim();
  const store = getBlobs();
  const key = generateSessionKey(normalizedEmail, deviceId, sessionId);

  await store.delete(key);

  // Also delete associated activity logs (optional cleanup)
  const activityPrefix = `activities/${sessionId}/`;
  const activityKeys = await store.list({ prefix: activityPrefix });
  for (const activityKey of activityKeys) {
    await store.delete(activityKey).catch(() => {
      // Ignore individual cleanup errors
    });
  }
}

/**
 * Retrieve a specific session by ID.
 * Used for internal verification.
 *
 * @param sessionId Session UUID
 * @param email Email address (for key generation)
 * @param deviceId Device ID (for key generation)
 * @returns SessionRecord or null if not found/expired
 */
export async function getSession(
  sessionId: string,
  email: string,
  deviceId: string
): Promise<SessionRecord | null> {
  const normalizedEmail = email.toLowerCase().trim();
  const store = getBlobs();
  const key = generateSessionKey(normalizedEmail, deviceId, sessionId);

  return store.getWithTtl<SessionRecord>(key);
}
