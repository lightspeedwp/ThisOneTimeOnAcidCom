# v1.0.0 Release Prompts

This directory contains reusable Claude Code prompts for executing the v1.0.0 release and post-launch infrastructure setup.

## Prompts

### 1. Release Coordination (Immediate)
**File:** `release-v1.0.0-immediate.md`  
**Run when:** Starting the release process  
**Duration:** 20–30 minutes  
**Skills:** `/validate`, `/test`, `/changelog`  
**Owner:** Ash  
**Outcome:** v1.0.0 tag created and pushed to origin

**What it does:**
- Validates build state
- Runs test suite (1,369 tests)
- Updates CHANGELOG.md
- Bumps package.json to 1.0.0
- Creates v1.0.0 git tag
- Pushes release branch and tag to origin

### 2. Netlify Blobs Investigation
**File:** `netlify-blobs-investigation.md`  
**Run when:** After v1.0.0 is live (parallel to monitoring)  
**Duration:** 45 minutes  
**Research:** Cost analysis, scaling assumptions  
**Owner:** Ash or team  
**Outcome:** `docs/NETLIFY-BLOBS-ASSESSMENT.md`

**What it does:**
- Models current and projected Blobs usage
- Researches Netlify Blobs pricing
- Compares alternatives
- Documents cost/scaling/recommendation
- Decides: Use Blobs vs switch to Spec 002

### 3. DNS Migration Brief
**File:** `dns-migration-brief-for-chris.md`  
**Run when:** After Netlify production config is validated  
**Duration:** 15 minutes (registrar-dependent)  
**Owner:** Chris  
**Outcome:** DNS propagation complete (24–48 hours)

**What it does:**
- Provides step-by-step DNS nameserver update
- Includes verification procedures
- Documents troubleshooting steps
- Specifies rollback procedure

---

## Workflow Timeline

```
Session 1: Release Coordination
├─ Run: release-v1.0.0-immediate.md
└─ Outcome: v1.0.0 tag + release/v1.0.0 branch pushed

Session 2: Netlify Configuration
├─ Manual: Configure Netlify production (see docs/NETLIFY-PRODUCTION-SETUP.md)
└─ Outcome: Netlify live + validation tests passing

Session 3: DNS Migration (Parallel)
├─ Share: dns-migration-brief-for-chris.md with Chris
└─ Outcome: DNS propagation complete (24–48 hours)

Session 4: Post-Launch (Parallel)
├─ Run: netlify-blobs-investigation.md
└─ Outcome: Blobs assessment document
```

---

## Token Budget

Each prompt is designed to fit within a typical Claude Code session:
- **Release Coordination:** ~200–300 tokens (skills run separately)
- **Netlify Blobs Investigation:** ~400–500 tokens (research-focused)
- **DNS Migration Brief:** ~100–150 tokens (reference document)

**Recommendation:** Run each in a separate session to preserve context.

---

## Notes

- **Release Agent:** Located at `.agents/roles/release-agent.md` (review for improvements after v1.0.0)
- **Skills:** These prompts call `/validate`, `/test`, `/changelog` as separate steps
- **Decisions:** All release decisions locked in CLAUDE.md (Specs 001, 003-008 shipping; Netlify primary; Vercel experimental)
- **DNS Owner:** Chris handles registrar updates (not Ash)

---

## Related Documentation

- **Netlify Setup:** `docs/NETLIFY-PRODUCTION-SETUP.md` (how-to guide)
- **Release Notes:** CHANGELOG.md (v1.0.0 entry)
- **CLAUDE.md:** Locked decisions and timeline

---

*Last updated: 2026-12-06*  
*For questions, refer to CLAUDE.md or AGENTS.md*
