---
name: write-prompt
description: Write effective prompts for ThisOneTimeOnAcidCom work, integrated with SpecKit workflow and project conventions.
metadata:
  category: prompt-engineering
  enabled: true
  tags: prompting, workflow, speckit, branch-strategy, pr-workflow
  compatible-agents:
    - branches-agent
    - pr-agent
    - changelog-agent
  compatible-skills:
    - speckit-specify
    - speckit-clarify
    - speckit-plan
    - speckit-tasks
    - speckit-implement
    - speckit-checklist
    - pr-review
    - branch-validation
    - changelog
---

# Write Prompt Skill

Write effective prompts for ThisOneTimeOnAcidCom development work with integrated branch strategy, PR planning, and skill awareness.

## Overview

`/write-prompt` guides you through writing task-specific prompts that:
- Follow ThisOneTimeOnAcidCom naming conventions and workflow patterns
- Include branch strategy (feat/fix/docs/{scope}-{title})
- Embed file edit plans in PR descriptions
- Reference relevant skills and agents from the project
- Integrate with SpecKit workflow when appropriate

This skill is your prompt-writing companion for any task—from feature specs to bug fixes to documentation updates.

## When to Use

Use `/write-prompt` to:
- **Starting a new feature** — Write a spec+implementation prompt with branch/PR strategy
- **Writing a bug fix** — Frame the issue with reproduction steps and branch plan
- **Documentation updates** — Include relevant docs files and PR description template
- **Refactoring work** — Define scope, files to change, and verification strategy
- **Code reviews** — Write targeted feedback prompts with clear expectations
- **Task decomposition** — Break down specs into individual prompt-driven tasks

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

### Feature Specification Prompt
```
# Task: Add accessible drawer navigation for mobile

## Context
Book website navigation needs mobile-responsive drawer (Spec 004).
Current mobile nav doesn't meet WCAG 2.2 AA standards.

## Branch & PR Strategy
- **Branch:** feat/mobile-nav-drawer-wcag
- **PR:** Book Website Navigation Phase 2
- **Target:** main

## Implementation Scope
### Files to Create
- `src/components/NavDrawer.tsx` (drawer component with keyboard support)
- `src/hooks/useNavDrawer.ts` (drawer state machine)
- `tests/NavDrawer.spec.tsx` (WCAG compliance tests)

### Files to Modify
- `src/components/Navigation.tsx` (integrate drawer, add aria attributes)
- `src/styles/navigation.scss` (drawer styling)
- `CHANGELOG.md` (document change)

## Skills to Use
- `/speckit-specify` → Define accessibility requirements
- `/speckit-clarify` → Resolve device/focus management questions
- `/speckit-plan` → Timeline for implementation
- `/pr-review` → Coordinate review with accessibility team

## Success Criteria
- [ ] WCAG 2.2 AA compliance verified
- [ ] 44×44px minimum touch targets
- [ ] Keyboard navigation working (Tab, Escape)
- [ ] Screen reader announces state correctly
- [ ] All tests passing
```

### Bug Fix Prompt
```
# Task: Fix carousel animation stutter on mobile

## Context
Carousel animation drops frames on low-end Android devices.
Performance regression introduced in v2.0.0.

## Branch & PR Strategy
- **Branch:** fix/carousel-animation-performance
- **Target:** main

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
```

## Common Mistakes to Avoid

❌ **Missing branch name** — Always include the full branch name in the prompt
❌ **No file edit plan** — PR descriptions should list exactly which files change
❌ **Skipping validation** — Always run `npm run validate:branch-name` before pushing
❌ **Forgetting PR strategy** — Document target branch and PR title upfront
❌ **No skill references** — Mention which SpecKit or workflow skills apply

## Related Skills

- `/speckit-specify` — Create feature specifications
- `/speckit-clarify` — Resolve specification ambiguities
- `/speckit-plan` — Build detailed implementation plans
- `/speckit-tasks` — Decompose plans into tasks
- `/speckit-implement` — Guide implementation execution
- `/speckit-checklist` — Validate spec completion
- `/branch-validation` — Validate branch names
- `/changelog` — Update changelog entries
- `/pr-review` — Manage PR review cycles

## Tips

✅ **Be specific** — The more detail in your prompt, the better the output
✅ **Define success upfront** — Success criteria prevent scope creep
✅ **Include file plans** — Reviewers love knowing exactly what changed
✅ **Reference relevant skills** — Point to SpecKit or workflow tools early
✅ **Think about PR review** — Write your prompt with code review in mind
✅ **Keep branch names descriptive** — Use hyphenated scope-title pattern
✅ **Document assumptions** — Call out what you're assuming about the codebase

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

---

*Part of ThisOneTimeOnAcidCom development workflow, integrated with SpecKit and GitHub best practices.*
