/** Helpers for the Blog and News articles: their dates, their photos and the articles that follow each one. */

/** A date written YYYY-MM-DD, as the page shows it: "September 16, 2026". */
export function longDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}

/** A piece of an article's text: HTML, or one of its photos. */
export type TextPart = { html: string } | { photo: string; alt: string; small: boolean }

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }

function decode(text: string): string {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
    if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? entity
    return String.fromCodePoint(code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1)))
  })
}

const attribute = (attributes: string, name: string) => attributes.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1]

/**
 * An article's Markdown writes each photo as its own paragraph, `![What it shows](photo:articles/file.jpg)`, with
 * `"small"` after the file for a portrait or a small picture beside the text. Markdown can't make the AVIF and
 * WebP files, so the rendered HTML is cut around those images and the page draws each one with Photo.
 */
export function splitPhotos(html: string): TextPart[] {
  const parts: TextPart[] = []
  let last = 0
  for (const match of html.matchAll(/<p>\s*<img\b([^>]*?)\s*\/?>\s*<\/p>/g)) {
    const src = attribute(match[1], 'src')
    if (!src?.startsWith('photo:')) continue
    if (match.index > last) parts.push({ html: html.slice(last, match.index) })
    parts.push({ photo: decode(src.slice('photo:'.length)), alt: decode(attribute(match[1], 'alt') ?? ''), small: attribute(match[1], 'title') === 'small' })
    last = match.index + match[0].length
  }
  if (last < html.length) parts.push({ html: html.slice(last) })
  const stray = parts.find((part) => 'html' in part && part.html.includes('src="photo:'))
  if (stray) throw new Error('A photo in an article must be a paragraph of its own: ![What it shows](photo:articles/file.jpg)')
  return parts
}

/** The `count` items after the one at `index`, starting again from the top at the end of the list. */
export function following<T>(list: T[], index: number, count: number): T[] {
  return Array.from({ length: Math.min(count, list.length - 1) }, (_, i) => list[(index + 1 + i) % list.length])
}

/** Where a video link goes, for its label: "YouTube" or "Vimeo". */
export function videoHost(url: string): string {
  return new URL(url).hostname.includes('vimeo') ? 'Vimeo' : 'YouTube'
}

/**
 * About how long an article takes to read, in whole minutes, at 230 words a minute: the words of its Markdown,
 * without the photos, the link addresses and the marks.
 */
export function readingMinutes(markdown: string): number {
  const text = markdown
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`\\|-]/g, ' ')
  const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,%$&]*/gu)?.length ?? 0
  return Math.max(1, Math.round(words / 230))
}
