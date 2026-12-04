# Reader access premium edition — Decisions and provenance

## Bounded direction

This specification extends Spec 005 reader access with premium features:
- Paid subscription tier with payment processing
- Offline manuscript download (ePub, PDF, plain-text)
- Cross-device reading progress synchronisation
- Subscription lifecycle management

Free-tier access from Spec 005 remains unchanged.

## Unresolved decisions (awaiting owner interview)

1. **Payment processor selection** — Stripe, Square, Braintree, or other? Integration complexity, fees, regional support, PSD2/3DS compliance trade-offs.

2. **Subscription pricing** — Monthly amount, annual amount, trial period (if any), annual discount structure, regional pricing variations.

3. **Offline format priority** — Which format ships first (ePub vs PDF vs plain-text)? File size, accessibility, reader device compatibility trade-offs.

4. **Device limit** — Maximum concurrent devices with active reading progress? Unlimited, 5-device limit, 1-device-at-a-time, or per-subscription-tier limits?

5. **Lapsed-account recovery** — 7-day grace period before feature suspension: should cancelled subscriptions be re-activatable on demand, or require new purchase?

6. **Manuscript versioning for offline** — When Ash releases a new chapter or edition update, how are offline readers notified? Force re-download, optional update, version pinning?

7. **Invoice and tax** — Will invoices be generated? Tax calculation (VAT/GST in reader's jurisdiction)? Deferred to payment processor or handled separately?

8. **Refund policy** — No refund for mid-cycle cancellation (stated in RA-P-002); exceptions for technical failures or duplicates?

---

## Approval distinctions

Specification and requirements documentation are drafted above. They do not approve implementation, payment processor selection, pricing, payment provisioning, marketing messaging, subscription provisioning, invoice generation or deployment.

Owner decision interview is next step (scheduled separately).
