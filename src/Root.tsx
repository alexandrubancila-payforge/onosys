import { type JSX, useEffect, useLayoutEffect } from 'react'
import { Home } from './Home'
import { HomeB } from './HomeB'
import { HomeC } from './HomeC'
import { HomeSwitcher } from './HomeSwitcher'
import { About } from './pages/About'
import { Careers } from './pages/Careers'
import { Contact } from './pages/Contact'
import { InAction } from './pages/InAction'
import { type HomeVariant, useHomeVariant, usePath } from './site'

const HOMES: Record<HomeVariant, () => JSX.Element> = { a: Home, b: HomeB, c: HomeC }

const ROUTES: Record<string, () => JSX.Element> = {
  '/about-us': About,
  '/onosys-in-action': InAction,
  '/careers': Careers,
  '/contact-us': Contact,
}

const DESIGN_WIDTH = 1440

export function Root() {
  const path = usePath()
  const variant = useHomeVariant()
  // Unknown paths show the homepage; there is no 404 page in the prototype.
  const Page = ROUTES[path] ?? HOMES[variant]

  // The design is 1440 wide. Narrower windows show the whole page scaled down; there is no phone layout yet.
  useEffect(() => {
    const fit = () => document.documentElement.style.setProperty('--fit', String(Math.min(1, document.documentElement.clientWidth / DESIGN_WIDTH)))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // A new page starts at the top, or at its #anchor when the link has one.
  useLayoutEffect(() => {
    const target = window.location.hash ? document.querySelector(window.location.hash) : null
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path, variant])

  const onHome = !(path in ROUTES)
  return (
    <>
      <Page key={`${path}:${variant}`} />
      {onHome && <HomeSwitcher />}
    </>
  )
}
