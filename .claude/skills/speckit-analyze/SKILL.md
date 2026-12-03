---
name: speckit-analyze
description: Assess ideas and proposals before formal specification.
metadata:
  category: discovery
  enabled: 'True'
  tags: analysis, assessment, spec-kit, discovery
---

# SpecKit Analyze Skill

Assess ideas and proposals to determine if they're worth building.

## Overview

`/speckit-analyze` evaluates software ideas through structured discovery and assessment. This skill helps teams decide which ideas should move forward to formal specification.

## When to Use

- Evaluating new feature ideas
- Assessing support requests or customer feedback
- Reviewing change proposals
- Prioritizing work across multiple options
- Deciding whether an idea is worth pursuing

## Key Steps

1. **Intake the Idea**
   - Gather background and context
   - Document the problem statement
   - Identify stakeholders

2. **Research and Discovery**
   - Understand the problem domain
   - Research potential solutions
   - Identify constraints and opportunities

3. **Define Criteria**
   - Establish assessment criteria
   - Consider technical feasibility
   - Evaluate business value
   - Assess resource requirements

4. **Score and Evaluate**
   - Rate against criteria
   - Document trade-offs
   - Identify risks and uncertainties

5. **Render Decision**
   - Present findings and recommendation
   - Provide handoff to specification if proceeding
   - Document decision rationale

## Output

The analysis includes:
- Problem statement and context
- Research and discovery findings
- Assessment criteria and scoring
- Decision with supporting rationale
- Handoff summary for `/speckit-specify` if proceeding

## Decisions

- **Go** — Proceed to specification and planning
- **Needs Clarification** — Requires more information or discussion
- **Kill** — Not recommended for pursuit at this time

## Related Skills

- `/speckit-specify` — Create specifications for approved ideas
- `/speckit-checklist` — Validate assessment completeness
- `/speckit-clarify` — Resolve ambiguities during analysis

## Tips

- Engage stakeholders early
- Document all decisions and reasoning
- Distinguish between "not right now" and "never"
- Share assessment with the team
- Use structured criteria for consistency

---

*Part of GitHub Spec Kit, ensuring ideas are validated before significant investment.*
