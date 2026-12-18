// PreToolUse hook: Claude may push a branch and open a pull request, but only a person merges. This refuses
// merging a pull request, turning on auto-merge, and pushing to main, from the shell or from a GitHub tool.
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

const PROTECTED = ['main', 'master']
const REASON = 'Only a person merges in this project: Claude opens the pull request and stops there. Leave the merge (and any push to main) to the reviewer on GitHub, and tell the user the PR is ready for review.'

const input = JSON.parse(readFileSync(0, 'utf8') || '{}')
const tool = String(input.tool_name ?? '')

function deny() {
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: REASON } }))
  process.exit(0)
}

// GitHub tools from a connector or the app: anything that merges or sets up auto-merge.
if (tool !== 'Bash') {
  if (/merge/i.test(tool)) deny()
  process.exit(0)
}

const command = String(input.tool_input?.command ?? '')

if (/\bgh\s+pr\s+merge\b/.test(command)) deny()
if (/\bgh\s+api\b[^\n]*\/merge\b/.test(command)) deny()
if (/\bgh\s+pr\s+(create|edit)\b[^\n]*--auto\b/.test(command)) deny()

const isProtected = (ref) => PROTECTED.includes(ref.replace(/^\+/, '').replace(/^refs\/heads\//, ''))

function currentBranch() {
  const cwd = input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd()
  return spawnSync('git', ['branch', '--show-current'], { cwd, encoding: 'utf8' }).stdout?.trim() ?? ''
}

// Each `git push` in the command, with its arguments up to the next shell separator.
for (const match of command.matchAll(/\bgit\s+((?:-C\s+\S+\s+)?)push\b([^;&|\n]*)/g)) {
  const args = match[2].trim().split(/\s+/).filter(Boolean)
  if (args.some((arg) => arg === '--all' || arg === '--mirror')) deny()
  const positional = args.filter((arg) => !arg.startsWith('-'))
  const refspecs = positional.slice(1)
  if (refspecs.length === 0) {
    if (isProtected(currentBranch())) deny()
    continue
  }
  for (const refspec of refspecs) {
    const target = refspec.includes(':') ? refspec.split(':').pop() : refspec
    if (target === 'HEAD' ? isProtected(currentBranch()) : isProtected(target)) deny()
  }
}
