import type { ImageMetadata, MarkdownInstance } from 'astro'
import { CONTACT } from '../config/site'
import { BLOG_POSTS } from './blog'
import { NEWS_ARTICLES } from './news'
import { FINE_QUALITY } from '../lib/images'

/**
 * The two lists of articles: the Blog at /faq (the live onosys.com's address for it) and News. `closing` is what the
 * closing band says, on the list and under each of its articles.
 */
export const ARTICLE_LISTS = {
  blog: { name: 'Blog', path: '/faq', all: 'All articles', more: 'More from the blog.', read: 'Read the article', items: BLOG_POSTS, closing: { title: 'Have a question we haven’t answered?', text: `Call ${CONTACT.phoneLabel}, or tell us about your brand and we will show you Onosys with your menu.` } },
  news: { name: 'News', path: '/news', all: 'All news', more: 'More news.', read: 'Read the announcement', items: NEWS_ARTICLES, closing: { title: 'Be the next brand on Onosys.', text: 'Tell us about your brand and we will show you Onosys with your menu.' } },
}

export type ArticleKind = keyof typeof ARTICLE_LISTS

/** An article's address on this site: /faq/<slug> or /news/<slug>. */
export const articlePath = (kind: ArticleKind, slug: string) => `${ARTICLE_LISTS[kind].path}/${slug}`

/**
 * The text of every Blog and News article, word for word from the live onosys.com (read 2026-12-21): Markdown in
 * articles/blog/ and articles/news/, one file per article. A file names its article's address in its frontmatter
 * (`slug`), because a few live addresses can't be file names here (`--`, or a number at the end). The title, the
 * summary and the search text of each article are in blog.ts and news.ts.
 */
interface ArticleFrontmatter {
  /** The article's address: /faq/<slug> or /news/<slug>. */
  slug: string
}

type ArticleText = MarkdownInstance<ArticleFrontmatter>

const bySlug = (files: Record<string, ArticleText>) => new Map(Object.values(files).map((file) => [file.frontmatter.slug, file]))

export const BLOG_TEXTS = bySlug(import.meta.glob<ArticleText>('./articles/blog/*.md', { eager: true }))
export const NEWS_TEXTS = bySlug(import.meta.glob<ArticleText>('./articles/news/*.md', { eager: true }))

/** The text of one article, or a build error that names the missing file. */
export function articleText(texts: Map<string, ArticleText>, slug: string): ArticleText {
  const text = texts.get(slug)
  if (!text) throw new Error(`No Markdown file in src/data/articles/ has slug: ${slug}`)
  return text
}

const photos = import.meta.glob<ImageMetadata>('../assets/images/articles/**/*.{jpg,png}', { eager: true, import: 'default' })

/**
 * The articles' photos, by the path their Markdown gives ("articles/pizza-ranch-restaurant.jpg"), and the Blog's
 * covers, by the path in blog.ts ("articles/covers/<file>.jpg").
 */
export const ARTICLE_PHOTOS = new Map(Object.entries(photos).map(([path, image]) => [path.replace('../assets/images/', ''), image]))

/** A picture from ARTICLE_PHOTOS, or a build error that names the missing file. */
export function articlePhoto(path: string): ImageMetadata {
  const image = ARTICLE_PHOTOS.get(path)
  if (!image) throw new Error(`An article or a Blog card shows a picture that is not in src/assets/images/: ${path}`)
  return image
}

/** The quality a cover is made at: a few are YouTube thumbnails 480 px wide or less, and get the finer one, like any small photo. */
export const coverQuality = (cover: string) => (articlePhoto(cover).width <= 480 ? FINE_QUALITY : undefined)
