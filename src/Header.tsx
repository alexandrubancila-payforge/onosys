import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { menu } from './content'

const ALL = 'phone'

export function Header() {
  const [open, setOpen] = useState<string | null>(null)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const press = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(null) }
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      ref.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus()
      setOpen(null)
    }
    document.addEventListener('pointerdown', press)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('pointerdown', press); document.removeEventListener('keydown', key) }
  }, [open])

  const toggle = (name: string) => setOpen((now) => (now === name ? null : name))
  const link = 'block rounded-lg px-3 py-2 hover:bg-soft'

  return (
    <header ref={ref} className="relative z-10 flex items-center justify-between py-4 lg:py-6">
      <a href="https://www.onosys.com" aria-label="Onosys home" className="rounded-md">
        <img src="/onosys.svg" alt="" width={156} height={40} className="h-8 w-auto lg:h-10" />
      </a>

      <nav aria-label="Main" className="hidden gap-10 lg:flex">
        {menu.map((group) => (
          <div key={group.name} className="relative">
            <button type="button" aria-expanded={open === group.name} aria-controls={`menu-${group.name}`}
              onClick={() => toggle(group.name)} className="flex items-center gap-1 rounded-md font-medium">
              {group.name}
              <ChevronDown size={16} aria-hidden />
            </button>
            <ul id={`menu-${group.name}`} data-open={open === group.name}
              className="menu absolute right-0 top-full mt-3 w-60 rounded-2xl border border-line bg-white p-2 shadow-float">
              {group.links.map(([text, url]) => <li key={text}><a href={url} className={link}>{text}</a></li>)}
            </ul>
          </div>
        ))}
      </nav>

      <button type="button" aria-label={open === ALL ? 'Close menu' : 'Open menu'} aria-expanded={open === ALL} aria-controls="menu-phone"
        onClick={() => toggle(ALL)} className="-mr-2.5 grid size-11 place-items-center rounded-lg lg:hidden">
        {open === ALL ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <nav id="menu-phone" aria-label="Main" data-open={open === ALL}
        className="menu absolute inset-x-0 top-full grid max-h-[calc(100dvh-5.5rem)] gap-5 overflow-y-auto rounded-2xl border border-line bg-white p-3 shadow-float sm:grid-cols-3 lg:hidden">
        {menu.map((group) => (
          <div key={group.name}>
            <p className="px-3 text-sub">{group.name}</p>
            <ul>{group.links.map(([text, url]) => <li key={text}><a href={url} className={`${link} py-2.5 font-medium`}>{text}</a></li>)}</ul>
          </div>
        ))}
      </nav>
    </header>
  )
}
