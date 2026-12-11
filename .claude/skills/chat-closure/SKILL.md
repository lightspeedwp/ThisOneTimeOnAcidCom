---
name: chat-closure
description: Wrap up productive chat sessions by documenting achievements, summarizing decisions, updating persistent memory files, and generating a continuation prompt for resuming in a new chat. Automatically updates `.claude/memory/` files with locked decisions, project state, and discovered patterns. Trigger when session reaches natural closure — research complete, specification finalized, discovery phase done, work paused mid-project, or decisions made. Generates session summary, memory updates status, and self-contained continuation prompt for seamless handoff. Works alongside next-step-options skill for end-of-chat handoffs.
compatibility: Works in Claude Code, Claude.ai, and Cowork. Generates plain-text structured output suitable for copying to a new chat. Memory files committed to GitHub for persistent context.
metadata:
  version: "2.0.0"
  categories: "delivery-coordination, chat-lifecycle, memory-management"
  features:
    - automatic-memory-updates
    - decision-persistence
    - project-state-sync
    - pattern-discovery
---

# Chat Closure

Wrap up sessions cleanly and prepare seamless resumption.

## Purpose

When a chat reaches natural closure — work is complete, a phase ends, or the session must conclude — this skill documents the session's achievements, automatically updates persistent memory files, and generates a continuation prompt for resuming work in a new chat. It preserves all relevant context so the next chat can pick up without re-explaining what happened.

**Memory management:** Automatically updates `.claude/memory/` files with:
- Locked decisions with rationale (committed to GitHub)
- Project state snapshots (spec status, timeline, blockers)
- Discovered patterns and naming conventions
- Session-specific notes (local only, for debugging)

This creates persistent context that survives across chat sessions without manual work.

## When to use

Present closure when:
- Research or analysis is complete and documented; ready to hand off
- A specification or plan is finalized; implementation phase begins elsewhere
- A discovery or planning phase is done; execution continues in a new chat
- Work is substantial and mid-way; the session is ending but work will resume
- Decisions are made and need preservation for future reference

**Do not** use when:
- Work is actively in progress and continuing in the same chat
- The session is just starting (no achievements to document yet)
- No material context exists (trivial tasks, one-off questions)
- The user explicitly says they won't need this work again

## How it works

1. **Assess session state.** Review the conversation to understand:
   - What was accomplished in this session
   - What decisions were made and why
   - What remains unresolved or pending
   - What artifacts, documents, or deliverables were created
   - Who is involved or needs to be looped in

2. **Analyze for memory updates.** Identify:
   - New decisions that should be locked (with rationale)
   - Project state changes (spec completion, blockers resolved, timelines updated)
   - Patterns discovered or gotchas encountered
   - Session type (merge, implementation, research, bug fix)

3. **Update memory files.** Automatically update `.claude/memory/`:
   - `DECISIONS.md` ← Add new decisions with approval status
   - `PROJECT-STATE.md` ← Update spec status, timeline, blockers
   - `PATTERNS.md` ← Add discovered patterns or gotchas
   - `.claude/notes/{date}-{topic}.md` ← Create local session notes (if implementation/debugging)
   - Commit memory updates to GitHub (for GitHub-committed files)

4. **Summarize achievements.** Capture:
   - The session's goal and how far it advanced the overall outcome
   - Key decisions and trade-offs discussed
   - Deliverables created (specs, plans, analyses, etc.)
   - Open questions or blockers identified
   - Dependencies or stakeholder actions needed
   - **Memory files updated** ← Show what was persisted

5. **Extract decision context.** Document:
   - Why decisions were made (trade-offs considered)
   - Assumptions underlying recommendations
   - Alternatives rejected and why
   - Criteria used for prioritization

6. **Generate continuation prompt.** Write a self-contained prompt that includes:
   - **Goal**: What the overall work is trying to achieve
   - **Context**: Current state, decisions made to date, what's been completed
   - **What's left**: Outstanding decisions, pending work, next phase
   - **How to resume**: Specific instruction on where to pick up, what the next steps are

7. **Present closure.** Offer:
   - The session summary (what was accomplished)
   - Memory update status (which files updated, commits created)
   - The continuation prompt (ready to copy into a new chat)
   - Option to create a new session with the continuation prompt loaded
   - Confirmation that work is documented and persisted before closing

## Memory Management

Chat-closure automatically updates persistent memory files at session end. Memory files live in `.claude/memory/` and enable seamless resumption without re-explaining context.

### Memory Files Updated

| File | Location | Trigger | Committed | Gitignore |
|------|----------|---------|-----------|-----------|
| `DECISIONS.md` | `.claude/memory/` | Decision made in session | ✅ GitHub | — |
| `PROJECT-STATE.md` | `.claude/memory/` | Spec status/timeline/blocker changed | ✅ GitHub | — |
| `PATTERNS.md` | `.claude/memory/` | Pattern/gotcha discovered | ✅ GitHub | — |
| `CATALOG.md` | `.github/specs/` | Spec status/completion % changed | ✅ GitHub (main) | — |
| Session Notes | `.claude/notes/{date}-{topic}.md` | Implementation/debugging session | ❌ Local only | ✅ Ignored |

### Update Rules

**When to update:**
- **DECISIONS.md:** Every locked decision with rationale, approval status, impact
- **PROJECT-STATE.md:** Every spec completion, timeline change, blocker resolution
- **PATTERNS.md:** Every discovered pattern or gotcha
- **CATALOG.md:** Every spec status change, completion % change, phase change, blocker resolved
- **Session Notes:** Complex debugging or exploration sessions (optional)

**Commit strategy:**
```bash
# Step 1: Validate and check out approved task branch (must exist and be tracked)
git fetch origin
git branch -vv | grep -q '\[origin' || { echo "Abort: branch not tracked"; exit 1; }
git checkout $(git rev-parse --abbrev-ref HEAD)  # Stay on current branch

# Step 2: Memory files commit (to current branch, then main via PR if applicable)
git add .claude/memory/DECISIONS.md .claude/memory/PROJECT-STATE.md .claude/memory/PATTERNS.md
git commit -m "docs: update memory files after [session type] session

- Updated DECISIONS.md with [X] decision(s)
- Updated PROJECT-STATE.md (spec status, timeline)
- Updated PATTERNS.md with [X] pattern(s)

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"

# Step 3: Spec catalog commit (to main branch directly, if spec status changed)
git add .github/specs/CATALOG.md
git commit -m "docs: update CATALOG.md after Spec [ID] status change

- Spec [ID] status: [Old Status] → [New Status]
- Completion: [Old %] → [New %]
- Phase: [Old Phase] → [New Phase]

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"

# Step 4: Push to current branch (not main)
git push -u origin $(git rev-parse --abbrev-ref HEAD)
```

**Notes:**
- Memory files commit on current branch (not main)
- Use specific file paths in `git add` to avoid unrelated staged changes
- CATALOG.md updates commit to current branch with separate commit message
- Both commits include attribution footer
- Push to current branch, never force-push to main
- Catalog updates preserve "Last Updated" timestamp
- Commits are atomic: all succeed or none

### Session Summary Section with Memory Status

Enhanced session summary now includes:

```txt
## Memory Files Updated
✅ DECISIONS.md — 1 decision added (locked Dec 11)
✅ PROJECT-STATE.md — Spec 008 status updated
✅ PATTERNS.md — 1 pattern discovered
📝 Session notes: .claude/notes/2026-12-11-spec-merge.md (local)

Changes committed to main (commit abc1234e)
```

---

## Output format

### Session Summary

**Keep this concise.** Structure as:

```txt
# Session Summary: [Session title/goal]

## Accomplished
- [Deliverable or achievement]
- [Key decision made]
- [Analysis completed]

## Decisions Made
- [Decision]: [Rationale]
- [Alternative rejected]: [Why]

## Memory Files Updated
✅ DECISIONS.md — [Number] decision(s) added
✅ PROJECT-STATE.md — [Updates: spec status/timeline/blockers]
✅ PATTERNS.md — [Number] pattern(s) discovered
📝 Session notes: .claude/notes/[date]-[topic].md (local only)

Changes committed to GitHub ✅

## Pending
- [Open question]
- [Blocker]
- [Next phase]

## Continuation
Ready to resume in a new chat. See continuation prompt below.
```txt

### Continuation Prompt

**Self-contained; copy directly into a new chat.** Structure as:

```txt
# Continuation: [Work title]

## Goal
[Overall outcome you're working toward]

## Current State
[What's been decided, what's been completed, where you are in the work]

## Decisions Made
- [Decision and why it was made]
- [Trade-offs or alternatives considered]
- [Why we didn't pursue Option X] (e.g., "Rejected Approach A because it requires API changes; Approach B works within current constraints")

## Constraints & Assumptions
- [Constraint that affects decisions] (e.g., "Must ship by end of Q4", "Third-party API only supports SMS, not push")
- [Assumption underlying the approach] (e.g., "Assuming we can get vendor buy-in on pricing")
- [Team preference or risk aversion] (e.g., "Prioritising stability over advanced features in this phase")

## What's Left
- [Next step]
- [Outstanding questions]
- [Blockers or dependencies]
- [Who owns what] (e.g., "Engineering team will estimate on Monday; waiting for their input before finalising timeline")

## How to Resume
[Specific instruction: e.g., "Start by reviewing the spec in the first section above. Then move to the Design phase. If stuck on X, refer to the decision made earlier about Y. The key blocker is approval from Legal; once that arrives, we can proceed to implementation."]
```txt

## Examples

### Research complete: Ready for handoff

**Situation:** Competitive analysis is done. Findings are documented. User wants to hand off to product team.

**Session summary:**
```txt
# Session Summary: Competitive Analysis

## Accomplished
- Analysed 5 competitor products (Stripe, Square, Adyen, Paypal, Wise)
- Identified 3 key gaps in our payment integration offering
- Documented feature matrix across all 5 competitors
- Prioritised gaps by customer impact and effort to close

## Decisions Made
- Focus on mobile payment support first (all competitors have it; highest user demand)
- Defer billing analytics feature (lower priority; only 2 competitors have it)

## Memory Files Updated
✅ DECISIONS.md — 2 decisions added (locked Dec 11)
✅ PROJECT-STATE.md — Project state snapshot taken
✅ PATTERNS.md — 1 pattern discovered (prioritization framework)

Changes committed to main (commit a1b2c3d4) ✅

## Pending
- Product prioritisation meeting with stakeholders
- Engineering estimate for mobile payment feature

## Continuation
Ready to hand off to product team with full findings document. Memory files persist across chats.
```txt

**Continuation prompt:**
```txt
# Continuation: Payment Integration Roadmap

## Goal
Close the gap between our payment integration and competitor offerings, prioritising features with highest customer impact.

## Current State
Completed a competitive analysis of 5 major payment providers. Identified 3 key gaps:
1. Mobile payment support (all competitors have; highest user demand)
2. Billing analytics dashboard (2 competitors; medium demand)
3. Subscription management automation (3 competitors; niche demand)

Prioritisation: Start with mobile payment support based on user feedback and competitive urgency.

## Decisions Made
- Mobile payment first: all competitors have it; highest user demand; faster to implement than billing analytics
- Deferred subscription automation: only 3 competitors; niche demand; can revisit after mobile payments ship
- Why we didn't pursue integrating with all payment methods immediately: current SDK has limits; MVP covers 80% of transaction volume

## Constraints & Assumptions
- Current payment SDK only supports card payments; mobile payment means adding Apple Pay and Google Pay integrations (both native to SDK)
- Product team confirmed mobile payments can ship within Q1 (timing driven by customer retention risk)
- Engineering capacity: 1 senior engineer + 1 mid-level for 6 weeks

## What's Left
- Product prioritisation meeting to confirm scope and timeline (stakeholders meeting Thursday)
- Engineering estimate for mobile payment feature (engineering team reviewing spec Monday)
- Detailed API and flow spec once scope is agreed
- Implementation planning and sprint breakdown

## How to Resume
Start by reviewing the full competitive analysis. Use it to guide Thursday's stakeholder meeting — the prioritisation rationale is solid and backed by data. Once engineering confirms the estimate on Monday, create detailed API specs. The key blocker is stakeholder sign-off; everything else flows from that decision.
```txt

### Specification complete: Mid-project handoff

**Situation:** Two-factor authentication spec is finalised. Implementation begins in a new session.

**Session summary:**
```txt
# Session Summary: 2FA Specification

## Accomplished
- Completed full spec for SMS + authenticator app 2FA flow
- Documented user enrollment, verification, backup codes, recovery scenarios
- Resolved decision: SMS for initial rollout, authenticator app in phase 2
- Identified 4 technical requirements and dependencies

## Decisions Made
- SMS-first approach: faster to implement, broader user base can use
- Defer authenticator app to phase 2: higher friction, smaller user base initially

## Memory Files Updated
✅ DECISIONS.md — 2 decisions added (locked Dec 10)
✅ PROJECT-STATE.md — Spec 002 planning phase documented
✅ PATTERNS.md — Pattern discovered (phase-based rollout)
📝 Session notes: .claude/notes/2026-12-10-2fa-spec.md (local)

Changes committed to main (commit x9y8z7w6) ✅

## Pending
- Engineering review of spec
- Database schema design for session tokens
- API endpoint design
- Implementation timeline estimate

## Continuation
Spec is finalised and ready for implementation. Next session should focus on technical design and engineering. All decisions persist in memory files for reference.
```txt

**Continuation prompt:**
```txt
# Continuation: 2FA Implementation — SMS First

## Goal
Implement SMS-based two-factor authentication for user account security, with phase 2 adding authenticator app support.

## Current State
Specification is complete (see attached or prior chat). Key decisions:
- SMS for phase 1 (faster, broader reach)
- Authenticator app deferred to phase 2
- Backup codes required for account recovery
- Session timeout after 2FA re-entry (TBD: 30 min vs. session-end)

Tech requirements:
- SMS provider integration (Twilio recommended; cost/rate reviewed)
- Redis for OTP cache (expiry: 10 minutes)
- Session token rotation after successful 2FA
- Backup code generation and storage (hashed)

## What's Left
- Engineering review of spec
- Database schema for 2FA sessions and backup codes
- API design (enrollment, verify, recovery flows)
- Implementation timeline and resource allocation
- Testing strategy and edge cases

## How to Resume
Start by reviewing the full specification from the prior chat. Then:
1. Conduct technical design session (schema, API design)
2. Get engineering estimate and timeline
3. Plan implementation in 2–3 week sprints, starting with enrollment flow
4. Add tests for SMS delivery failure scenarios early
```txt

## Constraints

**Documentation & Memory:**
- **Summarise and document** — Generate prompts, summaries, and memory updates; do not execute other actions
- **Permitted file paths** — Update `.claude/memory/` files and `.github/specs/CATALOG.md` only; do not modify project code, configuration, or other files
- **GitHub commits** — Commit memory file updates and catalog updates with clear commit messages; use separate commits
- **Preserve context** — Include enough detail in continuation prompt so new chat needs no prior context
- **Be honest about gaps** — If work is incomplete, be explicit about what's left and why

**Safety Guards:**
- **Validate before commit** — Check memory file format/validity before committing to GitHub
- **Atomic commits** — Memory updates are single commits; either all succeed or none
- **Error handling** — If memory update fails, skip the commit but still generate session summary (non-blocking)
- **Respect chat boundaries** — Do not suggest re-opening completed chats or continuing same session
- **No generic closure** — Avoid "have a nice day" or manufactured follow-up. Closure is the point.

**Language & Tone:**
- **Use UK English** — Preserve exact quotations, identifiers, official names
- **Clear timestamps** — Memory updates include date (e.g., "Locked Dec 11, 2026")
- **Show impact** — Memory updates should explain why decisions matter for future work

## Memory Update Process

### Detailed Workflow

**On session closure:**

1. **Analyze session for memory triggers**
   - Decision made? → Add to DECISIONS.md
   - Spec status changed? → Update PROJECT-STATE.md
   - Pattern discovered? → Add to PATTERNS.md
   - Complex debugging? → Create session notes

2. **Format memory updates**
   - Use exact structure from MEMORY-STRUCTURE.md
   - Include timestamps (date in ISO format)
   - Add rationale/context for decisions
   - Link decisions to spec or project state

3. **Update files in `.claude/memory/`**
   ```bash
   # Example: Adding a decision to DECISIONS.md
   ## Decision: Merge Strategy (Locked Dec 11, 2026)
   **Decision:** Use squash merge for single-commit features
   **Rationale:** Keeps main history clean; full context in PR
   **Approval:** Ash Shaw + Claude (locked)
   **Status:** ✅ Active
   **Impact:** Simplifies git history; enables easier bisects
   ```

4. **Commit memory updates to GitHub**
   ```bash
   git add .claude/memory/
   git commit -m "docs: update memory files after [session type]"
   git push origin main
   ```

5. **Report status in session summary**
   - Show which files updated
   - Show commit SHA
   - Note any skipped updates (if validation failed)

### Catalog Update Logic

**When to update CATALOG.md:**
- Spec status changed (e.g., Planning → Complete, Stale → Active)
- Completion % changed (e.g., 50% → 100%) — if not available in spec.md, leave unchanged and report "Could not determine"
- Phase changed (Specification → Implementation → Released)
- Next Step updated
- Blocker resolved

**Spec detection:**
- Scans session for changes to files in `.github/specs/`
- Extracts full folder name (e.g., `001-repo-governance`, `006-reader-experience`)
- Matches folder name against CATALOG.md's Folder column for exact row
- Rejects matches where folder name is ambiguous or missing (e.g., `006-reader-experience` with multiple `006a`, `006b`, `006c` rows requires exact match)
- Reads spec.md to get current status/phase/% complete
- Updates corresponding row in `CATALOG.md`

**Example update:**
```markdown
# Before
| **008a** | CSS Migration & Page Design (Phase 2) | `008-css-migration-phase2` | 📋 Specification | 50% | Specification Phase | ✅ | Begin Phase 1 (CSS audit) Dec 12 |

# After (Phase 1 starts)
| **008a** | CSS Migration & Page Design (Phase 2) | `008-css-migration-phase2` | 📋 Active | 60% | Phase 1 (CSS Audit) | ✅ | Hex remediation 220 instances |
```

### Session Type Examples

**Merge session:** Updates PROJECT-STATE.md (spec complete), DECISIONS.md (if decisions made), CATALOG.md (status → Complete)
**Implementation session:** Updates PATTERNS.md (gotchas), SESSION-NOTES (optional debugging), CATALOG.md (% completion)
**Research session:** Updates DECISIONS.md (findings), PROJECT-STATE.md (timeline/blockers), CATALOG.md (status → Active)
**Bug fix session:** Updates PATTERNS.md (pattern discovered), SESSION-NOTES (optional), CATALOG.md (if spec changed)
**Spec phase change:** Updates CATALOG.md (phase/next step), DECISIONS.md (if decisions), PROJECT-STATE.md

### Error Handling

If memory update fails:
- ✅ Still generate session summary
- ✅ Show which updates failed
- ⚠️ Report to user (non-blocking)
- ✅ Suggest manual review of memory files

Memory updates are **best-effort** — session closure proceeds even if memory files don't update.

---

## Integration with next-step-options

When next-step-options detects work is complete and offers "hand off to chat-closure," this skill takes over:

1. User selects "Hand off to chat-closure"
2. Chat-closure runs: assesses session, generates summary and continuation prompt
3. Offers: "Ready to close. Review the summary below, then confirm or revise."
4. User confirms
5. Presents session summary + continuation prompt
6. Offers: "New session with continuation prompt loaded?" or "Close cleanly"

This is a natural handoff — next-step-options identifies the moment; chat-closure executes the closure.

## Test cases

See `evals/` folder for structured test prompts covering research handoff, specification completion, and mid-project continuation scenarios.
