# Book Distribution Library Services

Shared utilities for Spec 007: Book Distribution Pages feature.

## Service Layer (Phase 2 - T005–T011)

Core infrastructure that all Phase 3+ endpoints depend on:

### T005: Token Generation
**File**: `token-generator.ts`
- Generate cryptographically secure 32+ character hex tokens
- Used for email verification (24-hour expiry) and session tokens (30-day expiry)
- Returns format: `{token: string, expiresAt: Date}`

### T006: Netlify Blobs Storage Adapter
**File**: `blobs-store.ts`
- Abstraction over `@netlify/blobs` for session and token persistence
- Supports TTL (time-to-live) for automatic expiry:
  - `24h` - Verification tokens (FR-006)
  - `30d` - Reader sessions (A-011)
- Methods: `get(key)`, `set(key, value, ttl)`, `delete(key)`

### T007: Mailgun Client Initialization
**File**: `mailgun-client.ts`
- Initialize Mailgun SDK with credentials
- Manage mailing list creation for segments:
  - `newsletter` - Newsletter subscribers
  - `waitlist` - Read the Draft waitlist
  - `read-the-draft` - Draft access subscribers
- Methods: `sendEmail()`, `createMember()`, `addToList()`

### T008: Email Template Builder
**File**: `email-templates.ts`
- Generate HTML email bodies for verification emails
- Template types: `VerificationEmail` (24-hour link)
- Methods: `buildVerificationEmail(email, verificationLink, expiresAt)`

### T009: localStorage Utilities
**File**: (client-side) `src/lib/storage.ts`
- Helpers for browser storage of non-sensitive data
- Keys: `toa_bookmarks`, `toa_reading_progress`, `toa_theme`, `toa_session_token`
- Methods: `getBookmarks()`, `setBookmarks()`, `getSessionToken()`, etc.

### T010: Session Validation Hook
**File**: (client-side) `src/hooks/useSessionAuth.ts`
- React hook for checking session validity
- Validates token in localStorage
- Checks 30-day expiry against `expiresAt` timestamp
- Returns: `{isAuthenticated, sessionToken, expiresAt, logout()}`

### T011: API Response Handler
**File**: `response-handler.ts`
- Standardized error/success response formatting
- Used by all API endpoints in `netlify/functions/api/`
- Returns consistent structure for client consumption

## Directory Structure

```text
netlify/functions/lib/
├── token-generator.ts           (T005)
├── blobs-store.ts               (T006)
├── mailgun-client.ts            (T007)
├── email-templates.ts           (T008)
├── response-handler.ts          (T011)
└── models/                      (T012+)
    ├── subscriber.ts            (T012 - Phase 3)
    └── reader-session.ts        (T018 - Phase 4)

src/lib/
├── storage.ts                   (T009)
└── token-generator.ts           (T005 client variant)

src/hooks/
└── useSessionAuth.ts            (T010)
```

## Existing Infrastructure

These utilities complement existing services:

**Already available** (`netlify/lib/reader-access/`):
- `session.ts` - Session entity
- `session-service.ts` - Session management
- `store.ts` - Blobs storage (we extend this)
- `mailer.ts` - Existing email infrastructure
- `crypto.ts` - Cryptographic utilities

**Will integrate with**:
- Mailgun SDK (mailgun.js v9.3.0)
- @netlify/blobs (v11.1.6)
- Existing error handling patterns

## Testing

Phase 2 creates unit tests for each utility:
- Token generation: Verify length, format, randomness
- Blobs storage: Mock operations, TTL verification
- Mailgun client: Mock API calls, member creation
- Email templates: HTML output validation
- Storage helpers: localStorage mock operations

E2E tests in Phase 3+ validate complete flows.
