#!/bin/bash
# Test execution script for ThisOneTimeOnAcidCom repository

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Running tests (npm run test)...${NC}"
echo ""

# Create exports directory
mkdir -p exports

# Run tests and capture output
TEST_START=$(date +%s)
npm run test > /tmp/test-output.txt 2>&1 || TEST_FAILED=1
TEST_END=$(date +%s)
TEST_DURATION=$((TEST_END - TEST_START))

# Display test output
cat /tmp/test-output.txt

# Parse test results
if grep -q "PASS\|✓\|passing" /tmp/test-output.txt; then
  TESTS_PASSED=true
else
  TESTS_PASSED=false
fi

# Extract test count if available
TEST_COUNT=$(grep -oP '\d+(?=\s+passing)' /tmp/test-output.txt | tail -1 || echo "0")
COVERAGE=$(grep -oP '\d+\.\d+%' /tmp/test-output.txt | head -1 || echo "0%")

# Check if coverage meets threshold (80%)
COVERAGE_NUM=$(echo "$COVERAGE" | sed 's/%//')
if (( $(echo "$COVERAGE_NUM >= 80" | bc -l) )); then
  COVERAGE_OK=true
else
  COVERAGE_OK=false
fi

echo ""
echo "Test Summary:"
echo -e "  Duration: ${BLUE}${TEST_DURATION}s${NC}"
echo -e "  Tests: ${BLUE}${TEST_COUNT}${NC}"
echo -e "  Coverage: ${BLUE}${COVERAGE}${NC}"

if [ "$TESTS_PASSED" == "true" ]; then
  echo -e "  Status: ${GREEN}✓ PASSED${NC}"
else
  echo -e "  Status: ${RED}✗ FAILED${NC}"
fi

if [ "$COVERAGE_OK" == "false" ]; then
  echo -e "  ${RED}⚠ Coverage below 80% threshold${NC}"
fi

# Export JSON results
cat > exports/test-results.json << EOF
{
  "tests_passed": $([[ "$TESTS_PASSED" == "true" ]] && echo "true" || echo "false"),
  "test_count": $TEST_COUNT,
  "coverage": "$COVERAGE",
  "coverage_ok": $([[ "$COVERAGE_OK" == "true" ]] && echo "true" || echo "false"),
  "duration_seconds": $TEST_DURATION,
  "timestamp": "$(date -Iseconds)"
}
EOF

echo ""
echo -e "${BLUE}Results exported to: exports/test-results.json${NC}"

# Exit with appropriate code
if [ "$TESTS_PASSED" == "true" ] && [ "$COVERAGE_OK" == "true" ]; then
  exit 0
else
  exit 1
fi
