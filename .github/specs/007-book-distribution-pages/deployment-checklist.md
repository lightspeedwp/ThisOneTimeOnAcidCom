# Deployment Checklist & Implementation Notes

**Spec 007: Book Distribution Pages**
**T053: Documentation | T054: Mailgun Verification**

---

## Pre-Deployment Checklist

### Code Quality
- [ ] All TypeScript compiles without errors: `npm run build`
- [ ] No console errors in dev tools
- [ ] ESLint passes: `npm run lint`
- [ ] Prettier formatting applied: `npm run format`
- [ ] Git branch clean: `git status` shows no uncommitted changes

### Testing
- [ ] Unit tests pass: `npm test`
- [ ] All 5 user story scenarios pass (see `quickstart-validation.md`)
- [ ] Mobile responsive verified (see `responsive-testing.md`)
- [ ] Accessibility audit passed (see `accessibility-audit.md`)
- [ ] Performance metrics acceptable (LCP <2.5s, CLS <0.1)

### Functionality Verification
- [ ] Newsletter signup → email verification → confirmed
- [ ] Read the Draft signup → email verification → ebook access
- [ ] Chapter reading, navigation, bookmarks working
- [ ] Theme toggle persists across page refresh
- [ ] Share button generates correct referral links
- [ ] Session tokens valid for 30 days
- [ ] Verification tokens expire after 24 hours
- [ ] Error boundary catches and displays errors gracefully

### Environment Configuration
- [ ] `.env.local` has MAILGUN_API_KEY
- [ ] `.env.local` has MAILGUN_DOMAIN
- [ ] Netlify Functions deployed to staging
- [ ] Netlify Blobs configured for token storage
- [ ] All Netlify env vars set in dashboard

### Database/Storage
- [ ] Netlify Blobs connectivity verified
- [ ] Token storage working (can retrieve)
- [ ] Session storage working (30-day TTL)
- [ ] Clean slate: No test data in production

---

## Mailgun Integration Verification

### Sandbox Verification (Development)

**Configuration:**
```text
MAILGUN_API_KEY: <your-sandbox-key>
MAILGUN_DOMAIN: sandbox<uuid>.mailgun.org
```text

**Test Steps:**
1. [ ] Create sandbox account on Mailgun
2. [ ] Generate API key
3. [ ] Add to `.env.local`
4. [ ] Test email sending:
   ```bash
   # In Node REPL
   const mailgun = require('mailgun.js');
   const client = mailgun.client({username: 'api', key: 'YOUR_KEY'});
   client.messages.create('sandbox.mailgun.org', {
     from: 'noreply@example.com',
     to: 'test@example.com',
     subject: 'Test',
     text: 'Hello'
   });
   ```

**Verify:**
- [ ] Email received within 2 seconds
- [ ] Email headers correct (From, Subject, etc.)
- [ ] No spam folder landing
- [ ] Sandbox limitations understood (100 emails/day limit)

### Production Verification (Staging)

**Configuration:**
```text
MAILGUN_API_KEY: <your-production-key>
MAILGUN_DOMAIN: example.com (or mail.example.com)
```text

**Setup Steps:**
1. [ ] Purchase domain or add subdomain
2. [ ] Configure DNS records (MX, CNAME, TXT)
   - MX record: `10 mxa.mailgun.org`
   - MX record: `10 mxb.mailgun.org`
3. [ ] Mailgun verifies domain (~24 hours)
4. [ ] Add API key to staging environment

**DNS Records (Example):**
```text
Type    Name              Value
MX      mail              10 mxa.mailgun.org
MX      mail              10 mxb.mailgun.org
CNAME   email.example.com mg.example.com
TXT     mg.example.com    <mailgun-verification>
```text

**Verify:**
- [ ] Domain verified in Mailgun dashboard
- [ ] Test email sends from `noreply@example.com`
- [ ] Email arrives within 2 seconds
- [ ] "From" address shows `noreply@example.com`
- [ ] Spam checking passes (no flags)
- [ ] Bounce handling works
- [ ] Rate limiting appropriate (adjust as needed)

### Mailing Lists Setup

**Create Lists in Mailgun:**

```bash
# Newsletter subscribers
POST /mailgun.org/lists
  Address: newsletter@example.com
  Description: Newsletter subscribers

# Waitlist subscribers
POST /mailgun.org/lists
  Address: waitlist@example.com
  Description: Waitlist subscribers

# Read-the-draft subscribers
POST /mailgun.org/lists
  Address: read-draft@example.com
  Description: Read the Draft subscribers
```text

**Verify:**
- [ ] All 3 lists created
- [ ] Lists accessible via API
- [ ] Members can be added programmatically
- [ ] Webhooks configured for bounces

### Email Template Verification

**Newsletter Verification Email:**
- [ ] From: `noreply@example.com`
- [ ] Subject: "Verify Your Email - Subscribe to Our Newsletter"
- [ ] Body: Clear instructions, verification link
- [ ] Link format: `https://example.com/newsletter?verify={token}`
- [ ] Token expires after 24 hours
- [ ] HTML rendering: Correct in Gmail, Outlook, Apple Mail

**Read-the-Draft Verification Email:**
- [ ] From: `noreply@example.com`
- [ ] Subject: "Verify Your Email - Get Free Access to This One Time on Acid"
- [ ] Body: Clear instructions, verification link
- [ ] Link format: `https://example.com/read-the-draft?verify={token}`
- [ ] Token expires after 24 hours
- [ ] Books/chapter info in email body

### Bounce & Complaint Handling

**Configure Webhooks in Mailgun:**

| Event | Webhook URL | Actions |
|-------|------------|---------|
| Bounce | `/webhook/mailgun/bounce` | Mark subscriber inactive |
| Complaint | `/webhook/mailgun/complaint` | Unsubscribe user |
| Unsubscribe | `/webhook/mailgun/unsubscribe` | Update list status |

**Verify:**
- [ ] Webhook endpoints created
- [ ] Mailgun dashboard shows webhook registrations
- [ ] Test bounce handling (bounce API call)
- [ ] Subscriber marked inactive after bounce
- [ ] Complaint handling removes from list

### Rate Limiting & Quotas

**Recommended Limits:**
- [ ] Sandbox: 100 emails/day (default)
- [ ] Production: 1,000-10,000/day (depends on scale)

**Monitor:**
- [ ] API rate limit: 300 requests/minute
- [ ] Email sending: Check daily quota
- [ ] Enable alerts for near-quota

**Commands:**
```bash
# Check domain stats
curl -s --user 'api:YOUR_KEY' \
  https://api.mailgun.net/v3/example.com/stats?event=sent
```text

---

## Implementation Notes

### Session Token Expiry (30 days)
```typescript
// In reader-session.ts
const expiry = new Date();
expiry.setDate(expiry.getDate() + 30); // Exactly 30 days
```text

**Verification:**
- [ ] Sessions created with expires_at exactly 30 days out
- [ ] Expired sessions redirect to `/read-the-draft`
- [ ] No grace period (hard cutoff)

### Verification Token Expiry (24 hours)
```typescript
// In subscriber.ts & verification flow
const expiry = new Date();
expiry.setHours(expiry.getHours() + 24); // Exactly 24 hours
```text

**Verification:**
- [ ] Tokens created with expires_at exactly 24 hours out
- [ ] Expired tokens show friendly error message
- [ ] Users prompted to request new token
- [ ] No re-use of expired tokens (single-use)

### Single-Use Tokens
```typescript
// In verify-token.ts
await blobsStore.delete(`verification-token:${token}`);
// Delete immediately after verification, before creating session
```text

**Verification:**
- [ ] Token deleted immediately on verification
- [ ] Re-clicking same link gives "token not found" error
- [ ] New email generates new token
- [ ] No token reuse attacks possible

### Reading Progress Persistence
```typescript
// In useReadingProgress hook
const progress = {
  chapter_id: 'ch2',
  chapter_number: 2,
  last_visit: Date.now(),
};
localStorage.setItem('toa_reading_progress', JSON.stringify(progress));
```text

**Verification:**
- [ ] Progress saved on chapter change
- [ ] Progress restored on page load
- [ ] Timestamp updates on each visit
- [ ] Data persists across sessions

### Analytics Queueing
```typescript
// In useAnalytics hook
const events = JSON.parse(localStorage.getItem('toa_analytics_queue') || '[]');
events.push(event);
localStorage.setItem('toa_analytics_queue', JSON.stringify(events));
```text

**Verification:**
- [ ] Events queue in localStorage
- [ ] Queue persists across page loads
- [ ] Events include timestamp and session_token
- [ ] Ready for batch send to backend

---

## Monitoring & Alerts

### Uptime Monitoring
- [ ] Set up Uptime Robot for `/read-the-draft` and `/ebook` routes
- [ ] Alert email configured for downtime
- [ ] 5-minute check interval

### Error Logging
- [ ] Sentry configured and tracking errors
- [ ] Error boundary logs to console in dev
- [ ] Critical errors (500s) sent to ops team

### Email Delivery Monitoring
- [ ] Mailgun dashboard: "Sent" metrics
- [ ] Check daily sending volume
- [ ] Monitor bounce rate (<2% acceptable)
- [ ] Alert if bounce rate spikes

### Performance Monitoring
- [ ] Lighthouse CI checks before deployment
- [ ] Core Web Vitals tracked (LCP, INP, CLS)
- [ ] Alert if metrics degrade

---

## Post-Deployment Tasks

### Hour 1
- [ ] Verify all pages load in production
- [ ] Test email verification end-to-end
- [ ] Check error logging (Sentry)
- [ ] Monitor error rate (should be 0 for first hour)

### Day 1
- [ ] Run full quickstart scenarios in production
- [ ] Monitor Mailgun sending volume
- [ ] Check reading analytics in localStorage
- [ ] User feedback: Check for critical issues
- [ ] Performance metrics: Verify acceptable

### Week 1
- [ ] Gather user feedback from early testers
- [ ] Monitor email delivery rate
- [ ] Check for any support tickets
- [ ] Identify quick-win improvements
- [ ] Plan for next iteration

---

## Rollback Plan

If critical issues found:

### Option 1: Hotfix Deployment
1. [ ] Identify issue in staging
2. [ ] Implement fix on branch
3. [ ] Run quickstart validation
4. [ ] Deploy to production
5. [ ] Verify fix working

### Option 2: Rollback to Previous Version
1. [ ] Revert to last good deployment
2. [ ] Notify users of temporary issue
3. [ ] Re-deploy fixed version next day
5. [ ] Post-mortem on what failed

---

## Success Criteria (Post-Launch)

✅ **Functionality:**
- All 5 user stories working
- Zero critical bugs in first week
- Email delivery >98%

✅ **Performance:**
- Page load <2.5 seconds
- API responses <500ms
- Uptime >99.9%

✅ **User Experience:**
- Positive user feedback
- Low error rate (<0.1%)
- Easy to understand flows

---

## Documentation Deliverables

- [x] Feature specification (spec.md)
- [x] Implementation plan (plan.md)
- [x] Data model (data-model.md)
- [x] API contracts (contracts/)
- [x] Quickstart validation (quickstart-validation.md)
- [x] Accessibility audit (accessibility-audit.md)
- [x] Analytics guide (analytics-implementation.md)
- [x] Responsive testing (responsive-testing.md)
- [x] Deployment checklist (this file)
- [ ] README update with feature overview
- [ ] Contributing guide update
- [ ] Runbook for ops team

---

## Sign-Off

**Development Ready:**
- [ ] Developer: _______________
- [ ] Date: _______________

**QA Ready:**
- [ ] QA Lead: _______________
- [ ] Date: _______________

**Deployment Approved:**
- [ ] Product Manager: _______________
- [ ] Date: _______________

**Launch Date:** _______________

---

**Status:** Ready for production deployment
