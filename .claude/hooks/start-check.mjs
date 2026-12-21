// UserPromptSubmit hook: before Claude starts on a request, it checks that the work starts from the latest
// dev on GitHub, and points to the project's skill or agent that fits the request, or to the design skills
// from CLAUDE.md, which may still need adding. It only adds notes for Claude and never blocks a request.
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'

// GitHub is asked at most once a minute, so quick messages in a row don't each wait for it, even offline.
const FETCH_EVERY_MS = 60_000
const FETCH_MARK = 'start-check-fetch'

// Words about phones. "mobil..." only in its own forms, so "mobilier" (furniture) doesn't count.
const PHONE = /\b(telefon\w*|mobil(a|e|ul|ului|ele|elor)?|phones?|responsive|tablet\w*)\b/

// The project's own skills and agents, always there. The words are matched without accents.
const HELPERS = [
  { use: 'the `open-pr` skill (checks, push, pull request into dev, never merge)', when: /\b(pr|prs|pull request\w*)\b/ },
  { use: 'the `add-photo` skill', when: /\b(poza|poze\w*|fotografi\w*|foto|photos?|pictures?|imagin[ei]\w*|images?|logo|logouri\w*|logos)\b/ },
  { use: 'the `launch-checklist` skill', when: /\b(lans\w*|launch\w*|go live)\b/ },
  { use: 'the `page-builder` agent', when: /\b((pagin|sectiun)\w* (noua|nou|noi)|new (page|section)|add a (page|section)|adaug\w* (o )?(pagin|sectiun)\w*)\b/ },
  { use: 'the `design-check` agent (needs the Figma tools)', when: /\bfigma\b/ },
  { use: 'the `mobile-check` agent (phones and tablets, in the browser)', when: PHONE },
  { use: 'the `seo-auditor` agent, after `npm run build`', when: /\b(seo|sitemap|canonical\w*|meta description|indexa\w*)\b/ },
  { use: 'the `code-reviewer` agent', when: /\b(review\w*|verific\w* (codul|code))\b/ },
]

// The design skills from CLAUDE.md ("Skills for design work"). They come from plugins and may be missing.
const DESIGN = [
  { step: 'Figma', skills: '`figma:figma-use`, loaded before every Figma change', when: /\bfigma\b/ },
  { step: 'Build motion', skills: '`emil-design-eng`, `animate`, `choreograph`, `gestures`, `animation-performance`', when: /\b(animat\w*|motion|miscar\w*|tranziti\w*|transition\w*)\b/ },
  { step: 'Phone', skills: '`adapt`, `mobile-native`', when: PHONE },
  { step: 'Review a screen', skills: '`design:design-critique`, `design:accessibility-review`, `critique`, `audit`, `break-ui`', when: /\b(critic\w*|critique|accesibil\w*|accessib\w*|a11y|contrast\w*)\b/ },
  { step: 'Refine a screen', skills: '`arrange`, `typeset`, `distill`, `polish`, `clarify`', when: /\b(polish\w*|spatier\w*|spacing|alini\w*|align\w*|tipografi\w*|typograph\w*|font\w*)\b/ },
  { step: 'Direction, palettes, type pairings', skills: '`frontend-design`, `ui-ux-pro-max`', when: /\b(palet\w*|palette\w*|culor\w*|colou?rs?|direct\w* de design|design direction)\b/ },
  { step: 'Competitor work, in this order', skills: '`competitive-platform-analysis`, `benchmark-methodology`, `competitive-report-structure`', when: /\b(competit\w*|concuren\w*|benchmark\w*)\b/ },
]

const input = JSON.parse(readFileSync(0, 'utf8') || '{}')
const cwd = input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd()
const prompt = String(input.prompt ?? '')

function git(...args) {
  const result = spawnSync('git', args, {
    cwd,
    encoding: 'utf8',
    timeout: 6000,
    // Never wait for a password or a host-key question: without an answer the check is skipped.
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_SSH_COMMAND: process.env.GIT_SSH_COMMAND ?? 'ssh -o BatchMode=yes -o ConnectTimeout=4' },
  })
  return result.status === 0 ? result.stdout.trim() : null
}

// null when git can't tell, so a failure is never read as "no commits".
const count = (range) => {
  const out = git('rev-list', '--count', range)
  return out === null ? null : Number(out)
}
const age = (file) => (existsSync(file) ? Date.now() - statSync(file).mtimeMs : Infinity)
const subjects = (range) => (git('log', '--format=%s', '-5', range) ?? '').split('\n').filter(Boolean).map((line) => `"${line}"`).join(', ')

function branchNotes() {
  const gitDir = git('rev-parse', '--absolute-git-dir')
  if (!gitDir || git('remote', 'get-url', 'origin') === null) return []
  const notes = []

  // A failed fetch leaves FETCH_HEAD as it was, so the attempt itself is marked too.
  const mark = join(gitDir, FETCH_MARK)
  if (Math.min(age(join(gitDir, 'FETCH_HEAD')), age(mark)) > FETCH_EVERY_MS) {
    try {
      writeFileSync(mark, '')
    } catch {
      // A read-only checkout: the fetch is then tried on every message.
    }
    if (git('fetch', '--quiet', '--prune', 'origin') === null) notes.push('GitHub could not be reached, so this check used the copy of dev fetched last time.')
  }
  if (git('rev-parse', '--verify', '--quiet', 'origin/dev') === null) return notes

  const branch = git('branch', '--show-current') ?? ''
  const behind = count('HEAD..origin/dev')
  const news = behind ? ` (${behind} new: ${subjects('HEAD..origin/dev')})` : ''

  if (!branch) {
    notes.push('This checkout is not on a branch (detached HEAD): before changing files, start a work branch from origin/dev (`git switch -c <kind>/<what-it-does> origin/dev`).')
  } else if (branch === 'main' || branch === 'master') {
    notes.push(`This checkout is on ${branch}. Never change files on ${branch}: start a work branch from origin/dev first (\`git switch -c <kind>/<what-it-does> origin/dev\`).`)
  } else if (branch === 'dev') {
    if (behind) notes.push(`Local dev is behind GitHub's dev${news}. Run \`git pull --ff-only\` before reading or changing anything.`)
    notes.push('Changes never go on dev: before changing files, start a work branch (`git switch -c <kind>/<what-it-does> origin/dev`).')
  } else {
    const remote = git('rev-parse', '--verify', '--quiet', `origin/${branch}`) === null ? null : count(`HEAD..origin/${branch}`)
    if (remote) notes.push(`GitHub's copy of ${branch} has ${remote} commit(s) this checkout doesn't (${subjects(`HEAD..origin/${branch}`)}), perhaps review changes: \`git pull --ff-only\` before changing files.`)
    if (behind && count('origin/dev..HEAD') === 0) {
      notes.push(`${branch} has nothing that dev doesn't have, and dev has moved on${news}: it is merged or stale. New work starts on a new branch from origin/dev (\`git switch -c <kind>/<what-it-does> origin/dev\`).`)
    } else if (behind) {
      notes.push(`dev on GitHub has commits that ${branch} doesn't${news}. New, unrelated work goes on a new branch from origin/dev. To keep working on ${branch}, tell the user, and bring dev in only if they agree.`)
    }
  }
  return notes
}

function helperNotes() {
  // A slash command already names its skill, and a note from another agent or a task is not a request.
  if (/^\/[\w:-]+(\s|$)/.test(prompt.trimStart()) || /<(agent-message|task-notification|side-sessions-event)\b/.test(prompt)) return []
  const text = prompt.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  const notes = []
  const helpers = HELPERS.filter(({ when }) => when.test(text)).map(({ use }) => use)
  if (helpers.length) notes.push(`This request may need ${helpers.join('; ')}. Use ${helpers.length > 1 ? 'them' : 'it'} unless the request is only a question.`)
  const design = DESIGN.filter(({ when }) => when.test(text))
  if (design.length) {
    const steps = design.map(({ step, skills }) => `${step}: ${skills}`).join('; ')
    notes.push(`Design skills from CLAUDE.md for this step: ${steps}. They come from plugins: use one that is installed; if the one that fits is missing, tell the user it should be added, and work without it rather than imitate it.`)
  }
  return notes
}

const notes = [...branchNotes(), ...helperNotes()]
if (notes.length) {
  const additionalContext = ['Start-of-request check (.claude/hooks/start-check.mjs):', ...notes.map((note) => `- ${note}`)].join('\n')
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext } }))
}
