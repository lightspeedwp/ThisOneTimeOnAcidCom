# Netlify Production Setup — v1.0.0 Deployment Guide

**Date:** 2026-12-06  
**Version:** v1.0.0  
**Owner:** Ash Shaw  
**Purpose:** Configure Netlify as primary production host for ThisOneTimeOnAcidCom  

---

## Overview

This guide walks through configuring Netlify as the production deployment host for ThisOneTimeOnAcidCom v1.0.0. The site uses:

- **Primary Host:** Netlify (production)
- **Secondary Host:** Vercel (experimental/preview)
- **Functions:** Netlify Functions (Reader Access API)
- **Storage:** Netlify Blobs (session tokens, reader signups, images)
- **DNS:** To be migrated by Chris (after this setup completes)

---

## Prerequisites

✅ Confirm before starting:

- [ ] v1.0.0 tag created and pushed to GitHub
- [ ] GitHub repository branch: `main`
- [ ] Netlify project exists: **ThisOneTimeOnAcidCom**
- [ ] Repository connected: `lightspeedwp/ThisOneTimeOnAcidCom`
- [ ] Team access: Can access Netlify dashboard

---

## Step 1: Access Netlify Dashboard

1. Go to [app.netlify.com](https://app.netlify.com)
2. Log in with your account
3. Select project: **ThisOneTimeOnAcidCom**

---

## Step 2: Configure Build Settings

### Location
**Site Settings → Build & Deploy → Build settings**

### Configuration

| Field | Value | Notes |
|---|---|---|
| **Build command** | `npm run build` | Defined in package.json |
| **Publish directory** | `dist/` | Vite output directory |
| **Node version** | 18.x or higher | Check `.nvmrc` for exact version |
| **Environment variables** | See Step 3 | Secure strings, not in git |

### Save
Click **Save changes** to apply build settings.

---

## Step 3: Set Environment Variables

### Location
**Site Settings → Build & Deploy → Environment → Environment variables**

### Add Variables

**Using Netlify UI (recommended for secrets):**

| Variable | Value | Purpose | Visibility |
|---|---|---|---|
| `VITE_SITE_URL` | `thisonetimeonacid.com` | Canonical domain (non-secret) | Public |
| `MAILGUN_API_KEY` | (from secure vault) | Newsletter email sending | Secret |
| `MAILGUN_DOMAIN` | (from secure vault) | Mailgun domain config | Secret |

**Steps:**
1. Click **Add variable**
2. Enter variable name (e.g., `VITE_SITE_URL`)
3. Enter value
4. Click **Save**
5. Repeat for each variable

**Security Note:** Store API keys in a secure vault. Netlify's environment variables are encrypted at rest and not shown in logs or build output.

---

## Step 4: Enable & Configure Netlify Functions

### Location
**Site Settings → Functions**

### Verify
- [ ] Netlify Functions enabled (should show toggle = ON)
- [ ] Function handler: automatically detects `netlify/functions/`
- [ ] Environment variables: passed to functions ✅

### Verify Functions Deploy
1. Push a commit to `main`
2. Wait for deploy to complete
3. Check **Deploys** tab → latest deploy log
4. Look for: `Functions deployed: X files`

### Test Functions
Once deployed:
```bash
# Test Reader Access API
curl https://[your-netlify-domain].netlify.app/api/reader/status

# Should return JSON (not 404)
```

---

## Step 5: Enable Netlify Blobs Storage

### Location
**Site Settings → Blobs**

### Verify
- [ ] Blobs storage enabled (toggle = ON)
- [ ] Region: auto-selected (or choose closest)
- [ ] Backup: Netlify manages (no manual action needed)

### Check Current Usage
In Netlify dashboard:
- **Blobs → Usage metrics**
- Should show current storage for session tokens (from Phase 9 Reader Access)
- Document baseline before launch

---

## Step 6: Configure Production Branch

### Location
**Deploys → Deploy settings → Production branch**

### Configuration

| Field | Value | Notes |
|---|---|---|
| **Production branch** | `main` | All feature work merges to main |
| **Auto-publish** | Enabled | Deploy on every push to main |
| **Deploy contexts** | (optional) | Leave default for now |

### Save
Click **Save** to apply.

---

## Step 7: Trigger Initial Production Deploy

### Manual Trigger
1. Go to **Deploys**
2. Click **Trigger deploy → Deploy site**
3. Select **main** branch
4. Click **Deploy site**

### Monitor Deployment
1. Watch deploy log in real-time
2. Expected output:
   ```
   Build started...
   Installing dependencies...
   Running build command...
   Build succeeded ✓
   Functions deployed: X files
   Publishing...
   Deploy succeeded ✓
   Live: https://[your-netlify-domain].netlify.app
   ```
3. If build fails, check **Build log** tab for errors

---

## Step 8: Production Validation Tests

### Pre-Launch Checklist

**A. Navigation & Layout**
```bash
# Desktop (1920px)
# - Main navigation inline, properly spaced
# - No drawer visible
# - All 8 menu items visible

# Tablet (768px)
# - Navigation inline with text wrapping
# - Proper spacing (8px between items)

# Mobile (375px)
# - Toggle button visible (44×44px minimum)
# - Drawer closes when item clicked
# - Drawer width max 320px (80vw)
```

**B. Reader Access Flow**
```bash
# 1. Visit https://[netlify-domain]/read-the-draft
# 2. See "Request Verification" form
# 3. Enter test email
# 4. Check email for verification link
# 5. Click link
# 6. Enter verification code (if shown)
# 7. Access protected chapter content
# 8. Refresh page → session persists
# 9. Wait 5 minutes → verify session still valid
```

**C. Design System**
```bash
# - 116 CSS variables loaded (check DevTools: :root)
# - Theme toggle works (light → dark)
# - Colors render correctly (9-color palette)
# - Typography: Space Grotesk (headings) + Inter (body)
# - Responsive spacing consistent
```

**D. Netlify Functions**
```bash
# Test API endpoints:
curl https://[netlify-domain].netlify.app/api/reader/status
# Expected: 200 OK + JSON response

curl -X POST https://[netlify-domain].netlify.app/api/reader/verify \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
# Expected: 200 OK + verification email sent

curl https://[netlify-domain].netlify.app/api/reader/chapters
# Expected: 200 OK + chapter list JSON
```

**E. Performance**
```bash
# Lighthouse audit:
# - Score: ≥85
# - LCP (Largest Contentful Paint): <2.5s
# - INP (Interaction to Next Paint): <100ms
# - CLS (Cumulative Layout Shift): <0.1

# Functions latency:
# - Reader API: <500ms
# - Session get/set: <200ms
```

**F. Accessibility (WCAG 2.2 AA/AAA)**
```bash
# - Keyboard navigation: Tab through nav items
# - Focus indicators: 6:1+ contrast ratio
# - Screen reader: ARIA labels on interactive elements
# - Color contrast: Text ≥7:1, UI ≥4.5:1
```

### Pass/Fail Criteria

**All tests must PASS before DNS migration:**
- ✅ All 6 validation categories working
- ✅ No console errors
- ✅ No network errors (4xx, 5xx)
- ✅ Performance metrics acceptable
- ✅ Netlify domain resolves correctly

**If any test fails:**
1. Check Netlify deploy log for errors
2. Review environment variables
3. Test Functions endpoint directly
4. Contact Ash or team for debugging

---

## Step 9: Verify HTTPS/SSL

### Automatic HTTPS
Netlify automatically provisions SSL certificates for Netlify domains:

```bash
# Verify HTTPS works:
curl -I https://[your-netlify-domain].netlify.app
# Should return: HTTP/2 200 OK
# Should NOT show certificate warnings

# Check certificate:
openssl s_client -connect [your-netlify-domain].netlify.app:443
# Should show valid Netlify certificate
```

---

## Step 10: Document Netlify Domain

### Capture Information
Before handing off to Chris for DNS migration, document:

```
Netlify Production Configuration
=================================

Project: ThisOneTimeOnAcidCom
Netlify Domain: https://[your-netlify-domain].netlify.app
Production Branch: main
Build Command: npm run build
Publish Directory: dist/

Build Status: ✅ Passing
Deploy Status: ✅ Live
Functions: ✅ Deployed ([X] files)
Blobs Storage: ✅ Enabled
SSL/HTTPS: ✅ Active (Netlify auto-provisioned)

Validation Tests: ✅ All passing
- Navigation: ✅
- Reader Access: ✅
- Design System: ✅
- Functions API: ✅
- Performance: ✅
- Accessibility: ✅

Ready for DNS Migration: ✅ YES

Next Step: Provide this information to Chris
```

### Share with Chris
Give Chris:
- Netlify domain (temporary)
- Netlify nameservers (from Site Settings → Domain Management)
- Registrar details
- Timeline: DNS propagation 24–48 hours

---

## Troubleshooting

### Build Fails

**Check:**
1. Build command: `npm run build` runs locally?
   ```bash
   npm run build
   # Should create dist/ directory
   ```
2. Environment variables set in Netlify?
3. Node version matches `.nvmrc`?

**Fix:**
1. Review Netlify build log (tab: **Build log**)
2. Test build locally: `npm ci && npm run build`
3. Update environment variables if missing
4. Trigger new deploy

### Functions Not Deployed

**Check:**
1. Functions exist in `netlify/functions/`?
2. File names match route paths?
3. Netlify Functions enabled in Site Settings?

**Fix:**
1. Create missing functions in `netlify/functions/`
2. Test locally: `netlify dev`
3. Push to main and trigger deploy

### HTTPS Certificate Warning

**Check:**
1. Using Netlify domain?
2. Netlify auto-SSL enabled?

**Fix:**
1. Verify Site Settings → Domains → Netlify SSL enabled
2. Wait 24 hours for certificate provisioning
3. Contact Netlify support if warning persists

### Session Tokens Not Persisting

**Check:**
1. Netlify Blobs enabled in Site Settings?
2. Environment variables passed to functions?
3. Function code reading/writing Blobs correctly?

**Fix:**
1. Enable Netlify Blobs in Site Settings
2. Verify environment variables in Site Settings → Environment
3. Test locally: `netlify dev`

---

## Post-Deployment Monitoring

### First 24 Hours (by Ash)

**Monitor:**
- Error logs (Site Settings → Log stream)
- Performance metrics (Netlify Analytics)
- Reader Access signups (Netlify Blobs metrics)
- Function invocation rates

**Alert on:**
- Build failures
- 5xx errors from Functions
- High latency (>1000ms)
- Blobs storage quota exceeded

### Weekly Check

- Performance trends
- Signup conversion rate
- Function error rate
- Storage growth

---

## Rollback Procedure

If production breaks immediately after DNS migration:

1. **Revert DNS:** Chris updates nameservers back to previous host
2. **Wait:** DNS propagation 24–48 hours
3. **Debug:** Review Netlify logs and function code
4. **Test:** Redeploy to staging/preview first
5. **Redeploy:** Trigger new production deploy

---

## Related Documentation

- **DNS Migration:** See `dns-migration-brief-for-chris.md`
- **Release Prompts:** `.github/prompts/release-v1.0.0-immediate.md`
- **Locked Decisions:** `CLAUDE.md` (Netlify primary, Vercel experiment)
- **Blobs Investigation:** `docs/NETLIFY-BLOBS-ASSESSMENT.md` (after launch)

---

## Quick Reference Commands

```bash
# Test production domain
curl -I https://[netlify-domain].netlify.app

# Test Reader API
curl https://[netlify-domain].netlify.app/api/reader/status

# Check DNS (once migrated)
nslookup thisonetimeonacid.com

# Monitor functions locally
netlify dev

# View Netlify logs
netlify logs
```

---

**Status:** Ready for Ash to execute  
**Last Updated:** 2026-12-06  
**Next Step:** Configure Netlify following steps above, then notify Chris for DNS migration
