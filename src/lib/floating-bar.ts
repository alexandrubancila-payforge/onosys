interface Bar {
  /** The page's first block, where the header sits, has left the screen. */
  passed: boolean
  /** The bar is in the window. */
  floating: boolean
  /** One of its menus is open, or the keyboard is on it. */
  inUse: boolean
  /** How far the page has scrolled, in px. */
  scrolled: number
}

/**
 * What the header's floating bar does next (SiteHeader): it comes in once the first block has passed, and goes out when
 * that block is back. It is never taken from someone using it, except at the top of the page, where the header is in
 * its place.
 */
export function barMove({ passed, floating, inUse, scrolled }: Bar): 'in' | 'out' | null {
  if (passed === floating) return null
  if (passed) return 'in'
  return inUse && scrolled > 8 ? null : 'out'
}
