# Spec 008 P1: Netlify Blobs Storage Schema

**Status**: Implemented for Spec 008 P1
**Version**: 1.0.0
**Last Updated**: 2026-12-04
**TTL Strategy**: Resource-specific with automatic cleanup

---

## Directory Structure & Key Naming Convention

### Design Rationale
- **User-scoped organization**: `{resource-type}/{email}_{unique-id}` groups by user and resource type for efficient querying
- **TTL per resource**: Codes (10m), sessions (30d rolling), activities (12m immutable)
- **Atomic operations**: Codes use consume-once; sessions use read-modify-write for race condition prevention
- **Pagination**: Session queries support cursor-based pagination for readers with 100+ sessions

---

## Resource Types & Key Formats

### 1. Verification Codes (10-minute TTL)

**Purpose**: Email verification for first-time reader access
**TTL**: 10 minutes (expires at request time + 10m)
**Key Format**: `codes/{email}_{timestamp}_{hash}`

**Example**:
```text
codes/alice@example.com_1701686400000_a3f9e2c1
```text
**Fields**:
```typescript
interface VerificationCode {
  code: string;           // 6-digit or alphanumeric code (displayed in email)
  email: string;          // normalized lowercase
  createdAt: string;      // ISO 8601 UTC
  expiresAt: string;      // ISO 8601 UTC (now + 10 minutes)
  consumed: boolean;      // marked true after redemption (for idempotency)
  consumedAt?: string;    // ISO 8601 UTC (when redeemed)
}
```text
**Operations**:
- **Create**: Store new code with 10m TTL
- **Consume (atomic)**: Read → verify not expired → verify not consumed → mark consumed (all in one operation to prevent race conditions)
- **Cleanup**: Expired codes auto-deleted by TTL enforcement (also via hourly cleanup job for safety)

**Concurrency Notes**:
- Two simultaneous redemption attempts on same code → first succeeds, second gets "code already consumed" error
- Atomic operation uses compare-and-swap semantics: read-verify-write as indivisible unit

---

### 2. Sessions (30-day rolling TTL)

**Purpose**: Reader authentication & device tracking
**TTL**: 30 days from last activity (rolling window)
**Key Format**: `sessions/{email}_{deviceId}_{sessionId}`

**Example**:
```text
sessions/alice@example.com_device-abc-123_sess-def-456
```text
**Fields**:
```typescript
interface Session {
  sessionId: string;        // UUID v4
  email: string;            // normalized lowercase
  deviceId: string;         // browser device fingerprint or device identifier
  createdAt: string;        // ISO 8601 UTC (first login on device)
  lastActivityAt: string;   // ISO 8601 UTC (last verified activity sampled)
  expiresAt: string;        // ISO 8601 UTC (now + 30 days, extends on activity)
  userAgent?: string;       // device browser + OS for display/verification
  ipAddress?: string;       // last known IP (for security context, not stored permanently)
}
```text
**Operations**:
- **Create**: Generate sessionId, store with 30d TTL, set HttpOnly cookie
- **Renew (atomic)**: Read → extend expiresAt to now + 30d → write (all atomic to prevent race conditions)
- **Query list**: Filter sessions for email, return array of active sessions (latency < 100ms p95)
- **Terminate**: Delete session on explicit sign-out
- **Check expiry**: On authenticated request, verify expiresAt > now; if not, return 401

**Activity Sampling**:
- **Decision**: Activity logged every 30 seconds (reduces Blobs write volume)
- **Logic**: On chapter load/event, check if lastActivityAt + 30s < now; if true, renew session
- **Impact**: Acceptable for session extension logic; audit trail still available via activity logs

**Concurrency Handling**:
- Two simultaneous activity events on same session → both trigger renewal reads
- Atomic write prevents "last write wins" race: compare-and-swap ensures only one wins
- Losing write silently retries up to 3 times with exponential backoff (100ms, 200ms, 400ms)

---

### 3. Activity Logs (12-month TTL, immutable append-only)

**Purpose**: Audit trail for session events (creation, renewal, termination)
**TTL**: 12 months (privacy retention policy from Spec 005)
**Key Format**: `activities/{sessionId}/{timestamp}_{eventType}_{eventId}`

**Example**:
```text
activities/sess-def-456/1701686400000_created_evt-001
activities/sess-def-456/1701686500000_renewed_evt-002
activities/sess-def-456/1701686600000_terminated_evt-003
```text
**Fields**:
```typescript
interface ActivityLog {
  eventId: string;         // UUID v4
  sessionId: string;       // which session this pertains to
  email: string;           // normalized lowercase (for query optimization)
| eventType: 'created' | 'renewed' | 'terminated' | 'failed_verification'; |
  createdAt: string;       // ISO 8601 UTC
  details?: {
```text
ipAddress?: string;
```text
```text
userAgent?: string;
```text
```text
reason?: string;       // e.g., "device_limit_exceeded" on termination
```text
  };
}
```text
**Operations**:
- **Append**: Write immutable activity log entry (no updates)
- **Query by session**: List all activities for a session (used for audit, debugging)
- **Cleanup**: Delete logs older than 12 months (via cleanup job)

**Write Pattern**:
- One write per activity event (not sampled like session renewal)
- Acceptable write volume: ~1 write per session per 30+ minutes (3 operations/hour per active session)

---

## Pagination Strategy (Session Queries)

**Use Case**: Reader with 100+ sessions (edge case, but supported)

**Cursor Implementation**:
```typescript
interface SessionPage {
  sessions: Session[];
  cursor?: string;        // null if no more results
  hasMore: boolean;
}

| // Cursor format: base64(lastSessionId + '|' + sortTimestamp) |
| // Example: base64('sess-abc-123|1701686400000') |
```text
**Query Logic**:
1. List all sessions for email (prefix: `sessions/{email}_*`)
2. Sort by createdAt descending
3. Return 20 at a time + cursor for next page
4. Client passes cursor on next request; server parses it, seeks to that position, returns next 20

**Latency Target**: < 100ms p95 for 100+ concurrent readers
**Optimization**: Use Blobs list() with prefix filtering, not full scan

---

## TTL Enforcement Strategy

### Primary (Automatic via Blobs metadata)
- Netlify Blobs natively supports TTL at write time
- Server sets `expiresAt` in stored JSON as backup verification
- Blobs automatically deletes key after TTL expiry (server-side)

### Secondary (Application-level validation)
- On read, check `expiresAt` timestamp in stored value
- If `new Date() > new Date(expiresAt)`, treat as expired and delete key
- Ensures protection against clock skew, TTL edge cases

### Tertiary (Scheduled cleanup job)
- Hourly Netlify Functions job:
  - Query all keys with prefix `codes/`, `sessions/`, `activities/`
  - Delete expired records (redundant but ensures safety)
  - Log cleanup stats per run
  - Alert if cleanup fails or takes > 5 minutes

**Result**: Expired data removed within hours at worst, usually immediately

---

## Quota & Scaling Estimates

### Verification Codes
- **Writes/day**: ~100 (conservative: 100 new readers/day)
- **Storage**: 100 codes × 500 bytes = 50 KB/day
- **TTL cleanup**: Auto-deleted after 10m, no manual cleanup needed

### Sessions
- **Writes/month**: ~1000 (100 active readers × 10 devices average = 1K sessions)
- **Storage**: 1K sessions × 1 KB = 1 MB
- **Activity sampling**: 1K sessions × 1 write per 30s = ~30 writes/min during active hours
- **Peak write volume**: ~500 writes/min (concurrent renewal during peak)
- **Blobs quota impact**: Negligible for expected use case (< 10GB/year)

### Activity Logs
- **Writes/month**: ~3000 (3 events per session over 30 days)
- **Storage**: 3K logs × 500 bytes = 1.5 MB/month
- **Retention**: 12 months = ~18 MB total (well within quota)

---

## Migration & Rollback Strategy

### Forward Migration (from no Blobs storage to Spec 008)
1. Deploy Blobs storage functions (this spec, P1)
2. Code requests begin storing codes in Blobs
3. Sessions created on code redemption stored in Blobs
4. No downtime; gradual transition as readers re-verify

### Fallback (if Blobs quota exceeded or unavailable)
1. Functions return 503 Service Unavailable
2. Client retries after 5 seconds
3. Manual intervention: check Blobs quota, clean old records, or scale up
4. No data loss: all data persists in Blobs even during outage

---

## References

- **Spec 005 Decisions**: Resend for email, HttpOnly cookies, 30-day sessions
- **Spec 006 Decisions**: Activity sampling, device limits
- **Spec 007 Decisions**: Reader pages, activity logging
- **RFC 2822**: Email format validation
- **ISO 8601**: Timestamp format (UTC, with Z suffix)
- **Netlify Blobs Docs**: https://docs.netlify.com/api/blobs/

---

**Next Steps**:
- P1.2: Implement Session Query Handler (< 100ms p95 latency)
- P1.3: Implement Verification Code Storage (atomic consume-once)
- P1.4: Implement Session Storage & Renewal (atomic read-modify-write)
- P1.5: Implement Cleanup Job (hourly, batch deletion)
