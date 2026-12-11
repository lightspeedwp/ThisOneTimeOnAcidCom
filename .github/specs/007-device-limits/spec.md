# Spec 007: Reader Device Limits

**Status:** 📋 Draft
**Linked Spec:** [Spec 006: Session Management](../006-session-management/spec.md)
**Locked Decision Reference:** [Q4: Concurrent Device Limit](../005-reader-recovery/decisions.md#q4-concurrent-device-limit)
**Target Timeline:** Q1 2027 (Phase 2 & 3)

---

## Overview

Enforce **maximum 5 concurrent devices per reader** to balance personal use (phone, tablet, laptop, work laptop, +1 buffer) against credential sharing abuse. When a reader attempts to access on a 6th device, the oldest active session is evicted with notification.

**Key Design Choice:** 5 devices (not 2 or unlimited) discourages casual sharing without frustrating power users who legitimately own multiple devices.

---

## Requirements

### Functional Requirements

**FR1: Device Identification**
- Assign unique device ID on first recovery (fingerprint: browser, OS, screen resolution)
- Track device alongside session (`device_id` in session record)
- Persist device ID in browser (cookie or localStorage) for consistent recognition

**FR2: Device Limit Enforcement**
- Count active sessions per reader (status = 'active', not expired)
- Reject recovery if reader already has 5 active sessions
- **Alternative approach:** Allow recovery, but evict oldest session automatically
  - Decision needed: reject vs. auto-evict (see Open Questions)

**FR3: Session Eviction on 6th Device**
- Identify oldest active session by `created_at` timestamp
- Invalidate that session (status = 'revoked')
- Send notification to evicted device: "You were signed out on another device"
- Allow reader to re-authenticate immediately

**FR4: Device Management UI**
- List all active devices (name, last access time, location if available)
- Show "This device" label on current device
- Provide "Sign out of this device" button per session
- Provide "Sign out of all other devices" button (bulk action)

**FR5: Device Naming**
- Auto-generate friendly names: "Chrome on macOS", "Safari on iPad"
- Allow reader to rename device: "My Work Laptop"
- Display custom name in device management UI

### Non-Functional Requirements

**NFR1: Performance**
- Device count check on recovery: < 5ms
- Device management UI load: < 500ms
- Eviction operation: atomic, no race conditions

**NFR2: Reliability**
- Device ID persists across browser sessions (cookie/localStorage)
- Eviction is durable (database transaction, not in-memory)
- Handle device loss gracefully (cookies cleared, re-identify as new device)

**NFR3: Security**
- Device ID cannot be spoofed (verify device fingerprint on each access)
- Revoked sessions are cryptographically invalidated
- Audit log: track device creation, access, eviction per reader

**NFR4: Scalability**
- Support 1M+ readers with average 3 devices each
- Device count query: O(1) with index on (reader_id, status)

---

## Success Criteria

- ✅ Readers cannot exceed 5 concurrent active sessions
- ✅ 6th device triggers automatic eviction of oldest session
- ✅ Evicted readers receive notification
- ✅ Device management UI shows all active devices with friendly names
- ✅ Readers can manually revoke individual sessions or all-but-current
- ✅ Device fingerprinting prevents spoofing (same device = same ID)
- ✅ All 1169 tests pass (existing + new device limit tests)
- ✅ Audit trail shows device lifecycle per reader

---

## Dependencies

**Depends On:**
- ✅ Spec 006: Session Management (session tracking, eviction mechanism)
- ✅ Spec 005: Reader Recovery (locked decision Q4)

**Blocks:**
- Spec 008: Reader Analytics (optional, device lifecycle events)
- Spec 009: Push Notifications (optional, eviction alerts)

---

## Assumptions

1. Device fingerprinting is stable (same device = consistent fingerprint)
2. Browser cookie/localStorage survives browser restarts
3. Reader accepts losing oldest session on 6th device access
4. Device management UI is discoverable in reader settings
5. Readers can distinguish their devices (e.g., "my work laptop" vs. "my phone")

---

## Open Questions

**Q1: Reject vs. Auto-Evict on 6th Device**
- **Option A (Reject):** Show error "You have too many devices signed in. Sign out on another device first."
  - **Pros:** Explicit, reader chooses what to evict
  - **Cons:** Friction, requires reader action
- **Option B (Auto-Evict):** Silently evict oldest, allow 6th device in
  - **Pros:** Seamless, no friction
  - **Cons:** Surprise eviction, reader might not notice
- **Decision Needed From:** UX / Ash

**Q2: Device Fingerprinting Strategy**
- **Option A:** Browser user-agent + screen resolution + timezone (simple)
- **Option B:** Canvas fingerprinting + WebGL (more robust, privacy concerns)
- **Option C:** Server-side session-based ID only (no client-side fingerprint)
- **Decision Needed From:** Privacy / Security / Ash

**Q3: Should we allow device rename, or use auto-generated names only?**
- **Pros of allow rename:** Personal, helps reader identify devices
- **Cons:** Adds complexity, requires UI
- **Decision Needed From:** UX / product priority

**Q4: How should we handle device loss?**
- **Scenario:** Reader clears cookies/localStorage, loses device ID
- **Option A:** Re-identify as new device (counts toward 5-device limit)
- **Option B:** Keep session active despite lost device ID
- **Option C:** Tie device ID to email+IP instead of cookie
- **Decision Needed From:** UX / security

---

## Technical Sketch

### Device Schema
```typescript
{
  device_id: string;              // UUID or hash of fingerprint
  reader_id: string;              // from session
  device_name: string;            // "Chrome on macOS" or "My Work Laptop"
  device_fingerprint: {
```text
browser: string;
```text
```text
os: string;
```text
```text
screen_resolution: string;
```text
```text
timezone: string;
```text
  };
  created_at: ISO8601;
  last_accessed: ISO8601;
| status: 'active' | 'revoked'; |
}
```text
### Session Schema Extension
```typescript
{
  // ... (from Spec 006)
  device_id: string;              // links to device record
  device_name: string;            // cached for display
}
```text
### Device Limit Check Logic
```python
recovery_flow(reader_id, device_fingerprint):
  device_id = get_or_create_device(reader_id, device_fingerprint)
  active_sessions = db.count(
```text
WHERE reader_id = reader_id
```text
```text
AND status = 'active'
```text
  )

  if (active_sessions >= 5):
```text
// Option B: Auto-evict oldest
```text
```text
oldest = db.query(
```text
      WHERE reader_id = reader_id
      AND status = 'active'
      ORDER BY created_at ASC
      LIMIT 1
```text
)
```text
```text
oldest.status = 'revoked'
```text
```text
send_notification(oldest.reader_id,
```text
      "You were signed out on another device")

  // Create new session for 6th device (or current device)
  session = create_session(reader_id, device_id)
  return session
```text
### Device Management UI
```text
My Devices
─────────────────────────────────────
✓ Chrome on macOS (This device)
  Last active: 2 hours ago
  [Rename] [Sign out]

  Safari on iPad
  Last active: 1 day ago
  [Rename] [Sign out]

  Firefox on Linux
  Last active: 3 days ago
  [Rename] [Sign out]

  Chrome on Windows
  Last active: 5 days ago
  [Rename] [Sign out]

  Safari on iPhone
  Last active: 1 week ago
  [Rename] [Sign out]

[Sign out of all other devices]
```text
---

## Delivery Phases

### Phase 1: Foundation (Week 1-2, concurrent with Spec 006 Phase 1)
- [ ] Device fingerprinting logic
- [ ] Device schema & database
- [ ] Device tracking on session creation

### Phase 2: Enforcement (Week 3-4, concurrent with Spec 006 Phase 2)
- [ ] Device limit check on recovery
- [ ] Session eviction logic (oldest device)
- [ ] Eviction notification
- [ ] Audit logging

### Phase 3: UI & Polish (Week 5+)
- [ ] Device management UI (settings page)
- [ ] Device rename flow
- [ ] Bulk "sign out all others" action
- [ ] Tests & edge case handling

---

## Related Documents

- [Spec 005: Reader Recovery](../005-reader-recovery/spec.md)
- [Spec 005 Locked Decisions](../005-reader-recovery/decisions.md)
- [Spec 006: Session Management](../006-session-management/spec.md)

---

_Draft specification for Spec 007. Awaiting Ash's approval of Spec 005 decisions before detailed planning._
