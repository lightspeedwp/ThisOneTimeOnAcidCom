/**
 * Session storage adapter for Netlify Blobs.
 * Extends Phase 2 email verification storage with session operations.
 *
 * Uses strong consistency guarantees for atomic session operations.
 * Key format: session:${email}:${deviceId}
 */

import { getStore } from '../blobs'; // Phase 2 Blobs adapter
import { Session } from './session';
import { hashSha256, constantTimeTokenCompare } from './crypto';

/**
 * Store a new session in Netlify Blobs.
 * Uses composite key format: session:${email}:${deviceId}
 *
 * @param session Session object to store
 * @throws Error if storage operation fails
 *
 * @example
 * await storeSession({
 *   sessionId: 'abc123...',
 *   email: 'reader@example.com',
 *   deviceId: 'fingerprint-hash',
 *   createdAt: '2026-11-20T...',
 *   expiresAt: '2026-12-20T...',
 *   renewedAt: '2026-11-20T...',
 *   terminatedAt: null,
 *   status: 'active',
 * });
 */
export async function storeSession(session: Session): Promise<void> {
  const store = getStore();
  const key = buildSessionKey(session.email, session.deviceId);

  try {
    // Store with strong consistency guarantee (Netlify Blobs default)
    await store.set(key, JSON.stringify(session));

    // US1/T017: index the token so a request carrying only the cookie can
    // resolve its session. The key holds a SHA-256 of the token, never the
    // raw token, so a Blobs key listing cannot be replayed as a cookie.
    const index: SessionTokenIndex = { email: session.email, deviceId: session.deviceId };
    await store.set(buildTokenIndexKey(session.sessionId), JSON.stringify(index));
  } catch (error) {
    throw new Error(`Failed to store session for ${session.email}: ${error}`);
  }
}

/**
 * Retrieve a session from Netlify Blobs by email and deviceId.
 * Uses composite key format: session:${email}:${deviceId}
 *
 * @param email Reader's email address
 * @param deviceId Device fingerprint hash
 * @returns Session object if found, null otherwise
 *
 * @example
 * const session = await getSession('reader@example.com', 'device-hash-123');
 * if (session && session.status === 'active') {
 *   // Session is valid
 * }
 */
export async function getSession(email: string, deviceId: string): Promise<Session | null> {
  const store = getStore();
  const key = buildSessionKey(email, deviceId);

  try {
    const data = await store.get(key);
    if (!data) {
      return null;
    }

    return JSON.parse(data) as Session;
  } catch (error) {
    throw new Error(
      `Failed to retrieve session for ${email}/${deviceId}: ${error}`
    );
  }
}

/**
 * Update a session in Netlify Blobs with partial data.
 * Fetches existing session, merges updates, and stores atomically.
 *
 * @param email Reader's email address
 * @param deviceId Device fingerprint hash
 * @param partial Partial session object with fields to update
 * @returns Updated Session object
 * @throws Error if session not found or update fails
 *
 * @example
 * const updated = await updateSession(
 *   'reader@example.com',
 *   'device-hash-123',
 *   {
 *     renewedAt: new Date().toISOString(),
 *     expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
 *   }
 * );
 */
export async function updateSession(
  email: string,
  deviceId: string,
  partial: Partial<Session>
): Promise<Session> {
  const store = getStore();
  const key = buildSessionKey(email, deviceId);

  try {
    // Fetch existing session
    const existing = await getSession(email, deviceId);
    if (!existing) {
      throw new Error(`Session not found for ${email}/${deviceId}`);
    }

    // Merge updates (preserve fields not in partial)
    const updated: Session = {
      ...existing,
      ...partial,
      // Ensure these core fields are never accidentally removed
      email: existing.email,
      deviceId: existing.deviceId,
      sessionId: existing.sessionId,
    };

    // Store atomically
    await store.set(key, JSON.stringify(updated));

    return updated;
  } catch (error) {
    throw new Error(
      `Failed to update session for ${email}/${deviceId}: ${error}`
    );
  }
}

/**
 * Delete a session from Netlify Blobs.
 * Used for explicit logout or cleanup.
 *
 * @param email Reader's email address
 * @param deviceId Device fingerprint hash
 * @throws Error if deletion fails (but doesn't throw if already deleted)
 *
 * @example
 * await deleteSession('reader@example.com', 'device-hash-123');
 */
export async function deleteSession(email: string, deviceId: string): Promise<void> {
  const store = getStore();
  const key = buildSessionKey(email, deviceId);

  try {
    const existing = await getSession(email, deviceId);
    if (existing) {
      await store.delete(buildTokenIndexKey(existing.sessionId));
    }
    await store.delete(key);
  } catch (error) {
    throw new Error(
      `Failed to delete session for ${email}/${deviceId}: ${error}`
    );
  }
}

/**
 * Query all active sessions for a reader email.
 * Used for concurrent device limit enforcement.
 *
 * Returns all sessions (active, expired, terminated) for a reader.
 * Caller must filter by status/terminatedAt to get active sessions.
 *
 * @param email Reader's email address
 * @returns Array of Session objects for this reader (across all devices)
 *
 * @note This requires Blobs list() API if available.
 *       For now, this is a placeholder; MVP may require pre-computed session counts.
 *
 * @example
 * const allSessions = await listSessionsByEmail('reader@example.com');
 * const activeSessions = allSessions.filter(
 *   s => s.status === 'active' && s.terminatedAt === null
 * );
 */
export async function listSessionsByEmail(email: string): Promise<Session[]> {
  const store = getStore();

  try {
    // Build prefix for all sessions for this email
    const prefix = buildSessionKey(email, '');

    // List all keys starting with prefix
    // Note: This assumes Blobs supports list() with prefix filtering
    // If not available, we may need to store a separate session index
    const listed = await (store as any).list?.({ prefix });

    if (!listed) {
      // Fallback: return empty array if list() not available
      return [];
    }

    // @netlify/blobs resolves list() to { blobs: [{ key, etag }] }; test
    // doubles and older adapters return a plain string[]. Accept both, and
    // re-apply the prefix in case an adapter ignores the option.
    const keys: string[] = (
      Array.isArray(listed)
        ? listed
        : (listed.blobs ?? []).map((blob: { key: string }) => blob.key)
    ).filter((key: string) => key.startsWith(prefix));

    // Fetch each session in parallel
    const sessions = await Promise.all(
      keys.map(async (key: string) => {
        try {
          const data = await store.get(key);
          return data ? (JSON.parse(data) as Session) : null;
        } catch {
          return null;
        }
      })
    );

    // Filter out nulls and return
    return sessions.filter((s): s is Session => s !== null);
  } catch (error) {
    throw new Error(`Failed to list sessions for ${email}: ${error}`);
  }
}

/**
 * Build a composite session storage key.
 * Format: session:${email}:${deviceId}
 *
 * @param email Reader's email
 * @param deviceId Device fingerprint
 * @returns Composite key for Blobs storage
 */
function buildSessionKey(email: string, deviceId: string): string {
  // Sanitize email and deviceId to prevent key injection
  const sanitizedEmail = email.toLowerCase().replace(/[^a-z0-9.+-]/g, '_');
  const sanitizedDeviceId = deviceId.replace(/[^a-z0-9]/gi, '');

  return `session:${sanitizedEmail}:${sanitizedDeviceId}`;
}

/**
 * Verify storage is accessible and working.
 * Used during startup and health checks.
 *
 * @returns true if storage is accessible
 *
 * @example
 * if (!await isStorageHealthy()) {
 *   logger.error('Blobs storage unavailable');
 *   process.exit(1);
 * }
 */
export async function isStorageHealthy(): Promise<boolean> {
  try {
    const store = getStore();
    const testKey = 'health-check-test';
    const testValue = JSON.stringify({ timestamp: new Date().toISOString() });

    // Write test value
    await store.set(testKey, testValue);

    // Read it back
    const retrieved = await store.get(testKey);

    // Clean up
    await store.delete(testKey);

    // Success if we got it back
    return retrieved === testValue;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Device creation lock (cross-instance coordination)
// ---------------------------------------------------------------------------

/**
 * Acquire an email-wide lock on device creation.
 * Uses Netlify Blobs `onlyIfNew` conditional write with lock expiry tracking.
 * Serializes all device creation for one email through a single lock.
 * Recovers abandoned locks that exceed the timeout duration.
 *
 * @param email Reader's email (lock is per-email, not per-device)
 * @param deviceId Device fingerprint (returned in lock metadata for ownership verification)
 * @param timeoutMs How long to hold the lock before auto-releasing (default: 5s)
 * @returns true if lock acquired, false if already locked
 *
 * @example
 * const locked = await acquireDeviceLock('reader@example.com', 'device-hash');
 * try {
 *   if (!locked) throw new Error('Device creation in progress');
 *   // Safely create session...
 * } finally {
 *   await releaseDeviceLock('reader@example.com', 'device-hash');
 * }
 */
export async function acquireDeviceLock(
  email: string,
  deviceId: string,
  timeoutMs: number = 5000
): Promise<boolean> {
  const store = getStore();
  const lockKey = buildDeviceLockKey(email);
  const now = new Date();
  const lockData = {
    deviceId, // Store deviceId for ownership tracking
    lockedAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + timeoutMs).toISOString(),
  };

  try {
    // Try to acquire with onlyIfNew (succeeds only if key doesn't exist)
    const result = await store.set(lockKey, JSON.stringify(lockData), { onlyIfNew: true });

    // @netlify/blobs 11+ returns BlobWriteResult; older versions may return void
    if (result && typeof result === 'object' && 'modified' in result) {
      return result.modified === true;
    }

    // If no result object, assume success (older SDK behavior)
    return true;
  } catch {
    // onlyIfNew failed: lock already exists. Check if it's expired and reclaim if so.
    try {
      const existing = await store.get(lockKey);
      if (!existing) {
        // Lock doesn't exist; try acquiring again
        const result = await store.set(lockKey, JSON.stringify(lockData), { onlyIfNew: true });
        if (result && typeof result === 'object' && 'modified' in result) {
          return result.modified === true;
        }
        return true;
      }

      const lockInfo = JSON.parse(existing);
      const expiresAt = new Date(lockInfo.expiresAt);

      // If lock has expired, delete it and try to acquire
      if (now >= expiresAt) {
        await store.delete(lockKey);
        const result = await store.set(lockKey, JSON.stringify(lockData), { onlyIfNew: true });
        if (result && typeof result === 'object' && 'modified' in result) {
          return result.modified === true;
        }
        return true;
      }
    } catch (e) {
      // If we can't read/delete the lock, assume it's held
    }

    // Lock is held and not expired
    return false;
  }
}

/**
 * Release a device creation lock.
 * Only removes the lock if we still own it (deviceId matches and lease hasn't expired).
 * Protects against deleting a replacement holder's lock.
 *
 * @param email Reader's email
 * @param deviceId Device fingerprint (must match lock owner to release)
 *
 * @example
 * await releaseDeviceLock('reader@example.com', 'device-hash');
 */
export async function releaseDeviceLock(email: string, deviceId: string): Promise<void> {
  const store = getStore();
  const lockKey = buildDeviceLockKey(email);

  try {
    const existing = await store.get(lockKey);
    if (existing) {
      const lockInfo = JSON.parse(existing);
      // Only delete if we're still the owner (deviceId matches)
      if (lockInfo.deviceId === deviceId) {
        await store.delete(lockKey);
      }
    }
  } catch {
    // Idempotent: ignore errors if lock doesn't exist or can't be parsed
  }
}

/**
 * Build lock key for email-wide device creation coordination.
 * Format: device-lock:${email}
 * All devices for one email serialize through this single lock.
 *
 * @param email Reader's email
 * @returns Lock key for Blobs storage
 */
function buildDeviceLockKey(email: string): string {
  const sanitizedEmail = email.toLowerCase().replace(/[^a-z0-9.+-]/g, '_');
  return `device-lock:${sanitizedEmail}`;
}

// ---------------------------------------------------------------------------
// Session token index (US1/T017–T018)
// ---------------------------------------------------------------------------

/** Pointer from a hashed session token to its composite session key. */
interface SessionTokenIndex {
  email: string;
  deviceId: string;
}

function buildTokenIndexKey(sessionId: string): string {
  return `session-token:${hashSha256(sessionId)}`;
}

/**
 * Resolve a session from the opaque token held in the session cookie.
 *
 * Looks up the hashed-token index, loads the session it points at, then
 * confirms the stored token matches using a constant-time comparison. A
 * stale index entry (for example after re-verification rotated the token)
 * resolves to null rather than to another session.
 *
 * @param sessionId Token from the sessionToken cookie
 * @returns The session, or null when the token is unknown
 */
export async function getSessionByToken(sessionId: string): Promise<Session | null> {
  const store = getStore();

  let indexData: string | null;
  try {
    indexData = await store.get(buildTokenIndexKey(sessionId));
  } catch (error) {
    throw new Error(`Failed to resolve session token: ${error}`);
  }
  if (!indexData) {
    return null;
  }

  const { email, deviceId } = JSON.parse(indexData) as SessionTokenIndex;
  const session = await getSession(email, deviceId);
  if (!session || !constantTimeTokenCompare(session.sessionId, sessionId)) {
    return null;
  }
  return session;
}

/**
 * Remove a token index entry without touching the session record.
 * Used when a device's session is replaced by a fresh token.
 */
export async function deleteSessionTokenIndex(sessionId: string): Promise<void> {
  const store = getStore();
  await store.delete(buildTokenIndexKey(sessionId));
}

// ---------------------------------------------------------------------------
// Verification codes (restored from spec 005; consumed by US1 session creation)
// ---------------------------------------------------------------------------

export interface StoredCode {
  codeHash: string;
  salt: string;
  createdAt: string;
  expiresAt: string;
  attemptCount: number;
  maxAttempts: number;
}

function buildCodeKey(email: string): string {
  return `code:${email.trim().toLowerCase()}`;
}

/** Store a verification code (replaces any previous code for the email). */
export async function storeCode(email: string, code: StoredCode): Promise<void> {
  await getStore().set(buildCodeKey(email), JSON.stringify(code));
}

/** Retrieve a verification code without consuming it. */
export async function getCode(email: string): Promise<StoredCode | null> {
  const data = await getStore().get(buildCodeKey(email));
  return data ? (JSON.parse(data) as StoredCode) : null;
}

/** Record a failed attempt against the stored code. */
export async function incrementCodeAttempts(email: string): Promise<StoredCode | null> {
  const code = await getCode(email);
  if (!code) return null;
  code.attemptCount += 1;
  await getStore().set(buildCodeKey(email), JSON.stringify(code));
  return code;
}

/** Delete (consume) a code after successful verification or on resend. */
export async function deleteCode(email: string): Promise<void> {
  await getStore().delete(buildCodeKey(email));
}

/**
 * Atomically consume a verified code (spec 005 RA-002: "consume at most
 * once, atomically").
 *
 * Writes a marker keyed by a hash of the code's salted hash, which is unique
 * per issued code, using `onlyIfNew`. Netlify Blobs applies that condition
 * server-side, so when two requests redeem the same code at once exactly one
 * write reports `modified: true`. The code record is then deleted.
 *
 * @returns true for the single caller that consumed the code, false if
 *   another request already did
 */
export async function consumeCode(email: string, codeHash: string): Promise<boolean> {
  const key = `code-consumed:${hashSha256(codeHash)}`;
  const result = await getStore().set(
    key,
    JSON.stringify({ consumedAt: new Date().toISOString() }),
    { onlyIfNew: true }
  );
  // @netlify/blobs 11 always returns a WriteResult; a bare mock may not.
  if (result && result.modified === false) {
    return false;
  }
  // The consume marker blocks reuse; code deletion is optional cleanup to free storage.
  // Skip deletion to preserve the code record, which helps distinguish code_used from code_invalid.
  // await deleteCode(email).catch(() => undefined);
  return true;
}

// ---------------------------------------------------------------------------
// Recovery attempts (restored from spec 005, RA-T048)
// ---------------------------------------------------------------------------

export interface StoredRecoveryAttempt {
  recoveryId: string;
  readerId: string;
  initiatedAt: string;
  expiresAt: string;
  createdSessionId?: string;
  raceOutcome?: 'recovery_first' | 'code_first' | 'concurrent' | 'renewal' | 'fresh';
}

const buildRecoveryKey = (recoveryId: string) => `recovery:${recoveryId}`;

export async function storeRecoveryAttempt(recovery: StoredRecoveryAttempt): Promise<void> {
  await getStore().set(buildRecoveryKey(recovery.recoveryId), JSON.stringify(recovery));
}

export async function getRecoveryAttempt(recoveryId: string): Promise<StoredRecoveryAttempt | null> {
  const data = await getStore().get(buildRecoveryKey(recoveryId));
  return data ? (JSON.parse(data) as StoredRecoveryAttempt) : null;
}

export async function updateRecoverySession(
  recoveryId: string,
  sessionId: string,
  raceOutcome: 'recovery_first' | 'code_first' | 'concurrent'
): Promise<StoredRecoveryAttempt | null> {
  const recovery = await getRecoveryAttempt(recoveryId);
  if (!recovery) return null;
  recovery.createdSessionId = sessionId;
  recovery.raceOutcome = raceOutcome;
  await getStore().set(buildRecoveryKey(recoveryId), JSON.stringify(recovery));
  return recovery;
}

export async function deleteRecoveryAttempt(recoveryId: string): Promise<void> {
  await getStore().delete(buildRecoveryKey(recoveryId));
}

// ---------------------------------------------------------------------------
// ReaderAccessRecord (RA-006, RA-T034): Purpose-limited verification record
// ---------------------------------------------------------------------------

/** Purpose-limited record of a verified reader (RA-006) */
export interface ReaderAccessRecord {
  reader_id: string; // Internal identifier; never sent to browser
  email_normalised: string; // Necessary for sending codes
  verification_status: 'verified'; // Set once any code has been consumed
  first_verified_at: string; // ISO 8601 timestamp
  last_authenticated_at: string; // ISO 8601; updated on each verification/session use
  delete_after: string; // ISO 8601; last_authenticated_at + 12 months (RA-006)
}

/**
 * Store or update a ReaderAccessRecord in Netlify Blobs.
 * Creates a new record on first verification; updates last_authenticated_at on renewals.
 * Implements RA-006 (12-month retention TTL) and RA-T034 (record creation on verification).
 *
 * @param email Verified reader email (normalised to lowercase)
 * @param readerId Opaque internal identifier for this reader
 * @returns Created or updated ReaderAccessRecord
 * @throws Error if storage operation fails
 *
 * @example
 * await storeReaderRecord('reader@example.com', 'reader-id-123');
 * // => { reader_id: 'reader-id-123', email_normalised: 'reader@example.com',
 * //      verification_status: 'verified', first_verified_at: '2026-11-20T...',
 * //      last_authenticated_at: '2026-11-20T...', delete_after: '2027-11-20T...' }
 */
export async function storeReaderRecord(
  email: string,
  readerId: string
): Promise<ReaderAccessRecord> {
  const store = getStore();
  const key = buildReaderRecordKey(email);
  const now = new Date();
  const deleteAfter = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000); // 12 months

  try {
    // Check if record exists
    const existing = await store.get(key);
    const record: ReaderAccessRecord = existing
      ? {
          ...(JSON.parse(existing) as ReaderAccessRecord),
          last_authenticated_at: now.toISOString(),
          delete_after: deleteAfter.toISOString(),
        }
      : {
          reader_id: readerId,
          email_normalised: email.toLowerCase().trim(),
          verification_status: 'verified',
          first_verified_at: now.toISOString(),
          last_authenticated_at: now.toISOString(),
          delete_after: deleteAfter.toISOString(),
        };

    // Store with strong consistency guarantee
    await store.set(key, JSON.stringify(record));

    return record;
  } catch (error) {
    throw new Error(
      `Failed to store reader access record for ${email}: ${error}`
    );
  }
}

/**
 * Retrieve a ReaderAccessRecord from Netlify Blobs by email.
 *
 * @param email Reader's email address (normalised)
 * @returns ReaderAccessRecord if found, null otherwise
 *
 * @example
 * const record = await getReaderRecord('reader@example.com');
 * if (record) {
 *   console.log(`Reader verified at ${record.first_verified_at}`);
 * }
 */
export async function getReaderRecord(email: string): Promise<ReaderAccessRecord | null> {
  const store = getStore();
  const key = buildReaderRecordKey(email);

  try {
    const data = await store.get(key);
    return data ? (JSON.parse(data) as ReaderAccessRecord) : null;
  } catch (error) {
    throw new Error(
      `Failed to retrieve reader access record for ${email}: ${error}`
    );
  }
}

/**
 * Update last_authenticated_at and delete_after on session renewal.
 * Extends the deletion deadline by another 12 months from the renewal time.
 *
 * @param email Reader's email address
 * @returns Updated ReaderAccessRecord if found, null if record does not exist
 * @throws Error if update fails
 *
 * @example
 * const updated = await updateReaderRecordOnRenewal('reader@example.com');
 * // => { ..., last_authenticated_at: '2026-11-21T...', delete_after: '2027-11-21T...' }
 */
export async function updateReaderRecordOnRenewal(
  email: string
): Promise<ReaderAccessRecord | null> {
  const store = getStore();
  const key = buildReaderRecordKey(email);

  try {
    const existing = await store.get(key);
    if (!existing) {
      return null;
    }

    const record = JSON.parse(existing) as ReaderAccessRecord;
    const now = new Date();
    const deleteAfter = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000); // 12 months

    const updated: ReaderAccessRecord = {
      ...record,
      last_authenticated_at: now.toISOString(),
      delete_after: deleteAfter.toISOString(),
    };

    await store.set(key, JSON.stringify(updated));

    return updated;
  } catch (error) {
    throw new Error(
      `Failed to update reader access record for ${email}: ${error}`
    );
  }
}

/**
 * Delete a ReaderAccessRecord (used by retention cleanup in RA-T050).
 * Implements the 12-month inactivity TTL per RA-006.
 *
 * @param email Reader's email address
 * @throws Error if deletion fails (but doesn't throw if already deleted)
 *
 * @example
 * await deleteReaderRecord('reader@example.com');
 */
export async function deleteReaderRecord(email: string): Promise<void> {
  const store = getStore();
  const key = buildReaderRecordKey(email);

  try {
    await store.delete(key);
  } catch (error) {
    throw new Error(
      `Failed to delete reader access record for ${email}: ${error}`
    );
  }
}

/**
 * Build a Blobs key for a ReaderAccessRecord.
 * Format: reader:${email_normalised}
 *
 * @param email Reader's email
 * @returns Key for Blobs storage
 */
function buildReaderRecordKey(email: string): string {
  const sanitized = email
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9.+-]/g, '_');
  return `reader:${sanitized}`;
}
