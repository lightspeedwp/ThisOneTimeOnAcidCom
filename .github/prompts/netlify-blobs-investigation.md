# Netlify Blobs Investigation — Minimal Data Storage

**When:** After v1.0.0 is tagged (separate session)  
**Goal:** Evaluate Netlify Blobs for reader signups + media (journal/podcast images)  
**Budget:** Minimal data; sizing/cost study only  

---

## Context

- **Current storage:** Session tokens in Netlify Blobs (Phase 9 Reader Access)
- **New data to store:** Reader signups, journal images, podcast images
- **Constraint:** Minimal volume (not production media library)
- **Decision:** Locked — Blobs is fallback; Git LFS+CDN is primary (Spec 002)

---

## Investigation Tasks

### 1. Assess Current Blobs Usage
```bash
# In ThisOneTimeOnAcidCom production environment:
# Check Netlify Blobs deployment metrics
# - Current storage: session tokens only
# - Request volume: session get/set operations
# - Latency: typical response time
```

### 2. Model New Data Types

| Data Type | Est. Size | Access Pattern | Volume |
|---|---|---|---|
| Reader signup record | ~500 bytes | Write 1x, read on login | ~50/month → ~600/year |
| Journal entry image | ~2–5 MB | Write 1x, read on page load | ~10–20/month → ~120–240/year |
| Podcast image | ~1–3 MB | Write 1x, read on page load | ~5–10/month → ~60–120/year |
| **Total/month** | — | — | ~15–30 MB |
| **Total/year** | — | — | ~180–360 MB |

### 3. Netlify Blobs Pricing & Limits

Look up current pricing:
- Storage cost per GB-month
- Request cost (get/put/delete)
- Egress cost (data transfer)
- Rate limits (operations/second)

Document:
- Minimum commitment
- Included tier
- Overage costs

### 4. Comparative Analysis

Compare Netlify Blobs vs alternatives for **this specific use case** (NOT media library):

| Aspect | Netlify Blobs | Alternatives | Fit |
|---|---|---|---|
| Latency | <100ms (edge) | Varies | ✅ Fast for session/signup |
| Cost | $ | $$ | Cheap for small volume |
| Scaling | Auto | Manual | Good for growth |
| Integration | Built-in | External API | ✅ Already using |

### 5. Decision Framework

**Use Netlify Blobs if:**
- ✅ Cost < $100/year for 180–360 MB/year
- ✅ Latency suitable for reader signup/login flow
- ✅ No separate API/SDK needed

**Switch to alternative if:**
- ❌ Cost > $100/year
- ❌ Latency degrades with scale
- ❌ Request rate limits problematic

### 6. Document Findings

Create summary with:
- Current vs projected storage
- Cost estimate (year 1, year 3)
- Operational requirements (backups, versioning, retention)
- Scaling assumptions (readers grow 10x, 100x)

---

## Deliverable

**File:** `docs/NETLIFY-BLOBS-ASSESSMENT.md`

Sections:
1. Current Usage (session tokens)
2. Projected New Data (reader signups + images)
3. Pricing & Cost Analysis
4. Scaling Assumptions
5. Recommendation (Use Blobs vs defer to Spec 002)
6. Implementation Notes

---

## Notes

- **Spec 002 (Media Library):** Separate evaluation (Git LFS+CDN primary, Blobs fallback)
- **Reader Access:** Already integrated with Netlify Blobs (Phase 9)
- **Journal/Podcast Images:** Decision on CDN vs Blobs vs Vercel static assets

---

**Run this in a new session after v1.0.0 is live.**
