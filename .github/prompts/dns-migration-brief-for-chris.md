# DNS Migration Brief — Netlify Nameservers

**For:** Chris  
**Task:** Migrate thisonetimeonacid.com DNS to Netlify production host  
**Timeline:** After Ash confirms Netlify config ✅ complete  
**Urgency:** Blocks public launch (but wait for Ash's signal)

---

## Summary

Move thisonetimeonacid.com from current registrar to **Netlify nameservers** to point the domain at the production Netlify deployment of ThisOneTimeOnAcidCom.

---

## Prerequisites (Ash Will Confirm)

Before you start, confirm with Ash:
- ✅ Netlify production deployment live
- ✅ Build succeeds
- ✅ Validation tests passing (Reader Access, nav, design system)
- ✅ Netlify Functions working (`/api/reader/*` endpoints)
- ✅ Netlify domain provided to you: `https://[your-netlify-domain].netlify.app`

---

## DNS Migration Steps

### Step 1: Get Netlify Nameservers

**From Ash, extract this info from Netlify dashboard:**

Netlify Site Settings → Domain Management → Netlify Nameservers

```
Nameserver 1: ns1.netlify.com
Nameserver 2: ns2.netlify.com
Nameserver 3: ns3.netlify.com
Nameserver 4: ns4.netlify.com
```

### Step 2: Log Into Domain Registrar

**Registrar for thisonetimeonacid.com:**
- [Check with Ash which registrar holds the domain]

### Step 3: Update Nameservers

**In registrar's DNS settings:**

1. Find "Nameserver" or "DNS" section
2. Remove current nameservers (take screenshot first)
3. Add Netlify nameservers:
   - `ns1.netlify.com`
   - `ns2.netlify.com`
   - `ns3.netlify.com`
   - `ns4.netlify.com`
4. Save changes

### Step 4: Verify Propagation

**Wait 24–48 hours**, then check:

```bash
# In terminal:
nslookup thisonetimeonacid.com

# Should return Netlify's nameservers:
# > ns1.netlify.com
# > ns2.netlify.com
# > ns3.netlify.com
# > ns4.netlify.com
```

Or use online tool:
- https://www.whatsmydns.net/
- Search: thisonetimeonacid.com
- Should show Netlify nameservers globally

### Step 5: Confirm Site Live

Once DNS propagates:
```bash
curl -I https://thisonetimeonacid.com
# Should return 200 OK
# Should NOT redirect or show registrar parking page
```

---

## Troubleshooting

| Issue | Cause | Fix |
|---|---|---|
| DNS still points to old host | Nameservers not updated | Verify registrar changes saved |
| Propagation takes >48 hours | Registrar cache TTL | Contact registrar support |
| HTTPS shows cert warning | Netlify SSL not configured | Check Netlify auto-SSL enabled |
| Site redirects to registrar | Registrar forwarding enabled | Disable in registrar (not needed) |

---

## Post-Migration

After DNS confirms working:

1. **Notify Ash** that DNS migration complete
2. **Monitor 24 hours** for errors (Ash will watch error logs)
3. **Document** completion date & time
4. **Keep registrar credentials** (Ash's vault or your own)

---

## Rollback Plan (If Needed)

If something breaks immediately after migration:

1. Revert nameservers to previous values in registrar
2. Wait for propagation (24–48 hours)
3. Contact Ash to debug Netlify config

---

## Contact

- **Ash:** Provides Netlify domain + confirms readiness
- **Chris:** Performs registrar DNS update
- **Slack:** #deployment for coordination

---

**Do NOT start until Ash signals "Netlify config complete ✅"**
