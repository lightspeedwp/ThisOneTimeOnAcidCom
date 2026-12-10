# Implementation Plan: Book Distribution Pages
**Spec 007: Book Distribution Pages**

| **Branch**: `007-book-distribution-pages` | **Date**: 2026-12-01 | **Spec**: [spec.md](./spec.md) |

**Input**: Extend Spec 004 with Newsletter, Read the Draft landing, and Ebook reader pages to support email-driven book distribution strategy with email verification gating.

---

## Summary

Build five new pages (Newsletter, Newsletter Thank-You, Read the Draft, Read the Draft Thank-You, Ebook Reader) supporting an email-verified distribution strategy. Use Mailgun for email subscriptions and verification, Netlify Blobs for session management, and localStorage for reader state (bookmarks, theme, progress). Implement token-based authentication (24-hour verification, 30-day sessions), responsive design for mobile/tablet/desktop, and analytics tracking for conversion funnels and reader engagement.

**Technical Approach:**
- **Email:** Mailgun API for subscription management and transactional emails
- **Sessions:** Stateless token-based auth via Netlify Blobs (no user accounts)
- **Storage:** localStorage for client-side data (bookmarks, theme, reading progress)
- **Frontend:** React + Tailwind CSS + next-themes (existing stack)
- **Analytics:** Track email signups, verifications, chapter reads, bookmarks, shares

---

## Technical Context

**Language/Version:** TypeScript with React 19.3.1, Node.js 24+

**Primary Dependencies:**
- `mailgun.js` v9.3.0 (email platform)
- `@netlify/blobs` v11.1.6 (session storage)
- `next-themes` v0.4.6 (theme management)
- `react-router` v8.5.0 (page routing)
- `react-hook-form` v7.90.0 (form handling)
- Tailwind CSS v4.1.12 (styling)
- Vitest + Playwright (testing)

**Storage:**
- Netlify Blobs: Subscriber records, verification tokens, reader sessions
- localStorage: Bookmarks, reading progress, theme preference
- No database required for MVP (Blobs sufficient)

**Testing:**
- Vitest for unit tests (React components, utilities)
- Playwright for E2E tests (full workflows: signup → verify → read)
- Contract tests for API contracts (JSON schema validation)

**Target Platform:** Web browser (desktop, tablet, mobile)

**Project Type:** Web application (frontend + lightweight API endpoints)

**Performance Goals:**
- Chapter navigation: <2 seconds per page
- Verification flow: Emails sent within 60 seconds
- Theme toggle: Instant (<100ms)
- Mobile FCP (First Contentful Paint): <2 seconds
- Mobile LCP (Largest Contentful Paint): <3 seconds

**Constraints:**
- Must work on mobile (<768px) with no horizontal scrolling
- Touch targets: 44px minimum height/width
- WCAG 2.2 AA compliance required
- Email delivery rate: 99%+ (via Mailgun)
- Session TTL: Exactly 30 days (no sliding window)
- Verification link expiry: Exactly 24 hours

**Scale/Scope:**
- 5 main pages (Newsletter, Thank-You, Read the Draft, Thank-You, Ebook)
- 4 key entities (Subscriber, Reader Session, Bookmark, Reading Progress)
- P1: 6 user stories (signup, verification, email flow)
- P2: 4 user stories (navigation, bookmarks, theme, progress)
- P3: 2 user stories (sharing, referral tracking)
- ~2,000-3,000 LOC for MVP

---

## Constitution Check

✅ **PASSED** - All requirements met for feature implementation:
- Use existing Mailgun integration (already in dependencies)
- Use existing next-themes library (already in dependencies)
- Use existing React Router (already in dependencies)
- Use Netlify Blobs for session storage (already integrated)
- No external database required
- No breaking changes to existing code
- Fits within web application architecture
- Testing strategy aligns with project (Vitest + Playwright)
- No new language or platform requirements

---

## Project Structure

### Documentation (this feature)

```text
.github/specs/007-book-distribution-pages/
├── spec.md                           # Feature specification (complete)
├── plan.md                           # This file (implementation plan)
├── research.md                       # Phase 1 output: Technology choices
├── data-model.md                     # Phase 1 output: Entity definitions
├── quickstart.md                     # Phase 1 output: Validation scenarios
├── contracts/
│   ├── email-subscription-contract.json    # API request/response format
│   ├── session-token-contract.json        # Session token format
│   ├── localstorage-schema.json           # localStorage structure
│   └── shared-link-contract.json          # Shared link format
└── tasks.md                          # Phase 2 output (from /speckit.tasks)
```text
### Source Code (repository root)

```text
src/
├── pages/
│   ├── Newsletter.tsx               # /newsletter page
│   ├── NewsletterThankYou.tsx       # /newsletter/thank-you page
│   ├── ReadTheDraft.tsx             # /read-the-draft page
│   ├── ReadTheDraftThankYou.tsx     # /read-the-draft/thank-you page
│   └── Ebook.tsx                   # /ebook reader with chapters
│
├── components/
│   ├── Newsletter/
│   │   ├── NewsletterForm.tsx       # Email form for /newsletter
│   │   └── NewsletterForm.test.tsx
│   ├── Ebook/
│   │   ├── ChapterContent.tsx       # Chapter display
│   │   ├── ChapterNavigation.tsx    # Previous/Next buttons
│   │   ├── TableOfContents.tsx      # Chapter list
│   │   ├── BookmarkButton.tsx       # Bookmark toggle
│   │   ├── ThemeToggle.tsx          # Light/Dark toggle
│   │   └── EbookReader.tsx          # Main reader component
│   ├── Forms/
│   │   ├── EmailForm.tsx            # Reusable email form
│   │   └── FormErrorMessage.tsx
│   └── Layout/
│       ├── AuthGuard.tsx            # Protect /ebook route
│       └── RespectiveLayout.tsx     # Responsive wrapper
│
├── hooks/
│   ├── useAuthentication.ts         # Check session token
│   ├── useBookmarks.ts              # Manage bookmarks in localStorage
│   ├── useReadingProgress.ts        # Manage reading progress
│   ├── useTheme.ts                  # Theme toggle and persistence
│   └── useVerification.ts           # Handle verification flow
│
├── services/
│   ├── api.ts                       # API client for subscription/verification
│   ├── mailgun.ts                   # Mailgun integration (backend)
│   ├── verification.ts              # Token generation and validation
│   └── analytics.ts                 # Event tracking
│
├── utils/
│   ├── localStorage.ts              # Typed localStorage helpers
│   ├── validation.ts                # Email and token validation
│   ├── date.ts                      # TTL calculation
│   └── constants.ts                 # Page URLs, event names
│
└── styles/
```text
└── ebook-theme.css              # Theme variables for light/dark
```text

tests/
├── unit/
│   ├── components/Newsletter*.test.tsx
│   ├── components/Ebook*.test.tsx
│   ├── hooks/*.test.ts
│   ├── services/*.test.ts
│   └── utils/*.test.ts
├── integration/
│   ├── newsletter-flow.test.ts      # Signup → verify → active
│   ├── read-the-draft-flow.test.ts  # Signup → verify → ebook
│   └── reader-flow.test.ts          # Navigation → bookmarks → persist
└── e2e/
```text
├── newsletter.spec.ts           # Playwright: full flow
```text
```text
├── read-the-draft.spec.ts       # Playwright: full flow
```text
```text
└── ebook-reader.spec.ts         # Playwright: full flow
```text
```text
**Structure Decision:** Single repository (web application) with feature-based folders. No separate backend service needed (uses Netlify Blobs). Testing organized by type (unit, integration, E2E).

---

## Implementation Phases

### Phase 1: Design & Validation (This Sprint)

**Deliverables:**
- ✅ research.md - Technology choices and best practices
- ✅ data-model.md - Complete entity definitions and relationships
- ✅ contracts/ - Four JSON schema files for API and storage contracts
- ✅ quickstart.md - 14 validation scenarios proving P1/P2/P3 features
- ✅ plan.md - This implementation plan (Phase 1-5 roadmap)

**Duration:** 1 day

**Gate:** Constitution check and design review. Proceed to Phase 2 once approved.

**Approval:** [@ash] via PR review

---

### Phase 2: Infrastructure & Scaffolding

**Deliverables:**
- tasks.md - Detailed task breakdown (from /speckit.tasks)
- API endpoints scaffolded:
  - `POST /api/subscribe` (email form submission)
  - `GET /api/verify?token=...` (email verification)
  - `POST /api/admin/status` (session validation, optional)
- Netlify Blobs configured for session storage
- Mailgun integration verified (send test emails)
- Component folder structure created
- Routing configured in React Router

**Duration:** 1-2 days

**Acceptance Criteria:**
- All API endpoints accept requests and return proper error responses
- Mailgun API credentials working (test email sends)
- Netlify Blobs accessible from API
- React Router has 5 new routes configured
- Component folders created with scaffolding
- All imports resolve without errors
- Build succeeds (`npm run build`)

**Deliverables Commit:** Scaffolding + infrastructure setup

---

### Phase 3: Newsletter Pages (P1 Core)

**Features:**
- Newsletter signup form (`/newsletter`)
- Email verification flow (token → active subscription)
- Newsletter thank-you page (`/newsletter/thank-you`)
- Mailgun list segmentation (Newsletter vs. Waitlist)

**Deliverables:**
- NewsletterForm.tsx + tests
- NewsletterThankYou.tsx
- POST /api/subscribe endpoint
- GET /api/verify endpoint (email verification)
- Verification email template
- Error handling (duplicate emails, Mailgun errors)
- Analytics events (signup_started, email_submitted, verified, subscribed)

**Duration:** 2-3 days

**Acceptance Criteria:**
- Scenario 1.1: Newsletter form submits successfully (SC-001)
- Scenario 1.2: Verification email sent <60 seconds (SC-002)
- Scenario 1.3: Email verification creates active subscription
- Scenario 1.4: Newsletter thank-you page displays correctly
- Scenario 2.6: Newsletter thank-you page contains next steps
- Form validation works (invalid emails rejected)
- Duplicate prevention (same email → friendly error)
- All 6 unit tests for NewsletterForm pass
- Mobile responsive on all breakpoints

**Validation:** Scenarios 1.1-1.3, 2.6 must pass

**Deliverables Commit:** Newsletter pages + email flow

---

### Phase 4: Read the Draft Pages (P1 Core)

**Features:**
- Read the Draft landing page (`/read-the-draft`)
- Book preview + Chapter 1 teaser (500-1000 words)
- Email capture form for ebook access
- Email verification flow (same as newsletter)
- Ebook reader page scaffolding (`/ebook` with auth guard)
- Session creation (30-day expiry)

**Deliverables:**
- ReadTheDraft.tsx with book preview + form
- Ebook.tsx scaffolding with auth guard
- AuthGuard.tsx component (check session token)
- useAuthentication.ts hook
- useVerification.ts hook
- Chapter 1 teaser content
- Responsive design for mobile/tablet/desktop
- Analytics events (landing_viewed, email_submitted, verified, access_granted)

**Duration:** 2-3 days

**Acceptance Criteria:**
- Scenario 1.4: Landing page displays correctly (book, teaser, form)
- Scenario 1.5: Read the Draft email flow works end-to-end
- Scenario 1.6: Unauthenticated access redirects to landing page
- Form validation works
- Book cover displays correctly
- Teaser text readable (typography, line height, contrast)
- Mobile responsive (no horizontal scroll)
- Touch targets 44px+ on mobile
- Verification link creates session with correct TTL
- Session token stored in localStorage

**Validation:** Scenarios 1.4-1.6 must pass

**Deliverables Commit:** Read the Draft pages + ebook scaffolding

---

### Phase 5: Ebook Reader & Reader Experience (P2 Core)

**Features:**
- Complete ebook reader with all chapters
- Table of contents (expandable on mobile)
- Chapter navigation (Previous/Next buttons)
- Bookmark functionality (save to localStorage)
- Theme toggle (light/dark, next-themes)
- Reading progress tracking (persist current chapter)
- Responsive layout for mobile/tablet/desktop

**Deliverables:**
- ChapterContent.tsx (render chapter with typography)
- ChapterNavigation.tsx (Previous/Next buttons)
- TableOfContents.tsx (chapter list, clickable)
- BookmarkButton.tsx (toggle bookmark, visual feedback)
- ThemeToggle.tsx (light/dark toggle)
- useBookmarks.ts hook (manage localStorage bookmarks)
- useReadingProgress.ts hook (save/restore chapter position)
- useTheme.ts hook (integrate with next-themes)
- Ebook.tsx integration (all components working together)
- ebook-theme.css (Tailwind dark mode styles)
- Analytics events (chapter_viewed, bookmarked, theme_toggled, session_expired)

**Duration:** 3-4 days

**Acceptance Criteria:**
- Scenario 2.1: Chapter navigation works (Previous/Next, TOC)
- Scenario 2.2: Bookmarks persist in localStorage
- Scenario 2.3: Theme toggle persists on reload
- Scenario 2.4: Reading progress persists on reload
- Scenario 2.5: Email verification is idempotent
- All chapters 1-N load in <2 seconds
- Theme toggle instant (<100ms)
- Mobile layout: single column, no horizontal scroll
- Touch targets 44px+ on mobile
- Light and dark themes meet WCAG AAA contrast
- Bookmarks display with chapter number, title, date
- Previous button disabled on Chapter 1
- Next button disabled on last chapter
- Scroll position resets on chapter change
- localStorage operations tested

**Validation:** Scenarios 2.1-2.5 must pass

**Deliverables Commit:** Ebook reader + reader experience

---

### Phase 6: Sharing & Referral (P3 Growth)

**Features:**
- Share button on each chapter (email, copy, social)
- Shared link format with referral tracking (`?chapter=N&ref=share_source`)
- Redirect unauthenticated visitors to landing page
- Referral analytics tracking
- Share referral dashboard (optional MVP+)

**Deliverables:**
- ShareButton.tsx (email, copy, social options)
- Shared link redirect logic in Ebook.tsx
- Analytics events (chapter_shared, shared_link_clicked, shared_link_redirect, signup_from_shared_link)
- Error handling (invalid chapter IDs, expired links)
- Documentation for share flow

**Duration:** 1-2 days

**Acceptance Criteria:**
- Scenario 3.1: Share chapter link with tracking
- Scenario 3.2: Shared link redirects unauthenticated users
- Share button visible on each chapter
- Share options (email, copy, social) work correctly
- Link includes chapter ID and ref source
- Link format: `/ebook?chapter=N&ref=share_source`
- Analytics events fired correctly
- Unauthenticated users redirected to landing page
- After verification, full access to all chapters

**Validation:** Scenarios 3.1-3.2 must pass

**Deliverables Commit:** Sharing + referral tracking

---

### Phase 7: Testing & Optimization

**Deliverables:**
- Complete unit test suite (80%+ coverage)
- Integration tests for key workflows
- Playwright E2E tests for all 5 scenarios
- Performance optimization (chapter preloading, lazy loading)
- Mobile optimization (touch targets, responsive images)
- Accessibility audit (WCAG 2.2 AA + contrast check)
- Error handling polish (friendly messages, retry logic)
- Analytics validation (event names, payload structure)

**Duration:** 2-3 days

**Acceptance Criteria:**
- All 14 quickstart scenarios pass
- Unit tests: ≥80% code coverage
- E2E tests: All major workflows green
- Mobile FCP <2s, LCP <3s
- Lighthouse score ≥90 on mobile
- WCAG AAA on text contrast (both themes)
- All error scenarios handled gracefully
- Form validation consistent
- Email delivery >99%
- No console errors

**Validation:** Full test suite passes, Quickstart report green

**Deliverables Commit:** Tests + optimizations

---

### Phase 8: Launch & Monitoring

**Deliverables:**
- Merge to `main` branch
- Deploy to production
- Monitor for errors (Sentry)
- Verify analytics pipeline
- Gather initial metrics
- Document known limitations
- Schedule Phase 2 work (optional features)

**Duration:** 1 day

**Launch Checklist:**
- All Phases 1-7 complete
- Code review approved
- All tests green (CI/CD)
- Merge conflicts resolved
- Deployment successful
- Monitoring dashboards active
- Analytics events flowing
- Email deliverability confirmed
- Performance targets met

**Post-Launch Metrics (First Week):**
- Newsletter signups: Track daily growth
- Verification rate: % of signups that verify
- Reader engagement: Avg chapters read, return visitor rate
- Shared link clicks: Growth attribution
- Error rate: <1% of requests
- Email delivery rate: >99%

---

## Risk & Mitigation

| Risk | Impact | Mitigation |

|------|--------|-----------|
| Mailgun API failures | Blocking (P1) | Implement retry logic, fallback error messages, monitoring alerts |

| Netlify Blobs unavailable | Blocking (P1) | Add local fallback, graceful degradation, status page |
| localStorage full (5MB limit) | High (P2) | Warn user when approaching limit, cleanup old bookmarks |

| Email deliverability issues | High (P1) | Whitelist domain, monitor bounce rates, adjust sending time |
| Session token expiry edge cases | Medium (P2) | Extensive testing of 24h/30d boundaries, clear error messaging |

| Mobile responsiveness | Medium (P2) | Test on real devices, Playwright screenshots, QA review |
| Theme toggle FOUC | Low (P2) | Use next-themes, inject theme script in <head> |

| Book content incomplete | Blocking | Obtain full chapter content before Phase 5 |

---

## Success Criteria

### Launch Gate (Must Have)
- ✅ All P1 scenarios pass (Scenarios 1.1-1.6)
- ✅ All P2 scenarios pass (Scenarios 2.1-2.5)
- ✅ Responsive design verified on mobile/tablet/desktop
- ✅ WCAG AAA contrast in both themes
- ✅ Email delivery rate >99%
- ✅ 90% of verification email clickers access ebook
- ✅ Zero data loss on localStorage (persist across refresh)
- ✅ All forms have error handling
- ✅ Performance targets met (chapter load <2s, theme toggle instant)

### Post-Launch Targets (Nice to Have)
- 50+ newsletter signups in first week
- 100+ readers verify email and access ebook
- 10%+ of readers bookmark chapters
- 20%+ of readers share chapters
- 5%+ of shared link clicks convert to new signups
- 50%+ return visitor rate
- <1% error rate on all endpoints

---

## Dependencies & Blockers

### External Dependencies
- Mailgun API credentials (must be configured)
- Netlify Blobs access (must be enabled)
- Book chapter content (5-10 chapters, 500-1000 words each minimum)
- Design system approval (shadcn/ui theme variables in place)

### Internal Dependencies
- React Router v8.5.0 routing must be configured
- Tailwind CSS v4 must be working
- next-themes v0.4.6 must be integrated
- Vitest + Playwright test runners must be working

### Blockers
- None identified. All dependencies met in current project.

---

## Documentation Artifacts

**Phase 1 Deliverables (This Planning Sprint):**
- ✅ research.md - Technology choices (Mailgun, Netlify Blobs, localStorage)
- ✅ data-model.md - Entity schemas and relationships
- ✅ contracts/ - 4 JSON schema files
- ✅ quickstart.md - 14 validation scenarios
- ✅ plan.md - This implementation plan

**Phase 2+ Deliverables:**
- tasks.md - Detailed tasks (from /speckit.tasks)
- Component library (Storybook)
- API documentation
- Architecture decisions record (ADR)
- Post-launch metrics dashboard

---

## Related Specifications

- **Spec 004**: Book Website Make (parent specification)
- **Vision Document**: PAGE_VISION_NEWSLETTER_READTHEDRAFT.md (approved by Ash)
- **Page Specs**:
  - NEWSLETTER_PAGE_SPEC.md
  - NEWSLETTER_THANKYOU_PAGE_SPEC.md
  - READ_THE_DRAFT_LANDING_PAGE_SPEC.md
  - EBOOK_READER_PAGE_SPEC.md

---

## Sign-Off & Next Steps

**Current Status:** ✅ Design Phase Complete

**Next Action:** Create tasks.md via `/speckit-tasks` command to break down Phase 2-8 into specific, assignable tasks.

**Approval:** [@ash] - Review plan and approve proceeding to Phase 2 (Infrastructure).

**Timeline:**
- Phase 1-2: This sprint (1-2 days design + scaffolding)
- Phase 3-5: Next 2 sprints (ebook + reader UX)
- Phase 6-8: Following sprint (sharing + launch)
- **Total:** ~3-4 weeks to production

**Team:**
- Lead: Claude Haiku 4.5
- Design Review: [@ash]
- QA: [@ash]

---

_Last updated: 2026-12-01_
