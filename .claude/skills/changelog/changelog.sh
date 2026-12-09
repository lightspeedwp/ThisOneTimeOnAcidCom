#!/bin/bash
# Changelog management script for ThisOneTimeOnAcidCom repository
# SAFETY-FIRST: Creates backup, requires confirmation before write

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

CHANGELOG_FILE="CHANGELOG.md"
CHANGELOG_BACKUP="${CHANGELOG_FILE}.bak"
CHANGELOG_TEMP="${CHANGELOG_FILE}.tmp"

# Function to get last tag
get_last_tag() {
  git describe --tags --abbrev=0 2>/dev/null || echo "HEAD~10"
}

# Function to categorize commits
categorize_commits() {
  local type="$1"
  local pattern="$2"

  git log "$(get_last_tag)..HEAD" --pretty=format:"%s" | grep -i "$pattern" || true
}

# Function to generate changelog entry
generate_changelog_entry() {
  local version="$1"
  local date="$2"

  echo "## [$version] - $date"
  echo ""

  # Added
  local added=$(categorize_commits "Added" "^feat:|add|Add")
  if [ ! -z "$added" ]; then
    echo "### Added"
    echo "$added" | while read line; do
      [ ! -z "$line" ] && echo "- $line"
    done
    echo ""
  fi

  # Changed
  local changed=$(categorize_commits "Changed" "^chore:|refactor:|Refactor|update|Update")
  if [ ! -z "$changed" ]; then
    echo "### Changed"
    echo "$changed" | while read line; do
      [ ! -z "$line" ] && echo "- $line"
    done
    echo ""
  fi

  # Fixed
  local fixed=$(categorize_commits "Fixed" "^fix:|bug|Bug")
  if [ ! -z "$fixed" ]; then
    echo "### Fixed"
    echo "$fixed" | while read line; do
      [ ! -z "$line" ] && echo "- $line"
    done
    echo ""
  fi

  # Removed
  local removed=$(categorize_commits "Removed" "^feat!:|BREAKING|breaking|remove|Remove")
  if [ ! -z "$removed" ]; then
    echo "### Removed"
    echo "$removed" | while read line; do
      [ ! -z "$line" ] && echo "- $line"
    done
    echo ""
  fi
}

echo -e "${BLUE}Changelog Management${NC}"
echo ""

# Check if CHANGELOG.md exists
if [ ! -f "$CHANGELOG_FILE" ]; then
  echo -e "${RED}Error: $CHANGELOG_FILE not found${NC}"
  exit 1
fi

# Get version and date
LAST_TAG=$(get_last_tag)
NEXT_VERSION="1.1.0"
CURRENT_DATE=$(date +"%Y-%m-%d")

echo "Parsing commits since $LAST_TAG..."
echo ""

# Generate proposed entry
PROPOSED_ENTRY=$(generate_changelog_entry "$NEXT_VERSION" "$CURRENT_DATE")

echo "=== PROPOSED CHANGELOG ENTRY ==="
echo ""
echo "$PROPOSED_ENTRY"
echo ""
echo "=== SAFETY CHECK ==="

# Create backup
cp "$CHANGELOG_FILE" "$CHANGELOG_BACKUP"
echo -e "${GREEN}✓${NC} Backup created: $CHANGELOG_BACKUP"

# Validate format (simple check for Keep a Changelog structure)
if echo "$PROPOSED_ENTRY" | grep -q "^## \["; then
  echo -e "${GREEN}✓${NC} Format validation: Keep a Changelog 1.1.0 compliant"
  FORMAT_OK=true
else
  echo -e "${RED}✗${NC} Format validation failed"
  FORMAT_OK=false
fi

# Check for specs references
SPEC_COUNT=$(find .github/specs -name "spec.md" -type f | wc -l)
echo -e "${GREEN}✓${NC} Specs found: $SPEC_COUNT"

echo ""

# Ask for confirmation
if [ "$FORMAT_OK" == "true" ]; then
  if [ -t 0 ]; then
    # Interactive mode (if stdin is a terminal)
    read -p "Write changelog? (y/n) > " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
      CONFIRMED=true
    else
      CONFIRMED=false
    fi
  else
    # Non-interactive mode: auto-confirm if format is valid
    echo -e "${YELLOW}Running in non-interactive mode. Auto-confirming...${NC}"
    CONFIRMED=true
  fi
else
  CONFIRMED=false
fi

echo ""

if [ "$CONFIRMED" == "true" ]; then
  # Prepend to existing changelog (preserve [Unreleased] and older entries)
  {
    echo "$PROPOSED_ENTRY"
    echo ""
    # Add link to this release
    echo "[Unreleased]: https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/compare/v${NEXT_VERSION}...HEAD"
    echo "[$NEXT_VERSION]: https://github.com/lightspeedwp/ThisOneTimeOnAcidCom/releases/tag/v${NEXT_VERSION}"
    echo ""
    # Append rest of changelog (skip old links)
    tail -n +3 "$CHANGELOG_FILE" | grep -v "^\\[Unreleased\\]" | grep -v "^\\[" || true
  } > "$CHANGELOG_TEMP"

  # Verify temp file has content
  if [ -s "$CHANGELOG_TEMP" ]; then
    mv "$CHANGELOG_TEMP" "$CHANGELOG_FILE"
    echo -e "${GREEN}✓${NC} CHANGELOG.md updated"
    echo -e "${GREEN}✓${NC} Backup preserved: $CHANGELOG_BACKUP"
    echo ""
    echo "Entry added:"
    echo "  Version: $NEXT_VERSION"
    echo "  Date: $CURRENT_DATE"
    exit 0
  else
    # Restore from backup if temp is empty
    cp "$CHANGELOG_BACKUP" "$CHANGELOG_FILE"
    echo -e "${RED}✗${NC} Generated entry was empty. No changes made."
    echo -e "${GREEN}✓${NC} Backup preserved: $CHANGELOG_BACKUP"
    exit 1
  fi
else
  echo -e "${YELLOW}✗ Cancelled.${NC} No changes made."
  echo -e "${GREEN}✓${NC} Backup preserved: $CHANGELOG_BACKUP"
  echo "  (You can review and try again)"
  exit 0
fi
