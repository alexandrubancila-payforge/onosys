import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { COMPANY_PAGES, COMPARE_PAGES, CONTACT, HOME_VARIANTS, LEGAL_PAGES, RESOURCE_PAGES, SITE, SOLUTION_PAGES } from '../src/config/site'
import { ARTICLE_PHOTOS, BLOG_TEXTS, NEWS_TEXTS, articlePhoto, coverQuality } from '../src/data/articles'
import { BLOG_POSTS } from '../src/data/blog'
import { REVIEWS, TRUSTED_BY } from '../src/data/brands'
import { FEATURES, NEWS, PEOPLE_POINTS, SOLUTIONS } from '../src/data/home'
import { NEWS_ARTICLES } from '../src/data/news'
import { ICONS } from '../src/lib/icons'
import { FINE_QUALITY } from '../src/lib/images'
import { GET as robots } from '../src/pages/robots.txt'

const pageFile = (path: string) => join(import.meta.dirname, '../src/pages', path === '/' ? 'index.astro' : `${path}.astro`)

describe('site config', () => {
  test('menu, legal and homepage paths each have a page file', () => {
    for (const { path } of [...COMPANY_PAGES, ...RESOURCE_PAGES, ...SOLUTION_PAGES, ...COMPARE_PAGES, ...HOME_VARIANTS, ...LEGAL_PAGES]) expect(existsSync(pageFile(path)), path).toBe(true)
  })

  test('the site URL is the production domain, without a trailing slash', () => {
    expect(SITE.url).toBe('https://www.onosys.com')
  })

  test('the phone link dials the number that is shown', () => {
    expect(CONTACT.phoneHref).toBe(`tel:${CONTACT.phoneNumber.replaceAll('.', '')}`)
  })
})

describe('content lists', () => {
  test('brand names are unique', () => {
    const names = TRUSTED_BY.map((brand) => brand.name)
    expect(new Set(names).size).toBe(names.length)
  })

  test('every review has text, a brand and a logo height', () => {
    for (const review of REVIEWS) {
      expect(review.text.length).toBeGreaterThan(0)
      expect(review.brand.length).toBeGreaterThan(0)
      expect(review.logoHeight).toBeGreaterThan(0)
    }
  })

  test('every feature uses an icon that exists', () => {
    for (const feature of FEATURES) expect(ICONS).toHaveProperty(feature.icon)
  })

  test('the lists the sections map over are not empty', () => {
    for (const list of [SOLUTIONS, FEATURES, PEOPLE_POINTS, NEWS, TRUSTED_BY, REVIEWS, BLOG_POSTS, NEWS_ARTICLES]) expect(list.length).toBeGreaterThan(0)
  })

  test('blog posts and news articles have unique addresses, a title and plain text', () => {
    for (const list of [BLOG_POSTS, NEWS_ARTICLES]) {
      const slugs = list.map((item) => item.slug)
      expect(new Set(slugs).size).toBe(slugs.length)
      for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-+[a-z0-9]+)*$/)
    }
    const texts = [...BLOG_POSTS.flatMap((post) => [post.title, ...post.summary]), ...NEWS_ARTICLES.flatMap((article) => [article.title, article.summary ?? ''])]
    // No markup, no doubled spaces and no invisible joiners carried over from the live site.
    for (const text of texts) expect(text, text).not.toMatch(/<| {2}|\u200d/)
    for (const post of BLOG_POSTS) expect(post.summary.length, post.slug).toBeGreaterThan(0)
  })

  test('news articles are dated and listed newest first', () => {
    const dates = NEWS_ARTICLES.map((article) => article.date)
    for (const date of dates) expect(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10)).toBe(date)
    expect(dates).toEqual([...dates].sort().reverse())
  })
})

describe('articles', () => {
  const LISTS = [
    { kind: 'blog', items: BLOG_POSTS, texts: BLOG_TEXTS },
    { kind: 'news', items: NEWS_ARTICLES, texts: NEWS_TEXTS },
  ]
  const markdown = (kind: string) => {
    const dir = join(import.meta.dirname, '../src/data/articles', kind)
    return readdirSync(dir).map((file) => ({ file: `${kind}/${file}`, text: readFileSync(join(dir, file), 'utf8') }))
  }

  test('every Blog post and announcement has one Markdown text, and every text is listed', () => {
    for (const { kind, items, texts } of LISTS) {
      expect([...texts.keys()].sort(), kind).toEqual(items.map((item) => item.slug).sort())
      expect(markdown(kind)).toHaveLength(items.length)
    }
  })

  test('a title too long for a search result has a shorter one for it, and only then', () => {
    for (const { items } of LISTS) {
      for (const item of items) {
        // A title ending in "with Onosys" gets a shorter one too, or the brand repeats: "... with Onosys | Onosys".
        expect(item.seoTitle !== undefined, item.slug).toBe(`${item.title} | Onosys`.length > 60 || item.title.endsWith('with Onosys'))
        if (item.seoTitle) expect(`${item.seoTitle} | Onosys`.length, item.slug).toBeLessThanOrEqual(60)
      }
    }
  })

  test('a video is a link to YouTube or Vimeo, never an embed', () => {
    const videos = BLOG_POSTS.flatMap((post) => post.video ?? [])
    expect(videos.length).toBeGreaterThan(0)
    for (const video of videos) expect(video).toMatch(/^https:\/\/(www\.youtube\.com\/watch\?v=[\w-]{11}|vimeo\.com\/\d+)$/)
  })

  test('each photo is a paragraph of its own, described, and in src/assets/images/articles', () => {
    for (const { kind } of LISTS) {
      for (const { file, text } of markdown(kind)) {
        for (const line of text.split('\n').filter((line) => line.includes('](photo:'))) {
          const photo = line.match(/^!\[([^\]"&<]+)\]\(photo:(articles\/[a-z0-9-]+\.(?:jpg|png))( "small")?\)$/)
          expect(photo, `${file}: ${line}`).not.toBeNull()
          expect(ARTICLE_PHOTOS.has(photo![2]), `${file}: ${photo![2]}`).toBe(true)
        }
      }
    }
  })

  test('the texts carry nothing over from the live pages: no markup, no hidden joiners, no pictures from elsewhere', () => {
    for (const { kind } of LISTS) {
      for (const { file, text } of markdown(kind)) {
        expect(text, file).toMatch(/^---\nslug: [a-z0-9-]+\n---\n/)
        expect(text, file).not.toMatch(/<\/?[a-z][^>]*>|\u200d|\u00a0|!\[[^\]]*\]\(https?:/i)
      }
    }
  })

  test('only the small covers are made at the finer quality', () => {
    for (const { cover } of BLOG_POSTS) expect(coverQuality(cover), cover).toBe(articlePhoto(cover).width <= 480 ? FINE_QUALITY : undefined)
    expect(new Set(BLOG_POSTS.map(({ cover }) => coverQuality(cover))).size).toBe(2)
  })

  test('every Blog post has a cover of its own, among the pictures in assets/images/articles/covers/', () => {
    const covers = BLOG_POSTS.map((post) => post.cover)
    for (const cover of covers) {
      expect(cover).toMatch(/^articles\/covers\/[a-z0-9]+(-[a-z0-9]+)*\.jpg$/)
      expect(ARTICLE_PHOTOS.has(cover), cover).toBe(true)
    }
    expect(new Set(covers).size).toBe(covers.length)
  })
})

describe('robots.txt', () => {
  test('leaves crawling open and points to the sitemap', async () => {
    const response = await robots({ site: new URL(SITE.url) } as Parameters<typeof robots>[0])
    expect(await response.text()).toBe('User-agent: *\nAllow: /\n\nSitemap: https://www.onosys.com/sitemap-index.xml\n')
  })
})

describe('hosting', () => {
  const workflow = readFileSync(join(import.meta.dirname, '../.github/workflows/pages.yml'), 'utf8')

  test('GitHub Pages builds main at /onosys and dev at /onosys/dev, dev kept out of search', () => {
    expect(workflow).toContain('branches: [main, dev]')
    expect(workflow).toContain('build main /onosys site false')
    expect(workflow).toContain('build dev /onosys/dev site/dev true')
    expect(workflow).toContain('PUBLIC_NOINDEX="$noindex" npm run build')
  })

  test('pins the Node version the build needs', () => {
    expect(readFileSync(join(import.meta.dirname, '../.nvmrc'), 'utf8').trim()).toBe('22')
    expect(workflow).toContain('node-version-file: dev/.nvmrc')
  })
})

describe('checks', () => {
  const read = (file: string) => readFileSync(join(import.meta.dirname, '..', file), 'utf8')
  const pkg = JSON.parse(read('package.json'))
  const checks = read('.github/workflows/checks.yml')

  test('the build lints, so a lint error stops a deploy as a failing test does', () => {
    expect(pkg.scripts.build).toContain('npm run lint')
    expect(pkg.scripts.lint).toContain('eslint . --max-warnings 0')
    expect(pkg.scripts.lint).toContain('stylelint "src/**/*.css"')
  })

  test('every pull request into dev or main is checked: rules, lint, types, tests, the build and the phone widths', () => {
    expect(checks).toContain('branches: [dev, main]')
    for (const step of ['npm ci', 'npm run lint', 'npm run check', 'npm test', 'npx astro build', 'npm run test:phone']) expect(checks).toContain(`run: ${step}`)
    // The phone test runs after the build and serves it, so it must have the build's base path.
    expect(checks.indexOf('run: npm run test:phone')).toBeGreaterThan(checks.indexOf('run: npx astro build'))
    expect(checks.slice(checks.indexOf('No sideways scroll'))).toContain("BASE_PATH: ${{ github.base_ref == 'main' && '/onosys' || '/onosys/dev' }}")
    expect(pkg.scripts['test:phone']).toBe('vitest run --config vitest.phone.config.ts')
    expect(checks).toContain('node-version-file: .nvmrc')
  })

  test('only dev goes into main, and the title is read from env, never written into the script', () => {
    expect(checks).toContain('[ "$HEAD" = dev ] || fail')
    expect(checks).toContain('TITLE: ${{ github.event.pull_request.title }}')
    expect(checks.match(/\$\{\{ github\.event\.pull_request\.title \}\}/g)).toHaveLength(1)
  })

  test('Dependabot opens its pull requests into dev', () => {
    const dependabot = read('.github/dependabot.yml')
    expect(dependabot.match(/target-branch: dev/g)).toHaveLength(2)
    expect(dependabot).not.toContain('target-branch: main')
  })

  test('Dependabot skips only the major TypeScript update, which the tools cannot install yet', () => {
    const dependabot = read('.github/dependabot.yml')
    expect(dependabot.match(/dependency-name:/g)).toHaveLength(1)
    expect(dependabot).toMatch(/- dependency-name: typescript\n\s+update-types: \['version-update:semver-major'\]/)
  })
})
