let count = 0

/** An id that no other element on the page has, for SVG masks and other `url(#id)` references. */
export function uniqueId(prefix: string): string {
  count += 1
  return `${prefix}-${count}`
}
