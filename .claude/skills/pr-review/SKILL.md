---
name: pr-review
description: Unified pull request review - intelligent routing between workflow guidance and code analysis.
metadata:
  category: code-review
  enabled: 'True'
  tags: pr-review, code-review, workflow, decision-support
  compatible-agents:
    - branches-agent
    - pr-agent
    - changelog-agent
  compatible-skills:
    - pr-review-workflow
    - pr-review-toolkit:review-pr
    - speckit-specify
    - speckit-clarify
    - speckit-plan
    - speckit-tasks
    - speckit-implement
  deprecation:
    - pr-review-workflow (merged into this skill)
    - pr-review-toolkit:review-pr (replaced by this unified skill)
---

# PR Review Skill

Unified pull request review with intelligent routing: get workflow guidance for decision-making or code analysis for quality checks, all from one command.

## Overview

`/pr-review` combines two complementary review capabilities:

1. **Workflow Guidance** — "What should we do next?" (non-executing decision support)
2. **Code Analysis** — "What's wrong with the code?" (executing quality checks via agents)

The skill intelligently routes between them based on PR state, with user override options.

## When to Use

**Workflow decisions** (What to do next):
- PR is newly opened, awaiting first review
- Reviewer has feedback, author is revising
- Multiple reviewers disagree
- Approval decision pending

**Code analysis** (What's wrong):
- PR ready for detailed code review
- Want bug/issue detection before merge
- Need test coverage analysis
- Want simplified/refactored suggestions

**Both** (default):
- Full comprehensive review

## Invocation

### Basic Usage

```bash
/pr-review PR#793
```
Automatically detects PR state and decides:
- **Draft PR** → Workflow guidance only
- **Ready PR** → Code analysis + workflow
- **Failed CI** → Code analysis focused on failures

### Workflow Guidance Only

```bash
/pr-review PR#793 --workflow-only
```
Get decision options without code analysis. Useful for:
- Quick status check
- Deciding how to proceed
- Multi-reviewer coordination

### Code Analysis Only

```bash
/pr-review PR#793 --code-only
```
Run comprehensive code quality review. Agents check:
- General code quality and bugs
- Test coverage
- Error handling
- Comment accuracy
- Type design (if applicable)

### Specific Aspects

```bash
/pr-review PR#793 --code errors tests
```
Focus on specific review dimensions:
- `code` — General code quality
- `errors` — Error handling and silent failures
- `tests` — Test coverage and quality
- `comments` — Comment accuracy and clarity
- `types` — Type design and invariants
- `simplify` — Code simplification suggestions

## How It Works

### Step 1: PR State Detection

The skill checks the PR's state:

```
PR State Matrix:

Draft + No feedback
  → Workflow guidance: "Should we convert to ready?"

Draft + Ready requested
  → Workflow guidance: "Review before converting"

Ready + No feedback
  → Code analysis: "Full quality review"

Ready + CI passing
  → Workflow + Code: "Ready to merge decisions"

Ready + CI failing
  → Code analysis: "Debug failure"

Ready + Review feedback
  → Workflow: "How to respond to feedback"
```

### Step 2: Workflow Routing

**Workflow Path** (presents options, non-executing):

```
PR State → Analyze review stage → Present decision options

Examples:
  "PR has feedback" → Option: Author revises / Discuss further / Escalate
  "Ready for approval" → Option: Approve / Approve + follow-ups / Hold for testing
  "Multiple reviewers disagree" → Option: Clarify priority / Author chooses / Tech lead decides
```

**Code Path** (launches agents, executing):

```
PR Files → Determine applicable reviews → Launch agents in parallel

Examples:
  Changed tests → Run test analyzer
  Error handling → Run silent-failure-hunter
  New types → Run type-design-analyzer
  Documentation → Run comment-analyzer
  All changes → Run code-reviewer
```

### Step 3: Output Format

**Workflow output** (clickable options in Claude Code, numbered in Claude.ai):

```json
{
  "title": "PR #793: What's next?",
  "options": [
    {
      "label": "Review changes",
      "prompt": "Check that the three feedback points were addressed..."
    },
    {
      "label": "Request minor changes",
      "prompt": "If 90% there but one detail needs refinement..."
    }
  ]
}
```

**Code output** (structured findings):

```
# Code Review Summary

## Critical Issues (X found)
- [agent]: Issue description [file:line]

## Important Issues (X found)
- [agent]: Issue description [file:line]

## Suggestions (X found)
- [agent]: Suggestion [file:line]

## Strengths
- What's well done
```

## Examples

### Example 1: Newly Opened Draft PR

```bash
/pr-review PR#793
```

**Output:** Workflow guidance

> PR is in draft and hasn't been converted to ready-for-review yet.
>
> Options:
> 1. **Convert to ready** — When you've verified everything looks good
> 2. **Review changes first** — Self-review before requesting feedback
> 3. **Make refinements** — If you want to improve before review

### Example 2: Ready PR, No Feedback Yet

```bash
/pr-review PR#793
```

**Output:** Code analysis + workflow

> PR is ready and all checks passed. Running comprehensive code review...
>
> [Code review agents execute in parallel]
>
> Then workflow guidance:
> 1. **Approve** — Everything looks good
> 2. **Request changes** — Found issues that need fixing
> 3. **Approve + follow-ups** — Approve but file follow-up issues

### Example 3: PR with Feedback, Author Revising

```bash
/pr-review PR#793 --workflow-only
```

**Output:** Workflow guidance

> Author has addressed feedback and pushed commits. Ready to re-review.
>
> Options:
> 1. **Review changes** — Check that all feedback points were addressed
> 2. **Request minor changes** — If 90% there but one detail needs work

### Example 4: Focus on Test Coverage

```bash
/pr-review PR#793 --code-only tests
```

**Output:** Test analysis

> Running test coverage review...
>
> [Test-specific agent analysis]
>
> Critical: Missing test for failed transaction scenario
> Important: Edge case test coverage incomplete

## Integration with Workflow

### During Feature Development

```
/speckit-specify → Create spec
↓
/speckit-plan → Build plan
↓
Implement code
↓
/pr-review --code-only → Self-review before PR
↓
Create PR (draft)
↓
/pr-review --workflow-only → Decide: convert to ready?
↓
Convert to ready-for-review
↓
/pr-review → Full review (workflow + code)
↓
Approval or revisions
```

### Handling Feedback

```
Feedback received on PR
↓
/pr-review --workflow-only → Decide how to respond
↓
Author makes changes
↓
/pr-review --code-only → Verify fixes work
↓
/pr-review --workflow-only → Decide: approve or more feedback?
```

## Configuration & Overrides

### Auto-Detection (Default)

```bash
/pr-review PR#793
# Skill automatically:
# - Fetches PR state
# - Detects review stage
# - Routes to appropriate path
# - Runs workflow + code if applicable
```

### Force Workflow

```bash
/pr-review PR#793 --workflow-only
# Skip code analysis, just show decisions
```

### Force Code Analysis

```bash
/pr-review PR#793 --code-only
# Skip workflow guidance, run full code review
```

### Target Specific Aspects

```bash
/pr-review PR#793 --code errors simplify
# Run only error-handling and simplification checks
```

### Parallel Agents

```bash
/pr-review PR#793 --code-only --parallel
# Launch all code agents simultaneously (faster)
```

## Related Skills

**Workflow components:**
- `/pr-review-workflow` → (merged into this skill)
- `/next-step-options` → For non-PR decision flows

**Code components:**
- `/pr-review-toolkit:review-pr` → (merged into this skill)
- `/code-review` → For pre-PR code review
- `/simplify` → For code simplification

**Integration skills:**
- `/speckit-specify` → Create specifications
- `/speckit-plan` → Plan implementation
- `/speckit-tasks` → Break down tasks
- `/branch-validation` → Validate branch names
- `/changelog` → Manage changelog

## Tips

✅ **Use early** — Run before creating PR, not after  
✅ **Follow the routing** — Let skill decide workflow vs code based on state  
✅ **Override when needed** — Use `--workflow-only` or `--code-only` for specific focus  
✅ **Re-run after fixes** — After addressing feedback, re-run to verify  
✅ **Full review for merge** — Before merging, run full `/pr-review` without overrides  

## Migration from Old Skills

**Old workflow:** Use `/pr-review-workflow` for decisions, then `/pr-review-toolkit:review-pr` for code analysis (two separate commands)

**New workflow:** Use `/pr-review` for both (one command, intelligent routing)

**Backwards compatible:**
- Old skills still exist but are deprecated
- Recommend updating scripts/docs to use `/pr-review`
- Deprecation timeline: Keep old skills for 1 release, then remove

---

*Unified PR review workflow for ThisOneTimeOnAcidCom. Combines decision guidance with code analysis in one intelligent skill.*
