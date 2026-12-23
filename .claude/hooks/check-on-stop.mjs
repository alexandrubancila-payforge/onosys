// Stop hook: when the site's code has uncommitted changes, run the unit tests and the linters before Claude
// finishes. If any fail, Claude is sent the failures and keeps working. Runs once per stop, so a failure
// Claude can't fix doesn't loop.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { spawn, spawnSync } from 'node:child_process'

const input = JSON.parse(readFileSync(0, 'utf8') || '{}')
if (input.stop_hook_active) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const bin = (name) => join(root, 'node_modules', '.bin', name)
if (!existsSync(bin('vitest'))) process.exit(0)

const WATCHED = ['src', 'tests', '.claude/hooks', 'astro.config.ts', 'vitest.config.ts', 'eslint.config.js', 'stylelint.config.js', 'package.json']
const changed = spawnSync('git', ['status', '--porcelain', '--', ...WATCHED], { cwd: root, encoding: 'utf8' }).stdout?.trim()
if (!changed) process.exit(0)

const CHECKS = [
  { name: 'The unit tests (npm test)', command: 'vitest', args: ['run'] },
  { name: 'ESLint (npm run lint)', command: 'eslint', args: ['.', '--max-warnings', '0'] },
  { name: 'Stylelint (npm run lint)', command: 'stylelint', args: ['src/**/*.css'] },
]

/** Runs one check: what it says when it fails, or nothing. */
const failureOf = (check) =>
  new Promise((resolve) => {
    if (!existsSync(bin(check.command))) return resolve()
    const run = spawn(bin(check.command), check.args, { cwd: root, env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' }, stdio: ['ignore', 'pipe', 'pipe'] })
    const said = { out: '', err: '' }
    run.stdout.setEncoding('utf8').on('data', (text) => (said.out += text))
    run.stderr.setEncoding('utf8').on('data', (text) => (said.err += text))
    run.on('error', (error) => resolve(`${check.name} fail:\n${error.message}`))
    run.on('close', (status) => {
      if (status === 0) return resolve()
      const output = `${said.out}${said.err}`.split('\n').filter((line) => line.trim()).slice(-60).join('\n')
      resolve(`${check.name} fail:\n${output}`)
    })
  })

// Side by side, so the wait is the slowest check's, not the sum of the three.
const failures = (await Promise.all(CHECKS.map(failureOf))).filter(Boolean)
if (!failures.length) process.exit(0)

const reason = `These checks fail on the current changes. Fix them before finishing (npm run lint:fix fixes the code style by itself):\n\n${failures.join('\n\n')}`
console.log(JSON.stringify({ decision: 'block', reason }))
