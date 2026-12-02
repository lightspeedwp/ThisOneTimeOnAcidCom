# Quickstart: Validation Scenarios
**Spec 007: Book Distribution Pages**

---

## Overview

This guide contains runnable validation scenarios that prove each P1/P2 feature works as specified. Each scenario maps to one or more acceptance criteria from the spec.

**Prerequisites:**
- Mailgun API credentials configured
- Netlify Blobs available for session storage
- Local development server running
- Browser with localStorage support
- Email inbox access for verification links

**Setup:**
```bash
npm install
npm run dev
# Server runs on http://localhost:5173
```

---

## P1 Scenarios: Newsletter Signup & Book Access

### Scenario 1.1: Newsletter Signup Form Submits Successfully

**Maps to:** FR-001, SC-001  
**Priority:** P1  
**Expected Duration:** 2 minutes

**Setup:**
- Open http://localhost:5173/newsletter in browser
- Inspect network tab (DevTools → Network)

**Steps:**
1. Enter valid email: `test-newsletter-001@example.com`
2. Enter first name: `Alice`
3. Click "Subscribe to Updates"
4. **Expected Result 1:** Form submits without error (Network tab shows POST 200)
5. **Expected Result 2:** Redirect to `/newsletter/thank-you`
6. **Expected Result 3:** Page displays success message: "Check your inbox for confirmation email"

**Validation Checklist:**
- [ ] Form submission POST request succeeds (HTTP 200)
- [ ] Response includes `success: true`
- [ ] Redirect happens automatically to `/newsletter/thank-you`
- [ ] No form validation errors shown
- [ ] Email is saved in subscriber database with status `pending`

**Rollback:** If fails, check Mailgun API credentials in environment variables.

---

### Scenario 1.2: Verification Email Sent Within 1 Minute

**Maps to:** FR-003, SC-002  
**Priority:** P1  
**Expected Duration:** 2 minutes  
**Prerequisite:** Scenario 1.1 (or use existing test email)

**Setup:**
- Access email inbox for `test-newsletter-001@example.com`
- Mailgun dashboard open (optional, for advanced verification)

**Steps:**
1. Check inbox for email from `noreply@thisonetimeroadmap.com`
2. **Expected Result 1:** Email arrives within 60 seconds of form submission
3. **Expected Result 2:** Email subject includes "Confirm your newsletter subscription"
4. **Expected Result 3:** Email body contains:
   - Clear explanation of what happens next
   - "Confirm Subscription" button (blue CTA)
   - Fallback link text
5. Click "Confirm Subscription" button

**Validation Checklist:**
- [ ] Email received within 60 seconds
- [ ] Subject line clear and professional
- [ ] Body text explains subscription purpose
- [ ] CTA button is prominent and clickable
- [ ] Fallback link is visible if button doesn't render

**Advanced Verification (Optional):**
```bash
# Check Mailgun event logs
curl -s --user "api:$MAILGUN_API_KEY" \
  "https://api.mailgun.net/v3/[DOMAIN]/events?event=accepted" | jq '.items[0]'
```

---

### Scenario 1.3: Email Verification Link Creates Active Subscription

**Maps to:** FR-003, FR-005, SC-006  
**Priority:** P1  
**Expected Duration:** 2 minutes  
**Prerequisite:** Scenario 1.2

**Setup:**
- Verification email from Scenario 1.2 open
- Developer Console ready (Ctrl+Shift+J / Cmd+Shift+J)

**Steps:**
1. Click verification link in email (or extract and manually navigate)
2. **Expected Result 1:** Page loads `/ebook` (or intermediate verification page)
3. **Expected Result 2:** localStorage shows `toa_session_token` populated:
   ```javascript
   // In DevTools console:
   localStorage.getItem('toa_session_token')
   // Should output: "a1b2c3d4e5f6..." (32+ char hex string)
   ```
4. **Expected Result 3:** Subscriber status changed to `active` in database
5. **Expected Result 4:** Reader Session created with 30-day expiry

**Validation Checklist:**
- [ ] Link click successful (no 404 or error page)
- [ ] session_token stored in localStorage
- [ ] session_token is valid hex format (32+ chars)
- [ ] Subscriber in database has status = "active"
- [ ] Subscriber.verified_at timestamp is set
- [ ] No errors in browser console

**Data Verification (Backend):**
```bash
# Verify subscriber status in database
curl -s http://localhost:5173/api/admin/subscribers?email=test-newsletter-001@example.com \
  -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.[] | {email, status, verified_at}'
```

---

### Scenario 1.4: Read the Draft Landing Page Displays Correctly

**Maps to:** FR-004, FR-016  
**Priority:** P1  
**Expected Duration:** 1 minute

**Setup:**
- Open http://localhost:5173/read-the-draft

**Steps:**
1. **Expected Result 1:** Page loads without errors
2. **Expected Result 2:** Visible elements:
   - Book cover image (or placeholder)
   - Book title: "ThisOneTime on Acid" (or similar)
   - Pitch paragraph (100-200 words about book)
   - "Chapter 1 Preview" section with teaser text (500-1000 words)
   - Email signup form with label "Get Free Access"
3. **Expected Result 3:** Form fields:
   - Email input (type="email")
   - Optional first name input
   - CTA button: "Get Free Access"
4. **Expected Result 4:** Page responsive on:
   - Desktop (1024px+): Full layout with book cover left, form right
   - Tablet (768-1023px): Stacked layout, form below content
   - Mobile (<768px): Single column, no horizontal scroll

**Validation Checklist:**
- [ ] Page loads without JS errors
- [ ] Book cover displays correctly
- [ ] Teaser text is readable (readable font, good line height)
- [ ] Email form is prominently displayed
- [ ] Form fields are accessible (labels associated)
- [ ] Mobile view is readable (no tiny text, 44px+ buttons)
- [ ] No horizontal scroll on any viewport

---

### Scenario 1.5: Read the Draft Email Verification Flow

**Maps to:** FR-005, FR-006, SC-006  
**Priority:** P1  
**Expected Duration:** 3 minutes

**Setup:**
- Browser at http://localhost:5173/read-the-draft
- Email inbox ready

**Steps:**
1. Enter email: `test-draft-001@example.com`
2. Click "Get Free Access"
3. **Expected Result 1:** Form submits successfully
4. **Expected Result 2:** Redirect to confirmation page or success message
5. **Expected Result 3:** Verification email arrives with:
   - Subject: "Unlock your free access to ThisOneTime on Acid"
   - Link to `/ebook?verify={token}`
6. Click verification link
7. **Expected Result 4:** Redirect to `/ebook` (ebook reader)
8. **Expected Result 5:** localStorage has `toa_session_token`

**Validation Checklist:**
- [ ] Form submits without validation errors
- [ ] Success page/message displayed
- [ ] Verification email sent promptly
- [ ] Email link is valid and clickable
- [ ] Clicking link succeeds (no 404)
- [ ] User lands in ebook reader with chapters accessible
- [ ] session_token stored in localStorage

---

### Scenario 1.6: Unauthenticated Access to Ebook Redirects to Landing Page

**Maps to:** FR-007  
**Priority:** P1  
**Expected Duration:** 1 minute

**Setup:**
- Browser localStorage cleared (Scenario 1.6 isolation)
- http://localhost:5173 ready

**Steps:**
1. Navigate directly to http://localhost:5173/ebook (no session token)
2. **Expected Result 1:** Redirect to `/read-the-draft` (landing page)
3. **Expected Result 2:** No chapter content visible
4. **Expected Result 3:** Page shows email signup form

**Validation Checklist:**
- [ ] Direct navigation to `/ebook` redirects to `/read-the-draft`
- [ ] No chapter content leaked
- [ ] Email form is visible
- [ ] User prompted to verify email

---

## P2 Scenarios: Reader Experience & Persistence

### Scenario 2.1: Chapter Navigation Works

**Maps to:** FR-008  
**Priority:** P2  
**Expected Duration:** 2 minutes  
**Prerequisite:** Scenario 1.5 (authenticated reader)

**Setup:**
- Authenticated at `/ebook` (session token in localStorage)
- Currently viewing Chapter 1

**Steps:**
1. Verify Chapter 1 is displayed with:
   - Title: "Chapter 1: [Title]"
   - Full chapter text visible and readable
   - Previous/Next buttons at bottom
   - Previous button disabled (first chapter)
   - Next button enabled
2. Click "Next Chapter" button
3. **Expected Result 1:** Navigate to Chapter 2
4. **Expected Result 2:** New chapter loads in <2 seconds
5. **Expected Result 3:** Scroll position resets to top
6. **Expected Result 4:** Previous button now enabled
7. Navigate to Chapter 3, then click "Previous Chapter"
8. **Expected Result 5:** Navigate back to Chapter 2
9. Click Chapter 2 in table of contents
10. **Expected Result 6:** Jump to Chapter 2 (or most recently viewed)

**Validation Checklist:**
- [ ] Chapter content loads and displays correctly
- [ ] Previous/Next buttons enable/disable appropriately
- [ ] Navigation speed < 2 seconds
- [ ] Scroll resets on chapter change
- [ ] Table of contents visible and functional
- [ ] All chapters 1-N clickable

---

### Scenario 2.2: Bookmarks Persist in localStorage

**Maps to:** FR-009, SC-004  
**Priority:** P2  
**Expected Duration:** 3 minutes  
**Prerequisite:** Scenario 2.1

**Setup:**
- Authenticated reader viewing Chapter 3
- DevTools Console open

**Steps:**
1. Click "Bookmark" button (or star icon)
2. **Expected Result 1:** Visual feedback (button color changes, icon fills)
3. **Expected Result 2:** Bookmark stored in localStorage:
   ```javascript
   JSON.parse(localStorage.getItem('toa_bookmarks'))
   // Expected: [{chapter_id: 3, title: "...", created_at: "..."}]
   ```
4. Navigate to Chapter 5, click Bookmark
5. **Expected Result 3:** localStorage now contains 2 bookmarks
6. Navigate to different chapter, click Bookmark
7. **Expected Result 4:** localStorage shows 3 bookmarks
8. Refresh page (Cmd+R / Ctrl+R)
9. **Expected Result 5:** Bookmarks persist after page reload
10. Click "View Bookmarks" or navigate to bookmarks panel
11. **Expected Result 6:** All 3 bookmarks listed with:
    - Chapter number
    - Chapter title
    - Date bookmarked
12. Remove one bookmark
13. **Expected Result 7:** Bookmark removed immediately
14. Refresh page
15. **Expected Result 8:** Removed bookmark stays removed

**Validation Checklist:**
- [ ] Bookmark button provides visual feedback
- [ ] localStorage has `toa_bookmarks` key with valid JSON
- [ ] Multiple bookmarks can be added
- [ ] Bookmarks show correct data (chapter_id, title, created_at)
- [ ] Bookmarks persist across page refresh
- [ ] Removing bookmark updates localStorage immediately
- [ ] Removal persists after refresh

---

### Scenario 2.3: Theme Toggle Persists

**Maps to:** FR-010, SC-004  
**Priority:** P2  
**Expected Duration:** 2 minutes  
**Prerequisite:** Scenario 2.1

**Setup:**
- Authenticated reader at `/ebook`
- Currently in light mode (default)
- DevTools Console open

**Steps:**
1. Verify light mode:
   - Text is dark on light background
   - Theme toggle button shows (usually top-right)
2. Click theme toggle button
3. **Expected Result 1:** Page switches to dark mode instantly (<100ms)
   - Text is light on dark background
   - All UI elements (buttons, links) adapt to dark theme
   - No flickering or FOUC (Flash of Unstyled Content)
4. **Expected Result 2:** Preference stored in localStorage:
   ```javascript
   localStorage.getItem('toa_theme')
   // Expected: "dark"
   ```
5. Refresh page
6. **Expected Result 3:** Dark theme persists (no flash of light mode)
7. Toggle back to light mode
8. Refresh page
9. **Expected Result 4:** Light theme persists

**Validation Checklist:**
- [ ] Theme toggle button visible and clickable
- [ ] Dark mode renders correctly (high contrast)
- [ ] Light mode renders correctly (high contrast)
- [ ] `toa_theme` stored in localStorage
- [ ] Theme preference persists across refresh
- [ ] No flashing/FOUC on page load
- [ ] All text readable in both themes (WCAG AAA contrast)

---

### Scenario 2.4: Reading Progress Persists

**Maps to:** FR-011, SC-004  
**Priority:** P2  
**Expected Duration:** 3 minutes  
**Prerequisite:** Scenario 2.1

**Setup:**
- Authenticated reader at `/ebook` (Chapter 1)
- DevTools Console open

**Steps:**
1. Reading progress initialized:
   ```javascript
   JSON.parse(localStorage.getItem('toa_reading_progress'))
   // Expected: {current_chapter_id: 1, last_visit_at: "2026-12-01T...Z"}
   ```
2. Navigate to Chapter 3
3. Scroll down to middle of chapter
4. **Expected Result 1:** Reading progress updated:
   ```javascript
   JSON.parse(localStorage.getItem('toa_reading_progress'))
   // Expected: {current_chapter_id: 3, last_visit_at: "2026-12-01T...Z", scroll_position: ...}
   ```
5. Close browser tab (or navigate away)
6. Return to `/ebook` after 5 minutes
7. **Expected Result 2:** Automatically load Chapter 3
8. **Expected Result 3:** Scroll position roughly restored (or at top of chapter)
9. Close and re-open browser
10. Navigate back to `/ebook`
11. **Expected Result 4:** Still lands on Chapter 3

**Validation Checklist:**
- [ ] Reading progress initialized on first visit
- [ ] current_chapter_id updates on navigation
- [ ] last_visit_at updates on page load
- [ ] localStorage persists across tab close
- [ ] localStorage persists across browser restart
- [ ] Returning reader lands on saved chapter
- [ ] Scroll position preserved (optional: may not be perfect)

---

### Scenario 2.5: Idempotent Email Verification

**Maps to:** Edge Cases - Clicking Link Multiple Times  
**Priority:** P2  
**Expected Duration:** 2 minutes

**Setup:**
- Fresh verification email (from earlier scenario)
- Verification link URL copied

**Steps:**
1. Click verification link first time
2. **Expected Result 1:** Page loads successfully, session token created
3. Click the same verification link again (back button, or paste URL again)
4. **Expected Result 2:** No error shown
5. **Expected Result 3:** Same session token returned (or new one with same expiry)
6. **Expected Result 4:** localStorage shows active session
7. Click link third time
8. **Expected Result 5:** Still no error, still authenticated

**Validation Checklist:**
- [ ] Multiple link clicks cause no errors
- [ ] User remains authenticated
- [ ] No duplicate sessions created
- [ ] No "already verified" error messages shown
- [ ] Idempotent behavior (same result each time)

---

### Scenario 2.6: Newsletter Thank-You Page

**Maps to:** FR-014  
**Priority:** P2  
**Expected Duration:** 1 minute  
**Prerequisite:** Scenario 1.3

**Setup:**
- Newsletter verification email from Scenario 1.2 (already verified)
- Or navigate directly to `/newsletter/thank-you`

**Steps:**
1. After verifying newsletter email, should be at `/newsletter/thank-you`
2. **Expected Result 1:** Page displays:
   - Confirmation message: "Thank you for subscribing!"
   - Explanation: "You'll receive monthly/quarterly writing updates"
   - Next steps: "Watch your inbox for our first email..."
3. **Expected Result 2:** Optional secondary CTAs visible:
   - "Return to Home"
   - "Follow on Social Media" (if applicable)
4. Click "Return to Home"
5. **Expected Result 3:** Navigate to homepage

**Validation Checklist:**
- [ ] Thank-you page loads after verification
- [ ] Confirmation message is clear and friendly
- [ ] Next steps clearly explained
- [ ] Secondary CTAs visible (if any)
- [ ] Page is mobile-responsive
- [ ] All links functional

---

## P3 Scenarios: Sharing & Growth

### Scenario 3.1: Share Chapter Link with Tracking

**Maps to:** FR-012, FR-013  
**Priority:** P3  
**Expected Duration:** 2 minutes  
**Prerequisite:** Scenario 2.1

**Setup:**
- Authenticated reader at Chapter 3
- Developer Console open

**Steps:**
1. Click "Share" button (or menu option)
2. **Expected Result 1:** Share options appear:
   - Share via Email
   - Copy Link
   - Share on Social (if available)
3. Click "Copy Link"
4. **Expected Result 2:** Link copied to clipboard:
   - `https://thisonetimeroadmap.com/ebook?chapter=3&ref=share_copy`
5. Inspect DevTools → Network tab
6. **Expected Result 3:** Analytics event sent:
   - Event name: `chapter_share_initiated` or similar
7. Paste link and open in new tab
8. **Expected Result 4:** Link loads Chapter 3 (authenticated user)

**Validation Checklist:**
- [ ] Share button visible on each chapter
- [ ] Share menu options clear and accessible
- [ ] Copy link includes chapter ID and ref source
- [ ] Link format: `/ebook?chapter=N&ref=share_source`
- [ ] Analytics event triggered on share
- [ ] Link works when clicked (authenticated path)

---

### Scenario 3.2: Shared Link Redirect to Landing Page (Unauthenticated)

**Maps to:** FR-012  
**Priority:** P3  
**Expected Duration:** 2 minutes

**Setup:**
- Incognito/Private window (no session token)
- Shared chapter link from Scenario 3.1: `https://thisonetimeroadmap.com/ebook?chapter=3&ref=share_email`

**Steps:**
1. Paste shared link into incognito window
2. **Expected Result 1:** Redirect to `/read-the-draft?ref=share_email`
3. **Expected Result 2:** Landing page displays with:
   - Book preview and pitch
   - Email signup form
   - CTA: "Get Free Access"
4. **Expected Result 3:** No chapter content visible
5. Enter email and verify
6. **Expected Result 4:** After verification, full ebook access to all chapters
7. **Expected Result 5:** Can navigate to Chapter 3 (and others)

**Validation Checklist:**
- [ ] Shared link redirects to landing page when unauthenticated
- [ ] ref parameter preserved in redirect
- [ ] No chapter content leaked
- [ ] Email form is prominent
- [ ] After verification, full access (not just shared chapter)
- [ ] Analytics event: `shared_link_redirect` tracked

---

## Validation Report Template

```markdown
# Validation Report: Spec 007

**Date:** [Date]
**Tester:** [Name]
**Environment:** [Dev/Staging/Prod]

## Scenario Results

| Scenario | Status | Notes |
|----------|--------|-------|
| 1.1 Newsletter Signup | PASS/FAIL | [Notes] |
| 1.2 Verification Email | PASS/FAIL | [Notes] |
| 1.3 Email Verification | PASS/FAIL | [Notes] |
| 1.4 Landing Page Display | PASS/FAIL | [Notes] |
| 1.5 Read the Draft Flow | PASS/FAIL | [Notes] |
| 1.6 Unauthenticated Redirect | PASS/FAIL | [Notes] |
| 2.1 Chapter Navigation | PASS/FAIL | [Notes] |
| 2.2 Bookmarks Persist | PASS/FAIL | [Notes] |
| 2.3 Theme Toggle Persist | PASS/FAIL | [Notes] |
| 2.4 Reading Progress Persist | PASS/FAIL | [Notes] |
| 2.5 Idempotent Verification | PASS/FAIL | [Notes] |
| 2.6 Newsletter Thank-You | PASS/FAIL | [Notes] |
| 3.1 Share Link | PASS/FAIL | [Notes] |
| 3.2 Share Link Redirect | PASS/FAIL | [Notes] |

## Summary

- **Total Scenarios:** 14
- **Passed:** [X]
- **Failed:** [Y]
- **Blockers:** [List any blockers]
- **Sign-Off:** [Approval or issues to fix]
```

---

## Related Documentation

- [Data Model](./data-model.md) - Entity definitions and schema
- [Research & Best Practices](./research.md) - Technology choices
- [Interface Contracts](./contracts/) - API and storage formats
- [Implementation Plan](./plan.md) - Phased development
