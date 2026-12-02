# Book Distribution API Endpoints

API handlers for Spec 007: Book Distribution Pages feature.

## Endpoints (Phase Implementation Order)

### Phase 3: Newsletter (User Story 1)
- `subscribe-newsletter.ts` - POST /api/subscribe-newsletter → Email verification
- `verify-newsletter-token.ts` - POST /api/verify-newsletter-token → Activate subscription

### Phase 4: Ebook Access (User Story 2)
- `subscribe-read-draft.ts` - POST /api/subscribe-read-draft → Send verification link
- `verify-token.ts` - POST /api/verify-token → Create reader session

### Phase 7: Sharing (User Story 4)
- (Referral tracking via query params, no dedicated endpoint)

## Shared Services

All endpoints use services from `netlify/functions/lib/`:
- `mailgun-client.ts` - Email service
- `blobs-store.ts` - Session/token storage
- `token-generator.ts` - Secure token creation
- `email-templates.ts` - Email HTML builder
- `response-handler.ts` - Standardized API responses
- `models/` - Data schemas and validation

## Request/Response Contracts

See `.github/specs/007-book-distribution-pages/contracts/` for:
- `email-subscription-contract.json` - Subscribe requests/responses
- `session-token-contract.json` - Session token format
- `shared-link-contract.json` - Shared link structure

## Error Handling

All endpoints use `response-handler.ts` for consistent error responses:

```json
{
  "success": false,
  "error": "INVALID_EMAIL",
  "message": "Email is invalid",
  "code": 400
}
```

## Testing

E2E tests in `tests/reader-access/` validate complete flows:
- Newsletter: signup → verify email → confirmation
- Ebook: draft signup → verify → session created
- Sharing: chapter link → redirect → new signup
