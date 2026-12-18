// PreToolUse hook on Figma's use_figma: refuse the call until the figma-use skill has been loaded in this
// session, because that skill holds the rules for writing to Figma safely.
import { existsSync, readFileSync } from 'node:fs'

const input = JSON.parse(readFileSync(0, 'utf8') || '{}')
const transcript = input.transcript_path
if (!transcript || !existsSync(transcript)) process.exit(0)

const loaded = readFileSync(transcript, 'utf8')
  .split('\n')
  .some((line) => {
    if (!line.includes('figma-use')) return false
    // Typed by the user as /figma:figma-use.
    if (line.includes('command-name>')) return true
    try {
      const content = JSON.parse(line).message?.content
      return Array.isArray(content) && content.some((part) =>
        part.type === 'tool_use' &&
        ((part.name === 'Skill' && String(part.input?.skill ?? '').endsWith('figma-use')) ||
          (/get_figma_skill$/.test(part.name) && JSON.stringify(part.input ?? {}).includes('figma-use'))))
    } catch {
      return false
    }
  })
if (loaded) process.exit(0)

console.log(JSON.stringify({
  hookSpecificOutput: {
    hookEventName: 'PreToolUse',
    permissionDecision: 'deny',
    permissionDecisionReason: 'Load the figma-use skill first (Skill tool with figma:figma-use, or the Figma server\'s get_figma_skill for figma-use), then make this call again. CLAUDE.md asks for it before every Figma change.',
  },
}))
