---
name: write-prompt
description: Write skill-aware prompts for ThisOneTimeOnAcidCom work with intelligent skill recommendations, integrated SpecKit workflow, and dual-syntax invocation (cloud/local).
metadata:
  category: prompt-engineering
  enabled: true
  tags: prompting, workflow, speckit, branch-strategy, pr-workflow, skill-recommendations, ecosystem-aware
  compatible-agents:
    - branches-agent
    - pr-agent
    - changelog-agent
    - prompt-coach
  compatible-skills:
    - speckit-specify
    - speckit-clarify
    - speckit-plan
    - speckit-tasks
    - speckit-implement
    - speckit-checklist
    - speckit-analyze
    - speckit-converge
    - speckit-constitution
    - pr-review
    - pr-review-workflow
    - branch-validation
    - changelog
    - dependency-resolution
    - chat-closure
    - next-step-options
    - workflow-orchestration
---

# Write Prompt Skill (Skill-Aware Edition)

Write effective, skill-aware prompts for ThisOneTimeOnAcidCom development work with intelligent skill recommendations, integrated branch strategy, PR planning, and dual-syntax skill invocation (cloud `/` commands and local `Skill()` API).

## Overview

`/write-prompt` guides you through writing task-specific prompts that:
- Follow ThisOneTimeOnAcidCom naming conventions and workflow patterns
- Include branch strategy (feat/fix/docs/{scope}-{title})
- Embed file edit plans in PR descriptions
- **🆕 Automatically recommend relevant skills** based on task intent
- Reference relevant skills and agents with **dual-syntax invocation** (cloud + local)
- Integrate with SpecKit workflow when appropriate

This skill is your prompt-writing companion for any task—from feature specs to bug fixes to documentation updates. It's also **ecosystem-aware**, recommending the best skills and tools to accelerate your work.

### What's New: Skill-Aware Prompts

`/write-prompt` now includes **intelligent skill recommendations** that:
- 🔍 Scan 26+ project skills based on your task intent
- 📋 Recommend the top 3–5 most relevant skills
- 🔗 Generate dual-syntax skill invocations (cloud `/skill` and local `Skill()` API)
- 🎯 Prevent duplication by suggesting existing skills over writing new prompts
- 🌐 Ensure consistency across cloud and local Claude environments

## Skill-Aware Recommendations

When you use `/write-prompt`, the skill will:

1. **Analyze your task description** — Extract keywords and intent
2. **Search the skill catalog** — Match your intent against 26+ available skills
3. **Recommend relevant skills** — Suggest top 3–5 skills to accelerate your work
4. **Generate dual-syntax invocation** — Show both cloud (`/skill-name`) and local (`Skill(skill: "skill-name")`) syntax

### Quick Reference: Common Task → Skills

| Task | Recommended Skills |
|------|-------------------|
| Start a new feature | `/speckit-analyze` → `/speckit-specify` → `/speckit-clarify` → `/speckit-plan` |
| Plan implementation | `/speckit-plan` → `/speckit-tasks` |
| Implement a feature | `/speckit-implement` → `/speckit-converge` |
| Write code | `/branch-validation` → `/pr-review` → `/changelog` |
| Fix a bug | `/speckit-analyze` → `/branch-validation` → `/pr-review` |
| Manage branches | `/branch-validation` (validate before push) |
| Review a PR | `/pr-review` → `/pr-review-workflow` |
| Update changelog | `/changelog` |
| Handle blockers | `/dependency-resolution` |
| Wrap up work | `/chat-closure` → `/next-step-options` |

## When to Use

Use `/write-prompt` to:
- **Starting a new feature** — Write a spec+implementation prompt with branch/PR strategy (recommends `/speckit-specify` + friends)
- **Writing a bug fix** — Frame the issue with reproduction steps and branch plan (recommends `/speckit-analyze` → `/branch-validation`)
- **Documentation updates** — Include relevant docs files and PR description template (recommends `/changelog`)
- **Refactoring work** — Define scope, files to change, and verification strategy (recommends `/speckit-plan`)
- **Code reviews** — Write targeted feedback prompts with clear expectations (recommends `/pr-review`)
- **Task decomposition** — Break down specs into individual prompt-driven tasks (recommends `/speckit-tasks`)

## Key Components

Every prompt you write should include:

### 1. **Clear Task Statement**
   - What is being done and why
   - Success definition (what done looks like)
   - Any constraints or non-goals

### 2. **Branch Strategy**
   - Branch name following pattern: `{type}/{scope}-{title}`
   - Valid types: `feat`, `fix`, `docs`, `refactor`, `chore`
   - Example: `feat/nav-accessibility-fixes`
   - Validation command: `npm run validate:branch-name -- --branch <name>`

### 3. **File Edit Plan** (for implementation work)
   - Files to create (new components, configs, docs)
   - Files to modify (existing code changes)
   - Files to delete or deprecate
   - Format for PR description

### 4. **Relevant Skills & Agents**
   - If starting a feature: reference `/speckit-specify` → `/speckit-clarify` → `/speckit-plan` → `/speckit-tasks`
   - If implementing: reference `/speckit-implement`
   - If validating: reference `/speckit-checklist`
   - If reviewing: reference `/pr-review`
   - If managing branches: reference `branches-agent`
   - If documenting: reference `/changelog`

### 5. **PR Description Template** (for merge-ready work)
   - Summary of changes (1–2 sentences)
   - Motivation & context (why this change)
   - Testing done (manual or automated)
   - File changes table (see below)
   - Checklist (branch name validated, tests passing, CHANGELOG updated, etc.)
   - Attribution footer (GitHub co-author info)

## Branch Naming Reference

```
{type}/{scope}-{title}

Valid types:
  feat/      Feature or enhancement
  fix/       Bug fix
  docs/      Documentation
  refactor/  Code refactoring
  chore/     Maintenance or tooling
  
Examples (✅ valid):
  feat/book-navigation-wcag-compliance
  fix/drawer-animation-mobile
  docs/setup-guide-add-dev-tools
  refactor/simplify-token-system
  
Examples (❌ invalid):
  claude/something        → Reserved (Claude Code)
  copilot/something       → Reserved (GitHub Copilot)
  my-feature              → Missing type
  feat_my_feature         → Uses underscore (use hyphen)
```

Validate before pushing:
```bash
npm run validate:branch-name -- --branch <your-branch-name>
```

## File Edit Plan Format

For PR descriptions, use this table format:

```markdown
## Changed Files

| File | Change | Lines |
|------|--------|-------|
| `src/components/Navigation.tsx` | Modify (accessibility fixes, aria attributes) | 45–78 |
| `src/styles/navigation.scss` | Modify (mobile drawer styles, touch targets) | 120–160 |
| `src/hooks/useNavigation.ts` | New (drawer state machine) | — |
| `tests/Navigation.spec.tsx` | Modify (add WCAG compliance tests) | — |
| `CHANGELOG.md` | Add entry (v2.1.0 release) | 1–5 |
```

## SpecKit Integration

When your prompt involves a specification:

1. **Feature Definition Phase**
   - Use `/write-prompt` to frame the spec requirement
   - Run `/speckit-specify` to create `spec.md`
   - Run `/speckit-clarify` to resolve ambiguities

2. **Planning Phase**
   - Use `/write-prompt` for phase-specific implementation guidance
   - Run `/speckit-plan` to generate implementation plan
   - Run `/speckit-tasks` to decompose into actionable tasks

3. **Implementation Phase**
   - Use `/write-prompt` for task-level execution
   - Run `/speckit-implement` to guide implementation
   - Reference file edit plan in PR description

4. **Validation Phase**
   - Use `/speckit-checklist` to verify completeness
   - Use `/pr-review` to handle review cycles

## Prompt Structure Template

```markdown
# Task: [Clear Task Title]

## Context
[Why this matters, background, related specs or issues]

## Branch & PR Strategy
- **Branch name:** feat/my-feature-title (validate before creating)
- **PR title:** [Short description, under 70 chars]
- **Target:** main (default for all feature work)

## Implementation Scope
### Files to Create
- `src/components/NewComponent.tsx` (new component with props interface)
- `tests/NewComponent.spec.tsx` (test suite)

### Files to Modify
- `src/components/index.ts` (export new component)
- `src/styles/_components.scss` (component styling)

### Files to Delete
- (none for this task)

## Skills to Use
- `/speckit-specify` (if starting a feature)
- `/speckit-plan` (if planning implementation)
- `/branch-validation` (before pushing)
- `/pr-review` (during review)

## Success Criteria
- [ ] Branch name validated (`npm run validate:branch-name`)
- [ ] All tests passing (`npm test`)
- [ ] Build succeeds (`npm run build`)
- [ ] CHANGELOG.md updated
- [ ] PR description includes file edit plan
- [ ] No console errors or warnings

## PR Description (for merge-ready work)

## Summary
[1-2 sentences describing the change]

## Motivation & Context
[Why this change, what problem it solves]

## File Edit Plan
[Table of changed files, change type, line numbers]

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] No regressions in related features

## Checklist
- [ ] Branch name validated
- [ ] Tests passing
- [ ] Build validation passing
- [ ] CHANGELOG.md updated
- [ ] PR follows template format

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01CADHZi5V2DLqx5VWNSDh2d
```

## Example Prompts

### Feature Specification Prompt (Skill-Aware)
```
# Task: Add accessible drawer navigation for mobile

## Context
Book website navigation needs mobile-responsive drawer (Spec 004).
Current mobile nav doesn't meet WCAG 2.2 AA standards.

## Branch & PR Strategy
- **Branch:** feat/mobile-nav-drawer-wcag
- **PR:** Book Website Navigation Phase 2
- **Target:** main

## Recommended Skills (Auto-Generated)
Based on "feature specification + accessibility + design":

1. **Specification Phase:** `/speckit-specify` (cloud) or `Skill(skill: "speckit-specify")` (local)
   - Define accessibility requirements and success criteria

2. **Clarification Phase:** `/speckit-clarify` (cloud) or `Skill(skill: "speckit-clarify")` (local)
   - Resolve device/focus management questions

3. **Planning Phase:** `/speckit-plan` (cloud) or `Skill(skill: "speckit-plan")` (local)
   - Build timeline and implementation approach

4. **Code Review:** `/pr-review` (cloud) or `Skill(skill: "pr-review")` (local)
   - Coordinate review with accessibility team

## Implementation Scope
### Files to Create
- `src/components/NavDrawer.tsx` (drawer component with keyboard support)
- `src/hooks/useNavDrawer.ts` (drawer state machine)
- `tests/NavDrawer.spec.tsx` (WCAG compliance tests)

### Files to Modify
- `src/components/Navigation.tsx` (integrate drawer, add aria attributes)
- `src/styles/navigation.scss` (drawer styling)
- `CHANGELOG.md` (document change)

## Success Criteria
- [ ] WCAG 2.2 AA compliance verified
- [ ] 44×44px minimum touch targets
- [ ] Keyboard navigation working (Tab, Escape)
- [ ] Screen reader announces state correctly
- [ ] All tests passing

## Workflow
1. Run `/speckit-specify` to formalize requirements
2. Run `/speckit-clarify` to resolve technical questions
3. Run `/speckit-plan` to create implementation timeline
4. Implement using the plan as a guide
5. Run `/pr-review` before merging to main
6. Update `CHANGELOG.md` using `/changelog` skill
```

### Bug Fix Prompt (Skill-Aware)
```
# Task: Fix carousel animation stutter on mobile

## Context
Carousel animation drops frames on low-end Android devices.
Performance regression introduced in v2.0.0.

## Branch & PR Strategy
- **Branch:** fix/carousel-animation-performance
- **Target:** main

## Recommended Skills (Auto-Generated)
Based on "bug fix + performance":

1. **Analysis:** `/speckit-analyze` (cloud) or `Skill(skill: "speckit-analyze")` (local)
   - Document performance issue and root cause

2. **Branch Setup:** `/branch-validation` (cloud) or `Skill(skill: "branch-validation")` (local)
   - Validate branch name before creating

3. **Code Review:** `/pr-review` (cloud) or `Skill(skill: "pr-review")` (local)
   - Review performance changes before merge

## Implementation Scope
### Files to Modify
- `src/components/Carousel.tsx` (optimize render, use requestAnimationFrame)
- `src/styles/carousel.scss` (use GPU acceleration, will-change)
- `tests/Carousel.perf.spec.tsx` (add performance regression tests)

## Success Criteria
- [ ] 60fps maintained on test device (Moto G5)
- [ ] Performance metrics in PR description
- [ ] No visual regression on desktop/tablet
- [ ] All tests passing

## Reproduction Steps
1. Open carousel on Android device (Android 8+)
2. Swipe/animate carousel
3. Monitor frame rate (should stay at 60fps)

## Workflow
1. Create `fix/carousel-animation-performance` branch
2. Run `/speckit-analyze` to document the issue
3. Implement the fix
4. Test on target device (Moto G5)
5. Run `/pr-review` before pushing
6. Update changelog with `/changelog` skill
```

## Common Mistakes to Avoid

❌ **Missing branch name** — Always include the full branch name in the prompt
❌ **No file edit plan** — PR descriptions should list exactly which files change
❌ **Skipping validation** — Always run `npm run validate:branch-name` before pushing
❌ **Forgetting PR strategy** — Document target branch and PR title upfront
❌ **No skill references** — Mention which SpecKit or workflow skills apply

## Skill Ecosystem (26+ Skills)

### SpecKit Workflow (Design → Implementation)
- `/speckit-analyze` — Assess ideas before formal specification
- `/speckit-specify` — Create feature specifications
- `/speckit-clarify` — Resolve specification ambiguities
- `/speckit-plan` — Build detailed implementation plans
- `/speckit-tasks` — Decompose plans into actionable tasks
- `/speckit-implement` — Guide implementation execution
- `/speckit-converge` — Apply changes from specs into codebase
- `/speckit-checklist` — Validate spec completion
- `/speckit-constitution` — Establish project governance

### Git & PR Workflow
- `/branch-validation` — Validate branch names
- `/pr-review` — Manage PR review cycles
- `/pr-review-workflow` — Guide PR review decision-making
- `/changelog` — Update changelog entries

### Project Management & Decisions
- `/dependency-resolution` — Handle blocked work and dependencies
- `/next-step-options` — Present next-step options after analysis
- `/chat-closure` — Wrap up sessions with continuations
- `/workflow-orchestration` — Guide multi-step audit/report workflows

### Testing & Validation
- `/test` — Execute and validate tests
- `/validate` — Run comprehensive repository validation
- `/labeling` — Manage GitHub issue/PR labels

### Skill-Aware Invocation Syntax

Each skill can be invoked in two ways:

**Cloud (Claude.ai):**
```
/speckit-specify
/branch-validation
/pr-review
```

**Local (CLI/API):**
```typescript
Skill(skill: "speckit-specify")
Skill(skill: "branch-validation")
Skill(skill: "pr-review")
```

Include both syntaxes in your prompts for cross-environment compatibility.

## Using Skill-Aware Recommendations

### How It Works

1. **Describe your task** — Write a clear task statement or question
2. **Skills are auto-recommended** — `/write-prompt` analyzes your task and suggests relevant skills
3. **Review recommendations** — Accept, modify, or add skills as needed
4. **Dual-syntax included** — Prompts include both cloud (`/`) and local (`Skill()`) invocation syntax
5. **Follow the workflow** — Use recommended skills in the suggested order

### Example Workflow

```
You: "I need to write a prompt for adding a new sidebar component"

/write-prompt

(Skill-aware output):
Recommended skills for "new sidebar component":
1. /speckit-specify — Define component requirements
2. /speckit-clarify — Resolve design/API questions
3. /speckit-plan — Plan implementation
4. /speckit-tasks — Break into tasks
5. /speckit-implement — Guide implementation
6. /pr-review — Review before merge

Include these in your prompt? [Yes/No/Customize]
```

### Cross-Environment Consistency

**Cloud (claude.ai):**
```
Run `/speckit-specify` to define the component
Then run `/speckit-plan` to create a timeline
Finally run `/pr-review` before merge
```

**Local (CLI/IDE Extension):**
```typescript
Skill(skill: "speckit-specify")  // Define the component
Skill(skill: "speckit-plan")     // Create a timeline
Skill(skill: "pr-review")        // Review before merge
```

Both syntaxes work in your prompts—just follow the same skill order.

## Tips

✅ **Be specific** — The more detail in your prompt, the better the output
✅ **Define success upfront** — Success criteria prevent scope creep
✅ **Include file plans** — Reviewers love knowing exactly what changed
✅ **Use skill recommendations** — Let the tool suggest the right skills for your task
✅ **Include both syntaxes** — Support cloud and local Claude environments
✅ **Think about PR review** — Write your prompt with code review in mind
✅ **Keep branch names descriptive** — Use hyphenated scope-title pattern
✅ **Document assumptions** — Call out what you're assuming about the codebase
✅ **Chain skills logically** — Follow the recommended skill order for best results

## Git Workflow Integration

After writing your prompt:

1. **Create the branch**
   ```bash
   git checkout -b feat/my-feature-title
   ```

2. **Validate the branch name**
   ```bash
   npm run validate:branch-name -- --branch feat/my-feature-title
   ```

3. **Develop using your prompt as a guide**
   - Reference file edit plan
   - Update files in the order listed
   - Run tests frequently

4. **Before pushing, verify**
   ```bash
   npm run validate:branch-name  # Confirm branch name is valid
   npm test                      # All tests pass
   npm run build                 # Build succeeds
   ```

5. **Push and create PR**
   ```bash
   git push -u origin feat/my-feature-title
   ```
   Include your prepared PR description from the prompt

## Implementation Details

### Skill Catalog Scanner

The skill-aware feature is powered by `scripts/skill-catalog-scanner.ts`, which:
- Scans all skills in `.claude/skills/` and `.agents/skills/`
- Parses SKILL.md frontmatter (name, description, tags, metadata)
- Builds a searchable catalog with 26+ skills
- Matches user intent to relevant skills using keyword scoring
- Generates dual-syntax invocations (cloud + local)

### Usage

```bash
# List all skills
npx tsx scripts/skill-catalog-scanner.ts list

# Find skills matching an intent
npx tsx scripts/skill-catalog-scanner.ts match "create a feature specification"

# Export full catalog as JSON
npx tsx scripts/skill-catalog-scanner.ts json > skill-catalog.json
```

---

*Part of ThisOneTimeOnAcidCom development workflow, integrated with SpecKit and GitHub best practices.*

**Version:** 2.0 (Skill-Aware Edition)  
**Last Updated:** 2026-12-11  
**Status:** 🆕 Enhanced with skill recommendations and dual-syntax invocation
