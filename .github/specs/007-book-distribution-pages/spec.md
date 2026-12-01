# Feature Specification: Book Distribution Pages

**Feature Branch**: `007-book-distribution-pages`

**Created**: 2026-12-01

**Status**: Draft

**Relates To**: Spec 004 (Book Website Make) - Implementation of core distribution pages

**Input**: Extend Spec 004 with Newsletter, Read the Draft landing, and Ebook reader pages to support email-driven book distribution strategy with email verification gating.

---

## Clarifications

### Session 2026-12-01

- Q: How long should email verification links remain valid? → A: 24 hours
- Q: How long should reader sessions persist after verification? → A: 30 days
- Q: Should there be a limit on bookmarks readers can save? → A: Unlimited (no limit)

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visitor Signs Up for Writing Updates via Newsletter (Priority: P1)

A visitor discovers the newsletter page, learns about the monthly/quarterly writing updates and book progress, and signs up to receive them. This is the primary way to build an email list for future book announcements and writing content.

**Why this priority**: Core email list building mechanism. Foundational for author's direct communication channel with readers. MVP cannot launch without this.

**Independent Test**: Can be fully tested by visiting `/newsletter`, entering email, verifying form submission works, and confirming verification email is sent.

**Acceptance Scenarios**:

1. **Given** visitor is on `/newsletter`, **When** they enter a valid email and click "Subscribe to Updates", **Then** form submits successfully and they are redirected to `/newsletter/thank-you`

2. **Given** email was submitted on `/newsletter`, **When** verification email arrives, **Then** email contains verification link and clear confirmation instructions

3. **Given** invalid email format is entered, **When** form is submitted, **Then** validation error displays and email platform subscription is not created

---

### User Story 2 - Reader Accesses Book Chapters After Email Verification (Priority: P1)

A visitor lands on `/read-the-draft`, sees the book preview and Chapter 1 teaser, signs up with email, clicks the verification link in their email, and gains access to the full ebook reader at `/ebook` where they can read all chapters.

**Why this priority**: Core value proposition. Direct path from marketing landing page to reader activation. Without this, the book preview captures no readers.

**Independent Test**: Can be fully tested by going through complete flow: `/read-the-draft` → email signup → verification email → `/ebook` access, confirming all chapters are readable.

**Acceptance Scenarios**:

1. **Given** visitor is on `/read-the-draft`, **When** they enter email and click "Get Free Access", **Then** verification email is sent and they see confirmation page

2. **Given** verification email is received, **When** reader clicks email link, **Then** session is authenticated and they land on `/ebook` Chapter 1

3. **Given** reader is authenticated at `/ebook`, **When** they view the table of contents, **Then** all chapters are visible and clickable

4. **Given** reader is unauthenticated, **When** they try to access `/ebook` directly, **Then** they are redirected to `/read-the-draft` landing page

---

### User Story 3 - Reader Navigates Chapters and Saves Progress (Priority: P2)

An authenticated reader navigates through chapters using Previous/Next buttons, bookmarks chapters of interest, toggles between light and dark reading modes, and their progress is preserved when they return.

**Why this priority**: Core reading experience. Directly impacts whether readers finish the book and return for future updates. Important but not blocking initial launch.

**Independent Test**: Can be tested by logging in, navigating chapters, bookmarking, changing theme, refreshing page, and confirming state persists.

**Acceptance Scenarios**:

1. **Given** reader is on Chapter 3, **When** they click "Next Chapter", **Then** they navigate to Chapter 4 and position resets to top

2. **Given** reader is viewing Chapter 2, **When** they click "Bookmark", **Then** chapter is saved to bookmarks list (stored in localStorage)

3. **Given** reader is reading in light mode, **When** they toggle theme, **Then** dark mode applies and preference persists on page reload

4. **Given** reader previously read Chapter 5, **When** they return to `/ebook`, **Then** they land on Chapter 5 (last-read position restored)

---

### User Story 4 - Reader Shares Chapter with Friend (Priority: P3)

A reader can share a chapter link (e.g., Chapter 3 via email or social). When a non-verified visitor clicks the shared link, they land on `/read-the-draft` landing page and see call-to-action to sign up for access.

**Why this priority**: Organic growth mechanism. Useful but not blocking initial MVP. Shared links drive traffic through proper conversion funnel (landing page → email signup → access).

**Independent Test**: Can be tested by sharing a chapter link, clicking it in incognito window, confirming redirect to landing page and CTA visibility.

**Acceptance Scenarios**:

1. **Given** reader is reading Chapter 3, **When** they click "Share", **Then** share options appear (email, copy link, social)

2. **Given** non-verified visitor clicks shared chapter link, **When** link loads, **Then** they are redirected to `/read-the-draft` with optional referral tracking

3. **Given** visitor lands on `/read-the-draft` from shared link, **When** they sign up and verify, **Then** they can access all chapters (not just the shared one)

---

### User Story 5 - Subscriber Confirms Email Subscription to Newsletter (Priority: P2)

After signing up on `/newsletter`, subscriber receives verification email, clicks confirmation link, and their subscription is activated. They see thank-you page explaining what comes next.

**Why this priority**: Completes newsletter signup flow. Confirms email validity and engagement. Important for email deliverability and list quality.

**Independent Test**: Can be tested by signing up, verifying email link, confirming subscriber status updates in email platform.

**Acceptance Scenarios**:

1. **Given** subscriber submitted email on `/newsletter`, **When** they click verification link in email, **Then** subscription is activated in email platform

2. **Given** subscriber is on `/newsletter/thank-you`, **When** page loads, **Then** clear confirmation message and next-step instructions are visible

3. **Given** subscriber already exists in email platform, **When** they try to sign up again, **Then** error message indicates email is already subscribed

---

### Edge Cases

- What happens when subscriber clicks verification link multiple times? (Should be idempotent - no errors, just confirmation)
- How does system handle verification link expiry? (Links expire after 24 hours; users must request new link if missed)
- What happens when reader bookmarks many chapters? (No limit enforced; localStorage should handle unlimited bookmarks gracefully)
- How are shared chapter links formatted to prevent direct ebook access bypass? (Shared links redirect to landing page, not direct chapter access)
- What if email platform subscription fails during signup? (Should show user-friendly error and retry capability)

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Newsletter form (`/newsletter`) MUST accept email and optional first name, validate email format, and submit to email platform
- **FR-002**: Email platform MUST segment Newsletter subscribers separately from Waitlist subscribers
- **FR-003**: Newsletter subscribers MUST receive verification email with link to activate subscription
- **FR-004**: Read the Draft landing page (`/read-the-draft`) MUST display book cover, pitch, and first chapter teaser (500-1000 words)
- **FR-005**: Read the Draft form MUST accept email, validate format, and send verification email with `/ebook` access link
- **FR-006**: Email verification link MUST create authenticated session allowing access to `/ebook`
- **FR-007**: Ebook reader (`/ebook`) MUST require email verification; unauthenticated access redirects to `/read-the-draft`
- **FR-008**: Ebook reader MUST display table of contents, current chapter with readable typography, and chapter navigation (Previous/Next)
- **FR-009**: Reader MUST be able to bookmark chapters; bookmarks stored in localStorage with persistence across sessions
- **FR-010**: Reader MUST be able to toggle between light and dark themes; preference persisted in localStorage
- **FR-011**: Reader progress (current chapter position) MUST be saved and restored on return visit
- **FR-012**: Chapter sharing links MUST redirect non-verified visitors to `/read-the-draft` landing page
- **FR-013**: Shared chapter links MUST include optional referral tracking parameter for analytics
- **FR-014**: Newsletter thank-you page (`/newsletter/thank-you`) MUST display confirmation message, next steps, and optional secondary CTAs
- **FR-015**: All forms MUST include clear error handling with user-friendly messages
- **FR-016**: All pages MUST be responsive on desktop (≥1024px), tablet (768-1023px), and mobile (<768px)
- **FR-017**: Touch targets on all interactive elements MUST meet 44px minimum height/width standard

### Key Entities *(feature involves data)*

- **Subscriber**: Email subscriber with status (pending verification, active, unsubscribed). Attributes: email, first_name (optional), source (Newsletter vs. Waitlist vs. Read the Draft), subscription_date, verification_token (expires after 24 hours)
- **Reader Session**: Authenticated reader session. Attributes: email, verification_token, session_created_at, session_expires_at (expires after 30 days of creation)
- **Bookmark**: Saved chapter marker per reader. Attributes: email, chapter_id, created_at (stored in localStorage, unlimited bookmarks per reader)
- **Reading Progress**: Track current chapter position. Attributes: email, current_chapter_id, last_visit_timestamp (stored in localStorage)

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Newsletter form completes without errors (100% form submission success rate for valid emails)
- **SC-002**: Email verification emails are delivered within 1 minute of signup
- **SC-003**: Readers can navigate chapters and load Chapter 1 to Chapter N in under 2 seconds per page
- **SC-004**: Theme toggle and bookmarks persist correctly across browser sessions (100% state retention)
- **SC-005**: Mobile reading experience displays correctly at <768px (no horizontal scrolling, readable text, 44px+ buttons)
- **SC-006**: 90% of visitors who click verification email link successfully access `/ebook`
- **SC-007**: Newsletter signup conversion rate is measurable (tracked via analytics)
- **SC-008**: Read the Draft landing page conversion rate (email signup from visitors) is measurable and can be A/B tested
- **SC-009**: Shared chapter links drive traffic back to `/read-the-draft` landing page with trackable referral source
- **SC-010**: Reader engagement tracked (chapter reads, theme preference, bookmark usage, return visits)

---

## Assumptions

- Newsletter and Waitlist subscribers are on the same email platform list with segmentation (not separate lists)
- Email verification links expire after 24 hours (users must request new link if missed)
- Email verification is single opt-in (not double opt-in) for Read the Draft; email platform handles double opt-in for Newsletter
- Bookmarks and reading progress stored only on current device in localStorage (no cross-device sync for MVP)
- Readers can bookmark unlimited chapters without enforcement of maximum limits
- Shared chapter links can be public (do not require email verification to load landing page)
- Book content (all chapters) exists and is available to load at `/ebook`
- Email platform API is accessible and authenticated for subscription creation
- No login/password required - email verification only (session-based, no user accounts)
- Light/Dark theme toggle applies to entire page (all text, backgrounds, UI elements)
- Reading session persists for 30 days after verification; users must re-verify after session expires
- Newsletter cadence is monthly or quarterly (not weekly) based on author's time constraints

---

## Technical Architecture (Informational - for context only)

### Pages to Build

1. **`/newsletter`** - Newsletter signup landing page
2. **`/newsletter/thank-you`** - Newsletter confirmation page  
3. **`/read-the-draft`** - Book preview and email capture landing page
4. **`/read-the-draft/thank-you`** - Read the Draft confirmation page (optional)
5. **`/ebook`** - Authenticated ebook reader with chapter navigation

### Integration Points

- Email platform API (subscription creation, verification email sending, segmentation)
- Session/authentication system (email verification token creation and validation)
- Browser storage API (localStorage for bookmarks, theme, progress)
- Analytics tracking (form submissions, conversions, page views, chapter reads, theme usage)

### Design System

- Typography: Space Grotesk (headlines), Inter (body)
- Color palette: Use 9-color palette from site design system
- Responsive breakpoints: Mobile <768px, Tablet 768-1023px, Desktop ≥1024px
- Touch targets: 44px minimum
- Light/Dark theme support throughout

---

## Next Steps

1. Create Figma design mockups for all five pages
2. Set up email platform integration (subscription, verification emails)
3. Build authentication/session system for email verification
4. Implement Newsletter pages (`/newsletter`, `/newsletter/thank-you`)
5. Implement Read the Draft pages (`/read-the-draft`, `/ebook`)
6. Test email verification flow end-to-end
7. Test responsive design on all breakpoints
8. Set up analytics tracking for all conversion events
9. Test bookmark and progress persistence in localStorage
10. Launch and monitor signup conversion rates and email engagement

---

## Related Specifications & Documentation

- **Spec 004**: Book Website Make (parent specification for book distribution)
- **Vision Document**: PAGE_VISION_NEWSLETTER_READTHEDRAFT.md (approved by Ash)
- **Page Specs**:
  - NEWSLETTER_PAGE_SPEC.md
  - NEWSLETTER_THANKYOU_PAGE_SPEC.md
  - READ_THE_DRAFT_LANDING_PAGE_SPEC.md
  - EBOOK_READER_PAGE_SPEC.md
