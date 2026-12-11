# Analytics Implementation Guide

**Spec 007: Book Distribution Pages**
**T049: Analytics Event Tracking**
**Scope:** End-to-end event tracking across all user stories

---

## Overview

Comprehensive analytics implementation tracking user behavior across the complete Spec 007 feature set. Events are tracked via the `useAnalytics` hook and queued in localStorage for batch processing.

**Current Implementation:**
- Hook: `src/hooks/useAnalytics.ts`
- Event Queue: localStorage (`toa_analytics_queue`)
- Backend Ready: Placeholder `/api/analytics` endpoint (ready for implementation)

---

## Event Types & Tracking Points

### 1. Newsletter Signup (US1)

```text
Event: newsletter_signup
When: User submits email on /newsletter
Data:
  - email (hashed)
  - first_name (optional, hashed)
  - timestamp
  - session_token (if exists)
```text
**Implementation Location:** `src/pages/NewsletterPage.tsx` - handleSubscribe()

```tsx
import { useAnalytics } from '../hooks/useAnalytics';

export default function NewsletterPage() {
  const { trackEvent } = useAnalytics();

  async function handleSubscribe(email: string, firstName: string) {
```text
trackEvent({
```text
      event_name: 'newsletter_signup',
      email_domain: email.split('@')[1], // Track domain, not full email
      has_first_name: !!firstName,
```text
});
```text
```text
// ... rest of signup logic
```text
  }
}
```text
### 2. Newsletter Verification (US1 + US5)
```text
Event: newsletter_verified
When: User clicks verification link on /newsletter?verify=
Data:
  - timestamp
| - verification_method (email|link) |
  - session_token
```text
**Implementation Location:** `src/pages/NewsletterPage.tsx` - handleVerification()

```tsx
async function handleVerification(token: string) {
  // ... verify token logic
  trackEvent({
```text
event_name: 'newsletter_verified',
```text
```text
verification_method: 'email_link',
```text
  });
  navigate('/newsletter/thank-you');
}
```text
### 3. Read the Draft Signup (US2)
```text
Event: read_draft_signup
When: User submits email on /read-the-draft
Data:
  - email_domain
  - has_first_name
  - referral_source (from ?ref= param)
  - timestamp
```text
**Implementation Location:** `src/pages/ReadTheDraftPage.tsx` - handleSubscribe()

```tsx
async function handleSubscribe(email: string, firstName: string) {
  const refParam = searchParams.get('ref');

  trackEvent({
```text
event_name: 'read_draft_signup',
```text
```text
email_domain: email.split('@')[1],
```text
```text
has_first_name: !!firstName,
```text
```text
| referral_source: refParam || null, |
```text
  });
  navigate('/read-the-draft/thank-you');
}
```text
### 4. Email Verification (US2 + US5)
```text
Event: email_verified
When: User verifies email token for ebook access
Data:
| - verification_source (read-the-draft|newsletter) |
  - is_expired (true if token was expired)
  - timestamp
```text
**Implementation Location:** `src/pages/ReadTheDraftPage.tsx` - handleVerification()

```tsx
async function handleVerification(token: string) {
  // After successful verification
  trackEvent({
```text
event_name: 'email_verified',
```text
```text
verification_source: 'read_draft',
```text
  });
  localStorage.setItem('toa_session_token', data.session_token);
  navigate('/ebook');
}
```text
### 5. Ebook Access (US2)
```text
Event: ebook_session_created
When: User successfully verified and session created
Data:
  - session_duration_days (30)
  - timestamp
```text
**Implementation Location:** `src/pages/EbookPage.tsx` - useEffect() on mount

```tsx
useEffect(() => {
  if (isAuthenticated && sessionToken) {
```text
trackEvent({
```text
      event_name: 'ebook_session_created',
      session_duration_days: 30,
```text
});
```text
  }
}, [isAuthenticated, sessionToken]);
```text
### 6. Chapter View (US2 + US3)
```text
Event: chapter_viewed
When: User loads a chapter
Data:
  - chapter_id
  - chapter_number
  - chapter_title
  - timestamp
```text
**Implementation Location:** `src/pages/EbookPage.tsx` - handleChapterSelect()

```tsx
function handleChapterSelect(chapterId: string) {
  const chapter = CHAPTERS.find((ch) => ch.id === chapterId);
  if (chapter) {
```text
trackEvent({
```text
      event_name: 'chapter_viewed',
      chapter_id: chapterId,
      chapter_number: chapter.number,
      chapter_title: chapter.title,
```text
});
```text
```text
setCurrentChapterId(chapterId);
```text
  }
}
```text
### 7. Bookmark Added (US3)
```text
Event: bookmark_added
When: User bookmarks a chapter
Data:
  - chapter_id
  - chapter_number
  - chapter_title
  - timestamp
```text
**Implementation Location:** `src/hooks/useBookmarks.ts` - toggleBookmark()

**OR** `src/components/Chapter.tsx` - handleBookmarkClick()

```tsx
function handleBookmarkClick() {
  const newState = toggleBookmark(chapter.id, chapter.number, chapter.title);
  if (newState) {
```text
trackEvent({
```text
      event_name: 'bookmark_added',
      chapter_id: chapter.id,
      chapter_number: chapter.number,
      chapter_title: chapter.title,
```text
});
```text
  }
  // ... rest of logic
}
```text
### 8. Bookmark Removed (US3)
```text
Event: bookmark_removed
When: User removes a bookmark
Data:
  - chapter_id
  - chapter_number
  - chapter_title
  - timestamp
```text
**Implementation Location:** `src/components/Chapter.tsx` - same as bookmark_added but check if removed

```tsx
function handleBookmarkClick() {
  const newState = toggleBookmark(chapter.id, chapter.number, chapter.title);
  if (!newState) {
```text
trackEvent({
```text
      event_name: 'bookmark_removed',
      chapter_id: chapter.id,
      chapter_number: chapter.number,
      chapter_title: chapter.title,
```text
});
```text
  }
}
```text
### 9. Theme Changed (US3)
```text
Event: theme_changed
When: User toggles theme preference
Data:
| - theme (light|dark|system) |
  - timestamp
```text
**Implementation Location:** `src/hooks/useTheme.ts` - toggleTheme()

```tsx
export function useTheme() {
  const { trackThemeChanged } = useAnalytics();

  function toggleTheme() {
```text
const newTheme = isDark ? 'light' : 'dark';
```text
```text
setTheme(newTheme);
```text
```text
trackThemeChanged(newTheme);
```text
  }
}
```text
### 10. Chapter Shared (US4)
```text
Event: chapter_shared
When: User shares a chapter
Data:
  - chapter_id
  - chapter_number
  - chapter_title
| - share_method (email|copy_link|twitter|facebook) |
  - timestamp
```text
**Implementation Location:** `src/components/ShareButton.tsx` - Already implemented!

The component already tracks this event via `trackChapterShared()` calls on each share method.

---

## Analytics Event Structure

### Standard Event Object
```typescript
interface AnalyticsEvent {
  event_name: string;           // Required: event identifier
  chapter_id?: string;          // For chapter-related events
  chapter_number?: number;      // For chapter-related events
  chapter_title?: string;       // For chapter-related events
| share_method?: 'email' | 'copy_link' | 'twitter' | 'facebook'; |
| theme?: 'light' | 'dark' | 'system'; |
  email_domain?: string;        // For privacy: domain only, not full email
  has_first_name?: boolean;     // For privacy: boolean flag
  referral_source?: string;     // For tracking referrals
  verification_method?: string;
  verification_source?: string;
  is_expired?: boolean;
  session_duration_days?: number;
  timestamp: number;            // Unix milliseconds (auto-added)
  session_token?: string;       // User's session token (auto-added)
}
```text
### Privacy Considerations
✅ **Email Privacy:**
- Track domain only (`example.com`), never full email
- Hash email if stored locally
- No PII in analytics queue

✅ **Session Tracking:**
- Use session_token (hash) for user identification
- Never store raw email in localStorage
- Timestamps in Unix milliseconds

---

## Implementation Checklist

### Events Already Implemented
- [x] T042 / T044: `chapter_shared` - in ShareButton.tsx
- [x] T035 / T049: `theme_changed` - in useTheme hook

### Events To Implement

**Newsletter Flow (US1):**
- [ ] Add `newsletter_signup` tracking in NewsletterPage.tsx
- [ ] Add `newsletter_verified` tracking in NewsletterPage.tsx

**Ebook Access Flow (US2):**
- [ ] Add `read_draft_signup` tracking in ReadTheDraftPage.tsx
- [ ] Add `email_verified` tracking in ReadTheDraftPage.tsx
- [ ] Add `ebook_session_created` tracking in EbookPage.tsx
- [ ] Add `chapter_viewed` tracking in EbookPage.tsx

**Reading Experience (US3):**
- [ ] Add `bookmark_added` tracking in Chapter.tsx
- [ ] Add `bookmark_removed` tracking in Chapter.tsx
- [ ] Update `theme_changed` to call useAnalytics (optional - already in hook)

**Sharing (US4):**
- [x] `chapter_shared` - Already implemented in ShareButton.tsx

---

## Backend Integration (Future)

### API Endpoint
**POST** `/api/analytics`

```json
{
  "event_name": "chapter_viewed",
  "chapter_id": "ch2",
  "chapter_number": 2,
  "chapter_title": "Chapter 2: The Journey",
  "timestamp": 1701523200000,
  "session_token": "abc123..."
}
```text
### Response
```json
{
  "success": true,
  "event_id": "evt_...",
  "queued": false
}
```text
### Batch Processing
Events queue in localStorage. When ready:
```typescript
// Send all events to backend
| const events = JSON.parse(localStorage.getItem('toa_analytics_queue') || '[]'); |
await fetch('/api/analytics/batch', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ events }),
});
localStorage.removeItem('toa_analytics_queue');
```text
---

## Testing Analytics

### DevTools Inspection
```javascript
// In browser console
| JSON.parse(localStorage.getItem('toa_analytics_queue') || '[]') |
```text
### Expected Queue After Scenarios
```javascript
[
  { event_name: 'newsletter_signup', email_domain: 'example.com', ... },
  { event_name: 'newsletter_verified', verification_method: 'email_link', ... },
  { event_name: 'read_draft_signup', email_domain: 'example.com', ... },
  { event_name: 'email_verified', verification_source: 'read_draft', ... },
  { event_name: 'chapter_viewed', chapter_id: 'ch1', ... },
  { event_name: 'chapter_viewed', chapter_id: 'ch2', ... },
  { event_name: 'bookmark_added', chapter_id: 'ch2', ... },
  { event_name: 'theme_changed', theme: 'dark', ... },
  { event_name: 'chapter_shared', chapter_id: 'ch2', share_method: 'copy_link', ... },
]
```text
---

## Privacy & GDPR Compliance

✅ **Data Minimization:**
- Only track necessary events (action-based)
- No session recording
- No click tracking/heatmaps
- No IP logging

✅ **User Control:**
- Events stored locally only
- User can delete localStorage anytime
- No cross-site tracking
- No third-party cookies

✅ **Transparency:**
- Document analytics in Privacy Policy
- Obtain user consent before tracking
- Allow opt-out mechanism

---

## Recommended Tools (Post-MVP)

| Tool | Purpose | Cost |

|------|---------|------|
| **Plausible** | Privacy-focused analytics | $20/mo |

| **Fathom** | Simple event tracking | $14/mo |
| **Mixpanel** | In-depth user behavior | Free-$999/mo |

| **Segment** | Analytics pipeline | Free-$1,200/mo |

---

## Success Metrics

After full implementation, track:
- **Newsletter signups/hour**
- **Ebook access rate** (% who verify)
- **Average chapters read** per session
- **Bookmark adoption** (% of users)
- **Share rate** (% of readers sharing)
- **Theme preference** (% dark mode vs light)

---

**Status:** ✅ Hook implemented, ready for integration
**Next Step:** Add tracking calls to each component (1-2 hour task)
