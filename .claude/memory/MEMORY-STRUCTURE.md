# Memory Structure for ThisOneTimeOnAcidCom

## Purpose
Preserve locked decisions, project state, and execution patterns across chat sessions to enable seamless resumption without re-explaining context.

## Directory Layout

```
.claude/
├── memory/                           # GitHub-committed decision memory
│   ├── MEMORY-STRUCTURE.md          # This file (index)
│   ├── DECISIONS.md                 # Locked decisions with rationale
│   ├── BRANCH-STRATEGY.md           # Branch naming, PR, merge rules
│   ├── PROJECT-STATE.md             # Active specs, blockers, next steps
│   └── PATTERNS.md                  # Common gotchas, naming conventions
│
└── notes/                            # Local session notes (not committed)
    ├── 2026-12-11-spec-011-merge.md # Session closure notes
    └── [session-date]-[topic].md    # One per significant session
```

## File Purposes

### **DECISIONS.md** (Committed to GitHub)
- Locked decisions with full rationale
- Trade-offs considered and rejected alternatives
- Approval status and date
- Impact on future work
- Format: One decision per section with context

**Update trigger:** Every chat closure that makes a decision
**Example entry:**
```markdown
## Decision: Spec 011 Validation Framework (Locked Dec 10, 2026)

**Decision:** Implement 4-layer validation architecture (pre-commit, CI/CD, audit, build-time)
**Rationale:** Balance real-time feedback (pre-commit) with strict enforcement (CI/CD)
**Alternatives considered:** 
- Single CI/CD-only layer (rejected: too late; commit already pushed)
- Pre-commit only (rejected: no enforcement on main)
**Approval:** Ash Shaw + Claude (locked)
**Impact:** Unblocks Spec 008 remediation; defines token compliance rules
```

### **BRANCH-STRATEGY.md** (Committed to GitHub)
- Current branch naming rules (type/scope-title)
- PR creation workflow and template routing
- Merge strategy decision tree (when squash/rebase/ff)
- CI/CD requirements and gates
- Deployment workflow

**Update trigger:** When rules change (rare)
**Purpose:** Source of truth for branch/PR/merge decisions

### **PROJECT-STATE.md** (Committed to GitHub)
- Which specs are active/blocked/complete
- Current branch state and what's on it
- Next milestones and dependencies
- Known blockers or external waits
- Timeline for Q1 2027 work

**Update trigger:** Every chat closure
**Purpose:** Quick snapshot for resuming work without reading full CLAUDE.md

**Example:**
```markdown
# Project State (Updated 2026-12-11)

## Completed Specs
- ✅ Spec 004: Book Website Navigation (v1.0.0, Dec 3, 2026)
- ✅ Spec 010: CSS Token Modernization (Dec 10, 2026)
- ✅ Spec 011: Design Token Validation Framework (Dec 11, 2026)

## Active Specs
- 📋 Spec 008: CSS Migration Phase 1 Hex Remediation (ready to start)
  - Branch: feat/spec-008-hard-coded-audit
  - Blockers: None (Spec 011 framework now available)
  - Est. completion: Dec 15, 2026

- 📋 Spec 002: Media Library Provider Evaluation (Jan 13-27, 2027)
  - Decision locked: Git LFS+CDN primary, Netlify fallback
  - Start: Jan 13
  - Decision date: Jan 25

- 📋 Spec 005: Reader Access Planning (Feb 1-28, 2027)
  - Research phase only
  - Depends on: Spec 002 decision (media library)

## Next Steps (This Week)
1. Merge Spec 008 Phase 1 hex remediation PR
2. Begin Phase 2-3 planning for Spec 008
3. Prep Spec 002 evaluation environment (Jan start)

## Known Blockers
- None currently
```

### **PATTERNS.md** (Committed to GitHub)
- Branch naming patterns and examples
- File structure conventions
- Testing patterns (Jest, Playwright, etc.)
- Common gotchas (e.g., auto-generated files, pre-commit hooks)
- Token naming and validation rules
- PR description template checklist

**Update trigger:** When new pattern emerges or gets clarified
**Purpose:** Quick reference for common decisions

**Example:**
```markdown
## Naming Conventions

### Branch Names
- Always use hyphens, never underscores
- Scope should be descriptive (not just "fix" or "feature")
- Examples:
  - ✅ feat/spec-002-media-library-provider-eval
  - ❌ feat/feature or fix/fix

### Token Names
- Use kebab-case: --color-neon-pink, --spacing-md, --font-size-lg
- Always use token reference, never hardcode hex/RGB
- Exceptions: Decorative colors (neon glows, gradients) with approval

## Common Gotchas
1. Auto-generated files (`reports/token-resolution/*.md`) regenerate during CI
   - Discard after merging PRs; don't commit changes
2. Pre-commit hooks are strict; run validation before push
3. Markdown linting must pass; always add language specifiers to code blocks
```

---

## Update Rules for chat-closure Skill

### When to Update Memory

**On every chat closure:**
1. **If decision made:** Add to DECISIONS.md with rationale
2. **If spec status changed:** Update PROJECT-STATE.md
3. **If new pattern discovered:** Add to PATTERNS.md
4. **If branch/PR/merge rules change:** Update BRANCH-STRATEGY.md

**Local session notes (`.claude/notes/`) only when:**
- Session involved significant debugging or dead ends
- Exploration that might be useful next time
- Context that's too detailed for committed memory

### Format Requirements

All files use:
- **Markdown** format
- **Clear headings** (H2/H3 hierarchy)
- **Timestamps** when decision-dependent (e.g., "Locked Dec 11, 2026")
- **Status badges** (✅ complete, 📋 active, ⏳ blocked, 🔒 locked)
- **Examples** for every rule or pattern

### Commit Strategy

```bash
# After every chat closure that updates memory:
git add .claude/memory/
git commit -m "docs: update memory files after [task] completion"
git push origin main
```

---

## Retrieval in New Chats

**New-chat prompt includes:**
- Reference to `.claude/memory/PROJECT-STATE.md` (current state snapshot)
- Link to `.claude/memory/BRANCH-STRATEGY.md` (workflow rules)
- Reminder to read CLAUDE.md for full context

**Load order:**
1. New-chat prompt (fastest overview)
2. `.claude/memory/PROJECT-STATE.md` (current status)
3. `.claude/memory/BRANCH-STRATEGY.md` (how to work)
4. `CLAUDE.md` (full project context if needed)

---

## Example Session Flow

**Chat 1: Merge Spec 011**
- ✅ PR merged to main
- ✅ Update `.claude/memory/PROJECT-STATE.md` (Spec 011 → complete)
- ✅ Commit memory update
- ✅ Run chat-closure skill
- ➜ Generates new-chat prompt with updated PROJECT-STATE

**Chat 2: Resume Spec 008**
- Load new-chat prompt (includes updated PROJECT-STATE)
- Reference `.claude/memory/BRANCH-STRATEGY.md` (merge rules)
- Reference `.claude/memory/PATTERNS.md` (token naming)
- Work proceeds with full context from memory

---

## Maintenance

**Monthly:** Review memory files; archive old session notes if >1MB
**Quarterly:** Reconcile memory against current CLAUDE.md
**On major changes:** Update PROJECT-STATE.md same day

---

*Last updated: 2026-12-11*
*Memory structure finalized for ThisOneTimeOnAcidCom*
