/** Tabs and their panels, for the feature stories (FeaturesSection) and "Everything a location needs" (NeedsSection). */

interface TabsOptions {
  /** The tabs stand in a column, so the up and down arrows move between them too. */
  vertical?: boolean
  /** Runs when a person picks a tab, with the mouse or the keyboard, before it opens. */
  onPick?: () => void
  /** Runs each time a tab has opened. */
  onOpen?: (tab: HTMLElement) => void
}

/**
 * One panel open at a time: by a click on its tab, or with the arrows, Home and End, which also move the focus.
 * Each tab names its panel in `aria-controls`; the open panel has `data-active`. The first one starts open.
 */
export function setUpTabs(root: HTMLElement, { vertical = false, onPick, onOpen }: TabsOptions = {}) {
  const tabs = [...root.querySelectorAll<HTMLElement>('[role="tab"]')]
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls') ?? ''))
  let current = 0

  const open = (index: number, focus = false) => {
    current = (index + tabs.length) % tabs.length
    tabs.forEach((tab, i) => {
      const on = i === current
      tab.setAttribute('aria-selected', String(on))
      tab.tabIndex = on ? 0 : -1
      panels[i]?.toggleAttribute('data-active', on)
      if (panels[i]) panels[i].inert = !on
    })
    if (focus) tabs[current].focus()
    onOpen?.(tabs[current])
  }

  // The closed panels are only hidden once this runs (.js .story in home.css), so they only go inert now.
  panels.forEach((panel, i) => {
    if (panel) panel.inert = i !== current
  })
  tabs.forEach((tab, i) =>
    tab.addEventListener('click', () => {
      onPick?.()
      open(i)
    }),
  )
  root.querySelector<HTMLElement>('[role="tablist"]')?.addEventListener('keydown', (event) => {
    const moves: Record<string, number> = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: tabs.length - 1 }
    if (vertical) Object.assign(moves, { ArrowDown: current + 1, ArrowUp: current - 1 })
    if (!(event.key in moves)) return
    event.preventDefault()
    onPick?.()
    open(moves[event.key], true)
  })

  return { tabs, next: () => open(current + 1) }
}
