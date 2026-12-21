import { describe, expect, test } from 'vitest'
import { following, longDate, readingMinutes, splitPhotos, videoHost } from '../../src/lib/articles'

describe('articles', () => {
  test('a date reads as the page shows it, whatever the time zone', () => {
    expect(longDate('2026-09-16')).toBe('September 16, 2026')
    expect(longDate('2020-01-01')).toBe('January 1, 2020')
  })

  test('the text is cut around its photos, which keep their description and size', () => {
    const html = '<p>Before.</p>\n<p><img src="photo:articles/pizza-ranch-restaurant.jpg" alt="A Pizza Ranch &#x26; its sign"></p>\n<p>Between.</p>\n<p><img src="photo:articles/rick-lamy.jpg" alt="Portrait of Rick Lamy" title="small"></p>'
    expect(splitPhotos(html)).toEqual([
      { html: '<p>Before.</p>\n' },
      { photo: 'articles/pizza-ranch-restaurant.jpg', alt: 'A Pizza Ranch & its sign', small: false },
      { html: '\n<p>Between.</p>\n' },
      { photo: 'articles/rick-lamy.jpg', alt: 'Portrait of Rick Lamy', small: true },
    ])
  })

  test('text without photos stays whole, and other images are left alone', () => {
    const html = '<p>Text.</p><p><img src="/logo.png" alt=""></p>'
    expect(splitPhotos(html)).toEqual([{ html }])
  })

  test('a photo inside a sentence is refused, so it can never show as a broken image', () => {
    expect(() => splitPhotos('<p>Look: <img src="photo:articles/rick-lamy.jpg" alt="Rick Lamy"></p>')).toThrow(/paragraph of its own/)
  })

  test('the articles that follow one start again from the top at the end of the list', () => {
    const list = ['a', 'b', 'c', 'd', 'e']
    expect(following(list, 0, 3)).toEqual(['b', 'c', 'd'])
    expect(following(list, 3, 3)).toEqual(['e', 'a', 'b'])
    expect(following(['a', 'b'], 0, 3)).toEqual(['b'])
  })

  test('a video link names where it goes', () => {
    expect(videoHost('https://www.youtube.com/watch?v=82cwqnbLyCk')).toBe('YouTube')
    expect(videoHost('https://vimeo.com/1090145352')).toBe('Vimeo')
  })

  test('reading time counts the words, not the photos, the link addresses or the marks', () => {
    const words = (count: number) => Array.from({ length: count }, () => 'word').join(' ')
    expect(readingMinutes('')).toBe(1)
    expect(readingMinutes(words(230))).toBe(1)
    expect(readingMinutes(words(690))).toBe(3)
    const marked = `---\nslug: a-long-slug-with-many-words\n---\n## ${words(100)}\n\n![${words(200)}](photo:articles/a.jpg)\n\n[${words(360)}](https://www.onosys.com/a/b/c/d)`
    expect(readingMinutes(marked)).toBe(2)
  })
})
