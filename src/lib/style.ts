/** Joins CSS declarations (strings) and style objects into one `style` attribute value. */
export function joinStyles(...parts: Array<string | Record<string, string | number> | undefined | false>): string {
  return parts
    .flatMap((part) => {
      if (!part) return []
      if (typeof part === 'string') return part.split(';').map((declaration) => declaration.trim())
      return Object.entries(part).map(([property, value]) => `${property}: ${value}`)
    })
    .filter(Boolean)
    .join('; ')
}
