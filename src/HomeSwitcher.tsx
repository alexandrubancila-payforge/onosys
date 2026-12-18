import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { HOME_VARIANTS, type HomeVariant, setHomeVariant, useHomeVariant } from './site'
import './switcher.css'

/** Prototype control, homepage only: switch between Home A, B and C. Not part of the design. */
export function HomeSwitcher() {
  const variant = useHomeVariant()
  const options = useRef<Partial<Record<HomeVariant, HTMLButtonElement | null>>>({})
  const [mark, setMark] = useState<{ x: number; width: number } | null>(null)
  const [ready, setReady] = useState(false)

  const measure = useCallback(() => {
    const option = options.current[variant]
    if (option) setMark({ x: option.offsetLeft, width: option.offsetWidth })
  }, [variant])

  useLayoutEffect(measure, [measure])

  // Fonts can arrive after the first measure and change the widths. Only then let the mark slide.
  useEffect(() => {
    let alive = true
    document.fonts.ready.then(() => {
      if (!alive) return
      measure()
      requestAnimationFrame(() => alive && setReady(true))
    })
    return () => {
      alive = false
    }
  }, [measure])

  return (
    <div className={ready ? 'switcher is-ready' : 'switcher'} role="group" aria-label="Homepage version">
      <span className="switcher-label">Homepage</span>
      <div className="switcher-track">
        {mark && <span className="switcher-mark" style={{ transform: `translateX(${mark.x}px)`, width: mark.width }} aria-hidden="true" />}
        {HOME_VARIANTS.map(({ id, name }) => (
          <button
            key={id}
            ref={(element) => {
              options.current[id] = element
            }}
            type="button"
            className="switcher-option"
            aria-pressed={id === variant}
            onClick={() => setHomeVariant(id)}
          >
            <span className="switcher-letter">{id.toUpperCase()}</span>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
