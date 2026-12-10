# Data Model: Book Distribution Pages
**Spec 007: Book Distribution Pages**

---

## Overview

The data model consists of four primary entities:

1. **Subscriber** - Email subscription records for newsletter
2. **Reader Session** - Authenticated reading sessions with 30-day expiry
3. **Bookmark** - Chapter bookmarks saved by readers (localStorage-persisted)
4. **Reading Progress** - Current chapter position and last visit timestamp (localStorage-persisted)

This design separates:
- **Server-side data** (Subscriber, temporary verification tokens in Netlify Blobs)
- **Client-side data** (Bookmark, Reading Progress stored in localStorage)
- **Session data** (Reader Session created via email verification, stored in localStorage)

---

## Entity: Subscriber

Represents an email subscription to the newsletter or read-the-draft list.

### Fields

| Field | Type | Required | Max Length | Notes |

|-------|------|----------|-----------|-------|
| `id` | UUID | Yes | - | Auto-generated primary key |

| `email` | String | Yes | 255 | Unique per source (see constraints) |
| `first_name` | String | No | 100 | Optional display name |

| `source` | Enum | Yes | - | One of: `newsletter`, `waitlist`, `read-the-draft` |
| `status` | Enum | Yes | - | One of: `pending`, `active`, `unsubscribed` |

| `verification_token` | String | No | 64 | 32+ character hex string, only for pending status |
| `verification_token_expires_at` | Timestamp | No | - | 24 hours from creation |

| `subscribed_at` | Timestamp | Yes | - | ISO 8601 format, UTC |
| `verified_at` | Timestamp | No | - | Timestamp when status changed to `active` |

| `unsubscribed_at` | Timestamp | No | - | Timestamp when status changed to `unsubscribed` |
| `mailgun_member_id` | String | No | 128 | Reference to Mailgun mailing list member |

| `metadata` | Object | No | - | Additional tags (e.g., `{"signup_page": "/newsletter"}`) |

### Constraints

```sql
-- Email + source combination must be unique
UNIQUE(email, source);

-- Verification token must be present if status = 'pending'
CHECK((status = 'pending' AND verification_token IS NOT NULL)
   OR (status != 'pending' AND verification_token IS NULL));

-- Email must be valid format
CHECK(email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$');

-- Only valid statuses
CHECK(status IN ('pending', 'active', 'unsubscribed'));

-- Only valid sources
CHECK(source IN ('newsletter', 'waitlist', 'read-the-draft'));

-- Subscribed_at must be before verified_at
CHECK(subscribed_at < verified_at OR verified_at IS NULL);
```text
### Lifecycle State Diagram

```text
START
  ↓
pending (verification_token not null) ← User submits email
  ↓
active (verified_at timestamp set) ← User clicks verification link
  ↓
unsubscribed (unsubscribed_at timestamp set) ← User clicks unsubscribe link
  ↓
END
```text
### Storage Location

**Primary Storage:** Netlify Blobs or backend database
**Backup Sync:** Mailgun mailing list member database
**Duplication Allowed:** No - email+source is globally unique

### Example Records

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "email": "alice@example.com",
  "first_name": "Alice",
  "source": "newsletter",
  "status": "active",
  "verification_token": null,
  "subscribed_at": "2026-12-01T10:30:00Z",
  "verified_at": "2026-12-01T10:35:15Z",
  "unsubscribed_at": null,
  "mailgun_member_id": "alice@example.com",
  "metadata": { "signup_page": "/newsletter", "referrer": "direct" }
}
```text
---

## Entity: Reader Session

Represents an authenticated reading session created via email verification.

### Fields

| Field | Type | Required | Max Length | Notes |

|-------|------|----------|-----------|-------|
| `id` | UUID | Yes | - | Auto-generated primary key |

| `email` | String | Yes | 255 | Email address of verified reader |
| `session_token` | String | Yes | 64 | Cryptographically secure hex string (32+ chars) |

| `created_at` | Timestamp | Yes | - | ISO 8601 format, UTC |
| `expires_at` | Timestamp | Yes | - | 30 days after created_at |

| `verified_at` | Timestamp | Yes | - | Timestamp when email verification completed |
| `last_activity_at` | Timestamp | No | - | Last page view or interaction timestamp |

| `source` | Enum | No | - | One of: `read-the-draft`, `newsletter` (indicates signup source) |
| `browser_fingerprint` | String | No | 128 | Optional: Hash of User-Agent, etc. for security |

### Constraints

```sql
-- Session token must be unique
UNIQUE(session_token);

-- Email is required
CHECK(email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$');

-- expires_at must be after created_at
CHECK(expires_at > created_at);

-- expires_at must be exactly 30 days after created_at
CHECK(expires_at = created_at + INTERVAL '30 days');

-- verified_at must be between created_at and now
CHECK(verified_at >= created_at AND verified_at <= NOW());
```text
### Lifecycle

```text
START
  ↓
User clicks email verification link
  ↓
Backend validates token, creates session (token_created_at)
  ↓
Session stored in Netlify Blobs with expires_at = created_at + 30 days
  ↓
Frontend receives session_token, stores in localStorage
  ↓
Reader authenticates for 30 days using session_token
  ↓
Session expires OR user clears localStorage
  ↓
Reader must re-verify email to access ebook
  ↓
END
```text
### Storage Location

**Primary Storage:** Netlify Blobs (with TTL metadata)
**Client-Side Representation:** localStorage (key: `toa_session_token`)
**Duplication Allowed:** Yes - multiple active sessions per email (device-specific)

### Example Record

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440002",
  "email": "bob@example.com",
  "session_token": "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6",
  "created_at": "2026-12-01T14:00:00Z",
  "expires_at": "2027-01-01T14:00:00Z",
  "verified_at": "2026-12-01T14:00:00Z",
  "last_activity_at": "2026-12-01T14:15:30Z",
  "source": "read-the-draft",
  "browser_fingerprint": "abc123def456"
}
```text
### Authentication Flow

1. Reader enters email on `/read-the-draft` or `/newsletter`
2. Backend generates verification token + creates temporary record (expires 24h)
3. Email sent with `/ebook?verify={token}` link
4. Reader clicks link
5. Frontend loads `/ebook`, extracts `verify` param from URL
6. Frontend calls `/api/verify?token={token}`
7. Backend:
   - Validates token exists and hasn't expired
   - Marks token as consumed (or deletes temporary record)
   - Generates new session_token
   - Creates Reader Session with 30-day expiry
   - Returns session_token to frontend
8. Frontend stores session_token in localStorage
9. Frontend redirects to `/ebook` (authenticated)
10. Protected routes check localStorage for valid session_token before rendering

---

## Entity: Bookmark

Represents a chapter saved by reader for later reading.

### Fields

| Field | Type | Required | Max Length | Notes |

|-------|------|----------|-----------|-------|
| `email` | String | Yes | 255 | Email of reader (from session) |

| `chapter_id` | Integer | Yes | - | Reference to chapter number (1-N) |
| `created_at` | Timestamp | Yes | - | ISO 8601 format, UTC |

| `title` | String | No | 255 | Optional: Chapter title for reference |

### Constraints

```sql
-- Composite primary key (email, chapter_id)
PRIMARY KEY(email, chapter_id);

-- Email must be valid
CHECK(email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$');

-- Chapter ID must be positive
CHECK(chapter_id > 0);

-- No duplicate bookmarks per reader
UNIQUE(email, chapter_id);
```text
### Storage Location

**Primary Storage:** localStorage (not persisted to server)
**Format:** JSON array stored in `toa_bookmarks` key
**Duplication Allowed:** No - only one bookmark per (email, chapter_id) pair

### Example localStorage Content

```json
{
  "toa_bookmarks": [
```text
{ "chapter_id": 1, "title": "Introduction", "created_at": "2026-12-01T14:00:00Z" },
```text
```text
{ "chapter_id": 3, "title": "Act One", "created_at": "2026-12-01T14:15:00Z" },
```text
```text
{ "chapter_id": 5, "title": "Act Two", "created_at": "2026-12-01T14:30:00Z" }
```text
  ]
}
```text
### Client-Side Operations

**Add Bookmark:**
```javascript
// Read current bookmarks
| const bookmarks = JSON.parse(localStorage.getItem('toa_bookmarks') || '[]'); |

// Add new bookmark if not already present
if (!bookmarks.find(b => b.chapter_id === 3)) {
  bookmarks.push({
```text
chapter_id: 3,
```text
```text
title: "Act One",
```text
```text
created_at: new Date().toISOString()
```text
  });
  localStorage.setItem('toa_bookmarks', JSON.stringify(bookmarks));
}
```text
**Remove Bookmark:**
```javascript
| const bookmarks = JSON.parse(localStorage.getItem('toa_bookmarks') || '[]'); |
const updated = bookmarks.filter(b => b.chapter_id !== 3);
localStorage.setItem('toa_bookmarks', JSON.stringify(updated));
```text
**List Bookmarks:**
```javascript
| const bookmarks = JSON.parse(localStorage.getItem('toa_bookmarks') || '[]'); |
console.log(bookmarks); // Array of bookmarked chapters
```text
### Limitations

- Stored only on current device (no cross-device sync for MVP)
- Unlimited bookmarks per reader (no size enforcement, but localStorage ~5MB limit)
- Bookmarks deleted when browser local storage is cleared
- Not synced to server (reader-only state)

---

## Entity: Reading Progress

Represents the current chapter and last visit timestamp for a reader.

### Fields

| Field | Type | Required | Max Length | Notes |

|-------|------|----------|-----------|-------|
| `email` | String | Yes | 255 | Email of reader (from session) |

| `current_chapter_id` | Integer | Yes | - | Chapter being read (1-N) |
| `last_visit_at` | Timestamp | Yes | - | ISO 8601 format, UTC |

| `scroll_position` | Integer | No | - | Optional: Scroll position in pixels (future feature) |

### Constraints

```sql
-- Only one progress record per email (singleton)
UNIQUE(email);

-- Email must be valid
CHECK(email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$');

-- Chapter ID must be positive
CHECK(current_chapter_id > 0);

-- Last visit must be in past
CHECK(last_visit_at <= NOW());
```text
### Storage Location

**Primary Storage:** localStorage (not persisted to server)
**Format:** JSON object stored in `toa_reading_progress` key
**Duplication Allowed:** No - exactly one record per reader

### Example localStorage Content

```json
{
  "toa_reading_progress": {
```text
"email": "bob@example.com",
```text
```text
"current_chapter_id": 5,
```text
```text
"last_visit_at": "2026-12-01T14:30:00Z",
```text
```text
"scroll_position": 450
```text
  }
}
```text
### Client-Side Operations

**Initialize Progress (on first visit):**
```javascript
| let progress = JSON.parse(localStorage.getItem('toa_reading_progress') || '{}'); |
if (!progress.current_chapter_id) {
  progress.current_chapter_id = 1;  // Start at Chapter 1
  progress.last_visit_at = new Date().toISOString();
  localStorage.setItem('toa_reading_progress', JSON.stringify(progress));
}
```text
**Update Progress (on chapter change):**
```javascript
| let progress = JSON.parse(localStorage.getItem('toa_reading_progress') || '{}'); |
progress.current_chapter_id = 3;  // User navigates to Chapter 3
progress.last_visit_at = new Date().toISOString();
localStorage.setItem('toa_reading_progress', JSON.stringify(progress));
```text
**Retrieve Last Position (on page load):**
```javascript
| const progress = JSON.parse(localStorage.getItem('toa_reading_progress') || '{}'); |
| const chapterToLoad = progress.current_chapter_id || 1; |
// Load that chapter
```text
### Lifecycle

1. Reader verifies email → Reader Session created
2. Reader navigates to `/ebook`
3. App checks localStorage for Reading Progress
4. If exists: Load saved chapter
5. If new reader: Load Chapter 1
6. As reader navigates: Update current_chapter_id + last_visit_at
7. Reader returns later: Same chapter loaded automatically
8. Progress persists until localStorage cleared

---

## Verification Token (Temporary Record)

Represents a temporary verification token for email confirmation (24-hour TTL).

### Purpose

Bridge between email submission and reader session creation. Tokens are:
- Generated on form submission
- Sent via email link
- Validated and consumed on click
- Auto-expired after 24 hours

### Fields

| Field | Type | Required | Max Length | Notes |

|-------|------|----------|-----------|-------|
| `token` | String | Yes | 64 | Cryptographically secure hex string (32+ chars) |

| `email` | String | Yes | 255 | Email being verified |
| `source` | Enum | Yes | - | One of: `newsletter`, `read-the-draft` |

| `created_at` | Timestamp | Yes | - | ISO 8601 format, UTC |
| `expires_at` | Timestamp | Yes | - | 24 hours after created_at |

| `consumed` | Boolean | Yes | - | Tracks if token already used |
| `consumed_at` | Timestamp | No | - | Timestamp when token was verified |

### Storage Location

**Primary Storage:** Netlify Blobs
**TTL:** 24 hours (auto-delete)
**Duplication Allowed:** No - only one active token per (email, source) pair

### Lifecycle

```text
START
  ↓
User submits email on form
  ↓
Backend generates token, stores with 24h TTL
  ↓
Email sent with verification link
  ↓
User clicks link (within 24 hours)
  ↓
Token validated, marked as consumed
  ↓
Reader Session created, temporary record deleted
  ↓
END
```text
### Example Record

```json
{
  "token": "f1e2d3c4b5a6f1e2d3c4b5a6f1e2d3c4b5a6f1e2d3c4b5a6f1e2d3c4b5a6",
  "email": "charlie@example.com",
  "source": "read-the-draft",
  "created_at": "2026-12-01T12:00:00Z",
  "expires_at": "2026-12-02T12:00:00Z",
  "consumed": true,
  "consumed_at": "2026-12-01T12:05:30Z"
}
```text
---

## Data Relationships

### Entity Relationship Diagram

```text
Subscriber
  ├── email → Reader Session.email (1:many)
  │   └── One subscriber may create multiple sessions (different devices)
  │
  └── verification_token → Verification Token.token (1:1 temporary)
      └── Exists only while status = 'pending'


Reader Session
  ├── email → Bookmark.email (1:many)
  │   └── One reader may bookmark many chapters
  │
  ├── email → Reading Progress.email (1:1)
  │   └── One reader has exactly one progress record
  │
  └── session_token (client-side, stored in localStorage)
      └── Validates reader on each page view


Bookmark
  └── Unique by (email, chapter_id)
      └── No duplicates per reader


Reading Progress
  └── Unique by (email)
      └── Singleton per reader
```text
### Cross-Entity Operations

**Scenario: Reader navigates from newsletter signup to ebook access**

1. User submits email on `/newsletter`
2. Backend creates Subscriber record (status: pending)
3. Backend creates Verification Token record
4. Email sent with verification link
5. User clicks link
6. Backend validates Verification Token
7. Backend updates Subscriber.status → "active"
8. Backend creates Reader Session record
9. Frontend stores session_token in localStorage
10. Reader navigates to `/ebook`, app loads using Reader Session + Reading Progress
11. Reader bookmarks chapters (Bookmark records in localStorage)

**Scenario: User with expired session returns**

1. User visits `/ebook` with expired session_token in localStorage
2. Frontend checks localStorage, finds token is old
3. Frontend redirects to `/read-the-draft?expired=true`
4. User enters email again, re-verification process starts
5. Same Subscriber record (already active) triggers immediate verification email
6. New Reader Session created on click
7. Full ebook access restored

---

## Validation Rules Summary

| Entity | Field | Validation | Error Message |

|--------|-------|-----------|----------------|
| Subscriber | email | Valid format + max 255 chars | "Please enter a valid email address" |

| Subscriber | email + source | Globally unique | "Email already subscribed to this list" |
| Subscriber | status | Enum: pending\|active\|unsubscribed | "Invalid status" |

| Subscriber | verification_token | Required if status=pending | "Verification token required" |
| Reader Session | email | Valid format | "Invalid email format" |

| Reader Session | session_token | 32+ char hex string, unique | "Invalid session token" |
| Reader Session | expires_at | Exactly 30 days after created_at | "Session TTL misconfigured" |

| Bookmark | chapter_id | Positive integer | "Invalid chapter ID" |
| Bookmark | (email, chapter_id) | Composite unique | "Chapter already bookmarked" |

| Reading Progress | current_chapter_id | Positive integer | "Invalid chapter ID" |
| Reading Progress | email | Unique per reader | "Multiple progress records found" |

| Verification Token | token | 32+ char hex string, unique | "Invalid verification token" |
| Verification Token | expires_at | 24 hours after created_at | "Token expired" |

| Verification Token | consumed | Boolean flag | "Token already used" |

---

## Related Documentation

- [Research & Best Practices](./research.md) - Technology choices and rationale
- [Interface Contracts](./contracts/) - API request/response schemas
- [Quickstart](./quickstart.md) - Testing and validation flows
- [Implementation Plan](./plan.md) - Phased execution
