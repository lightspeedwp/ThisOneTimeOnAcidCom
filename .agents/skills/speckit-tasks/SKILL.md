---
name: speckit-tasks
description: Generate actionable task lists from specifications and plans.
metadata:
  category: task-management
  enabled: 'True'
  tags: tasks, task-lists, spec-kit, project-management
---

# SpecKit Tasks Skill

Generate actionable task lists from specifications and plans.

## Overview

`/speckit-tasks` transforms specifications and plans into concrete, actionable task lists that teams can work from. This skill bridges the gap between planning and execution by creating clear, assignable work items.

## When to Use

- Creating implementation tasks from a plan
- Breaking down work into team assignments
- Creating sprint backlogs or task boards
- Defining work for team members
- Tracking implementation progress

## Key Steps

1. **Review Plan or Specification**
   - Understand all phases and milestones
   - Identify all requirements
   - Review dependencies

2. **Identify Logical Tasks**
   - Group related work
   - Identify task boundaries
   - Consider skill requirements
   - Plan sequencing

3. **Define Task Details**
   - Clear title and description
   - Acceptance criteria
   - Effort estimate
   - Owner and assignee

4. **Establish Dependencies**
   - Identify blocking tasks
   - Create dependency map
   - Plan work sequencing
   - Identify parallel work

5. **Create Task List**
   - Organize tasks logically
   - Include all metadata
   - Provide clear context
   - Ready for team assignment

## Task Attributes

Each task should include:
- **Title** — Clear, specific task name
- **Description** — What needs to be done
- **Acceptance Criteria** — How to verify completion
- **Estimate** — Relative effort estimate
- **Owner** — Assigned team member
- **Dependencies** — Blocking or required tasks
- **Priority** — Relative priority level
- **Labels/Tags** — Categorization and filtering

## Task Organization

- **Epic Level** — Major feature or initiative
- **Story Level** — User-facing functionality
- **Task Level** — Specific work items
- **Subtask Level** — Detailed implementation items

## Output

The task list includes:
- Organized hierarchy of tasks and subtasks
- Complete task definitions with criteria
- Dependency mapping
- Effort estimates and owner assignments
- Status tracking template
- Task board or list format

## Related Skills

- `/speckit-plan` — Create implementation plans
- `/speckit-specify` — Create specifications
- `/speckit-converge` — Implement tasks
- `/speckit-checklist` — Validate task completeness

## Tips

- Keep tasks focused and specific
- Include acceptance criteria for all tasks
- Identify all dependencies early
- Estimate relative to similar tasks
- Provide context and background
- Organize tasks for team workflow
- Plan incremental delivery

---

*Part of GitHub Spec Kit, ensuring clear execution of specifications and plans.*
