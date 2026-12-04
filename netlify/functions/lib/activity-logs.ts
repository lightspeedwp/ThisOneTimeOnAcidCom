/**
 * Spec 008 P1.5: Activity Log Storage (Immutable Append-Only)
 *
 * Implements audit trail for session events (creation, renewal, termination).
 * Key format: activities/{sessionId}/{timestamp}_{eventType}_{eventId}
 * TTL: 12 months (privacy retention policy from Spec 005)
 *
 * Maps to Spec 008 NFR-004 (audit trail), Spec 005 (privacy retention)
 */

import { getStore as getBlobs } from './blobs-store';
import { randomUUID } from 'crypto';

export type ActivityEventType = 'created' | 'renewed' | 'terminated' | 'failed_verification';

export interface ActivityLogRecord {
  eventId: string;
  sessionId: string;
  email: string;
  eventType: ActivityEventType;
  createdAt: string;
  details?: {
    ipAddress?: string;
    userAgent?: string;
    reason?: string;
  };
}

const ACTIVITY_LOG_TTL_MS = 12 * 30 * 24 * 60 * 60 * 1000; // 12 months (approximate)

/**
 * Generate Blobs storage key for an activity log entry.
 * @param sessionId Session UUID
 * @param timestamp Milliseconds since epoch
 * @param eventType Event type (created, renewed, etc.)
 * @param eventId Unique event ID
 * @returns Key string
 */
export function generateActivityKey(
  sessionId: string,
  timestamp: number,
  eventType: ActivityEventType,
  eventId: string
): string {
  return `activities/${sessionId}/${timestamp}_${eventType}_${eventId}`;
}

/**
 * Log an activity event (immutable append).
 * Creates a new activity log entry with 12-month TTL.
 *
 * @param sessionId Session UUID
 * @param email Email address (for query optimization)
 * @param eventType Type of event (created, renewed, terminated, failed_verification)
 * @param details Optional event details (IP, user agent, reason for failure)
 * @returns ActivityLogRecord with eventId
 * @throws Error if storage fails
 */
export async function logActivity(
  sessionId: string,
  email: string,
  eventType: ActivityEventType,
  details?: {
    ipAddress?: string;
    userAgent?: string;
    reason?: string;
  }
): Promise<ActivityLogRecord> {
  const eventId = randomUUID();
  const now = new Date();
  const timestamp = now.getTime();
  const expiresAt = new Date(now.getTime() + ACTIVITY_LOG_TTL_MS);

  const record: ActivityLogRecord = {
    eventId,
    sessionId,
    email: email.toLowerCase().trim(),
    eventType,
    createdAt: now.toISOString(),
    details,
  };

  const key = generateActivityKey(sessionId, timestamp, eventType, eventId);
  const store = getBlobs();

  await store.setWithTtl(key, record, expiresAt);

  return record;
}

/**
 * Query all activity logs for a session.
 * Used for audit trails and debugging.
 *
 * @param sessionId Session UUID
 * @returns Array of activity logs sorted by createdAt ascending
 */
export async function getActivityLogsForSession(sessionId: string): Promise<ActivityLogRecord[]> {
  const store = getBlobs();
  const prefix = `activities/${sessionId}/`;
  const keys = await store.list({ prefix });

  const records: ActivityLogRecord[] = [];
  for (const key of keys) {
    const record = await store.getWithTtl<ActivityLogRecord>(key);
    if (record) {
      records.push(record);
    }
  }

  // Sort by createdAt ascending (oldest first)
  records.sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  return records;
}

/**
 * Query activity logs for an email address.
 * Useful for finding all events across all sessions for a user.
 *
 * @param email Email address
 * @returns Array of activity logs for all sessions belonging to email
 */
export async function getActivityLogsForEmail(email: string): Promise<ActivityLogRecord[]> {
  const store = getBlobs();
  const normalizedEmail = email.toLowerCase().trim();

  // List all activity logs (prefix: activities/)
  const prefix = 'activities/';
  const allKeys = await store.list({ prefix });

  const records: ActivityLogRecord[] = [];
  for (const key of allKeys) {
    const record = await store.getWithTtl<ActivityLogRecord>(key);
    if (record && record.email === normalizedEmail) {
      records.push(record);
    }
  }

  // Sort by createdAt descending (newest first)
  records.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return records;
}

/**
 * Delete all activity logs for a session (used by cleanup job).
 * Also called when terminating a session (optional cleanup).
 *
 * @param sessionId Session UUID
 * @returns Number of records deleted
 */
export async function deleteActivityLogsForSession(sessionId: string): Promise<number> {
  const store = getBlobs();
  const prefix = `activities/${sessionId}/`;
  const keys = await store.list({ prefix });

  let deleted = 0;
  for (const key of keys) {
    try {
      await store.delete(key);
      deleted++;
    } catch {
      // Ignore individual deletion errors
    }
  }

  return deleted;
}
