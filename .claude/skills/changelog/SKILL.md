---
name: "Changelog Management Skill"
description: "Manages CHANGELOG.md using Keep a Changelog 1.1.0 standard with validation and formatting."
type: "skill"
category: "release"
enabled: true
tags: ["changelog", "keep-a-changelog", "release", "validation"]
---

# Changelog Management Skill (Executable)

## Purpose

Manage changelog entries following Keep a Changelog 1.1.0 standard with automatic formatting, validation, and comprehensive safety guardrails.

**Status:** ✅ Executable (Phase 1 implementation complete)

## ⚠️ Safety-First Design (Critical)

This skill includes multiple safeguards against data loss:

1. **Backup Before Write:** Creates `.CHANGELOG.md.bak` before modifying
2. **Interactive Confirmation:** Shows proposed entry and asks user to confirm
3. **Format Validation:** Verifies Keep a Changelog 1.1.0 compliance before write
4. **No Silent Overwrites:** Cancellation preserves backup for review

## How It Works

When invoked with `/changelog`, it:

1. Parses git commits since last tag
2. Categorizes commits (Added/Changed/Fixed/Removed)
3. Generates Keep a Changelog 1.1.0 entry
4. Creates backup (`.CHANGELOG.md.bak`)
5. Shows proposed entry for review
6. Validates format compliance
7. Requests confirmation before writing
8. Updates CHANGELOG.md only if confirmed

## Execution

```bash
# From repository root:
.claude/skills/changelog/changelog.sh
```

## Expected Interaction Flow

```
=== PROPOSED CHANGELOG ENTRY ===
## [1.1.0] - 2026-12-09

### Added
- Release process fixes for v1.1.0
- Skill invocation path wired to execution logic

### Fixed
- /validate skill now executable (not documentation)
- /test skill streaming progress (handles long runs)
- /changelog skill with safety guardrails

=== SAFETY CHECK ===
✓ Backup created: .CHANGELOG.md.bak
✓ Format validation: Keep a Changelog 1.1.0 compliant
✓ Specs found: 9

Write changelog? (y/n) > y

✓ CHANGELOG.md updated
✓ Backup preserved: .CHANGELOG.md.bak
```

## Safety Guardrails

| Requirement | Implementation |
|------------|-----------------|
| Backup before write | `.CHANGELOG.md.bak` created automatically |
| Format validation | Verifies Keep a Changelog 1.1.0 structure |
| Interactive confirmation | Shows diff, asks before write |
| Automatic restore | Backup preserved if write cancelled |
| Non-interactive mode | Auto-confirms if format valid (CI-safe) |

## Changelog Structure

```markdown
# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-09

### Added
- New features and components

### Changed
- Updates to existing features

### Fixed
- Bug fixes and corrections

### Removed
- Deprecated features

[Unreleased]: https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/releases/tag/v1.1.0
```

## Implementation Details

- **Script:** `.claude/skills/changelog/changelog.sh`
- **Language:** Bash
- **Safety Mode:** Always enabled
- **Backup:** `.CHANGELOG.md.bak` (preserved after every execution)
- **Format:** Keep a Changelog 1.1.0 compliant
- **Git Integration:** Parses commits since last tag

## References

- Script: `.claude/skills/changelog/changelog.sh`
- Release Agent: `.agents/roles/release-agent.md`
- Keep a Changelog: https://keepachangelog.com/en/1.1.0/
- Semantic Versioning: https://semver.org/

---

*Executable changelog skill with comprehensive safety guardrails — Phase 1 implementation*
