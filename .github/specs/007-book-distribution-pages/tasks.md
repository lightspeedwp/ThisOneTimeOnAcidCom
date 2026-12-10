# Tasks: Book Distribution Pages (Spec 007)

**Input**: Design documents from `.github/specs/007-book-distribution-pages/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4, US5)
- Include exact file paths in descriptions

## Path Conventions

- **Frontend Components**: `src/components/`
- **Pages**: `src/pages/`
- **Services/Utilities**: `src/services/` or `src/lib/`
- **API Functions**: `netlify/functions/` (Netlify Functions)
- **Tests**: `tests/` (follow project test structure)
- **Styles**: Follow existing CSS/component conventions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and feature branch setup

- [x] T001 Create feature branch docs/spec-004-contract-completion with all spec artifacts
- [x] T002 [P] Set up Mailgun environment variables (MAILGUN_API_KEY, MAILGUN_DOMAIN)
- [x] T003 [P] Initialize Netlify Functions directory structure for reader API endpoints
- [x] T004 Verify Netlify Blobs is configured for token and session storage

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Implement token generation utility in `src/lib/token-generator.ts` with crypto.randomUUID() or crypto.randomBytes(32) for 32+ character hex tokens
- [x] T006 [P] Create Netlify Blobs storage adapter in `netlify/functions/lib/blobs-store.ts` for token and session persistence with 24-hour and 30-day TTL support
- [x] T007 [P] Set up Mailgun client initialization in `netlify/functions/lib/mailgun-client.ts` with mailing list creation for `newsletter`, `waitlist`, and `read-the-draft` segments
- [x] T008 Create email template builder in `netlify/functions/lib/email-templates.ts` for verification email generation with 24-hour expiry token links
- [x] T009 [P] Implement localStorage utility in `src/lib/storage.ts` with helpers for `toa_bookmarks`, `toa_reading_progress`, `toa_theme`, and `toa_session_token`
- [x] T010 [P] Create session validation hook in `src/hooks/useSessionAuth.ts` checking localStorage for valid session token with 30-day expiry check
- [x] T011 Implement common API response handler in `netlify/functions/lib/response-handler.ts` for standardized error/success responses

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Newsletter Signup (Priority: P1) 🎯 MVP

**Goal**: Enable visitors to sign up for newsletter updates and receive verification emails

**Independent Test**: Visit `/newsletter`, enter valid email, verify form submission works, confirm verification email is sent with 24-hour link expiry

### Implementation for User Story 1

| - [x] T012 [P] [US1] Create Subscriber model/schema in `netlify/functions/lib/models/subscriber.ts` with fields: id (UUID), email (max 255, unique per source), first_name (max 100, optional), source (newsletter|waitlist|read-the-draft), status (pending|active|unsubscribed), verification_token (64 char hex), verification_token_expires_at (24-hour TTL), subscribed_at, verified_at, unsubscribed_at, mailgun_member_id, metadata object |
- [x] T013 [P] [US1] Create newsletter subscribe API handler in `netlify/functions/api/subscribe-newsletter.ts` that: validates email format, generates verification token with 24-hour expiry, creates Subscriber record in Blobs with pending status, creates Mailgun list member with metadata `source=newsletter`, sends verification email via Mailgun
- [x] T014 [US1] Create Newsletter signup page component in `src/pages/NewsletterPage.tsx` with: email input field (validation on blur), optional first_name field, "Subscribe to Updates" button, error handling for invalid emails and duplicate subscriptions, success redirect to `/newsletter/thank-you`
- [x] T015 [P] [US1] Create newsletter thank-you page component in `src/pages/NewsletterThankYouPage.tsx` with: confirmation message, next-step instructions, link back to home
- [x] T016 [P] [US1] Add newsletter form styling in `src/components/NewsletterForm.css` with responsive design for mobile (<768px), tablet (768-1023px), desktop (≥1024px), touch targets ≥44px
- [x] T017 [US1] Add `/newsletter` and `/newsletter/thank-you` route mappings in main app router

**Checkpoint**: Newsletter signup flow complete and independently testable

---

## Phase 4: User Story 2 - Read the Draft Landing & Ebook Access (Priority: P1) 🎯 MVP

**Goal**: Enable visitors to access ebook chapters after email verification through Read the Draft landing page

**Independent Test**: Complete flow: `/read-the-draft` → email signup → verification email → verify link → redirect to `/ebook` → view chapters

### Implementation for User Story 2

| - [x] T018 [P] [US2] Create Reader Session model/schema in `netlify/functions/lib/models/reader-session.ts` with fields: id (UUID), email (max 255, unique), session_token (64 char hex, unique), created_at (ISO 8601 UTC), expires_at (created_at + 30 days exactly), verified_at (between created_at and now), last_activity_at (optional), source (read-the-draft|newsletter), browser_fingerprint (optional 128 char) |
- [x] T019 [P] [US2] Create verification token API handler in `netlify/functions/api/verify-token.ts` that: validates token against Blobs store, checks 24-hour expiry, marks token as consumed (single-use), creates Reader Session with 30-day expiry, returns session_token for client storage
- [x] T020 [P] [US2] Create subscribe-read-the-draft API handler in `netlify/functions/api/subscribe-read-draft.ts` that: validates email format, generates verification token with 24-hour expiry, creates Subscriber record with source=read-the-draft, sends verification email with `/read-the-draft?verify={token}` link
- [x] T021 [P] [US2] Create Read the Draft landing page in `src/pages/ReadTheDraftPage.tsx` with: book cover image, pitch text, Chapter 1 teaser (500-1000 words), email signup form, "Get Free Access" button, error handling, success state showing "Check your email for verification link"
- [x] T022 [US2] Create Ebook reader page in `src/pages/EbookPage.tsx` with: session auth check (redirect to `/read-the-draft` if no valid token), chapter table of contents in sidebar, current chapter display, Previous/Next navigation buttons, chapter info display ("Chapter X of Y")
- [x] T023 [P] [US2] Create Chapter component in `src/components/Chapter.tsx` displaying chapter title and content with: proper typography (readable fonts, 1.6-1.8 line height), paragraph spacing (1.5em), responsive font sizes (desktop 18px, mobile 16px), chapter end marker
- [x] T024 [P] [US2] Create TableOfContents component in `src/components/TableOfContents.tsx` with: chapter list with numbers and titles, current chapter highlighting, click to jump to chapter, sticky positioning on desktop (≥768px), hamburger menu on mobile
- [x] T025 [US2] Add query param handler in app router to detect `?verify={token}` on `/read-the-draft` and auto-trigger verification flow
- [x] T026 [P] [US2] Add Read the Draft form styling in `src/components/ReadTheDraftForm.css` with responsive design and touch targets ≥44px
- [x] T027 [P] [US2] Add Ebook reader styling in `src/styles/ebook-reader.css` with: sidebar layout for desktop, hamburger navigation for mobile, chapter content container with max-width 700-800px on desktop, full-width with 16px margins on mobile
- [x] T028 [US2] Add `/read-the-draft` and `/ebook` route mappings in main app router

**Checkpoint**: Complete book distribution flow working (signup → verification → access chapters)

---

## Phase 5: User Story 5 - Newsletter Email Verification (Priority: P2)

**Goal**: Complete the newsletter signup flow with email verification and thank-you confirmation

**Independent Test**: Sign up on `/newsletter`, verify email link, confirm subscription status updates in email platform

### Implementation for User Story 5

- [x] T029 [US5] Create newsletter verification handler in `netlify/functions/api/verify-newsletter-token.ts` that: validates newsletter-specific token, marks Subscriber status as active, updates Mailgun member list, sets verified_at timestamp
- [x] T030 [P] [US5] Update Subscriber model validation to enforce status=pending has verification_token and status!=pending has no verification_token
- [x] T031 [US5] Add verification query param handler on `/newsletter` page to detect `?verify={token}` and auto-trigger newsletter verification
- [x] T032 [P] [US5] Create duplicate subscription error message component in `src/components/DuplicateSubscriptionError.tsx` displaying "Email already subscribed" with retry option

**Checkpoint**: Newsletter verification complete with proper state management

---

## Phase 6: User Story 3 - Chapter Navigation & Reading Progress (Priority: P2)

**Goal**: Enable readers to navigate chapters, save bookmarks, toggle theme, and preserve reading progress

**Independent Test**: Log in, navigate chapters, bookmark chapters, toggle theme, refresh page, verify all state persists

### Implementation for User Story 3

- [x] T033 [P] [US3] Implement chapter navigation logic in `src/lib/chapter-navigation.ts` with: next/previous chapter functions, bounds checking (disable prev on first, disable next on last), chapter position reset to top
- [x] T034 [P] [US3] Create useBookmarks hook in `src/hooks/useBookmarks.ts` that: reads/writes `toa_bookmarks` from localStorage, provides add/remove bookmark functions, persists unlimited bookmarks (no limit enforced), returns current bookmarks array
| - [x] T035 [P] [US3] Create useTheme hook in `src/hooks/useTheme.ts` that: reads/writes `toa_theme` (light|dark) from localStorage, persists user preference across page reloads, provides toggle function |
- [x] T036 [P] [US3] Create useReadingProgress hook in `src/hooks/useReadingProgress.ts` that: reads/writes `toa_reading_progress` (chapter_id + last_visit timestamp) from localStorage, restores last-read chapter on page load, updates on chapter change
- [x] T037 [US3] Add Bookmark button to Chapter component in `src/components/Chapter.tsx` that: shows bookmark state (filled/outline icon), calls useBookmarks to add/remove, shows toast notification
- [x] T038 [P] [US3] Create BookmarksList component in `src/components/BookmarksList.tsx` with: list of bookmarked chapters, click to jump to chapter, delete bookmark button for each
- [x] T039 [P] [US3] Add Theme toggle button to Ebook reader header in `src/components/EbookReaderNav.tsx` with: light/dark mode icons, calls useTheme toggle, persists preference
- [x] T040 [US3] Add CSS for dark mode in `src/styles/ebook-dark-mode.css` with: dark background, light text, all UI elements adapted, good contrast for readability
- [x] T041 [P] [US3] Update Ebook reader to restore reading position on mount using useReadingProgress hook

**Checkpoint**: Complete reading experience with bookmarks, theme toggle, and progress tracking

---

## Phase 7: User Story 4 - Share Chapter (Priority: P3)

**Goal**: Enable readers to share chapter links that redirect non-verified visitors to landing page

**Independent Test**: Share chapter link, click in incognito window, verify redirect to `/read-the-draft` with optional referral tracking

### Implementation for User Story 4

- [x] T042 [P] [US4] Create Share button component in `src/components/ShareButton.tsx` with: click handler showing share options (email, copy link, social), share link format: `/read-the-draft?ref=chapter-{chapterId}`, fallback link copy functionality
- [x] T043 [US4] Add shared link redirect logic in `src/pages/ReadTheDraftPage.tsx` to detect `?ref=chapter-{chapterId}` param and store referral source (optional analytics tracking)
- [x] T044 [P] [US4] Create Analytics event handler in `src/hooks/useAnalytics.ts` to track: `chapter_shared` event with chapter_id and share method
- [x] T045 [US4] Add Share button to Chapter component in `src/components/Chapter.tsx` calling ShareButton component

**Checkpoint**: Sharing functionality complete with referral tracking

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and validations across all user stories

- [ ] T046 [P] Run quickstart.md validation scenarios: test all five user stories end-to-end
- [x] T047 [P] [P] Add error boundary component in `src/components/ErrorBoundary.tsx` for graceful error handling across pages
- [x] T048 Implement 24-hour token expiry warning: show friendly message if verification link expired on `/read-the-draft?verify={expired-token}`, offer "Send me a new link"
- [x] T049 [P] Add analytics tracking in `src/hooks/useAnalytics.ts` for: newsletter signups, newsletter verifications, read-the-draft signups, ebook access events, chapter navigation, bookmark usage, theme preference, sharing
- [x] T050 [P] Accessibility audit of all components for WCAG 2.2 AA compliance: color contrast (4.5:1 for text), heading hierarchy, form labels, touch targets ≥44px, keyboard navigation (audit completed in `.github/specs/007-book-distribution-pages/accessibility-audit.md`)
- [x] T051 [P] Add empty state UIs: no chapters loaded, no bookmarks yet, session expired
- [x] T052 Test responsive design on all breakpoints: mobile (<768px), tablet (768-1023px), desktop (≥1024px) (testing summary in `responsive-testing-summary.md`)
- [x] T053 [P] Update documentation in `.github/specs/007-book-distribution-pages/` with: implementation notes, deployment checklist, monitoring setup (created `implementation-guide.md`)
- [ ] T054 Verify all Mailgun integrations working in staging: list creation, member creation, email sending, bounce handling

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - US1 (Newsletter): P1 priority, start immediately after Foundational
  - US2 (Ebook): P1 priority, start immediately after Foundational (can run in parallel with US1)
  - US5 (Newsletter Verification): P2, can start after US1 models complete
  - US3 (Reading Experience): P2, can start after US2 Ebook page complete
  - US4 (Sharing): P3, can start after US3 Chapter component complete
- **Polish (Phase 8)**: Depends on desired user stories being complete

### Within Each User Story

- Models → Services → Pages/Components → Integration
- Tests (if requested) written and failing before implementation
- Each user story independently testable before moving to next

### Parallel Opportunities

**Setup Phase**: T002, T003 can run in parallel (different services)

**Foundational Phase:**
- T005, T006, T007, T009, T010 marked [P] can run in parallel
- T008 and T011 have no cross-dependencies with others

**After Foundational**:
- US1 (Phase 3) and US2 (Phase 4) can run in parallel (different pages/flows)
- T012-T017 in US1 can partially parallelize: T012 (model) → T013-T014 can follow
- T018-T027 in US2 can partially parallelize: T018-T020 (models) → T021-T027 can follow

**Within Component Development**:
- Component styling (T016, T026-T027, T040) can run in parallel
- API handlers (T013, T020, T029) can run in parallel
- UI components (T015, T022-T024, T042) can run in parallel with backend work

---

## Parallel Example: Complete Foundations Phase

```bash
# Launch all foundational tasks together (all marked [P])
Task: T005 - Token generator
Task: T006 - Blobs storage adapter
Task: T007 - Mailgun client
Task: T009 - localStorage utility
Task: T010 - Session validation hook

# Run sequentially (dependencies):
Task: T008 - Email template builder (after T006, T007)
Task: T011 - API response handler (after T006)
```text
---

## Parallel Example: Foundational + US1 + US2

```bash
# After Foundational complete:

# US1 Newsletter - parallel models work
Task: T012 - Subscriber model (US1)
Task: T014 - Newsletter form UI (US1)
Task: T016 - Newsletter styling (US1)

# US2 Ebook - parallel models work
Task: T018 - Reader Session model (US2)
Task: T021 - Read the Draft page (US2)
Task: T027 - Ebook styling (US2)

# Sequential dependencies within stories:
Task: T013 - Subscribe API (after T012 model)
Task: T019 - Verify token API (after T018 model)
```text
---

## Implementation Strategy

### MVP First (User Stories 1 & 2 Only - P1 Priority)

1. ✅ Complete Phase 1: Setup
2. ✅ Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. ✅ Complete Phase 3: User Story 1 (Newsletter signup)
4. ✅ Complete Phase 4: User Story 2 (Ebook access)
5. **STOP and VALIDATE**: Test both stories independently
6. Deploy/demo MVP with newsletter + ebook access

### Incremental Delivery (Add P2 Stories)

7. Add Phase 5: User Story 5 (Newsletter verification) → Test → Deploy
8. Add Phase 6: User Story 3 (Reading experience) → Test → Deploy

### Post-MVP (Add P3 Stories)

9. Add Phase 7: User Story 4 (Sharing) → Test → Deploy
10. Add Phase 8: Polish & cross-cutting concerns

### Validation Checkpoints

- **After US1**: Newsletter signup flow works, verification emails send
- **After US2**: Email verification works, Ebook chapters load, session persists
- **After US5**: Newsletter verification completes the loop
- **After US3**: Reading state (bookmarks, theme, progress) persists across sessions
- **After US4**: Shared links redirect non-verified users to signup
- **After Phase 8**: All stories work together, responsive on all devices, accessible

---

## Notes

- [P] tasks = different files, no dependencies on incomplete work
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- 24-hour token expiry is strict requirement from spec (FR-006, A-002)
- 30-day session duration is strict requirement from spec (A-011)
- Unlimited bookmarks (no enforcement) per spec clarification
- Responsive breakpoints: mobile <768px, tablet 768-1023px, desktop ≥1024px
- Touch targets minimum 44px per spec requirement (FR-017)
- All form validations and error messages user-friendly per spec

---

**Total Tasks**: 54
**MVP Scope (US1 + US2)**: T001-T028 (~28 tasks)
**Full Implementation**: T001-T054 (all phases)
**Estimated MVP Timeline**: 1-2 weeks (with 1-2 developers)
**Full Timeline**: 3-4 weeks (with parallel user story development)
