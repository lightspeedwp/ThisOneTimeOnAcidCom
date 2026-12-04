# Reader access specification — Premium Edition

| Field | Value |
| --- | --- |
| Proposed path | .github/specs/006-reader-access-premium/ |
| Status | Draft specification; implementation not authorised |
| Owner | Ash; This One Time on Acid personal book project |
| Baseline | main (Spec 005 Reader Access complete) |
| Language | UK English |

## Outcome

Extend Spec 005 reader access with premium features: paid subscription tier for complete offline manuscript download, cross-device reading progress synchronisation, and revenue model integration. Free tier remains unchanged (email verification, online reading only).

## Scope

Premium subscription tier with:
- Paid access purchasing and billing integration
- Complete offline manuscript delivery (ePub, PDF formats)
- Cross-device reading progress tracking and synchronisation
- Subscription lifecycle management (cancellation, renewal, lapsed accounts)
- Premium-only feature gating

Exclude: Affiliate partnerships, gift subscriptions, licence transfers, drm/watermarking, printed edition fulfilment, payment processor selection, invoice/tax compliance.

Spec 005 reader access and free-tier access remain in scope but unchanged by this specification.

## Requirements

- RA-P-001: Premium subscription requires payment processing integration with a third-party provider; reader provides payment details once per subscription, card is not stored on This One Time systems. Supabase excluded.
- RA-P-002: Subscription billing runs monthly or annual cycles; reader may change cycle or cancel at any time. Cancellation ends access at cycle end (no refunds mid-cycle). Lapsed subscriptions (failed payment) trigger notification and 7-day grace period before suspension.
- RA-P-003: Offline manuscript download available to premium subscribers only; delivery as ePub (reflowable), PDF (fixed-layout), and plain-text options. Downloaded content is device-scoped and device-revocable.
- RA-P-004: Reading progress (chapter, page position, bookmarks, highlights) synchronises across authenticated devices in real time via Broadcast Channel API (same mechanism as Spec 005 session recovery). Last-read position and device list visible to reader.
- RA-P-005: Free-tier readers see clear upgrade prompts on chapter read completion and in account settings. Upgrade flow leads to subscription checkout, then grants immediate premium access (no email verification needed; existing session carries over).
- RA-P-006: Premium subscribers retain all Spec 005 access rules: email verification is one-time (Spec 005), session lifetime is 30 days rolling (Spec 005), reader sign-out invalidates all device sessions (Spec 005).
- RA-P-007: Subscription status and billing history available in reader account dashboard. Reader may download invoice PDFs. Subscription cancellation form requires confirmation and optional feedback.
- RA-P-008: Payment processing errors and subscription state changes (active, cancelled, lapsed, re-activated) trigger notification emails with actionable next steps.

## Acceptance scenarios

Given a free-tier reader completes a chapter, when the chapter-complete view loads, then an upgrade prompt offers subscription with pricing and benefits summary.

Given a reader cancels a subscription mid-cycle, when cancellation is confirmed, then the account shows "Active until [end-of-cycle date]" and premium features become unavailable at that date.

Given a premium reader on Device A finishes chapter 5 at page 142, when they open the book on Device B, then Device B automatically jumps to chapter 5, page 142 and shows last-read timestamp.

Given a reader's payment method fails during renewal, when the system detects failure, then a notification is sent with retry instructions and a 7-day grace period before feature suspension.

## Historical requirement origins

Spec 005 owns free-tier reader access; Spec 006 extends with premium features. Historical Spec 004 identifiers remain unchanged and in scope (e.g. 004/contracts/prompt-3a-reader-access.md applies to free tier only).

Premium-tier requirements are new to this specification and have no prior versions.

## Success criteria

SC-P-001 all requirements have clear origin or are labelled new.
SC-P-002 no implementation, payment-processor integration, or deployment claim is marked complete without evidence.
SC-P-003 subscription state (active, cancelled, lapsed, grace-period) is explicit and testable before implementation.
SC-P-004 offline manuscript delivery formats (ePub, PDF) are validated against accessibility standards.
SC-P-005 cross-device progress sync leverages Spec 005 Broadcast Channel API pattern and is tested for concurrent updates.
SC-P-006 free-tier readers experience no performance or feature regression.
SC-P-007 upgrade flow does not require re-verification (single email verification per reader, Spec 005).

This documentation commit does not authorise implementation, payment-processor integration, pricing, marketing, billing provisioning or deployment.
