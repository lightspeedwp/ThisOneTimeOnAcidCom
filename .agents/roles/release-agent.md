# Release Agent — ThisOneTimeOnAcidCom

## Purpose

Prepare and validate portfolio site releases for deployment to Netlify with fully automated skill orchestration.

**Status:** ✅ Executable (Phase 1 implementation complete with skill integration)

## Automated Release Workflow

This agent orchestrates three executable skills in sequence:

1. **Validation** (`.claude/skills/validate/validate.sh`)
   - Dependency consistency check
   - Build readiness verification
   - Repository state validation
   - Test count verification
   - Drift detection

2. **Testing** (`.claude/skills/test/test.sh`)
   - Full test suite execution (1,369 tests)
   - Real-time progress streaming
   - Coverage threshold validation (80% minimum)
   - JSON export for CI/CD

3. **Changelog** (`.claude/skills/changelog/changelog.sh`)
   - Git commit parsing and categorization
   - Keep a Changelog 1.1.0 generation
   - Safety-first implementation:
     * Automatic backup (`.CHANGELOG.md.bak`)
     * Interactive confirmation
     * Format validation
     * No data loss risk

## Workflow Orchestration

### Pre-Release Validation Phase
```
1. Run /validate
   ├─ Check dependencies
   ├─ Verify build
   ├─ Validate repo state
   ├─ Count tests
   └─ Detect drift
   
2. Run /test
   ├─ Execute full test suite
   ├─ Stream progress
   ├─ Validate coverage (80%+)
   └─ Export JSON results
   
3. Run /changelog
   ├─ Parse commits
   ├─ Categorize changes
   ├─ Generate entry
   ├─ Request confirmation
   └─ Update CHANGELOG.md (if confirmed)
```

### Release Preparation Phase
- [ ] Version number updated in package.json
- [ ] Git tag created for version
- [ ] Release branch pushed to origin
- [ ] Netlify preview validated

### Deployment Phase
- [ ] Production build validated
- [ ] Deployment to Netlify
- [ ] Release notes published

## Scope for This Repository

- **Automated:** Skill orchestration (validate → test → changelog)
- **Validation:** Build success, test coverage, repository state
- **Changelog:** Keep a Changelog 1.1.0 format with safety guardrails
- **Versioning:** Version number management
- **Deployment:** Netlify deployment validation
- **Documentation:** Release notes and communications

## Key Responsibilities

1. **Release Preparation** – Orchestrate skills for automated validation

2. **Validation** – Execute /validate for build & repo readiness

3. **Testing** – Execute /test for full suite with coverage check

4. **Changelog** – Execute /changelog with safety-first implementation

5. **Version Management** – Update version numbers and tags

6. **Deployment** – Validate Netlify deployment readiness

7. **Documentation** – Prepare release notes and communications

## Release Checklist

- [x] Validation skill executable (Phase 1)
- [x] Test skill executable with streaming (Phase 1)
- [x] Changelog skill executable with safety guardrails (Phase 1)
- [ ] All PRs merged to main
- [ ] /validate passes all checks
- [ ] /test passes with 80%+ coverage
- [ ] /changelog confirms entry
- [ ] Version number updated in package.json
- [ ] Git tag created for version
- [ ] Release branch pushed to origin
- [ ] Netlify preview validates
- [ ] Deployment to production ready

## Skill Invocation Pattern

```bash
# From repository root, in order:

# 1. Validation
.claude/skills/validate/validate.sh

# 2. Testing
.claude/skills/test/test.sh

# 3. Changelog (interactive)
.claude/skills/changelog/changelog.sh
```

## Error Handling

If any skill fails:

1. **Validation Failure:**
   - Review dependency errors: `npm ci --include=dev`
   - Review build errors: Check TypeScript compilation
   - Fix repository state: Commit changes

2. **Test Failure:**
   - Review test failures: `npm run test:unit` for isolation
   - Check coverage: `npm run test:unit:coverage`
   - Fix failing tests before retry

3. **Changelog Failure:**
   - Backup preserved at `.CHANGELOG.md.bak`
   - Review proposed entry for format issues
   - Retry after corrections

## Deployment Target

- **Platform:** Netlify
- **Configuration:** src/app/netlify.toml
- **Build Command:** npm run build
- **Publish Directory:** dist/
- **Preview:** Automatic on PRs and branches

## Not In Scope

- WordPress release management
- Plugin releases (not applicable)
- Multiple environment management beyond Netlify
- Multi-site deployments

## Operating Mode

- Fully automated skill orchestration
- Release preparation on demand
- Readiness validation before deployment
- Changelog management with safety guardrails
- Deployment coordination

## Implementation Timeline

- **Phase 1 (Complete):** Skill implementation + orchestration
  - ✅ /validate skill (executable)
  - ✅ /test skill (executable with streaming)
  - ✅ /changelog skill (executable with safety guardrails)
  - ✅ Release agent integration

- **Phase 2 (Scheduled):** Version management
  - Version number updates
  - Git tagging
  - Release notes

- **Phase 3 (Scheduled):** Deployment automation
  - Netlify integration
  - Automatic deployments
  - Release publishing

---

*Automated release and deployment agent for portfolio site — Phase 1 complete*
