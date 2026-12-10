# Implementation Guide: Book Distribution Pages (Spec 007)

**Last Updated**: 2026-12-02
**Status**: Complete
**Phase**: 7-8 (Sharing & Polish)

---

## Overview

This guide documents the implementation of Spec 007: Book Distribution Pages, a complete email-driven book distribution system with reader engagement features.

**Core Components:**
- Newsletter signup flow (`/newsletter` → verification → subscription)
- Read the Draft landing page (`/read-the-draft` → verification → ebook access)
- Ebook reader (`/ebook` → chapter navigation, bookmarks, theme toggle, sharing)
- Email verification flow (24-hour tokens via Mailgun)
- Session management (30-day reader sessions via Netlify Blobs)
- Reader engagement (bookmarks, theme preference, reading progress via localStorage)

---

## Architecture Overview

### Frontend Stack

```text
Frontend Layer:
├── src/pages/
│   ├── NewsletterPage.tsx           (Newsletter signup landing)
│   ├── NewsletterThankYouPage.tsx   (Newsletter verification confirmation)
│   ├── ReadTheDraftPage.tsx         (Ebook access landing + verification)
│   ├── ReadTheDraftThankYouPage.tsx (Optional thank-you page)
│   └── EbookPage.tsx                (Authenticated ebook reader)
├── src/components/
│   ├── NewsletterForm.tsx           (Signup form with validation)
│   ├── ReadTheDraftForm.tsx         (Email capture for ebook)
│   ├── Chapter.tsx                  (Chapter display + bookmarks + share)
│   ├── TableOfContents.tsx          (Navigation sidebar)
│   ├── ShareButton.tsx              (Share chapter dialog)
│   ├── BookmarksList.tsx            (Saved bookmarks view)
│   ├── EbookReaderNav.tsx           (Header navigation + theme toggle)
│   ├── ErrorBoundary.tsx            (Graceful error handling)
│   ├── EmptyStateBookmarks.tsx      (No bookmarks state)
│   └── EmptyStateSessionExpired.tsx (Session expired state)
└── src/hooks/
```text
├── useSessionAuth.ts            (Session token validation)
```text
```text
├── useBookmarks.ts              (Bookmark state management)
```text
```text
├── useTheme.ts                  (Theme preference)
```text
```text
├── useReadingProgress.ts        (Last-read chapter tracking)
```text
```text
└── useAnalytics.ts              (Event tracking)
```text
```text
### Backend Layer

```text
Backend (Netlify Functions):
├── netlify/functions/api/
│   ├── subscribe-newsletter.ts      (Newsletter signup handler)
│   ├── subscribe-read-draft.ts      (Ebook access signup)
│   ├── verify-newsletter-token.ts   (Newsletter verification)
│   ├── verify-token.ts              (Ebook access verification)
│   └── verify-read-draft.ts         (Legacy verification handler)
└── netlify/functions/lib/
```text
├── models/
```text
```text
│   ├── subscriber.ts            (Email subscriber schema)
```text
```text
│   └── reader-session.ts        (Reader session schema)
```text
```text
├── blobs-store.ts               (Netlify Blobs adapter)
```text
```text
├── mailgun-client.ts            (Email service client)
```text
```text
├── email-templates.ts           (Email HTML generators)
```text
```text
└── response-handler.ts          (Standardized API responses)
```text
```text
### Data Storage

```text
Netlify Blobs:
├── subscribers/{email}              (Subscriber records + status)
├── reader-sessions/{token}          (Active reader sessions)
└── verification-tokens/{token}      (Pending verification tokens)

localStorage (Client):
├── toa_session_token               (Current reader session)
├── toa_bookmarks                   (Bookmarked chapters)
├── toa_reading_progress            (Last-read chapter)
├── toa_theme                       (Light/dark preference)
└── toa_analytics_queue             (Queued analytics events)
```text
---

## Key Implementation Decisions

### Authentication & Sessions

**Decision**: Stateless token-based authentication (no user accounts)

**Rationale**:
- MVP doesn't require persistent user profiles
- Reduces complexity and infrastructure
- 30-day session window sufficient for book engagement
- Single-use verification tokens (24-hour expiry) prevent replay attacks

**Implementation**:
```typescript
// Session token format: 64-char hex string (256-bit entropy)
// Storage: Netlify Blobs with TTL metadata
// Validation: Check token exists + not expired + email matches

const sessionToken = crypto.randomBytes(32).toString('hex');
const expiresAt = Date.now() + (30 _ 24 _ 60 _ 60 _ 1000); // 30 days
```text
### Email Verification Flow

**Decision**: 24-hour token expiry with single-use enforcement

**Rationale**:
- Security: Limits brute-force window for token guessing
- UX: 24 hours gives readers time to check email
- Idempotency: Single-use tokens prevent duplicate verifications

**Implementation**:
1. Generate token on signup (`subscribe-newsletter.ts`, `subscribe-read-draft.ts`)
2. Send verification email with token link
3. On verification, check token freshness + single-use enforcement
4. Create reader session or activate newsletter subscription
5. Clear verification token (single-use enforcement)

### Reader State Management

**Decision**: localStorage for bookmarks, theme, progress (no sync)

**Rationale**:
- MVP scope: single-device usage
- Offline-first: works without network
- Performance: instant state updates (no server round-trips)
- Simplicity: no account creation needed

**Implementation**:
```typescript
// Hooks abstract localStorage details
useBookmarks()     // Add/remove chapters, check bookmarked status
useTheme()         // Toggle light/dark, persist preference
useReadingProgress() // Track last-read chapter per session
```text
---

## Analytics Implementation

### Event Tracking

Events are tracked using the `useAnalytics()` hook with localStorage queue:

```typescript
// Core events
trackChapterShared()       // Share button clicked
trackChapterViewed()       // Chapter loaded
trackBookmarkAdded()       // Bookmark toggled on
trackThemeChanged()        // Dark/light mode toggled
trackNewsletterSignup()    // Newsletter form submitted
trackReadTheDraftSignup()  // Ebook access form submitted
trackEbookAccess()         // Reader verified + gained access
```text
### Production Analytics Setup

For production, extend `sendAnalyticsEvent()` in `useAnalytics.ts`:

```typescript
// Option 1: Netlify Functions
await fetch('/api/analytics', {
  method: 'POST',
  body: JSON.stringify(event)
});

// Option 2: Third-party service (Segment, Mixpanel, etc)
// Option 3: Google Analytics 4 via gtag
```text
---

## Deployment Checklist (T053 / T054)

### Pre-Deployment

- [ ] Environment variables configured
  - `MAILGUN_API_KEY`: API key from Mailgun dashboard
  - `MAILGUN_DOMAIN`: Sending domain (e.g., `mg.thisonetimeonacid.com`)
- [ ] Netlify Blobs enabled in project settings
- [ ] Email templates reviewed (check sender name, reply-to address)
- [ ] Verification link templates include site URL correctly
- [ ] Dark mode CSS verified on Chrome, Firefox, Safari

### Staging Testing (T054)

```bash
# Manual test flow 1: Newsletter signup
1. Visit /newsletter
2. Submit email → Verify email sent
3. Click verification link → Redirect to thank-you
4. Check Mailgun dashboard for delivery status

# Manual test flow 2: Ebook access
1. Visit /read-the-draft
2. Submit email → Verify email sent
3. Click verification link → Redirect to /ebook
4. Verify Chapter 1 visible
5. Try bookmarking → Check localStorage
6. Toggle theme → Verify dark mode applied
7. Navigate chapters → Verify progress saved

# Shared link test
1. Share chapter 3 link
2. Open in incognito window
3. Verify redirect to /read-the-draft?ref=chapter-3
4. Sign up and verify → Redirect to /ebook (all chapters, not just 3)
```text
### Production Deployment

- [ ] Database backup before first deployment
- [ ] Canary deploy to 5-10% traffic (Netlify split testing)
- [ ] Monitor error rates, email delivery, response times
- [ ] Gradual rollout to 100% over 24-48 hours
- [ ] Alert on: verification failure rate >5%, email delivery <95%

### Monitoring & Maintenance

**Key Metrics to Track**:
- Newsletter signup conversion rate
- Email verification completion rate (target: >90%)
- Ebook reader session duration
- Chapter read-through rate
- Bookmark usage rate
- Theme preference distribution
- Share referral traffic

**Common Issues & Troubleshooting**:

| Issue | Cause | Fix |

|-------|-------|-----|
| Emails not arriving | DKIM/SPF not configured | Verify DNS records in Mailgun |

| Session token invalid | Token expired | Regenerate token, ask user to re-verify |
| Bookmarks disappear | localStorage cleared | Recommend not clearing browser data |

| Broken verification link | URL changed between deploy | Update email templates after deploy |
| Blobs quota exceeded | Too many sessions stored | Implement cleanup script for 30+ day old sessions |

---

## Component Integration Examples

### Adding Analytics to a New Page

```typescript
import { useAnalytics } from '../hooks/useAnalytics';

export default function MyPage() {
  const { trackEvent } = useAnalytics();

  useEffect(() => {
```text
trackEvent({
```text
      event_name: 'my_page_viewed',
      timestamp: Date.now(),
```text
});
```text
  }, []);

  return <div>{/_ ... _/}</div>;
}
```text
### Extending Reader State

```typescript
// Add new localStorage key to storage helper
const storage = {
| getBookmarks: () => JSON.parse(localStorage.getItem('toa_bookmarks') || '[]'), |
  setBookmarks: (bookmarks) => localStorage.setItem('toa_bookmarks', JSON.stringify(bookmarks)),

  // Add new state type
| getNotes: () => JSON.parse(localStorage.getItem('toa_notes') || '{}'), |
  setNotes: (notes) => localStorage.setItem('toa_notes', JSON.stringify(notes)),
};

// Create corresponding hook (follow useBookmarks pattern)
export function useNotes() {
  function addNote(chapterId: string, note: string) {
```text
const notes = storage.getNotes();
```text
```text
| notes[chapterId] = (notes[chapterId] || []).concat(note); |
```text
```text
storage.setNotes(notes);
```text
  }
  return { addNote, getNotes: storage.getNotes };
}
```text
---

## Testing Strategy

### Manual Testing (T046 Validation)

**User Story 1: Newsletter Signup**
1. Visit `/newsletter`
2. Enter email, optional first name
3. Click "Subscribe to Updates"
4. Verify success message
5. Check email for verification link
6. Click link, verify thank-you page

**User Story 2: Ebook Access**
1. Visit `/read-the-draft`
2. See book preview + Chapter 1 teaser
3. Enter email
4. Click "Get Free Access"
5. Check email, click verification link
6. Land on `/ebook` → Chapter 1 visible
7. Verify table of contents visible

**User Story 3: Reading Experience**
1. Navigate through chapters
2. Bookmark a few chapters
3. Toggle dark mode
4. Refresh page → Verify bookmarks + theme persist
5. Navigate to different chapter
6. Refresh → Verify back on same chapter

**User Story 4: Sharing**
1. While reading, click Share button
2. Copy chapter link
3. Open link in private window
4. Verify redirected to `/read-the-draft?ref=chapter-X`
5. Sign up and verify → Full ebook access

**User Story 5: Newsletter Verification**
1. Sign up for newsletter
2. Click verification link in email
3. See thank-you page
4. Verify subscription active in Mailgun

### Automated Testing

```bash
# Jest/Vitest component tests
npm test -- useBookmarks.test.ts
npm test -- useTheme.test.ts
npm test -- useReadingProgress.test.ts

# Playwright E2E tests
npx playwright test tests/e2e/newsletter-flow.spec.ts
npx playwright test tests/e2e/ebook-flow.spec.ts
npx playwright test tests/e2e/sharing.spec.ts
```text
### Responsive Design Testing (T052)

**Mobile (<768px)**
- [ ] No horizontal scroll
- [ ] Touch targets ≥44px
- [ ] Hamburger menu for TOC
- [ ] Form inputs spaced for thumb reach
- [ ] Text readable at 16px minimum

**Tablet (768-1023px)**
- [ ] Sidebar TOC visible (≥50% width)
- [ ] Two-column layout (nav + content)
- [ ] Touch targets ≥44px
- [ ] Landscape orientation works

**Desktop (≥1024px)**
- [ ] Sidebar TOC sticky
- [ ] Content max-width 700-800px
- [ ] Comfortable spacing
- [ ] All UI elements visible at once

---

## Performance Optimization

### Current Performance Targets

```text
Chapter Load Time:  <2 seconds (from click to scroll)
Theme Toggle:       <100ms (instant appearance)
Verification Email: <60 seconds from submit to inbox
Mobile FCP:         <2 seconds
Mobile LCP:         <3 seconds
```text
### Optimization Techniques

1. **Code Splitting**: Lazy-load Chapter component
2. **Image Optimization**: Book cover as SVG placeholder
3. **Caching**: Service worker for offline reading
4. **Bundle Size**: Monitor with `npm run build -- --analyze`

---

## Future Enhancements (Phase 2+)

- [ ] Cross-device bookmark sync (requires user accounts)
- [ ] Reading annotations/highlights
- [ ] Social sharing with metadata (OG tags)
- [ ] Email digest of bookmarked chapters
- [ ] Personalized chapter recommendations
- [ ] Audio narration / text-to-speech
- [ ] Multiple book support
- [ ] Reader community features

---

## Related Documentation

- [Spec 007: Feature Specification](./spec.md)
- [Data Model](./data-model.md)
- [Accessibility Audit](./accessibility-audit.md)
- [Analytics Implementation](./analytics-implementation.md)
- [Deployment Checklist](./deployment-checklist.md)
- [Responsive Testing](./responsive-testing.md)

---

**Last Updated By**: Claude Haiku 4.5
**Next Review**: After first production deployment
