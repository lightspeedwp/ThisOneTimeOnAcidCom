#!/bin/bash
set -e

SKILLS=(
  "speckit-analyze" "speckit-checklist" "speckit-clarify" "speckit-constitution"
  "speckit-converge" "speckit-implement" "speckit-plan" "speckit-specify" "speckit-tasks"
)

echo "🚀 SpecKit Skills Refactor - Consolidate to .claude/skills/"
echo ""

# Phase 1: Remove old symlinks from .claude/skills/
echo "--- Phase 1: Remove symlinks ---"
for skill in "${SKILLS[@]}"; do
  symlink=".claude/skills/$skill/SKILL.md"
  if [ -L "$symlink" ]; then
    rm "$symlink"
    echo "✓ Removed symlink for $skill"
  fi
done

# Phase 2: Copy real files from .agents/ to .claude/
echo ""
echo "--- Phase 2: Copy files from .agents/ ---"
for skill in "${SKILLS[@]}"; do
  source=".agents/skills/$skill/SKILL.md"
  dest=".claude/skills/$skill/SKILL.md"
  
  if [ -f "$source" ]; then
    mkdir -p ".claude/skills/$skill"
    cp "$source" "$dest"
    echo "✓ Copied $skill"
  fi
done

# Phase 3: Remove .agents/skills/speckit-* 
echo ""
echo "--- Phase 3: Cleanup .agents/skills/ ---"
for skill in "${SKILLS[@]}"; do
  rm -rf ".agents/skills/$skill"
  echo "✓ Removed .agents/skills/$skill"
done

# Phase 4: Verify
echo ""
echo "--- Phase 4: Verification ---"
count=0
for skill in "${SKILLS[@]}"; do
  file=".claude/skills/$skill/SKILL.md"
  if [ -f "$file" ] && [ ! -L "$file" ]; then
    size=$(wc -c < "$file")
    if ! grep -q "404" "$file" || [ $size -gt 100 ]; then
      echo "✓ $skill ($size bytes)"
      ((count++))
    fi
  fi
done

echo ""
echo "✅ Refactor complete: $count/${#SKILLS[@]} skills consolidated"
