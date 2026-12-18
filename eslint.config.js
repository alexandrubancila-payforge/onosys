// ESLint: catches mistakes in TypeScript and .astro files (their frontmatter, markup and <script>s),
// accessibility problems in the markup, and keeps the code style from CLAUDE.md. `npm run lint` runs it,
// `npm run lint:fix` fixes what it can by itself.
import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import astro from 'eslint-plugin-astro'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig(
  globalIgnores(['dist/', '.astro/', 'public/']),
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  astro.configs['jsx-a11y-recommended'],
  {
    // Config files, tests and the Claude Code hooks run in Node.
    files: ['*.{js,ts,mjs}', 'tests/**', '.claude/**'],
    languageOptions: { globals: globals.node },
  },
  {
    rules: {
      // A row that scrolls sideways, marked as a named region, must take focus so it can be scrolled
      // from the keyboard (WCAG 2.1.1). The reviews row on the homepage is one.
      'astro/jsx-a11y/no-noninteractive-tabindex': ['error', { roles: ['tabpanel', 'region'], tags: [] }],
    },
  },
  {
    // The code style in CLAUDE.md: single quotes, no semicolons.
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true, allowTemplateLiterals: 'always' }],
      '@stylistic/semi': ['error', 'never'],
    },
  },
  {
    // Two-space indent in TypeScript and JavaScript files. Not in .astro files, where markup lines follow
    // the layout of the design rather than a fixed step.
    files: ['**/*.{js,ts,mjs}'],
    rules: {
      '@stylistic/indent': ['error', 2],
    },
  },
)
