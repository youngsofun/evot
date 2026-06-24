/**
 * Discover loaded resources for banner display:
 * - User-installed skills
 * - Global instructions file (~/.evotai/EVOT.md)
 * - Project context files (EVOT.md, CLAUDE.md, AGENTS.md)
 */

import { join } from 'path'
import { homedir } from 'os'
import { readdirSync, existsSync } from 'fs'

const SKILLS_DIRS = [
  join(homedir(), '.evotai', 'skills'),
  join(homedir(), '.claude', 'skills'),
]

const PROJECT_CONTEXT_FILES = ['EVOT.md', 'CLAUDE.md', 'AGENTS.md']
const GLOBAL_INSTRUCTIONS_FILE = join(homedir(), '.evotai', 'EVOT.md')

/**
 * Return sorted list of user-installed skill names.
 * Lightweight — only reads directory names, not SKILL.md content.
 */
export function getSkillNames(): string[] {
  const names = new Set<string>()

  for (const dir of SKILLS_DIRS) {
    if (!existsSync(dir)) continue
    try {
      const entries = readdirSync(dir)
      for (const name of entries) {
        if (existsSync(join(dir, name, 'SKILL.md'))) {
          names.add(name)
        }
      }
    } catch { /* skip unreadable dirs */ }
  }

  return [...names].sort()
}

/**
 * Return list of project context files that exist in the given cwd.
 * Also includes the global ~/.evotai/EVOT.md if present.
 */
export function getContextFiles(cwd: string): string[] {
  const files: string[] = []
  if (existsSync(GLOBAL_INSTRUCTIONS_FILE)) {
    files.push('~/.evotai/EVOT.md')
  }
  for (const name of PROJECT_CONTEXT_FILES) {
    if (existsSync(join(cwd, name))) {
      files.push(name)
    }
  }
  return files
}
