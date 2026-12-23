import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, utimesSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// The hooks in .claude/hooks/ read the tool call as JSON on stdin and print a decision, so the tests run
// them the way Claude Code does.
const HOOKS = join(process.cwd(), '.claude', 'hooks')

function runHook(file: string, input: object) {
  const result = spawnSync('node', [join(HOOKS, file)], { input: JSON.stringify(input), encoding: 'utf8' })
  expect(result.status).toBe(0)
  return result.stdout.trim() ? JSON.parse(result.stdout) : null
}

const decision = (output: { hookSpecificOutput?: { permissionDecision?: string } } | null) =>
  output?.hookSpecificOutput?.permissionDecision ?? 'allow'

describe('no-merge hook', () => {
  let onMain: string
  let onDev: string
  let onBranch: string

  beforeAll(() => {
    const repo = (branch: string) => {
      const dir = mkdtempSync(join(tmpdir(), 'onosys-hook-'))
      spawnSync('git', ['init', '-q', '-b', branch], { cwd: dir })
      return dir
    }
    onMain = repo('main')
    onDev = repo('dev')
    onBranch = repo('design/careers-hero')
  })

  afterAll(() => {
    for (const dir of [onMain, onDev, onBranch]) rmSync(dir, { recursive: true, force: true })
  })

  const bash = (command: string, cwd = onBranch) => decision(runHook('no-merge.mjs', { tool_name: 'Bash', tool_input: { command }, cwd }))

  it('lets Claude push a work branch and open a pull request into dev', () => {
    expect(bash('git push -u origin design/careers-hero')).toBe('allow')
    expect(bash('git push')).toBe('allow')
    expect(bash('gh pr create --base dev --title "Tighten the careers hero" --body-file pr.md')).toBe('allow')
    expect(bash('gh pr create -B dev --fill')).toBe('allow')
    expect(bash('gh pr view --web')).toBe('allow')
    expect(bash('git merge dev')).toBe('allow')
  })

  it('opens a pull request into main only from dev', () => {
    expect(bash('gh pr create --title "Tighten the careers hero"')).toBe('deny')
    expect(bash('gh pr create --base main --fill')).toBe('deny')
    expect(bash('gh pr create --base=main --fill')).toBe('deny')
    expect(bash('gh pr create --base main --fill', onDev)).toBe('allow')
    expect(bash('gh pr create --base main --head dev --fill')).toBe('allow')
  })

  it('refuses merging a pull request', () => {
    expect(bash('gh pr merge 12 --squash')).toBe('deny')
    expect(bash('gh pr create --base dev --fill && gh pr merge --auto')).toBe('deny')
    expect(bash('gh api -X PUT repos/acme/onosys/pulls/12/merge')).toBe('deny')
    expect(bash('gh api graphql -f query=\'mutation {\n  mergePullRequest(input: { pullRequestId: "x" }) { clientMutationId }\n}\'')).toBe('deny')
    expect(bash('gh pr create --base dev --fill --auto')).toBe('deny')
  })

  it('refuses pushing to dev or main', () => {
    expect(bash('git push origin dev')).toBe('deny')
    expect(bash('git push -u origin HEAD:refs/heads/dev')).toBe('deny')
    expect(bash('git push', onDev)).toBe('deny')
    expect(bash('git push origin main')).toBe('deny')
    expect(bash('git push origin +main')).toBe('deny')
    expect(bash('git push origin HEAD:main')).toBe('deny')
    expect(bash('git push origin design/x:refs/heads/main')).toBe('deny')
    expect(bash('git push --all origin')).toBe('deny')
    expect(bash('npm test && git push origin main')).toBe('deny')
    expect(bash('git push', onMain)).toBe('deny')
    expect(bash('git push origin HEAD', onMain)).toBe('deny')
  })

  it('refuses them with options before push, or quotes around the branch', () => {
    expect(bash('git -c credential.helper= push origin HEAD:dev')).toBe('deny')
    expect(bash("git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push origin main")).toBe('deny')
    expect(bash('git --no-pager push origin dev')).toBe('deny')
    expect(bash('git --git-dir ../site/.git push origin main')).toBe('deny')
    expect(bash('git push origin "main"')).toBe('deny')
    expect(bash("git push origin 'HEAD:main'")).toBe('deny')
    expect(bash("git -c 'credential.helper=!gh auth git-credential' push -u origin design/careers-hero")).toBe('allow')
    expect(bash('git stash push', onDev)).toBe('allow')
  })

  it('refuses GitHub tools that merge', () => {
    expect(decision(runHook('no-merge.mjs', { tool_name: 'mcp__github__merge_pull_request', tool_input: {} }))).toBe('deny')
    expect(decision(runHook('no-merge.mjs', { tool_name: 'mcp__ccd_pr__set_auto_merge', tool_input: {} }))).toBe('deny')
    expect(decision(runHook('no-merge.mjs', { tool_name: 'mcp__github__create_pull_request', tool_input: {} }))).toBe('allow')
  })
})

describe('figma-use-first hook', () => {
  it('refuses a Figma write when there is a transcript without the skill', () => {
    const dir = mkdtempSync(join(tmpdir(), 'onosys-hook-'))
    const transcript = join(dir, 'session.jsonl')
    spawnSync('sh', ['-c', `printf '%s\\n' '{"message":{"content":[{"type":"tool_use","name":"Read","input":{}}]}}' > "${transcript}"`])
    expect(decision(runHook('figma-use-first.mjs', { transcript_path: transcript }))).toBe('deny')
    spawnSync('sh', ['-c', `printf '%s\\n' '{"message":{"content":[{"type":"tool_use","name":"Skill","input":{"skill":"figma:figma-use"}}]}}' >> "${transcript}"`])
    expect(decision(runHook('figma-use-first.mjs', { transcript_path: transcript }))).toBe('allow')
    rmSync(dir, { recursive: true, force: true })
  })
})

describe('start-check hook', () => {
  // A GitHub stand-in: a bare repository with dev, a clone to work in, and a second clone that moves dev on.
  // The machine's own git settings stay out of the setup.
  const env = { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_AUTHOR_NAME: 'Test', GIT_AUTHOR_EMAIL: 'test@example.com', GIT_COMMITTER_NAME: 'Test', GIT_COMMITTER_EMAIL: 'test@example.com' }
  const git = (cwd: string, ...args: string[]) => spawnSync('git', ['-c', 'commit.gpgsign=false', ...args], { cwd, env, encoding: 'utf8' })
  let root: string
  let local: string
  let other: string

  const context = (prompt: string, cwd = local) =>
    (runHook('start-check.mjs', { prompt, cwd }) as { hookSpecificOutput?: { additionalContext?: string } } | null)?.hookSpecificOutput?.additionalContext ?? null

  // The hook asks GitHub at most once a minute: this makes the next call ask again.
  const forgetFetch = () => {
    for (const file of ['FETCH_HEAD', 'start-check-fetch']) utimesSync(join(local, '.git', file), new Date(0), new Date(0))
  }

  beforeAll(() => {
    root = mkdtempSync(join(tmpdir(), 'onosys-start-'))
    const origin = join(root, 'origin.git')
    local = join(root, 'local')
    other = join(root, 'other')
    git(root, 'init', '-q', '--bare', origin)
    git(root, 'clone', '-q', origin, other)
    git(other, 'commit', '-q', '--allow-empty', '-m', 'Start the site')
    git(other, 'push', '-q', 'origin', 'HEAD:refs/heads/dev')
    git(root, 'clone', '-q', '-b', 'dev', origin, local)
    git(other, 'commit', '-q', '--allow-empty', '-m', 'Add the careers page')
    git(other, 'push', '-q', 'origin', 'HEAD:refs/heads/dev')
  })

  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it('points to the project skill or agent that fits, in Romanian or English', () => {
    const notes = context('Deschide un PR și adaugă o poză nouă', root)
    expect(notes).toContain('`open-pr` skill')
    expect(notes).toContain('`add-photo` skill')
    expect(context('Build a new page for pricing', root)).toContain('`page-builder` agent')
    expect(context('check the SEO of the careers page', root)).toContain('`seo-auditor` agent')
    expect(context('verifică versiunea de mobil a site-ului', root)).toContain('`mobile-check` agent')
    expect(context('check the careers page on phones', root)).toContain('`mobile-check` agent')
  })

  it('names the design skills for the step and asks for a missing one to be added', () => {
    const notes = context('fă animația mai lină pe telefon', root)
    expect(notes).toContain('`animate`')
    expect(notes).toContain('`adapt`')
    expect(notes).toContain('should be added')
  })

  it('says nothing when there is nothing to point out', () => {
    expect(context('salut, ce mai faci?', root)).toBeNull()
    expect(context('/open-pr', root)).toBeNull()
    // Words that only look like the ones it looks for.
    expect(context('schimbă poziția butonului pe pagina noastră', root)).toBeNull()
    expect(context('un animal pe mobilier, apoi commit', root)).toBeNull()
  })

  it('reads only what a person asked, not a report from another agent or a task', () => {
    expect(context('Another Claude session sent a message:\n<agent-message from="a1">Add a photo to a new page</agent-message>', root)).toBeNull()
    expect(context('<task-notification>review the new page</task-notification>', root)).toBeNull()
    expect(context('/Users/me/photos: add these', root)).toContain('`add-photo` skill')
  })

  it('says when local dev is behind GitHub, and that changes go on a work branch', () => {
    const notes = context('salut')
    expect(notes).toContain(`Local dev is behind GitHub's dev (1 new: "Add the careers page")`)
    expect(notes).toContain('Changes never go on dev')
  })

  it('says when a work branch misses what dev has gained', () => {
    git(local, 'switch', '-q', '-c', 'design/hero')
    git(local, 'commit', '-q', '--allow-empty', '-m', 'Tighten the hero')
    expect(context('salut')).toContain(`dev on GitHub has commits that design/hero doesn't (1 new: "Add the careers page")`)
  })

  it('says when GitHub has commits on this branch that are not here', () => {
    git(local, 'push', '-q', 'origin', 'design/hero')
    git(other, 'fetch', '-q', 'origin')
    git(other, 'switch', '-q', '-c', 'design/hero', 'origin/design/hero')
    git(other, 'commit', '-q', '--allow-empty', '-m', 'Shorten the hero title')
    git(other, 'push', '-q', 'origin', 'design/hero')
    forgetFetch()
    expect(context('salut')).toContain(`GitHub's copy of design/hero has 1 commit(s) this checkout doesn't ("Shorten the hero title")`)
  })

  it('says when the branch is merged or stale, and when it is on main', () => {
    git(local, 'switch', '-q', '-c', 'fix/old', 'dev')
    expect(context('salut')).toContain(`fix/old has nothing that dev doesn't have`)
    git(local, 'switch', '-q', '-c', 'main')
    expect(context('salut')).toContain('Never change files on main')
  })

  it('stays quiet on a new branch started from the latest dev, and speaks up on a detached HEAD', () => {
    git(local, 'switch', '-q', '-c', 'feat/pricing', 'origin/dev')
    expect(context('salut')).toBeNull()
    git(local, 'switch', '-q', '--detach', 'origin/dev')
    expect(context('salut')).toContain('not on a branch')
    git(local, 'switch', '-q', 'feat/pricing')
  })

  it('without GitHub, says so once and does not wait again on the next message', () => {
    git(local, 'remote', 'set-url', 'origin', join(root, 'missing.git'))
    forgetFetch()
    expect(context('salut')).toContain('GitHub could not be reached')
    expect(context('salut')).toBeNull()
  })
})
