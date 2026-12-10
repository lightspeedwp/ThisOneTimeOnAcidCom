# Research: Technology Choices & Best Practices
**Spec 007: Book Distribution Pages**

---

## Email Platform Selection

### Chosen: Mailgun (via mailgun.js v9.3.0)

**Rationale:**
- Already integrated in project dependencies (`mailgun.js` v9.3.0)
- Flexible API for custom workflows (subscription creation, verification emails, segmentation)
- Reliable delivery with tracking capabilities
- Supports template-based emails with personalization
- Simple verification token workflow via custom domain

**Key Capabilities:**
- Create/update mailing list members via API
- Send transactional emails with custom metadata
- Track opens, clicks, bounces
- Support list segmentation (Newsletter, Waitlist, Read the Draft sources)
- Webhook support for bounce/complaint handling

**Integration Pattern:**
- Use Mailgun lists to group Newsletter vs. Waitlist vs. Read the Draft subscribers
- Each list has members with custom metadata tags (e.g., `source: "newsletter"`, `source: "read-the-draft"`)
- Verification emails sent via Mailgun transactional API with token in link
- Newsletter cadence managed via Mailgun campaign or manual list refresh

**Alternatives Considered:**
- **Brevo (SendinBlue)**: Requires separate OAuth setup; Mailgun already configured
- **ConvertKit**: Expensive for MVP; better for established creators
- **Revue/Newsletter-as-a-Service**: Limited programmatic control; Mailgun more flexible

---

## Session Management & Authentication

### Chosen: Token-Based Email Verification (Stateless)

**Rationale:**
- No user accounts or passwords required (aligns with spec requirement)
- Simple one-time verification links via email
- Stateless design reduces backend complexity for MVP
- 24-hour expiry via token TTL reduces security risk

**Implementation Strategy:**
- Verification token: `crypto.randomUUID()` or `crypto.randomBytes(32).toString('hex')`
- Stored temporarily in Netlify Blobs with TTL metadata
- Link format: `/ebook?token={token}` redirects to verify endpoint
- Upon verification: Create reader session with 30-day expiry
- Session token stored in localStorage for client-side auth checks

**Session Lifecycle:**
1. User enters email on `/read-the-draft` or `/newsletter`
2. Backend generates verification token + creates temporary record
3. Email sent with verification link (24-hour expiry)
4. User clicks link → token validated → session created (30-day expiry)
5. Session token stored in localStorage
6. Protected routes check localStorage token before rendering

**Security Considerations:**
- Verification tokens are single-use (marked as consumed after first use)
- Session tokens stored in localStorage only (no cookies initially for simplicity)
- HTTPS only for all authentication flows
- Verification link includes no sensitive data except the token itself
- Expired tokens result in friendly error page with retry option

**Alternatives Considered:**
- **OAuth/Social Login**: Overkill for MVP; email verification simpler
- **Database Session Store**: Netlify Blobs provides sufficient durability
- **JWTs**: Added complexity; token storage in Netlify simpler for initial launch
- **Cookies**: localStorage used first; cookies can be added for auto-login if needed

---

## Browser Storage Strategy

### Chosen: localStorage for Client-Side Data Persistence

**Rationale:**
- Bookmarks, reading progress, and theme preference are user-specific but not sensitive
- No cross-device sync required for MVP
- localStorage API widely supported, simple to use
- No backend storage cost or complexity for reading state
- Automatic persistence across browser sessions

**Data Stored in localStorage:**
1. **`toa_bookmarks`** - Array of bookmarked chapter IDs (JSON)
2. **`toa_reading_progress`** - Current chapter ID + last visit timestamp (JSON)
| 3. **`toa_theme`** - Theme preference: "light" | "dark" (string) |
4. **`toa_session_token`** - Reader session token for auth (string, optional)

**Storage Schema:**
```json
{
  "toa_bookmarks": [1, 3, 5, 7],
  "toa_reading_progress": {
```text
"chapter_id": 3,
```text
```text
"last_visit": "2026-12-01T14:30:00Z"
```text
  },
  "toa_theme": "dark",
  "toa_session_token": "{token}"
}
```text
**Persistence Guarantees:**
- Data persists indefinitely (until user clears browser data)
- Size limit ~5-10MB per domain (sufficient for unlimited bookmarks + progress)
- Fallback: If localStorage unavailable, use in-memory state (non-persistent)

**Alternatives Considered:**
- **IndexedDB**: Overkill for simple key-value data; localStorage sufficient
- **Backend Storage**: Unnecessary complexity; reader state is personal to device
- **Cookies**: localStorage cleaner for non-auth data
- **Service Worker Cache**: Not needed; localStorage + API endpoints sufficient

---

## Email Verification Workflow Design

### Verification Link Strategy

**Link Format:**
```text
https://thisonetimeroadmap.com/read-the-draft?verify={token}&source=read-the-draft
https://thisonetimeroadmap.com/newsletter?verify={token}&source=newsletter
```text
**Verification Process:**
1. User enters email → form submission to `/api/subscribe`
2. Backend generates token with TTL, stores in Netlify Blobs
3. Sends verification email with link
4. User clicks link → frontend loads page with query param
5. Frontend calls `/api/verify?token={token}`
6. Backend validates token, creates session, returns session token
7. Frontend stores session token, redirects to destination page

**Email Content Strategy:**
- Newsletter email: "Confirm your subscription to monthly writing updates"
- Read the Draft email: "Unlock free access to ThisOneTime on Acid - Confirm Email"
- Clear action button: "Confirm Subscription" / "Get Free Access"
- Fallback link text in case button doesn't render
- Explanation of what happens after confirmation

**Token Management:**
- Tokens expire after 24 hours (spec requirement)
- Tokens are single-use: marked consumed after first successful verification
- Multiple verification requests for same email generate new token (old token invalidated)
- Idempotent verification: clicking link multiple times returns same session (no errors)

---

## Shared Chapter Link Strategy

### Link Format & Redirect Behavior

**Shared Link Format:**
```text
https://thisonetimeroadmap.com/ebook?chapter=3&ref=share_email
https://thisonetimeroadmap.com/ebook?chapter=5&ref=share_social
```text
**Redirect Logic:**
1. Non-authenticated visitor clicks shared chapter link
2. Frontend checks localStorage for session token
3. If valid session exists: load chapter as normal
4. If no valid session: redirect to `/read-the-draft?ref={ref_source}`
5. After email verification: redirect back to `/ebook?chapter={chapter}`

**Referral Tracking:**
- `ref` parameter captures source: `share_email`, `share_social`, `share_copy`, etc.
- Stored in analytics event for attribution
- Used to measure organic growth from reader sharing
- Dashboard can track: "X% of signups came from shared links"

**Share Options on Reader:**
- Copy link (native share API)
- Share via email (pre-filled share text)
- Share to social media (via native share APIs if available)

---

## Theme Management

### Implementation: next-themes Library

**Rationale:**
- Already in dependencies (`next-themes` v0.4.6)
- Handles SSR + client-side theme switching seamlessly
- Automatic localStorage persistence
- Prevents flash of unstyled content (FOUC)
- Built-in support for system preference detection

**Theme Strategy:**
- Two themes: `light` and `dark`
- System preference as fallback (prefers-color-scheme media query)
- User preference persists in localStorage (via next-themes)
- Toggle button on reading interface (top-right of chapter)

**CSS Implementation:**
- Tailwind dark mode: `dark:` class prefix
- Design tokens in `src/styles/default-shadcn-theme.css`
- All text, backgrounds, and UI elements respond to theme
- Reading fonts remain high-contrast in both modes

**Accessibility:**
- Sufficient contrast ratios in both themes (WCAG AAA target)
- No rely on color alone to convey information
- Animation preference respected (prefers-reduced-motion)

---

## Reading Experience Best Practices

### Typography & Readability

**Font Selection (from project design system):**
- Headlines: Space Grotesk
- Body: Inter
- Code/Quotes: Monospace fallback
- Font sizing: Minimum 16px on mobile, 18px on desktop
- Line height: 1.6-1.8 for body text
- Line length: Max 65-75 characters per line (via max-width container)

**Chapter Layout:**
- 44px minimum touch targets for all buttons
- Clear visual hierarchy: chapter title, section breaks, pagination
- Responsive typography: Scales with viewport
- Whitespace: Generous margins on mobile, balanced on desktop

**Navigation Design:**
- Previous/Next buttons clearly labeled
- Current chapter number displayed
- Table of contents: Expandable on mobile, always visible on desktop
- Bookmark icon: Toggle state clearly visible

### Performance Targets

**Load Time Goals:**
- Chapter navigation: <2 seconds to load new chapter
- Theme toggle: Instant (<100ms)
- Bookmark save: Immediate in UI (optimistic update)

**Network Optimization:**
- Chapter content lazy-loaded on demand
- Full book content pre-fetched on session start
- Verification status checked on app load (1 async call)

---

## Form Validation & Error Handling

### Email Validation

**Client-Side:**
- HTML5 `type="email"` for browser validation
- Regex pattern for stricter validation: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Real-time feedback: "Invalid email format" message
- Submission blocked if invalid

**Server-Side:**
- Validate email format using Mailgun or Zod schema
- Check if already subscribed (prevent duplicates)
- Return specific error: "Email already subscribed" vs. "Invalid email"

**User-Friendly Error Messages:**
1. Invalid format: "Please enter a valid email address"
2. Already subscribed: "This email is already subscribed. Check your inbox for confirmation link."
3. Verification failed: "Link expired or invalid. Request a new verification email."
4. Network error: "Unable to process request. Please try again."

### Form Submission Flow

**Newsletter/Read the Draft Forms:**
1. User enters email + optional name
2. Submit button disabled while processing
3. Loading state shown (spinner or text)
4. On success: Redirect to `/newsletter/thank-you` or confirmation page
5. On error: Show error message, re-enable form, preserve input

---

## Analytics & Tracking Events

### Key Events to Track

**Newsletter Signup Flow:**
- Event: `newsletter_signup_started` (form loaded)
- Event: `newsletter_email_submitted` (email entered, form submitted)
- Event: `newsletter_verification_sent` (backend sends email)
- Event: `newsletter_verified` (token validated)
- Event: `newsletter_subscribed` (email marked active in Mailgun)

**Read the Draft Flow:**
- Event: `read_the_draft_landing_viewed` (page loaded)
- Event: `read_the_draft_email_submitted`
- Event: `read_the_draft_verification_sent`
- Event: `read_the_draft_verified` (token validated)
- Event: `ebook_access_granted` (session created)

**Reading Engagement:**
- Event: `chapter_viewed` (with chapter_id)
- Event: `chapter_bookmarked` (with chapter_id)
- Event: `chapter_shared` (with chapter_id, ref_source)
- Event: `theme_toggled` (with theme preference)
- Event: `session_expired` (reader must re-verify)

**Conversion Tracking:**
- Newsletter signup conversion rate: (verified emails / total emails submitted)
- Read the Draft conversion rate: (ebook access granted / emails submitted)
- Reader engagement: (chapters read / reader sessions)
- Share referral rate: (new signups from shared links / total shared link clicks)

---

## Data Validation Rules

### Subscriber Entity
- Email: Required, valid format, max 255 chars
- First Name: Optional, max 100 chars
- Source: Required enum, one of: `newsletter`, `waitlist`, `read-the-draft`
- Subscription Date: Required, ISO 8601 timestamp
- Verification Token: Required for pending subscriptions, 32+ char hex string
- Status: Required enum, one of: `pending`, `active`, `unsubscribed`

### Reader Session Entity
- Email: Required, valid format
- Session Token: Required, 32+ char hex string
- Created At: Required, ISO 8601 timestamp
- Expires At: Required, 30 days after created_at
- Verified At: Optional, timestamp of verification

### Bookmark Entity
- Email: Required, links to Reader Session
- Chapter ID: Required, positive integer
- Created At: Required, ISO 8601 timestamp
- No duplicates: (email, chapter_id) tuple is unique

### Reading Progress Entity
- Email: Required, links to Reader Session
- Current Chapter ID: Required, positive integer
- Last Visit: Required, ISO 8601 timestamp
- Singleton per reader: Only one record per email

---

## Scaling Considerations (Phase 2+)

### Newsletter Cadence
- Monthly or quarterly updates (not weekly)
- Manual trigger or scheduled job
- Mailgun campaign or custom API call
- Track open rates, click rates, unsubscribe rates

### Cross-Device Sync (Future)
- Backend account system (optional for Phase 2)
- Sync bookmarks and progress across devices via API
- Requires user authentication (email + password or social)

### Analytics Dashboard
- Conversion funnel: visitors → email submitted → verified → accessing ebook
- Reader engagement: average chapters read, return visitor rate, theme preference split
- Newsletter performance: delivery rate, open rate, click rate, conversion rate
- Shared link performance: clicks, referral conversions, top shared chapters

### Email List Growth
- Track subscriber growth over time
- Segment by source (Newsletter, Waitlist, Read the Draft)
- Monitor unsubscribe rate and engagement
- A/B test subject lines, sending times, content

---

## Security Best Practices

### Verification Token Security
- Generate using cryptographically secure random method
- Never log tokens in plaintext
- Tokens stored in Netlify Blobs (encrypted at rest)
- Tokens visible only in email link (never in response body)
- TTL enforced automatically (24 hours)

### Session Token Security
- Stored in localStorage (not accessible to server)
- Never sent in HTTP headers (stateless design)
- Treated as single-factor authentication (email verification only)
- No sensitive user data in token payload
- 30-day expiry forces re-verification for security

### Email Address Protection
- Validation on both client and server
- Duplicate check to prevent account enumeration (generic error message)
- Bounce handling: Remove addresses that bounce permanently
- Spam prevention: Monitor for suspicious patterns

### HTTPS & Transport Security
- All verification links must use HTTPS
- Email links should not contain sensitive query params beyond token
- API endpoints require HTTPS

---

## Accessibility Requirements

### Mobile Responsiveness
- Breakpoints: <768px (mobile), 768-1023px (tablet), ≥1024px (desktop)
- Touch targets: 44px minimum height/width
- Font sizing: Readable on all sizes (16px+ on mobile)
- No horizontal scrolling

### WCAG 2.2 AA Compliance
- Color contrast: 4.5:1 for text on background (normal text)
- Form labels associated with inputs
- Error messages linked to form fields
- Keyboard navigation: Tab through all form fields and buttons
- Focus indicators clearly visible
- Alternative text for any images

### Theme Accessibility
- Both light and dark themes meet contrast requirements
- No critical information conveyed by color alone
- Animation respectful of prefers-reduced-motion setting

---

## Related Documentation

- [Data Model](./data-model.md) - Entity definitions and relationships
- [Interface Contracts](./contracts/) - API and storage schemas
- [Quickstart](./quickstart.md) - Validation scenarios and test flows
- [Implementation Plan](./plan.md) - Phased execution strategy
- [Parent Spec 004](../004-book-website-make/spec.md) - Book distribution overview
