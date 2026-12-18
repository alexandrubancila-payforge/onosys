import {
  type AnchorHTMLAttributes,
  type CSSProperties,
  type FormEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

/* ---------- routing ---------- */

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())
window.addEventListener('popstate', notify)

/** The current path, e.g. "/careers". */
export function usePath() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => window.location.pathname,
  )
}

/** Go to a page of the site. A hash on the current page scrolls there instead. */
export function navigate(to: string) {
  const url = new URL(to, window.location.href)
  if (url.pathname === window.location.pathname) {
    if (url.hash) {
      history.pushState(null, '', url.hash)
      document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  history.pushState(null, '', url.pathname + url.hash)
  notify()
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

/** An internal link. Modified clicks (new tab and so on) keep the browser default. */
export function Link({ to, onClick, ...rest }: LinkProps) {
  const click = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={click} {...rest} />
}

/* ---------- homepage variant (prototype only) ----------
   Home A, B and C are three takes on the same homepage. "?home=b" in the address picks one and
   the choice is remembered, so the logo and "Home" links keep showing the same take. */

export type HomeVariant = 'a' | 'b' | 'c'
export const HOME_VARIANTS: { id: HomeVariant; name: string }[] = [
  { id: 'a', name: 'Product first' },
  { id: 'b', name: 'Bento' },
  { id: 'c', name: 'Editorial' },
]
const VARIANT_KEY = 'onosys-home-variant'
const isVariant = (value: string | null): value is HomeVariant => value === 'a' || value === 'b' || value === 'c'

function variantFromAddress(): HomeVariant | null {
  const asked = new URLSearchParams(window.location.search).get('home')
  return isVariant(asked) ? asked : null
}

let homeVariant: HomeVariant = (() => {
  const asked = variantFromAddress()
  if (asked) {
    localStorage.setItem(VARIANT_KEY, asked)
    return asked
  }
  const saved = localStorage.getItem(VARIANT_KEY)
  return isVariant(saved) ? saved : 'a'
})()

window.addEventListener('popstate', () => {
  const asked = variantFromAddress()
  if (asked && asked !== homeVariant) {
    homeVariant = asked
    localStorage.setItem(VARIANT_KEY, asked)
  }
})

/** Which homepage take is showing. */
export function useHomeVariant() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => homeVariant,
  )
}

/** Show another homepage take and remember it. */
export function setHomeVariant(variant: HomeVariant) {
  if (variant === homeVariant) return
  homeVariant = variant
  localStorage.setItem(VARIANT_KEY, variant)
  if (window.location.pathname === '/') history.replaceState(null, '', `/?home=${variant}`)
  notify()
}

export const PAGES = [
  { path: '/about-us', label: 'About us' },
  { path: '/onosys-in-action', label: 'Onosys in action' },
  { path: '/careers', label: 'Careers' },
  { path: '/contact-us', label: 'Contact us' },
]

/* ---------- motion ---------- */

/** Position in a staggered group. home.css turns it into a delay. */
export const step = (i: number) => ({ '--i': i }) as CSSProperties

/** Plays each [data-reveal] entrance once, when the element first comes into view. */
export function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Blocks already scrolled past (a reload halfway down) count as seen.
          if (!entry.isIntersecting && entry.boundingClientRect.bottom >= 0) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}

/** One page of the site: sets the tab title and plays the entrances. */
export function Page({ title, children }: { title: string; children: ReactNode }) {
  useReveal()
  useEffect(() => {
    document.title = title
  }, [title])
  return <div className="page">{children}</div>
}

/* ---------- brand pieces ---------- */

const PIN_PATH =
  'M95.128 149.175C91.1833 155.231 82.3136 155.231 78.3689 149.175L53.2204 110.561C49.4545 104.569 47.3632 97.6769 47.1641 90.6025C46.965 83.5281 48.6655 76.5296 52.0886 70.3353C55.5116 64.141 60.5321 58.9772 66.6277 55.3812C72.7233 51.7853 79.6712 49.8887 86.7484 49.8887C93.8256 49.8887 100.774 51.7853 106.869 55.3812C112.965 58.9772 117.985 64.141 121.408 70.3353C124.831 76.5296 126.532 83.5281 126.333 90.6025C126.134 97.6769 124.042 104.569 120.276 110.561L95.128 149.175Z'

/** The bitten pin. `ground` is the colour behind it (it cuts the bite), `eye` the ring, `dot` the centre. */
export function Pin({ size, color, ground, eye = ground, dot }: { size: number; color: string; ground: string; eye?: string; dot?: string }) {
  return (
    <svg width={size} height={size} viewBox="30.75 45.8 112 112" aria-hidden="true" style={{ flex: 'none' }}>
      <path d={PIN_PATH} fill={color} />
      <circle cx="86.75" cy="89.44" r="26.25" fill={eye} />
      {dot && <circle className="pin-dot" cx="86.75" cy="89.44" r="17.5" fill={dot} />}
      <circle cx="110.2" cy="46.2" r="13.2" fill={ground} />
      <circle cx="123.4" cy="59.4" r="13.2" fill={ground} />
      <circle cx="133.96" cy="75.24" r="13.2" fill={ground} />
    </svg>
  )
}

const ICONS = {
  plug: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
  swap: 'M4 9h13l-3-3M20 15H7l3 3',
  bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',
  gauge: 'M4 16a8 8 0 1 1 16 0M12 16l4-5',
  menu: 'M6 4h12v16H6zM9 8h6M9 12h6M9 16h3',
  map: 'M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10zM12 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  phone: 'M6 3h4l1.5 5-2.2 1.3a11 11 0 0 0 5.4 5.4L16 12.5l5 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  next: 'M5 12h14M13 6l6 6-6 6',
  previous: 'M19 12H5M11 6l-6 6 6 6',
  down: 'M6 9l6 6 6-6',
}
export type IconName = keyof typeof ICONS

export function Icon({ name, color = 'currentColor', size = 24 }: { name: IconName; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none' }}>
      <path d={ICONS[name]} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Logo lockup. On light ground the pin and name are moss; on dark they are paper. */
export function Logo({ ground, small, light }: { ground: string; small?: boolean; light?: boolean }) {
  return (
    <Link className={`logo${small ? ' logo--small' : ''}${light ? ' logo--light' : ''}`} to="/" aria-label="Onosys, home">
      <Pin size={small ? 27.5 : 32.5} color={light ? 'var(--moss)' : 'var(--paper)'} ground={ground} dot="var(--butter)" />
      onosys
    </Link>
  )
}

export function Food({ image, position, zoom }: { image: string; position: string; zoom: string }) {
  return <div className="food" style={{ backgroundImage: `url(/home/${image}.jpg)`, backgroundPosition: position, backgroundSize: zoom }} />
}

export type Tone = 'moss' | 'bottle' | 'paper' | 'oat' | 'white'

export function Band({ tone, className = '', id, children }: { tone: Tone; className?: string; id?: string; children: ReactNode }) {
  return (
    <section className={`band band--${tone} ${className}`} id={id}>
      <div className="wrap">{children}</div>
    </section>
  )
}

/** Tiled noise that keeps dark first screens from looking flat. */
export const Grain = () => <div className="grain" aria-hidden="true" />

/* ---------- header and footer ---------- */

function CompanyMenu() {
  const path = usePath()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  // Mouse users get it on hover too; touch and keyboard use the click.
  const hover = (next: boolean) => (event: ReactPointerEvent) => {
    if (event.pointerType === 'mouse') setOpen(next)
  }

  return (
    <div className="company" ref={box} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <button className="company-button" type="button" aria-expanded={open} aria-controls="company-menu" onClick={() => setOpen(!open)}>
        Company
      </button>
      <div className={open ? 'company-menu is-open' : 'company-menu'} id="company-menu">
        {PAGES.map((page) => (
          <Link key={page.path} to={page.path} aria-current={page.path === path ? 'page' : undefined} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {page.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

/** Site header. `light` is the paper version (Contact us). */
export function Header({ ground, light }: { ground: string; light?: boolean }) {
  const path = usePath()
  return (
    <header className={light ? 'header header--light' : 'header'}>
      <Logo ground={ground} light={light} />
      <nav className="nav" aria-label="Main">
        <Link to="/#solutions">Solutions</Link>
        <Link to="/#news">Resources</Link>
        <CompanyMenu />
        <Link className={`btn btn--small ${light ? 'btn--moss' : 'btn--butter'}`} to={path === '/' ? '/#demo' : '/contact-us'}>
          Schedule a demo
        </Link>
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="band footer">
      <div className="wrap">
        <Logo ground="var(--deep)" small />
        <nav aria-label="Legal">
          <span>Copyright 2026</span>
          <a href="#top">Privacy Policy</a>
          <a href="#top">Terms and Conditions</a>
        </nav>
      </div>
    </footer>
  )
}

/* ---------- product cards (sample brand: Fennel & Fire) ---------- */

export function MenuCard({ width }: { width?: number }) {
  return (
    <div className="menu-card" style={{ width }}>
      <div className="card-head">
        <div className="card-title">Fennel &amp; Fire</div>
        <div className="card-note">Elm Street</div>
      </div>
      <div className="segment">
        <span className="is-on">Pickup</span>
        <span>Delivery</span>
      </div>
      {(
        [
          ['g_onbutter', 'Pepperoni, 14 in', 'Left half extra cheese', '$16.00', '47% 50%', '122%'],
          ['g_burger', 'Double smash burger', 'With crinkle fries', '$11.50', '42% 62%', '210%'],
          ['g_ramen', 'Tonkotsu ramen', 'Soft egg, nori', '$13.00', '46% 52%', '118%'],
        ] as const
      ).map(([image, name, detail, price, position, zoom]) => (
        <div className="menu-row" key={name}>
          <Food image={image} position={position} zoom={zoom} />
          <div className="grow">
            <div className="strong-15">{name}</div>
            <div className="card-note">{detail}</div>
          </div>
          <div className="strong-15">{price}</div>
        </div>
      ))}
      <div className="checkout">
        <span>Checkout, 3 items</span>
        <span>$40.50</span>
      </div>
    </div>
  )
}

export function Ticket({ width }: { width?: number }) {
  const line = (left: string, right: string, strong?: boolean) => (
    <div className={strong ? 'ticket-line is-strong' : 'ticket-line'}>
      <span>{left}</span>
      <span>{right}</span>
    </div>
  )
  return (
    <div className="ticket" style={{ width }}>
      {line('Fennel & Fire', '#486', true)}
      <div>Elm St · Pickup 7:10 PM</div>
      <hr />
      {line('1 Pepperoni 14 in', '$16.00')}
      {line('1 Smash burger', '$11.50')}
      {line('1 Tonkotsu ramen', '$13.00')}
      <hr />
      {line('Subtotal', '$40.50', true)}
    </div>
  )
}

/** "Ready at …" card that floats over pictures. */
export function ReadyCard({ time, place, className = '', style, reveal }: { time: string; place: string; className?: string; style?: CSSProperties; reveal?: string }) {
  return (
    <div className={`float-card ${className}`} aria-hidden="true" style={style} data-reveal={reveal}>
      <div className="float-title">Ready at {time}</div>
      <div className="body">{place}</div>
    </div>
  )
}

/** One-item order card (sample brand Nonna Pia). */
export function OrderCard({ className = '', style, reveal }: { className?: string; style?: CSSProperties; reveal?: string }) {
  return (
    <div className={`float-card float-card--order ${className}`} aria-hidden="true" style={style} data-reveal={reveal}>
      <Food image="g_onbutter" position="47% 50%" zoom="122%" />
      <div>
        <div className="order-brand">Nonna Pia</div>
        <div>Large pepperoni</div>
        <div className="order-price">$18.00</div>
      </div>
    </div>
  )
}

/* ---------- demo form ---------- */

const FIELDS: [string, string, boolean?][] = [
  ['First name', 'given-name'],
  ['Last name', 'family-name'],
  ['Email', 'email'],
  ['Phone number', 'tel'],
  ['Company name', 'organization', true],
  ['Current POS', 'off'],
  ['Current online ordering', 'off'],
  ['Headquarters state', 'address-level1'],
]

/** Prototype only: nothing is sent anywhere. */
export function DemoForm({ className = '', style, reveal = true }: { className?: string; style?: CSSProperties; reveal?: boolean }) {
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSent(true)
  }
  return (
    <form className={`demo-form ${className}`} onSubmit={submit} data-reveal={reveal ? '' : undefined} style={style}>
      {FIELDS.map(([label, autoComplete, wide]) => (
        <label className={wide ? 'field field--wide' : 'field'} key={label}>
          <span>{label}</span>
          <input name={label} autoComplete={autoComplete} type={label === 'Email' ? 'email' : label === 'Phone number' ? 'tel' : 'text'} />
        </label>
      ))}
      <div className="demo-submit">
        {sent ? (
          <p className="demo-done" role="status">
            Thanks. This is a prototype, so nothing was sent.
          </p>
        ) : (
          <button className="btn btn--moss" type="submit">
            Schedule a demo
          </button>
        )}
      </div>
    </form>
  )
}

/* ---------- closing band ---------- */

/** Dark closing band with the butter pin on the right (About, In action, Careers). */
/* The closing band: three soft rings around the pin's plate, under the grain. The same recipe as
   the dark pizza banner on Home (soft rings + grain), nothing else. */
const PLATE_X = 1165 // centre of the pin's plate, in the 1440 frame
const SOFT_RINGS: [outerRadius: number, border: number][] = [
  [300, 50],
  [410, 50],
  [530, 64],
]

function ClosingArt({ pinTop }: { pinTop: number }) {
  const plateY = pinTop + 97.4 // the plate sits 97.4 px below the top of the 250 px pin
  return (
    <div className="closing-art" aria-hidden="true">
      {SOFT_RINGS.map(([r, border], i) => (
        <div
          className={`soft-ring closing-ring closing-ring--${i}`}
          key={r}
          style={{ left: PLATE_X - r, top: plateY - r, width: r * 2, height: r * 2, borderWidth: border, ...step(i) }}
          data-reveal="pop"
        />
      ))}
    </div>
  )
}

export function Closing({
  tone,
  title,
  text,
  action,
  pinTop = 86,
}: {
  tone: 'moss' | 'bottle'
  title: ReactNode
  text: string
  action: ReactNode
  pinTop?: number
}) {
  return (
    <section className={`band band--${tone} closing closing--${tone}`}>
      <ClosingArt pinTop={pinTop} />
      <Grain />
      <div className="wrap">
        <div className="closing-pin" style={{ top: pinTop }} data-reveal="pop" aria-hidden="true">
          <Pin size={250} color="var(--butter)" ground={`var(--${tone})`} dot="var(--butter)" />
        </div>
        <div className="closing-copy">
          <h2 className="display display--64 on-dark" data-reveal>
            {title}
          </h2>
          <p data-reveal style={step(1)}>
            {text}
          </p>
          <div data-reveal style={step(2)}>
            {action}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Small rounded tag, e.g. "40+ locations". */
export function Badge({ children, tone = 'mint' }: { children: ReactNode; tone?: 'mint' | 'oat' }) {
  return <span className={`badge badge--${tone}`}>{children}</span>
}
