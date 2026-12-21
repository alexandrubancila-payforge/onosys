import { readdirSync, readFileSync } from 'node:fs'
import { basename, extname, join, relative } from 'node:path'
import { describe, expect, test } from 'vitest'

/** The rules in CLAUDE.md that can be checked from the files themselves. */

const ROOT = join(import.meta.dirname, '..')
const files = (dir: string): string[] =>
  readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  )
const read = (file: string) => readFileSync(join(ROOT, file), 'utf8')
const name = (file: string) => basename(file, extname(file))

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/
const PASCAL = /^[A-Z][a-zA-Z0-9]*$/

describe('file names', () => {
  test('components are PascalCase', () => {
    expect(files('src/components').filter((file) => !PASCAL.test(name(file)))).toEqual([])
  })

  test('pages, stylesheets, modules and images are kebab-case', () => {
    const all = [...files('src/pages'), ...files('src/styles'), ...files('src/lib'), ...files('src/data'), ...files('src/config'), ...files('src/assets/images')]
    // robots.txt.ts is named for the file it serves, and [slug].astro is how Astro names a page per article.
    expect(all.filter((file) => !KEBAB.test(name(file).replace(/\.txt$/, '').replace(/^\[(\w+)\]$/, '$1')))).toEqual([])
  })

  test('no file is named after its position or a guess', () => {
    // img_1, action-2, Section3, untitled… 404.astro is the name Astro requires.
    const vague = /[-_]\d+$|^(img|image|photo|pic|section)\d+$|^(untitled|copy|new|final)$/i
    expect(files('src').filter((file) => file !== 'src/pages/404.astro' && vague.test(name(file)))).toEqual([])
  })

  test('every image sits in a folder for its kind', () => {
    expect(files('src/assets/images').filter((file) => relative('src/assets/images', file).split('/').length < 2)).toEqual([])
  })
})

describe('stylesheets', () => {
  const stylesheets = files('src/styles')

  test('every rule is inside the cascade layer of the file', () => {
    for (const file of stylesheets) {
      // Strip comments, then everything inside the first top-level @layer block.
      const css = read(file).replace(/\/\*[\s\S]*?\*\//g, '').trim()
      const start = css.match(/^@layer (tokens|base|components|pages|look|preview) \{/)
      expect(start, `${file} starts with a layer block`).not.toBeNull()
      let depth = 0
      let end = -1
      for (let i = start![0].length - 1; i < css.length; i++) {
        if (css[i] === '{') depth++
        if (css[i] === '}' && --depth === 0) {
          end = i
          break
        }
      }
      expect(css.slice(end + 1).trim(), `${file} has rules after its layer block`).toBe('')
    }
  })

  test('photos are not linked from CSS, so they go through the image pipeline', () => {
    const linked = stylesheets.flatMap((file) => [...read(file).matchAll(/url\(['"]?[^'")]*assets\/images\/([^'")]+)/g)].map((match) => `${file}: ${match[1]}`))
    // Textures tile at a fixed size and are stored in their final format.
    expect(linked.filter((entry) => !entry.includes(': textures/'))).toEqual([])
  })

  test('the class prefix of each page stylesheet is used in its file', () => {
    const PREFIXES: Record<string, string> = { about: 'ab', 'in-action': 'ia', careers: 'cr', contact: 'ct', 'not-found': 'nf', 'home-b': 'hb', 'home-c': 'hc', legal: 'lg', solutions: 'sl', blog: 'bl', news: 'nw', article: 'ar', compare: 'vs', partners: 'pt', guides: 'gd' }
    for (const [page, prefix] of Object.entries(PREFIXES)) expect(read(`src/styles/pages/${page}.css`)).toContain(`.${prefix}-`)
  })
})

describe('components', () => {
  test('no <style> blocks: styles live in one stylesheet per owner', () => {
    const withStyle = files('src').filter((file) => file.endsWith('.astro') && /<style(?![^>]*is:inline)/.test(read(file)))
    expect(withStyle).toEqual([])
  })

  test('internal links and site files go through withBase(), so they work under a base path', () => {
    const hardCoded = files('src').filter((file) => file.endsWith('.astro') && /\b(href|src)="\/(?!\/)/.test(read(file)))
    expect(hardCoded).toEqual([])
  })

  test('every image in src/assets is used', () => {
    // An article's Markdown names its photos: ![What it shows](photo:articles/file.jpg).
    const code = files('src').filter((file) => /\.(astro|ts|css|md)$/.test(file)).map(read).join('\n')
    const unused = files('src/assets/images').filter((file) => !code.includes(relative('src/assets/images', file)))
    expect(unused).toEqual([])
  })
})

describe('lint', () => {
  test('no lint rule is silenced in the code: fix the code, or change the config with a reason', () => {
    const silenced = [...files('src'), ...files('tests'), ...files('.claude/hooks')].filter((file) => /(eslint|stylelint)-disable/.test(read(file)))
    // This file names the comment in its own test.
    expect(silenced.filter((file) => file !== 'tests/conventions.test.ts')).toEqual([])
  })
})
