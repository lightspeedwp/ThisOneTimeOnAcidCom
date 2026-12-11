# Repository Governance Decisions

This folder maintains the decision log for repository governance, infrastructure, and strategic choices for ThisOneTimeOnAcidCom.

## Files

- **[DECISIONS-ROADMAP.md](./DECISIONS-ROADMAP.md)** — Comprehensive decision log
  - All 9+ approved decisions for Spec 001
  - Decision rationale and trade-offs
  - Approval dates and owners
  - Status tracking (locked, provisional, under review)

- **[GOVERNANCE-DECISIONS-2026-10.md](./GOVERNANCE-DECISIONS-2026-10.md)** — October 2026 decision snapshot
  - Governance framework finalization
  - Repository layout decisions
  - CI/CD strategy approval
  - Agentic workflow authorization

## Decision Categories

| Category | Decisions | Status |
|----------|-----------|--------|
| **Spec Kit Integration** | SPEC-001 | ✅ Locked |
| **Testing Strategy** | TEST-001, TEST-002 | ✅ Locked |
| **GitHub Workflows** | GH-001, GH-002, GH-003 | ✅ Locked |
| **Package Management** | PKG-001 | ✅ Locked |
| **Node.js Runtime** | NODE-001 | ✅ Locked |
| **Code Style** | STYLE-001 | ✅ Locked |

## How to Use

1. Check status of a decision: search by ID (e.g., SPEC-001)
2. Understand rationale: read the decision summary and trade-offs
3. When reopening: cite the original decision ID and new context
4. When adding: follow the decision template at bottom of DECISIONS-ROADMAP.md

## Maintenance

Decisions are reviewed and updated:
- Monthly sync (1st of month)
- When a decision is overturned (must cite old decision ID)
- When provisional decisions resolve
- When external constraints change

See [CLAUDE.md](/CLAUDE.md) **§ Decision Approvals** for current locked decisions.

---

*Last updated: 2026-12-11*
