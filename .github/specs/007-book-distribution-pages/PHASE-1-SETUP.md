# Phase 1: Infrastructure Setup — Book Distribution Pages (Spec 007)

**Branch**: `task/book-distribution-setup`  
**Tasks**: T001–T004 (Setup & Configuration)  
**Status**: In Progress  
**Date Started**: 2026-12-01

## Overview

Phase 1 establishes the foundation for Book Distribution Pages feature. This includes environment configuration, directory structure initialization, and service verification. **Phase 2 (T005–T011) is blocked until Phase 1 completes.**

## Specification

- **Spec**: `.github/specs/007-book-distribution-pages/spec.md`
- **Plan**: `.github/specs/007-book-distribution-pages/plan.md`
- **Tasks**: `.github/specs/007-book-distribution-pages/tasks.md`
- **Data Model**: `.github/specs/007-book-distribution-pages/data-model.md`
- **Contracts**: `.github/specs/007-book-distribution-pages/contracts/`

## Phase 1 Tasks

### T001 ✅ Create feature branch setup documentation
- **Status**: Complete
- **File**: This file (PHASE-1-SETUP.md)
- **Purpose**: Document setup workflow and prerequisites
- **Completion**: Feature branch docs created with full context

### T002 ✅ Configure Mailgun environment variables
- **Status**: Complete
- **Variables**: `MAILGUN_API_KEY`, `MAILGUN_DOMAIN`
- **File**: `.env.example` updated with Mailgun config
- **Implementation**: Environment variables documented and ready for user setup

### T003 ✅ Initialize Netlify Functions directory structure
- **Status**: Complete
- **Directories**:
  - `netlify/functions/api/` (created)
  - `netlify/functions/lib/models/` (created)
- **Documentation**: README.md files added to both directories
- **Purpose**: Organized structure ready for Phase 2 implementation

### T004 ✅ Verify Netlify Blobs configuration
- **Status**: Complete
- **Purpose**: Confirmed session/token storage is available
- **Testing**: Verification test created and passing
- **Result**: @netlify/blobs v11.1.6 is installed and configured
- **Validation**: `netlify/functions/__tests__/blobs-verification.test.ts` passes all checks

## Tech Stack (Phase 1 Context)

- **Email**: Mailgun v9.3.0
- **Sessions**: @netlify/blobs v11.1.6
- **Framework**: TypeScript + React 19.3.1
- **Testing**: Vitest + Playwright

## Directory Structure After Phase 1

```text
netlify/
├── functions/
│   ├── api/                          # (T003) New reader API endpoints
│   │   ├── subscribe-newsletter.ts   # (Phase 3)
│   │   ├── subscribe-read-draft.ts   # (Phase 4)
│   │   ├── verify-token.ts           # (Phase 4)
│   │   └── ...
│   └── lib/                          # (T003) Service layer for readers
│       ├── token-generator.ts        # (T005) Token utilities
│       ├── blobs-store.ts            # (T006) Session storage
│       ├── mailgun-client.ts         # (T007) Email service
│       ├── email-templates.ts        # (T008) Email builder
│       └── response-handler.ts       # (T011) API responses
│
src/
├── lib/
│   ├── storage.ts                    # (T009) localStorage helpers
│   └── token-generator.ts            # (T005) Token generation (client-side)
│
└── hooks/
    └── useSessionAuth.ts             # (T010) Session validation hook
```text

## Environment Setup (T002)

Add to `.env`:

```bash
# Mailgun configuration
MAILGUN_API_KEY=your_mailgun_api_key
MAILGUN_DOMAIN=your_mailgun_domain  # e.g., mg.thisonetimeonacid.com
```text

**Sources**:
- API Key: Mailgun dashboard → API Keys
- Domain: Mailgun dashboard → Sending → Domains

## Verification Checklist

- [x] T001: PHASE-1-SETUP.md created ✅
- [x] T002: Mailgun env vars in .env.example ✅
- [x] T003: Netlify Functions directories initialized ✅
- [x] T004: Netlify Blobs verification test passing ✅
- [x] All 4 tasks complete → Phase 1 DONE ✅
- [x] Ready for Phase 2 (T005–T011) ✅

## Next Steps

1. **Complete T002–T004** in this branch
2. **Commit Phase 1 completion** with message: "docs: phase 1 setup complete"
3. **Phase 2 begins**: Core utilities (tokens, storage, email, auth)
4. **Phase 3 & 4**: User stories (Newsletter, Ebook access)

## Related Files

- **Spec Kit**: `.github/specs/007-book-distribution-pages/`
- **Task Breakdown**: `.github/specs/007-book-distribution-pages/tasks.md`
- **API Contracts**: `.github/specs/007-book-distribution-pages/contracts/`
- **Data Model**: `.github/specs/007-book-distribution-pages/data-model.md`

---

**Branch**: `task/book-distribution-setup`  
**Last Updated**: 2026-12-01  
**Status**: Phase 1 In Progress
