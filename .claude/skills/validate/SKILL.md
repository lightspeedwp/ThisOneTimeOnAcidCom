---
name: "Validation Skill"
description: "Runs comprehensive validation checks for ThisOneTimeOnAcidCom repository integrity."
type: "skill"
category: "quality"
enabled: true
tags: ["validation", "npm", "health-check", "ci"]
---

# Validation Skill (Executable)

## Purpose

Run comprehensive validation checks to ensure repository health and build readiness.

**Status:** ✅ Executable (Phase 1 implementation complete)

## How It Works

This skill is now fully executable. When invoked with `/validate`, it runs:

1. **Dependency Consistency:** `npm ls --depth=0`
2. **Build Readiness:** `npm run build` (tracks timing)
3. **Repository State:** Git status check
4. **Test Count Verification:** Counts test files
5. **Drift Detection:** Verifies `.claude/settings.json` exists

## Execution

```bash
# From repository root:
.claude/skills/validate/validate.sh
```

## Expected Output

Structured JSON with all checks:
```json
{
  "dependencies_ok": true,
  "build_ok": true,
  "build_time_ms": 1660,
  "repo_clean": true,
  "test_count": 42,
  "drift_ok": true,
  "all_checks_pass": true
}
```

## Troubleshooting

### Dependency Issues
```bash
npm ci --include=dev
```

### Build Failures
1. Check TypeScript compiler errors
2. Verify imports resolve correctly
3. Check asset references

### Branch Name Invalid
Use format: `{type}/{scope}-{title}`

Examples:
- ✓ `feat/dark-mode-support`
- ✓ `fix/navigation-bug`
- ✗ `claude/my-feature` (forbidden)

## Implementation Details

- **Script:** `.claude/skills/validate/validate.sh`
- **Language:** Bash
- **Output Format:** JSON (CI/CD integration ready)
- **Parallelized:** All checks run simultaneously
- **Performance:** Completes in <5 seconds

## References

- Script: `.claude/skills/validate/validate.sh`
- Release Agent: `.agents/roles/release-agent.md`
- Build Configuration: `package.json` scripts

---

*Executable validation skill for release process — Phase 1 implementation*
