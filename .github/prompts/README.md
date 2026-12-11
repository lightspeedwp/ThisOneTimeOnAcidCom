# Reusable Release & Coordination Prompts

This directory contains reusable Claude Code prompts for executing releases, coordinating infrastructure setup, and running post-launch workflows. Each prompt is designed to integrate with the latest skills and agents ecosystem.

**Latest Update:** 2026-12-10 — Aligned with new `/write-prompt`, `/pr-review` skills and comprehensive agents ecosystem.

---

## Quick Reference: Skills & Agents

**Entry Point for Any Task:**
- Start with `/write-prompt` to frame context, branch strategy, and success criteria
- Reference: `.claude/SKILLS_HANDOFF.md` for complete skills integration guide

**Core Skills Used in Release Prompts:**
- `/write-prompt` — Frame release workflow + branch strategy
- `/branch-validation` — Validate release branch naming
- `/validate` — Build & CI verification
- `/test` — Test suite execution
- `/changelog` — Release notes update
- `/pr-review` — Coordinate PR review (workflow + code analysis)

**Available Agents for Deep Work:**
- `release-agent` — Release coordination & versioning
- `changelog-agent` — Changelog management
- `testing-agent` — Test strategy & coverage
- `reviewer-agent` — Code review & quality gates
- `reporting-agent` — Release metrics & reports
- `branches-agent` — Branch management & validation

---

## Prompts

### 1. Release Coordination (Immediate)
**File:** `release-v1.0.0-immediate.md`  
**Run when:** Starting the release process  
**Duration:** 20–30 minutes  
**Skills:** `/write-prompt` → `/branch-validation` → `/validate` → `/test` → `/changelog`  
**Agents:** `release-agent`, `changelog-agent`  
**Owner:** Ash  
**Outcome:** v1.0.0 tag created and pushed to origin

**Workflow:**
1. Use `/write-prompt` to frame release context + branch strategy
2. Use `/branch-validation` to validate `release/v1.0.0` branch name
3. Run `/validate` to verify build state
4. Run `/test` to execute full test suite (1,369 tests)
5. Run `/changelog` to update CHANGELOG.md
6. Create v1.0.0 git tag
7. Push release branch and tag to origin
8. Use `/pr-review --workflow-only` for release decision guidance

### 2. Netlify Blobs Investigation
**File:** `netlify-blobs-investigation.md`  
**Run when:** After v1.0.0 is live (parallel to monitoring)  
**Duration:** 45 minutes  
**Research:** Cost analysis, scaling assumptions  
**Agents:** `reporting-agent` for metrics collection  
**Owner:** Ash or team  
**Outcome:** `docs/NETLIFY-BLOBS-ASSESSMENT.md`

**Workflow:**
1. Use `/write-prompt` to frame investigation scope
2. Research Netlify Blobs cost models & scaling
3. Use `reporting-agent` to collect usage metrics
4. Document findings in assessment document
5. Recommend: Use Blobs vs. switch to Spec 002 (Git LFS+CDN)

### 3. DNS Migration Brief
**File:** `dns-migration-brief-for-chris.md`  
**Run when:** After Netlify production config is validated  
**Duration:** 15 minutes (registrar-dependent)  
**Owner:** Chris (external stakeholder)  
**Outcome:** DNS propagation complete (24–48 hours)

**Workflow:**
1. Use `/write-prompt` to frame DNS migration context
2. Document step-by-step nameserver update procedure
3. Include verification procedures & troubleshooting
4. Specify rollback procedure for safety
5. Share with Chris for execution

---

## Workflow Timeline

```
Session 1: Release Framing & Coordination
├─ /write-prompt "Release v1.0.0 coordination"
├─ /branch-validation for release/v1.0.0 branch
├─ Run: release-v1.0.0-immediate.md
├─ /pr-review --workflow-only for release decision
└─ Outcome: v1.0.0 tag + release/v1.0.0 branch pushed

Session 2: Netlify Configuration
├─ Manual: Configure Netlify production (see docs/NETLIFY-PRODUCTION-SETUP.md)
├─ /validate to verify deployment
└─ Outcome: Netlify live + validation tests passing

Session 3: DNS Migration (Parallel)
├─ /write-prompt "DNS migration coordination"
├─ Share: dns-migration-brief-for-chris.md with Chris
└─ Outcome: DNS propagation complete (24–48 hours)

Session 4: Post-Launch (Parallel)
├─ /write-prompt "Netlify Blobs investigation & assessment"
├─ Run: netlify-blobs-investigation.md
└─ Outcome: Blobs assessment document
```

---

## Skills Integration Guide

**How to use these prompts with the skills ecosystem:**

1. **Start every prompt with `/write-prompt`**
   - Frames context, branch strategy, and success criteria
   - Establishes handoff point to next skill
   - See: `.claude/SKILLS_HANDOFF.md` for complete guide

2. **Reference relevant skills per workflow phase:**
   - **Planning:** `/write-prompt` → `/branch-validation`
   - **Quality:** `/validate` → `/test` → `/dependency-resolution`
   - **Documentation:** `/changelog` for release notes
   - **Review:** `/pr-review` for decision guidance

3. **Use agents for deep work:**
   - `release-agent` — Release planning & versioning strategy
   - `changelog-agent` — Automated changelog management
   - `testing-agent` — Test coverage analysis
   - `reviewer-agent` — Quality gate reviews
   - `reporting-agent` — Post-release metrics

---

## Token Budget

Each prompt is designed to fit within a typical Claude Code session:
- **Release Coordination:** ~200–300 tokens (skills run separately)
- **Netlify Blobs Investigation:** ~400–500 tokens (research-focused)
- **DNS Migration Brief:** ~100–150 tokens (reference document)

**Recommendation:** Run each in a separate session to preserve context. Use `/chat-closure` at end of each session for handoff notes.

---

## Related Documentation

- **Skills Handoff Guide:** `.claude/SKILLS_HANDOFF.md` (complete skills integration reference)
- **Release Agent:** `.agents/roles/release-agent.md` (specialized release coordination)
- **Branch Strategy:** `.claude/SKILLS_HANDOFF.md` → Entry Points by Task Type
- **Netlify Setup:** `docs/NETLIFY-PRODUCTION-SETUP.md` (how-to guide)
- **Release Notes:** CHANGELOG.md (v1.0.0 entry)
- **CLAUDE.md:** Locked decisions and timeline
- **AGENTS.md:** Available agents inventory

---

## How This Integrates with Latest Skills

**Dec 10, 2026 Updates:**
- ✅ All prompts now reference `/write-prompt` as entry point
- ✅ Integrated `/pr-review` for PR coordination workflows
- ✅ Linked to comprehensive `.claude/SKILLS_HANDOFF.md` guide
- ✅ Referenced all 21 available agents for deep work
- ✅ Updated skill recommendations to latest ecosystem

**Example Handoff Pattern:**
```
/write-prompt (frame release)
  ↓
/branch-validation (validate branch)
  ↓
/validate + /test (quality gates)
  ↓
/changelog (release notes)
  ↓
/pr-review (decision guidance)
  ↓
release-agent (specialized coordination)
```

---

*Last updated: 2026-12-10*  
*For questions, refer to CLAUDE.md, AGENTS.md, or .claude/SKILLS_HANDOFF.md*
