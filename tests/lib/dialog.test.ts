import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { softDialog } from '../../src/lib/dialog'

/** A stand-in for a <dialog>, 400 x 300 at the top left: the tests run without a browser. */
class FakeDialog extends EventTarget {
  open = false
  attributes = new Set<string>()
  showModal() {
    this.open = true
  }
  close() {
    this.open = false
  }
  setAttribute(name: string) {
    this.attributes.add(name)
  }
  removeAttribute(name: string) {
    this.attributes.delete(name)
  }
  getBoundingClientRect() {
    return { left: 0, top: 0, right: 400, bottom: 300 } as DOMRect
  }
}

/** A click event at a point, with the dialog as its target. */
const clickAt = (x: number, y: number) => Object.assign(new Event('click'), { clientX: x, clientY: y })

const setUp = () => {
  const dialog = new FakeDialog()
  const button = new EventTarget()
  const { open } = softDialog(dialog as unknown as HTMLDialogElement, { closeMs: 200, closeButton: button })
  return { dialog, button, open }
}

describe('softDialog', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('window', globalThis)
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  test('the close button plays the way out, then closes it', () => {
    const { dialog, button, open } = setUp()
    open()
    button.dispatchEvent(new Event('click'))
    expect(dialog.open).toBe(true)
    expect(dialog.attributes.has('data-closing')).toBe(true)
    vi.advanceTimersByTime(200)
    expect(dialog.open).toBe(false)
    expect(dialog.attributes.has('data-closing')).toBe(false)
  })

  test('Esc closes it softly instead of at once', () => {
    const { dialog, open } = setUp()
    open()
    const cancel = new Event('cancel', { cancelable: true })
    dialog.dispatchEvent(cancel)
    expect(cancel.defaultPrevented).toBe(true)
    expect(dialog.open).toBe(true)
    vi.advanceTimersByTime(200)
    expect(dialog.open).toBe(false)
  })

  test('opened again while closing, it stays open', () => {
    const { dialog, button, open } = setUp()
    open()
    button.dispatchEvent(new Event('click'))
    open()
    vi.advanceTimersByTime(200)
    expect(dialog.open).toBe(true)
    expect(dialog.attributes.has('data-closing')).toBe(false)
  })

  test('only a click outside its box closes it', () => {
    const { dialog, open } = setUp()
    open()
    dialog.dispatchEvent(clickAt(200, 150))
    vi.advanceTimersByTime(200)
    expect(dialog.open).toBe(true)
    dialog.dispatchEvent(clickAt(600, 150))
    vi.advanceTimersByTime(200)
    expect(dialog.open).toBe(false)
  })
})
