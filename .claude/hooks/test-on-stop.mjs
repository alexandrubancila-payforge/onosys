// Stop hook: when the site's code has uncommitted changes, run the unit tests before Claude finishes.
// If they fail, Claude is sent the failures and keeps working. Runs once per stop, so a failure Claude
// can't fix doesn't loop.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const input = JSON.parse(readFileSync(0, 'utf8') || '{}')
if (input.stop_hook_active) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const vitest = join(root, 'node_modules', '.bin', 'vitest')
if (!existsSync(vitest)) process.exit(0)

const WATCHED = ['src', 'tests', 'astro.config.ts', 'vitest.config.ts', 'package.json']
const changed = spawnSync('git', ['status', '--porcelain', '--', ...WATCHED], { cwd: root, encoding: 'utf8' }).stdout?.trim()
if (!changed) process.exit(0)

const run = spawnSync(vitest, ['run'], { cwd: root, encoding: 'utf8', env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' } })
if (run.status === 0) process.exit(0)

const output = `${run.stdout ?? ''}${run.stderr ?? ''}`.split('\n').filter((line) => line.trim()).slice(-80).join('\n')
console.log(JSON.stringify({ decision: 'block', reason: `The unit tests fail on the current changes (npm test). Fix them before finishing:\n\n${output}` }))
