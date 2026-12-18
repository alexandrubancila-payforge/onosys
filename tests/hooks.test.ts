import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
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
