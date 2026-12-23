// PreToolUse hook: Claude may push a work branch and open a pull request into dev, but only a person merges.
// This refuses merging a pull request, turning on auto-merge, pushing to dev or main, and opening a pull
// request into main from anything but dev, from the shell or from a GitHub tool.
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

const PROTECTED = ['dev', 'main', 'master']
const RELEASE = ['main', 'master']
const NO_MERGE = 'Only a person merges in this project, and nobody pushes straight to dev or main: work goes on its own branch, Claude opens a pull request into dev and stops there. Tell the user the pull request is ready for review.'
const WRONG_BASE = 'Pull requests go into dev: pass --base dev. Only dev goes into main, in a release pull request opened when the user asks for one (gh pr create --base main --head dev).'

const input = JSON.parse(readFileSync(0, 'utf8') || '{}')
const tool = String(input.tool_name ?? '')

function deny(reason) {
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } }))
  process.exit(0)
}

// GitHub tools from a connector or the app: anything that merges or sets up auto-merge.
if (tool !== 'Bash') {
  if (/merge/i.test(tool)) deny(NO_MERGE)
  process.exit(0)
}

const command = String(input.tool_input?.command ?? '')
const strip = (ref) => ref.replace(/^\+/, '').replace(/^refs\/heads\//, '')

function currentBranch() {
  const cwd = input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd()
  return spawnSync('git', ['branch', '--show-current'], { cwd, encoding: 'utf8' }).stdout?.trim() ?? ''
}

// The value of a flag such as --base dev, --base=dev or -B dev in a piece of a command.
function flag(text, long, short) {
  const match = text.match(new RegExp(`(?:--${long}[=\\s]|\\s-${short}\\s)\\s*['"]?([^\\s'"]+)`))
  return match ? strip(match[1]) : null
}

if (/\bgh\s+pr\s+merge\b/.test(command)) deny(NO_MERGE)
if (/\bgh\s+api\b[^\n]*\/merge\b/.test(command)) deny(NO_MERGE)
// The same through GitHub's GraphQL API, where the query is often written over several lines.
if (/\bgh\s+api\b/.test(command) && /\b(mergePullRequest|enablePullRequestAutoMerge|enqueuePullRequest|mergeBranch)\b/.test(command)) deny(NO_MERGE)
if (/\bgh\s+pr\s+(create|edit)\b[^\n]*--auto\b/.test(command)) deny(NO_MERGE)

// Each `gh pr create`: into dev, or into main from dev only.
for (const match of command.matchAll(/\bgh\s+pr\s+create\b([^;&|\n]*)/g)) {
  const base = flag(match[1], 'base', 'B')
  if (!base) deny(WRONG_BASE)
  if (RELEASE.includes(base) && (flag(match[1], 'head', 'H') ?? currentBranch()) !== 'dev') deny(WRONG_BASE)
}

// Each `git push` in the command, whatever options stand between the two words (-C <path>, -c <key>=<value>,
// --no-pager...), with its arguments up to the next shell separator. Quotes around an argument don't change it.
const WORD = `(?:'[^']*'|"[^"]*"|[^\\s'"])+`
const GIT_OPTION = `(?:(?:-[cC]|--(?:git-dir|work-tree|namespace|config-env))\\s+${WORD}|-${WORD})`
for (const match of command.matchAll(new RegExp(`\\bgit\\s+(?:${GIT_OPTION}\\s+)*push\\b([^;&|\\n]*)`, 'g'))) {
  const args = match[1].replace(/['"]/g, '').trim().split(/\s+/).filter(Boolean)
  if (args.some((arg) => arg === '--all' || arg === '--mirror')) deny(NO_MERGE)
  const refspecs = args.filter((arg) => !arg.startsWith('-')).slice(1)
  if (refspecs.length === 0) {
    if (PROTECTED.includes(currentBranch())) deny(NO_MERGE)
    continue
  }
  for (const refspec of refspecs) {
    const target = strip(refspec.includes(':') ? refspec.split(':').pop() : refspec)
    if (PROTECTED.includes(target === 'HEAD' ? currentBranch() : target)) deny(NO_MERGE)
  }
}
