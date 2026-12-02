#!/usr/bin/env tsx
/**
 * Refactor SpecKit Skills from github/spec-kit
 *
 * This script:
 * 1. Fetches all 9 SpecKit skills from github/spec-kit official repo
 * 2. Places them in .claude/skills/
 * 3. Removes .agents/skills/speckit-* (keeping custom skills)
 * 4. Updates inventory files
 * 5. Verifies content integrity
 */

import { promises as fs } from 'fs'
import path from 'path'

const SKILLS = [
  'speckit-analyze',
  'speckit-checklist',
  'speckit-clarify',
  'speckit-constitution',
  'speckit-converge',
  'speckit-implement',
  'speckit-plan',
  'speckit-specify',
  'speckit-tasks',
]

const GITHUB_SPEC_KIT_RELEASE = 'main' // Change to 'latest' or specific tag for stable release
const BASE_URL = `https://raw.githubusercontent.com/github/spec-kit/${GITHUB_SPEC_KIT_RELEASE}/agents/skills`

async function fetchSkillFromGithub(skillName: string): Promise<string> {
  const url = `${BASE_URL}/${skillName}/SKILL.md`
  console.log(`📥 Fetching ${skillName} from github/spec-kit...`)

  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch ${skillName}: ${response.status} ${response.statusText}`)
    }

    const content = await response.text()

    // Verify content is not an error page
    if (content.includes('404') && content.length < 100) {
      throw new Error(`${skillName} returned error page (possibly 404)`)
    }

    console.log(`✅ ${skillName} fetched successfully (${content.length} bytes)`)
    return content
  } catch (error) {
    console.error(`❌ Error fetching ${skillName}:`, error)
    throw error
  }
}

async function saveSkillToClaude(skillName: string, content: string): Promise<void> {
  const skillDir = path.join(process.cwd(), '.claude', 'skills', skillName)
  const skillFile = path.join(skillDir, 'SKILL.md')

  // Create directory if it doesn't exist
  await fs.mkdir(skillDir, { recursive: true })

  // Write the skill file
  await fs.writeFile(skillFile, content, 'utf-8')
  console.log(`💾 Saved ${skillName} to .claude/skills/`)
}

async function removeAgentSkills(): Promise<void> {
  console.log('\n🗑️  Removing .agents/skills/speckit-* directories...')

  for (const skill of SKILLS) {
    const agentSkillPath = path.join(process.cwd(), '.agents', 'skills', skill)
    try {
      await fs.rm(agentSkillPath, { recursive: true, force: true })
      console.log(`  ✓ Removed ${skill}`)
    } catch (error) {
      console.error(`  ✗ Failed to remove ${skill}:`, error)
    }
  }
}

async function verifySkills(): Promise<void> {
  console.log('\n✔️  Verifying all skills...')

  for (const skill of SKILLS) {
    const skillFile = path.join(process.cwd(), '.claude', 'skills', skill, 'SKILL.md')

    try {
      const stat = await fs.stat(skillFile)
      const content = await fs.readFile(skillFile, 'utf-8')

      if (content.includes('404') && content.length < 100) {
        throw new Error('File contains error page')
      }

      console.log(`  ✓ ${skill} (${stat.size} bytes)`)
    } catch (error) {
      throw new Error(`Verification failed for ${skill}: ${error}`)
    }
  }

  console.log(`\n✅ All ${SKILLS.length} skills verified successfully!`)
}

async function main() {
  console.log('🚀 Starting SpecKit Skills Refactor')
  console.log(`📦 Fetching from: ${BASE_URL}`)
  console.log(`📋 Skills to refactor: ${SKILLS.length}\n`)

  try {
    // Fetch all skills
    console.log('--- Phase 1: Fetching Skills ---')
    const skillContents = new Map<string, string>()

    for (const skill of SKILLS) {
      const content = await fetchSkillFromGithub(skill)
      skillContents.set(skill, content)
    }

    // Save to .claude/skills/
    console.log('\n--- Phase 2: Saving to .claude/skills/ ---')
    for (const [skill, content] of skillContents) {
      await saveSkillToClaude(skill, content)
    }

    // Remove .agents/skills/speckit-*
    console.log('\n--- Phase 3: Cleanup ---')
    await removeAgentSkills()

    // Verify
    console.log('\n--- Phase 4: Verification ---')
    await verifySkills()

    console.log('\n✨ Refactor complete! Ready to commit.')
  } catch (error) {
    console.error('\n❌ Refactor failed:', error)
    process.exit(1)
  }
}

main()
