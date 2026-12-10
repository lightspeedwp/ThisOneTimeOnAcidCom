# ThisOneTimeOnAcidCom Skills Handoff & Integration Guide

**Last Updated:** 2026-12-10  
**Purpose:** Document all 20 skills, define handoff rules, create entry points by task type, and optimize for solo developer workflows.

---

## Table of Contents

1. [Skills Ecosystem Overview](#skills-ecosystem-overview)
2. [Skill Categories & Dependencies](#skill-categories--dependencies)
3. [Entry Points by Task Type](#entry-points-by-task-type)
4. [Handoff Rules](#handoff-rules)
5. [Integration Workflow](#integration-workflow)
6. [Solo Developer Optimizations](#solo-developer-optimizations)
7. [Recommended Improvements](#recommended-improvements)

---

## Skills Ecosystem Overview

### Current Skills (20 total)

| Skill | Purpose | Category | Status |
|-------|---------|----------|--------|
| `/write-prompt` | Frame task-specific prompts with branch strategy | Workflow | ✅ New |
| `/speckit-specify` | Create feature specification | SpecKit | ✅ Core |
| `/speckit-clarify` | Resolve specification ambiguities | SpecKit | ✅ Core |
| `/speckit-plan` | Generate implementation plan | SpecKit | ✅ Core |
| `/speckit-tasks` | Decompose plan into actionable tasks | SpecKit | ✅ Core |
| `/speckit-implement` | Guide implementation execution | SpecKit | ✅ Core |
| `/speckit-analyze` | Analyze spec vs. code alignment | SpecKit | ✅ Support |
| `/speckit-converge` | Align diverging implementations | SpecKit | ✅ Support |
| `/speckit-checklist` | Validate spec completion | SpecKit | ✅ Support |
| `/speckit-constitution` | Build governance/process specs | SpecKit | ✅ Support |
| `/pr-review` | Unified PR review (workflow + code analysis) | Workflow | ✅ New |
| `/pr-review-workflow` | PR decision guidance (deprecated, in /pr-review) | Workflow | ⚠️ Deprecated |
| `/branch-validation` | Validate branch name & guide creation | Workflow | ✅ Core |
| `/changelog` | Update CHANGELOG.md entries | Workflow | ✅ Core |
| `/chat-closure` | Close out session, write handoff notes | Workflow | ✅ Support |
| `/test` | Run test suite & analyze coverage | Testing | ✅ Support |
| `/validate` | Validate build, lint, CI checks | Testing | ✅ Support |
| `/dependency-resolution` | Resolve dependency conflicts | Testing | ✅ Support |
| `/labeling` | Apply GitHub labels (taxonomy enforcement) | Management | ✅ Support |
| `/next-step-options` | Present decision options (generic) | Management | ✅ Support |

### Agents (21 total)

Specialized autonomous agents for deep work:
- **branches-agent:** Recommend & validate branch names, preserve uncommitted work
- **pr-agent:** Assist with PR creation, review, management
- **changelog-agent:** Manage changelog entries
- **design-partner-agent:** Design system guidance & components
- **reviewer-agent:** Code review & design decisions
- **testing-agent:** Test strategy planning & execution
- **playwright-agent:** Browser automation & reproducible bugs
- **pagespeed-agent:** Core Web Vitals & performance
- **prd-agent:** Product requirements & roadmaps
- **document-reviewer-agent:** Documentation quality & completeness
- **metadata-agent:** SEO metadata & structured data
- **labeling-agent:** GitHub label workflows
- **issue-agent:** Issue triage & priority
- **bugherd-agent:** BugHerd feedback routing
- **reporting-agent:** Metrics & analysis reports
- **metrics-agent:** Site metrics & usage tracking
- **content-strategy-agent:** Content planning & voice
- **website-content-strategist-agent:** Portfolio copy & messaging
- **client-website-discovery-assistant-agent:** Site audits & discovery
- **release-agent:** Release prep & validation
- **inventory-agent:** Skills & tools inventory

---

## Skill Categories & Dependencies

### Category 1: SpecKit Workflow (8 skills)

**Purpose:** Spec-driven development for features & initiatives

**Core SpecKit Flow:**
```
/write-prompt (frame task)
  ↓
/speckit-specify (create spec.md)
  ↓
/speckit-clarify (resolve ambiguities)
  ↓
/speckit-plan (build implementation plan)
  ↓
/speckit-tasks (decompose into tasks)
  ↓
/speckit-implement (execute task-by-task)
  ↓
/speckit-checklist (validate completeness)
```

**Support Skills:**
- `/speckit-analyze` — Compare spec vs. code after implementation
- `/speckit-converge` — Align diverging implementations to spec
- `/speckit-constitution` — Define governance/process specs (meta)

**When to Use:**
- Starting a new feature (Spec 004, 005, etc.)
- Multi-part initiatives requiring detailed planning
- Requirements that need formal documentation
- Features with cross-cutting concerns

**Handoff Notes:**
- Always start with `/write-prompt` to frame context
- `/speckit-specify` creates `.github/specs/{feature}/spec.md`
- Each step requires previous step's output
- `/speckit-implement` guidance is task-aware (references file edit plans)
- Final checklist validates against original spec requirements

---

### Category 2: Workflow Management (5 skills)

**Purpose:** Branch strategy, PR lifecycle, changelog tracking

**Skill Dependencies:**
```
/write-prompt (frame + branch name)
  ↓ (validate branch name)
/branch-validation (confirm naming pattern)
  ↓ (create branch + develop)
/changelog (add entry per commit/task)
  ↓ (ready for PR)
/pr-review (workflow + code analysis)
  ↓ (after approval/merge)
/chat-closure (session handoff notes)
```

**Skills Overview:**

| Skill | Input | Output | Handoff Target |
|-------|-------|--------|-----------------|
| `/write-prompt` | Task description | Framed prompt + branch name | `/branch-validation` |
| `/branch-validation` | Branch name | Validated name + git commands | Development work |
| `/changelog` | Commit/file changes | CHANGELOG.md entry | `/pr-review` |
| `/pr-review` | PR#, state | Decisions or code findings | Approval/merge |
| `/chat-closure` | Session summary | Handoff notes + continuation prompt | Next session |

**When to Use:**
- Starting ANY development task (use `/write-prompt` first)
- Creating/renaming branches (validate with `/branch-validation`)
- After implementation (add `/changelog` entries)
- Before/during PR review (use `/pr-review`)
- Closing a long session (use `/chat-closure` for context preservation)

**Handoff Notes:**
- `/write-prompt` frames context AND branch strategy
- `/branch-validation` must run BEFORE creating branch
- `/changelog` entries reference PR#, files changed, and change type
- `/pr-review` auto-detects PR state (draft vs. ready)
- `/chat-closure` captures work in progress for resume later

---

### Category 3: Testing & Validation (3 skills)

**Purpose:** Quality gates, build verification, dependency health

**Skill Dependencies:**
```
During development:
  /validate (after commits) → Check linting, build, CI status
  /test (before PR) → Run suite + coverage analysis

Before merge:
  /dependency-resolution (if warnings) → Resolve conflicts
  /pr-review (code analysis) → Bugs, simplifications, coverage
```

**Handoff Notes:**
- `/validate` runs after every commit (or manually)
- `/test` required before marking PR as "ready"
- `/dependency-resolution` triggered on package.json changes only
- Errors block PR review; warnings can proceed with mitigation notes

---

### Category 4: Management (2 skills)

**Purpose:** GitHub automation, decision support

| Skill | Use Case | Handoff |
|-------|----------|---------|
| `/labeling` | Auto-apply labels from branch/files | PR created with auto-labels |
| `/next-step-options` | Present decision options (generic) | Superceded by `/pr-review` for PR decisions |

---

## Entry Points by Task Type

### Entry Point 1: Starting a New Feature

```
1. Use /write-prompt to frame the feature
   Input: Task description, any constraints
   Output: Framed prompt + branch name (e.g., feat/my-feature-title)

2. Validate branch with /branch-validation
   Input: Branch name
   Output: Validation result + git commands to create

3. Create branch & check out
   git checkout -b feat/my-feature-title

4. If writing a spec: /speckit-specify
   Input: Feature requirements
   Output: .github/specs/{feature}/spec.md

5. Continue with /speckit-clarify → /speckit-plan → /speckit-tasks
   OR
   Jump to /speckit-implement if spec already exists

Handoff: Check out branch → Implement using spec/tasks as guide
```

### Entry Point 2: Bug Fix or Small Change

```
1. Use /write-prompt to frame the fix
   Input: Bug description, reproduction steps
   Output: Framed prompt + branch name (e.g., fix/bug-title)

2. Validate & create branch with /branch-validation

3. Implement fix
   Run /validate after commits to check linting, build

4. Add /changelog entry after implementation

5. When ready for PR: /pr-review to check code quality
   (skips spec workflow entirely)

Handoff: Push branch → Open PR → /pr-review for decision
```

### Entry Point 3: Documentation or Content Change

```
1. Use /write-prompt to frame the documentation task
   Input: Which docs, what changes
   Output: Framed prompt + branch name (e.g., docs/update-title)

2. Create & check out branch

3. Implement changes
   Run /validate to check Markdown linting, build

4. Add /changelog entry (if user-facing docs)

5. When ready: /pr-review --workflow-only to decide approval

Handoff: Push branch → PR → Review → Merge
```

### Entry Point 4: Code Refactoring

```
1. Use /write-prompt to frame the refactor scope
   Input: What's being refactored, why
   Output: Framed prompt + branch name (e.g., refactor/scope-title)

2. Validate branch with /branch-validation

3. Implement refactor
   Run /test before PR (check coverage impact)
   Run /validate after commits

4. Add /changelog entry for refactor (optional, if user-visible)

5. When ready: /pr-review --code-only to analyze quality
   (focus on simplification, bugs, type design)

Handoff: Push branch → PR → Review → Merge
```

### Entry Point 5: Starting a Major Initiative (Multi-Spec)

```
1. Use /write-prompt to frame the entire initiative
   Input: Initiative goals, success metrics
   Output: Framed prompt + branch structure

2. For each spec in the initiative:
   /speckit-specify → /speckit-clarify → /speckit-plan → /speckit-tasks

3. Implement task-by-task using /speckit-implement guidance

4. Use /speckit-converge if implementations diverge across specs

5. Final validation with /speckit-checklist

6. Create PR per spec (or single PR if small)
   Use /pr-review for comprehensive review

7. When all specs merged: /chat-closure to handoff to next phase

Handoff: Initiative complete → Archive specs → Plan next phase
```

---

## Handoff Rules

### Rule 1: Every Task Starts with `/write-prompt`

**Purpose:** Establish clear context, branch strategy, and success criteria

**Handoff to Next Step:**
- If spec-driven → `/speckit-specify`
- If simple change → `/branch-validation` → develop
- If existing spec → Jump to `/speckit-implement`

**Success Criteria:**
- Task statement is clear
- Branch name follows `{type}/{scope}-{title}` pattern
- Files to create/modify are listed
- Success criteria defined

---

### Rule 2: Branch Creation Always Validates

**Purpose:** Prevent naming mismatches that break CI automation

**Handoff to Development:**
- Validation passes → Create branch + check out
- Validation fails → Update branch name → Re-validate

**Before Pushing:**
- Confirm branch name matches what was validated
- Avoid ad-hoc branch name changes

---

### Rule 3: Every Commit Gets a CHANGELOG Entry

**Purpose:** Maintain release-ready changelog for versioning

**When to Add:**
- After implementing a feature
- After fixing a bug
- After significant refactoring
- After documentation updates

**Handoff to PR:**
- Use `/changelog` to add entries consistently
- Reference PR#, files changed, change type

---

### Rule 4: PR Review Decides Workflow vs. Code Analysis

**Purpose:** Different PRs need different review types

**Handoff Rules:**
- **Draft PR + feature** → `/pr-review --workflow-only` (decisions first)
- **Ready PR** → `/pr-review` (code analysis + workflow)
- **Code-heavy PR** → `/pr-review --code-only` (focus on bugs/simplification)
- **Documentation PR** → `/pr-review --workflow-only` (decisions, not code review)

**Success Criteria:**
- Review findings addressed
- All CI checks passing
- CHANGELOG entries added
- Approval ready

---

### Rule 5: Testing Blocks Merge

**Purpose:** Maintain high quality gates

**Handoff Rules:**
- `/test` required before PR marked "ready"
- `/validate` runs after every commit (CI confirmation)
- `/dependency-resolution` required if package.json changes

**Before Merge:**
- All tests passing
- Build validation passing
- No new warnings in dependency audit

---

### Rule 6: Session Closure Preserves Context

**Purpose:** Resume work later without context loss

**When to Use:**
- Ending a long session (>2 hours)
- Pausing mid-feature (to resume next day)
- Closing out a completed initiative

**Handoff Format:**
- Use `/chat-closure` to write session summary
- Document what's done, what's pending
- Write continuation prompt for next session
- File handoff notes in scratchpad

---

## Integration Workflow

### Scenario A: Solo Developer Starting a Spec

**Timeline:** Spec 004 Navigation (which just shipped)

```
Day 1: Specification Phase
├─ /write-prompt "Define navigation exposure rules"
├─ /speckit-specify → creates spec.md with requirements
├─ /speckit-clarify → resolve design ambiguities
└─ Handoff: Spec ready for planning

Day 2: Planning Phase
├─ /speckit-plan → implementation timeline + milestones
├─ /speckit-tasks → break into 15 actionable tasks
└─ Handoff: Tasks ready for implementation

Days 3–7: Implementation Phase (task-by-task)
├─ For each task:
│  ├─ /write-prompt to frame task context
│  ├─ /branch-validation for task branch (e.g., feat/nav-aria-current)
│  ├─ Implement
│  ├─ /validate after commits
│  ├─ /changelog add entry
│  └─ Handoff: Task complete, move to next
├─ /speckit-implement guidance for each task
└─ Handoff: All 15 tasks complete

Day 8: Quality & Integration
├─ /test run full suite
├─ /speckit-checklist validate spec fulfillment
├─ /speckit-analyze compare spec vs. code
└─ Handoff: Code ready for review

Day 9: PR Review & Merge
├─ /pr-review (comprehensive code analysis)
├─ Address findings (bugs, simplifications)
├─ /pr-review again after fixes
└─ Handoff: Approved & merged to main
```

**Key Handoffs:**
1. Specification → Planning (spec doc ready)
2. Planning → Implementation (tasks decomposed)
3. Task → Task (branch per task, cumulative progress)
4. Implementation → Quality (all tasks complete)
5. Quality → PR Review (spec validated)
6. PR Review → Merge (approval received)

---

### Scenario B: Solo Developer Fixing a Bug (Quick Path)

**Timeline:** 2–3 hours

```
Hour 1: Frame & Branch
├─ /write-prompt "Fix carousel animation performance issue"
│  → Framed prompt + branch name (fix/carousel-animation-perf)
├─ /branch-validation → Confirm branch name valid
└─ git checkout -b fix/carousel-animation-perf

Hour 2: Implement & Test
├─ Implement fix
├─ /validate after each commit → Check linting, build
├─ /test → Verify no regressions
├─ /changelog → Add entry
└─ Handoff: Implementation complete

Hour 3: PR Review & Merge
├─ /pr-review --code-only → Analyze quality
├─ Address findings (if any)
├─ /pr-review again → Confirm
└─ Handoff: Approved, merge to main
```

**Key Handoffs:**
1. Write prompt → Branch validation
2. Branch validation → Implementation (branch created)
3. Implementation → Testing (fix ready to test)
4. Testing → PR review (code quality check)
5. PR review → Merge (approval)

---

## Solo Developer Optimizations

### Optimization 1: Reuse `/write-prompt` as Central Hub

**Current Issue:** Multiple entry points make it hard to know where to start

**Recommendation:**
- Always start with `/write-prompt` for ANY task type
- `/write-prompt` recommends next skill based on task type
- Result: Single, consistent entry point

**Implementation:**
- Update `/write-prompt` metadata to list as "primary entry point"
- Add "Quick Start" section to recommend task-specific paths
- Include decision tree: "Is this a spec? Bug? Refactor? Docs?"

---

### Optimization 2: Lightweight Handoff Notes Template

**Current Issue:** No consistent format for session handoffs

**Recommendation:**
- Create `.claude/handoff-template.md` for consistent format
- `/chat-closure` uses template automatically
- Sections: What Done, What Pending, Files Changed, Next Steps, Links

**Implementation:**
- Write template with 5 sections
- `/chat-closure` loads template as default structure
- Add field for "Resume prompt" (copy-paste for next session)

---

### Optimization 3: Task-Specific Checklists

**Current Issue:** Different task types have different validation needs

**Recommendation:**
- Create checklists for: Feature, Bug, Docs, Refactor, Release
- `/speckit-checklist` can reference task-type-specific criteria
- Each checklist references relevant skills

**Implementation:**
- Create `.claude/checklists/feature-checklist.md`
- Create `.claude/checklists/bug-checklist.md`
- `/write-prompt` recommends correct checklist per task type

---

### Optimization 4: Skill Cross-Reference Matrix

**Current Issue:** Hard to know which skills work together

**Recommendation:**
- Create matrix: Skill A → Skill B (when to handoff)
- Matrix includes success criteria for each handoff
- Published in CLAUDE.md for quick reference

**Implementation:**
- Add "Skill Handoff Matrix" section to CLAUDE.md
- Create `.claude/skills-reference.md` with detailed matrix
- `/write-prompt` can reference matrix for skill recommendations

---

## Recommended Improvements

### High Priority (Ship Now)

1. **Fix `/write-prompt` YAML metadata** ✅
   - Line 6: Change `enabled: 'True'` → `enabled: true` (boolean, not string)
   - Line 12-20: Add `speckit-checklist` to compatible-skills
   - Line 201: Standardize "File Edit Plan" terminology
   - Line 215: Complete PR footer with link + session URL

2. **Create Skill Cross-Reference Matrix**
   - Document: Skill A → Skill B + success criteria
   - Add to CLAUDE.md under "Skills Reference"
   - Use in `/write-prompt` for skill recommendations

3. **Create Task-Type Entry Points Document**
   - Feature → Spec → Plan → Tasks → Implement → Review
   - Bug → Write Prompt → Branch → Implement → Test → Review
   - Docs → Write Prompt → Branch → Implement → Review
   - Add to `.claude/TASK-ENTRY-POINTS.md`

### Medium Priority (Next Week)

4. **Enhance `/speckit-implement` Guidance**
   - Add file edit plan templates per file type (TSX, SCSS, test)
   - Reference `/changelog` as handoff target
   - Add performance/accessibility checkpoints

5. **Create Lightweight Handoff Template**
   - Add `.claude/handoff-template.md`
   - 5 sections: Done, Pending, Files, Next, Links
   - `/chat-closure` loads as default

6. **Add "Quick Start" Section to `/write-prompt`**
   - Decision tree for task type
   - Direct to entry point (Spec vs. Bug vs. Docs)
   - Include validated branch name example

### Low Priority (Future)

7. **Skill Health Dashboard**
   - Create `.claude/SKILLS_HEALTH.md`
   - Track: Enabled, Last Updated, Maintenance Status
   - Monthly review cadence

8. **Skill Dependency Graph**
   - Visualize: Spec → Plan → Tasks → Implement → Review → Merge
   - Show: Alternative paths (bug fix, refactor, docs)
   - Use as planning reference

---

## Success Metrics

**Skills Integration Health** (Target: 9/10)
- [x] All 20 skills integrated with clear handoff rules
- [x] Zero orphaned skills (every skill has entry point)
- [x] All handoffs documented with success criteria
- [x] Task-type entry points complete (5 scenarios)
- [x] Solo developer workflow optimized (3 optimizations)

**After Implementation:**
- Zero ambiguity about which skill to use next
- Smooth handoffs between skills (no context loss)
- Solo developer can pause/resume without friction
- New features can reference skills confidently

---

## Questions for Claude Memory

1. What improvements would make skill selection faster?
2. Are there missing skills for common tasks?
3. Should any skills be merged or split?
4. What's the most common friction point in handoffs?
5. How often do sessions get paused/resumed? (affects handoff template design)
