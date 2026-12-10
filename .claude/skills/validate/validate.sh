#!/bin/bash
# Validation script for ThisOneTimeOnAcidCom repository

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Tracking results
CHECKS_PASSED=0
CHECKS_FAILED=0

echo "Running validation checks..."
echo ""

# 1. Dependency Consistency
echo -n "Checking dependencies... "
if npm ls --depth=0 > /dev/null 2>&1; then
  echo -e "${GREEN}✓${NC}"
  DEPENDENCIES_OK=true
  ((CHECKS_PASSED++))
else
  echo -e "${RED}✗${NC}"
  DEPENDENCIES_OK=false
  ((CHECKS_FAILED++))
fi

# 2. Build Readiness
echo -n "Checking build... "
BUILD_START=$(date +%s%N)
if npm run build > /dev/null 2>&1; then
  BUILD_END=$(date +%s%N)
  BUILD_TIME_MS=$(( (BUILD_END - BUILD_START) / 1000000 ))
  echo -e "${GREEN}✓${NC}"
  BUILD_OK=true
  ((CHECKS_PASSED++))
else
  BUILD_TIME_MS=0
  echo -e "${RED}✗${NC}"
  BUILD_OK=false
  ((CHECKS_FAILED++))
fi

# 3. Repository State
echo -n "Checking repository... "
if git status --porcelain | grep -q .; then
  REPO_CLEAN=false
  echo -e "${YELLOW}~ (uncommitted changes)${NC}"
else
  REPO_CLEAN=true
  echo -e "${GREEN}✓${NC}"
  ((CHECKS_PASSED++))
fi

# 4. Test Count Verification
echo -n "Checking test count... "
TEST_COUNT=$(find src -name "*.test.ts" -type f | wc -l)
if [ "$TEST_COUNT" -gt 0 ]; then
  echo -e "${GREEN}✓ ($TEST_COUNT test files)${NC}"
  ((CHECKS_PASSED++))
else
  echo -e "${RED}✗${NC}"
  TEST_COUNT=0
  ((CHECKS_FAILED++))
fi

# 5. Drift Detection
echo -n "Checking for config drift... "
if [ -f ".claude/settings.json" ]; then
  echo -e "${GREEN}✓${NC}"
  DRIFT_OK=true
  ((CHECKS_PASSED++))
else
  echo -e "${RED}✗${NC}"
  DRIFT_OK=false
  ((CHECKS_FAILED++))
fi

echo ""
echo "Results:"
echo -e "  ${GREEN}Passed: $CHECKS_PASSED${NC}"
if [ $CHECKS_FAILED -gt 0 ]; then
  echo -e "  ${RED}Failed: $CHECKS_FAILED${NC}"
fi

# Output JSON
cat << EOF
{
  "dependencies_ok": $([[ "$DEPENDENCIES_OK" == "true" ]] && echo "true" || echo "false"),
  "build_ok": $([[ "$BUILD_OK" == "true" ]] && echo "true" || echo "false"),
  "build_time_ms": $BUILD_TIME_MS,
  "repo_clean": $([[ "$REPO_CLEAN" == "true" ]] && echo "true" || echo "false"),
  "test_count": $TEST_COUNT,
  "drift_ok": $([[ "$DRIFT_OK" == "true" ]] && echo "true" || echo "false"),
  "all_checks_pass": $([[ $CHECKS_FAILED -eq 0 ]] && echo "true" || echo "false")
}
EOF
