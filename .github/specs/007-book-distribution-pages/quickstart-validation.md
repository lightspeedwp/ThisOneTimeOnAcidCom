# Quickstart Validation Scenarios

**Spec 007: Book Distribution Pages**  
**Validation Date:** 2026-12-02  
**Scope:** End-to-end testing of all 5 user stories

---

## Overview

Five independent, end-to-end validation scenarios covering the complete feature set of Spec 007. Each scenario should be completed in sequence, testing one user story from signup through final action.

**Test Environment:** Development (localhost:5173)  
**Expected Duration:** 15-20 minutes total (3-4 minutes per scenario)

---

## Scenario 1: Newsletter Signup & Verification (US1)

**Goal:** Complete newsletter signup flow with email verification

### Steps

1. **Navigate to Newsletter**
   - Open `http://localhost:5173/newsletter`
   - Verify page loads with "Subscribe to Our Newsletter" heading
   - Check form has email and optional first_name fields

2. **Submit Newsletter Signup**
   - Enter valid email: `test+newsletter@example.com`
   - Enter optional first name: "Test User"
   - Click "Subscribe to Updates" button
   - Verify redirect to `/newsletter/thank-you`
   - Verify success message appears

3. **Verify Email Verification Link**
   - Check Mailgun sandbox (or mock) for verification email
   - Verify email subject contains "Verify Your Email"
   - Extract verification link: `/newsletter?verify={token}`
   - Click link or copy URL

4. **Complete Verification**
   - Navigate to verification URL
   - Verify success message: "Email verified! You're now subscribed."
   - Check localStorage for subscription status
   - Return to home page

5. **Validate Final State**
   - Try subscribing same email again
   - Verify duplicate subscription error message
   - Confirm Mailgun list member shows verified status

**Expected Outcomes:**
- ✅ Newsletter form accepts valid email
- ✅ Redirect to thank-you page on signup
- ✅ Verification email sent with 24-hour link
- ✅ Token verification updates subscription status
- ✅ Duplicate subscription properly rejected

---

## Scenario 2: Ebook Access - Read the Draft (US2)

**Goal:** Complete full ebook access flow from landing page to reading chapters

### Steps

1. **Navigate to Read the Draft**
   - Open `http://localhost:5173/read-the-draft`
   - Verify landing page loads with book pitch
   - Verify Chapter 1 teaser visible (500+ words)
   - Check "Get Free Access" call-to-action button

2. **Submit Read the Draft Signup**
   - Enter email: `test+ebook@example.com`
   - Leave first name empty (optional field)
   - Click "Get Free Access" button
   - Verify redirect to `/read-the-draft/thank-you`
   - Verify message: "Check your email for your verification link"

3. **Verify Ebook Access Link**
   - Check Mailgun for verification email
   - Verify subject: "Verify Your Email - Get Free Access to This One Time on Acid"
   - Extract verification link: `/read-the-draft?verify={token}`

4. **Verify Email & Access Ebook**
   - Click verification link
   - Verify redirect to `/ebook`
   - Verify Chapter 1 loads with full content
   - Verify session token stored in localStorage (key: `toa_session_token`)

5. **Navigate Chapters**
   - Verify Table of Contents shows all chapters (Ch 1, 2, 3)
   - Click Chapter 2 in TOC
   - Verify content changes to Chapter 2
   - Verify "Chapter 2 of 3" indicator updates
   - Click Previous button
   - Verify back to Chapter 1
   - Click Next button
   - Verify forward to Chapter 2

6. **Test Session Persistence**
   - Hard refresh page (Cmd+Shift+R)
   - Verify still on Chapter 2 (reading progress restored)
   - Verify no redirect to login page

**Expected Outcomes:**
- ✅ Landing page loads with teaser
- ✅ Email verification email sent with 24-hour link
- ✅ Verification creates 30-day session
- ✅ Ebook reader loads with Chapter 1
- ✅ Chapter navigation works (previous/next)
- ✅ Reading progress persists on refresh

---

## Scenario 3: Reading Experience - Bookmarks & Theme (US3)

**Goal:** Test bookmarks, theme toggle, and progress tracking

### Steps

1. **Start Logged In**
   - Ensure logged in from Scenario 2
   - On `/ebook` page

2. **Add Bookmark**
   - On Chapter 1, click bookmark button (☆ outline)
   - Verify button changes to filled star (★)
   - Verify toast notification: "✓ Bookmarked"
   - Open dev tools, check localStorage `toa_bookmarks` contains chapter data

3. **Navigate & Bookmark Chapter 2**
   - Click "Next Chapter"
   - Verify on Chapter 2
   - Click bookmark button
   - Verify filled star and toast "✓ Bookmarked"

4. **Return to Chapter 1**
   - Click "Previous Chapter"
   - Verify Chapter 1 bookmark is still marked (★)
   - Verify bookmark persisted

5. **Toggle Dark Mode**
   - Click theme toggle button (🌙) in header
   - Verify page switches to dark mode
   - Verify all colors invert (dark background, light text)
   - Check localStorage `toa_theme` = "dark"
   - Click theme toggle again (☀️)
   - Verify back to light mode
   - Check localStorage `toa_theme` = "light"

6. **Test Progress Persistence**
   - Navigate to Chapter 3
   - Verify Chapter 3 displays
   - Refresh page
   - Verify automatically at Chapter 3 (last read)
   - Check localStorage `toa_reading_progress` has chapter_id and timestamp

**Expected Outcomes:**
- ✅ Bookmarks add/remove with visual feedback
- ✅ Bookmarks persist across page navigation
- ✅ Theme toggle changes appearance
- ✅ Theme preference persists on refresh
- ✅ Reading progress (last chapter) restored on page load

---

## Scenario 4: Chapter Sharing (US4)

**Goal:** Test chapter sharing with referral tracking

### Steps

1. **Start Logged In**
   - Ensure on `/ebook` with Chapter 2 loaded

2. **Open Share Menu**
   - Click "Share" button (📤) in chapter header
   - Verify dropdown menu appears with options:
     - 🔗 Copy Link
     - ✉️ Email
     - 𝕏 Twitter
     - f Facebook
   - Verify chapter title in menu: "Share Chapter 2"

3. **Copy Share Link**
   - Click "Copy Link" option
   - Verify toast notification: "Copied!"
   - Verify link format in clipboard:
     - `http://localhost:5173/read-the-draft?ref=chapter-ch2`
   - Check localStorage `toa_analytics_queue` contains `chapter_shared` event

4. **Test Shared Link (Incognito)**
   - Open new incognito/private window
   - Paste shared link URL
   - Verify redirect to `/read-the-draft?ref=chapter-ch2`
   - Verify landing page shows book pitch (unauthenticated view)
   - Sign up for access
   - Verify after verification, redirects to `/ebook?chapter=ch2`
   - Verify Chapter 2 loads automatically (not Chapter 1)

5. **Email Share**
   - Back in original window, click Share button again
   - Click "✉️ Email" option
   - Verify opens email client with:
     - Subject: `Check out: Chapter 2 Title`
     - Body: Contains chapter description and share link

6. **Social Share (Twitter)**
   - Click Share button, select "𝕏 Twitter"
   - Verify Twitter share window opens
   - Verify text includes chapter info and link
   - Close window (don't post)

**Expected Outcomes:**
- ✅ Share menu displays all options
- ✅ Copy link works with correct format: `/read-the-draft?ref=chapter-{id}`
- ✅ Analytics event tracked for each share method
- ✅ Shared link redirects non-verified users to landing page
- ✅ Verified users redirected to specific chapter
- ✅ Email share opens mail client with pre-filled content
- ✅ Social share opens in new window

---

## Scenario 5: Email Verification - Token Expiry (US5 + Error Handling)

**Goal:** Test token expiry warning and re-verification flow

### Steps

1. **Request Verification Email**
   - Navigate to `/read-the-draft`
   - Sign up with new email: `test+expiry@example.com`
   - Verify redirect to thank-you page

2. **Wait for Token Expiry (Or Mock)**
   - In production: tokens expire after 24 hours
   - For testing: Use mock/manual testing of expired token
   - Or: Modify system time forward 25 hours

3. **Click Expired Verification Link**
   - Use an old verification link or manually construct with expired token
   - Navigate to `/read-the-draft?verify=EXPIRED_TOKEN_HERE`
   - Verify error message displays:
     - "Your verification link has expired (links are valid for 24 hours). Please sign up again below to receive a new link."
   - Verify form is still visible below error message

4. **Resend Verification**
   - Re-enter same email in form
   - Click "Get Free Access" button
   - Verify redirect to thank-you page
   - Verify new verification email sent with fresh token
   - Click new verification link
   - Verify successful redirect to `/ebook`

5. **Test Session Expiry Handling**
   - Log in and navigate to `/ebook`
   - In dev tools, manually clear `toa_session_token` from localStorage
   - Refresh page or click "Next Chapter"
   - Verify redirect to `/read-the-draft` (session validation)

**Expected Outcomes:**
- ✅ Expired token shows friendly error message
- ✅ User can re-enter email for new verification link
- ✅ Fresh token link works for access
- ✅ Invalid/missing session token redirects to login
- ✅ Error boundary catches and displays errors gracefully

---

## Cross-Cutting Concerns

### Error Boundary Testing
- During any scenario, trigger a render error (e.g., manually in browser dev console)
- Verify error boundary displays friendly error page
- Verify "Refresh Page" and "Go Home" buttons work
- Verify no white screen of death

### Accessibility Testing
- **Keyboard Navigation:** Tab through form fields, buttons, links
  - Verify focus visible on all elements
  - Tab through Share menu options
  - Escape key closes Share menu
- **Screen Reader (Optional):** 
  - Verify form labels announced
  - Verify button purposes announced
  - Verify error messages announced

### Mobile Responsiveness
- Test on mobile viewport (375px width)
  - Verify forms stack vertically
  - Verify buttons full width
  - Verify 44px touch targets
  - Verify no horizontal scroll
- Test on tablet viewport (768px)
  - Verify 2-column layout where applicable
- Test on desktop (1024px+)
  - Verify 3+ column layouts

### Performance
- **Page Load:** 
  - Verify `/ebook` loads in <3 seconds
  - Verify chapter navigation instant (<500ms)
- **Bundle Size:**
  - Check browser dev tools Network tab
  - Main bundle should be <2MB gzipped

---

## Validation Checklist

### Part 1: Newsletter Signup (US1)
- [ ] Form accepts valid email
- [ ] Redirect to thank-you page on submit
- [ ] Verification email sent within 2 minutes
- [ ] Token link opens to verification page
- [ ] Duplicate email shows error
- [ ] Subscriber status changes to "active" after verification

### Part 2: Ebook Access (US2)
- [ ] Landing page loads with pitch and teaser
- [ ] Email signup form works
- [ ] Verification email sent with 24-hour link
- [ ] Verification creates 30-day session
- [ ] Ebook reader loads with Chapter 1
- [ ] Chapter navigation works (prev/next)
- [ ] Session persists on page refresh
- [ ] No authentication = redirect to login

### Part 3: Reading Experience (US3)
- [ ] Bookmark button adds/removes bookmarks
- [ ] Bookmarks show visual feedback (★/☆)
- [ ] Toast notifications appear for bookmark actions
- [ ] Theme toggle switches light/dark mode
- [ ] Theme preference persists on refresh
- [ ] Last read chapter restored on login
- [ ] Reading progress timestamp updates

### Part 4: Chapter Sharing (US4)
- [ ] Share button displays menu with 4 options
- [ ] Copy link works and formats correctly
- [ ] Analytics event logged for each share method
- [ ] Shared link redirects non-verified to landing page
- [ ] Verified user redirected to specific chapter
- [ ] Email/social share clients open correctly

### Part 5: Error Handling (US5 + Concerns)
- [ ] Expired token shows friendly message
- [ ] User can resend verification link
- [ ] Invalid session redirects to login
- [ ] Error boundary catches render errors
- [ ] All pages keyboard navigable
- [ ] Mobile responsive (<768px)
- [ ] Dark mode accessible (4.5:1 contrast)

---

## Notes for Test Execution

### Environment Setup
```bash
# Start dev server
npm run dev

# In another terminal, mock Mailgun emails:
# Check .env.local for MAILGUN_API_KEY
# Or use https://www.mailinator.com for test inbox
```

### Test Email Addresses
- Newsletter: `test+newsletter@example.com`
- Ebook: `test+ebook@example.com`
- Expiry test: `test+expiry@example.com`

### Browser DevTools Checks
- **Application → Local Storage:**
  - `toa_session_token` (after verification)
  - `toa_bookmarks` (after bookmarking)
  - `toa_theme` (light or dark)
  - `toa_reading_progress` (chapter_id + timestamp)
  - `toa_analytics_queue` (events array)

- **Console:**
  - No errors (red ✗)
  - Analytics events logged in development
  - No type errors

### Common Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| Verification email not received | Mailgun not configured | Check MAILGUN_API_KEY in .env |
| Token already used error | Link clicked twice | Use fresh token link |
| Session invalid after refresh | localStorage cleared | Check browser storage permissions |
| Dark mode not persisting | CSS not loading | Check EbookPage.css imported |
| Share link opens in page | URL format incorrect | Verify `?ref=chapter-{id}` format |

---

## Validation Sign-Off

**Scenario 1 (US1): Completed**
- Date: _______________
- Tester: _______________
- Notes: _______________

**Scenario 2 (US2): Completed**
- Date: _______________
- Tester: _______________
- Notes: _______________

**Scenario 3 (US3): Completed**
- Date: _______________
- Tester: _______________
- Notes: _______________

**Scenario 4 (US4): Completed**
- Date: _______________
- Tester: _______________
- Notes: _______________

**Scenario 5 (US5): Completed**
- Date: _______________
- Tester: _______________
- Notes: _______________

---

**All Scenarios Passed:** _______________  
**Ready for Staging Deployment:** _______________

---

## Related Documentation
- Spec 007 Main: `spec.md`
- Implementation Plan: `plan.md`
- Data Models: `data-model.md`
- Accessibility: `accessibility-audit.md`
- Code Contract: `contracts/`
