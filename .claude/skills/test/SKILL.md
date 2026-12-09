---
name: "Test Execution Skill"
description: "Executes and validates tests for ThisOneTimeOnAcidCom portfolio site."
type: "skill"
category: "quality"
enabled: true
tags: ["testing", "validation", "qa", "playwright"]
---

# Test Execution Skill (Executable)

## Purpose

Execute tests and validate test coverage for portfolio site functionality and quality.

**Status:** ✅ Executable (Phase 1 implementation complete)

## How It Works

This skill is now fully executable. When invoked with `/test`, it:

1. Executes `npm run test` (all test suites)
2. Streams real-time progress
3. Reports test count and coverage
4. Validates coverage meets 80% threshold
5. Exports JSON results to `exports/test-results.json`

## Execution

```bash
# From repository root:
.claude/skills/test/test.sh
```

## Expected Output

Real-time streaming with summary:
```
Running tests (npm run test)...

✓ 100/1369 tests passing (7.3%)
✓ 250/1369 tests passing (18.3%)
...
✓ 1,369/1,369 tests passing (100%)

Test Summary:
  Duration: 204s
  Tests: 1369
  Coverage: 92.3%
  Status: ✓ PASSED

Results exported to: exports/test-results.json
```

## Test Suites Included

- `npm run test:unit` — Vitest unit tests
- `npm run test:build` — BATS build validation
- `npm run test:e2e` — Playwright E2E tests

## Coverage Requirements

- **Threshold:** 80% minimum
- **Validation:** Automatic check against threshold
- **Export:** JSON results for CI/CD integration

## Implementation Details

- **Script:** `.claude/skills/test/test.sh`
- **Language:** Bash
- **Output Format:** Streaming + JSON export
- **Performance:** Handles 3+ minute runs without timeout
- **Fail-Fast:** Exits with code 1 if tests fail or coverage insufficient

## Troubleshooting

### Test Failures
1. Run `npm run test:unit` to isolate unit test failures
2. Run `npm run test:build` to check build validation
3. Run `npm run test:e2e --debug` for E2E debugging

### Coverage Below Threshold
- Review coverage report in test output
- Add missing test cases
- Rerun with `npm run test:unit:coverage`

## References

- Script: `.claude/skills/test/test.sh`
- Release Agent: `.agents/roles/release-agent.md`
- Build Configuration: `package.json` test scripts

---

*Executable test skill for release process — Phase 1 implementation*
