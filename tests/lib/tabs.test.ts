import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { setUpTabs } from '../../src/lib/tabs'

/** Stand-ins for a tab and its panel: the tests run without a browser. */
class FakeElement extends EventTarget {
  attributes = new Map<string, string>()
  tabIndex = 0
  inert = false
  focused = false
  getAttribute(name: string) {
    return this.attributes.get(name) ?? null
  }
  setAttribute(name: string, value: string) {
    this.attributes.set(name, value)
  }
  toggleAttribute(name: string, on: boolean) {
    if (on) this.attributes.set(name, '')
    else this.attributes.delete(name)
  }
  focus() {
    this.focused = true
  }
}

const setUp = (options?: Parameters<typeof setUpTabs>[1]) => {
  const tabs = ['a', 'b', 'c'].map((id) => {
    const tab = new FakeElement()
    tab.setAttribute('aria-controls', id)
    return tab
  })
  const panels = tabs.map(() => new FakeElement())
  const list = new EventTarget()
  vi.stubGlobal('document', { getElementById: (id: string) => panels['abc'.indexOf(id)] })
  const root = { querySelectorAll: () => tabs, querySelector: () => list }
  const { next } = setUpTabs(root as unknown as HTMLElement, options)
  const press = (key: string) => {
    const event = Object.assign(new Event('keydown', { cancelable: true }), { key })
    list.dispatchEvent(event)
    return event.defaultPrevented
  }
  const opened = () => panels.flatMap((panel, i) => (panel.attributes.has('data-active') && !panel.inert ? [i] : []))
  return { tabs, panels, next, press, opened }
}

describe('setUpTabs', () => {
  beforeEach(() => vi.unstubAllGlobals())
  afterEach(() => vi.unstubAllGlobals())

  test('the closed panels can’t be reached from the start', () => {
    expect(setUp().panels.map((panel) => panel.inert)).toEqual([false, true, true])
  })

  test('a click opens a tab and its panel, and closes the others', () => {
    const { tabs, opened } = setUp()
    tabs[1].dispatchEvent(new Event('click'))
    expect(opened()).toEqual([1])
    expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['false', 'true', 'false'])
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([-1, 0, -1])
    expect(tabs[1].focused).toBe(false)
  })

  test('the arrows go round, Home and End jump, and the focus follows', () => {
    const { tabs, press, opened } = setUp()
    press('ArrowLeft')
    expect(opened()).toEqual([2])
    expect(tabs[2].focused).toBe(true)
    press('ArrowRight')
    expect(opened()).toEqual([0])
    press('End')
    expect(opened()).toEqual([2])
    press('Home')
    expect(opened()).toEqual([0])
  })

  test('the up and down arrows work only on tabs in a column, and other keys are left alone', () => {
    const row = setUp()
    expect(row.press('ArrowDown')).toBe(false)
    expect(row.press('Tab')).toBe(false)
    const column = setUp({ vertical: true })
    expect(column.press('ArrowDown')).toBe(true)
    expect(column.opened()).toEqual([1])
  })

  test('onPick runs for a person’s choice only, onOpen for every tab that opens', () => {
    const onPick = vi.fn()
    const onOpen = vi.fn()
    const { tabs, next, press } = setUp({ onPick, onOpen })
    next()
    expect(onPick).not.toHaveBeenCalled()
    tabs[0].dispatchEvent(new Event('click'))
    press('End')
    expect(onPick).toHaveBeenCalledTimes(2)
    expect(onOpen.mock.calls.map(([tab]) => tabs.indexOf(tab))).toEqual([1, 0, 2])
  })
})
