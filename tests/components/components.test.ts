import { describe, expect, test } from 'vitest'
import chrisAnderle from '../../src/assets/images/team/chris-anderle.jpg'
import bostonPizza from '../../src/assets/images/logos/trusted/boston-pizza.png'
import DemoForm from '../../src/components/forms/DemoForm.astro'
import SiteHeader from '../../src/components/layout/SiteHeader.astro'
import VersionSwitcher from '../../src/components/layout/VersionSwitcher.astro'
import LogoImage from '../../src/components/ui/LogoImage.astro'
import Photo from '../../src/components/ui/Photo.astro'
import { COMPANY_PAGES, RESOURCE_PAGES, SOLUTION_PAGES } from '../../src/config/site'
import { FINE_QUALITY } from '../../src/lib/images'
import { renderComponent } from '../render'

describe('LogoImage', () => {
  test('fits the logo into the box without changing its shape', async () => {
    const img = (await renderComponent(LogoImage, { src: bostonPizza, alt: 'Boston Pizza', maxWidth: 108, maxHeight: 42 })).querySelector('img')!
    const [width, height] = [Number(img.getAttribute('width')), Number(img.getAttribute('height'))]
    expect(width).toBeLessThanOrEqual(108)
    expect(height).toBeLessThanOrEqual(42)
    expect(width === 108 || height === 42).toBe(true)
    expect(width / height).toBeCloseTo(bostonPizza.width / bostonPizza.height, 1)
    expect(img.getAttribute('alt')).toBe('Boston Pizza')
  })

  test('makes a 2x file for sharp screens', async () => {
    const img = (await renderComponent(LogoImage, { src: bostonPizza, alt: '', maxHeight: 42 })).querySelector('img')!
    expect(img.getAttribute('srcset')).toMatch(/ 2x$/)
  })
})

describe('Photo', () => {
  const props = { src: chrisAnderle, alt: 'Portrait of Chris Anderle', widths: [260, 520, 5000], sizes: '260px' }

  test('offers AVIF first, with a WebP <img> for other browsers', async () => {
    const picture = (await renderComponent(Photo, props)).querySelector('picture')!
    const [source, img] = [picture.querySelector('source')!, picture.querySelector('img')!]
    expect(source.getAttribute('type')).toBe('image/avif')
    expect(source.getAttribute('srcset')).toContain('f=avif')
    expect(img.getAttribute('src')).toContain('f=webp')
    expect(img.getAttribute('alt')).toBe('Portrait of Chris Anderle')
    expect(img.getAttribute('sizes')).toBe('260px')
    expect(img.getAttribute('loading')).toBe('lazy')
  })

  test('never makes a file wider than the source', async () => {
    const img = (await renderComponent(Photo, props)).querySelector('img')!
    const widths = img.getAttribute('srcset')!.split(', ').map((candidate) => Number(candidate.split(' ')[1].replace('w', '')))
    expect(widths).toEqual([260, 520, chrisAnderle.width])
  })

  test('passes the quality of each format', async () => {
    const picture = (await renderComponent(Photo, { ...props, quality: FINE_QUALITY })).querySelector('picture')!
    expect(picture.querySelector('source')!.getAttribute('srcset')).toContain(`q=${FINE_QUALITY.avif}`)
    expect(picture.querySelector('img')!.getAttribute('src')).toContain(`q=${FINE_QUALITY.webp}`)
  })

  test('puts the layout class on the <picture> and the image class on the <img>', async () => {
    const picture = (await renderComponent(Photo, { ...props, class: 'leader-photo', pictureClass: 'leader-picture' })).querySelector('picture')!
    expect(picture.classList.contains('leader-picture')).toBe(true)
    expect(picture.querySelector('img')!.classList.contains('leader-photo')).toBe(true)
  })
})

describe('SiteHeader', () => {
  test('marks the page being shown in the company menu', async () => {
    const header = await renderComponent(SiteHeader, {}, '/careers')
    const current = header.querySelectorAll('a[aria-current="page"]').map((link) => link.getAttribute('href'))
    expect(current.length).toBeGreaterThan(0)
    expect(new Set(current)).toEqual(new Set(['/careers']))
  })

  test('links every company, resource and solution page', async () => {
    const header = await renderComponent(SiteHeader, {}, '/about-us')
    const links = header.querySelectorAll('a').map((link) => link.getAttribute('href'))
    for (const page of [...COMPANY_PAGES, ...RESOURCE_PAGES, ...SOLUTION_PAGES]) expect(links).toContain(page.path)
  })

  test('marks the resource page being shown in the Resources menu', async () => {
    const header = await renderComponent(SiteHeader, {}, '/faq')
    const current = header.querySelectorAll('a[aria-current="page"]').map((link) => link.getAttribute('href'))
    expect(new Set(current)).toEqual(new Set(['/faq']))
  })

  test('marks the solution page being shown in the Solutions menu', async () => {
    const header = await renderComponent(SiteHeader, {}, '/solutions/pizza')
    const current = header.querySelectorAll('a[aria-current="page"]').map((link) => link.getAttribute('href'))
    expect(new Set(current)).toEqual(new Set(['/solutions/pizza']))
  })

  test('sends "Schedule a demo" to the form on a homepage, and to Contact us elsewhere', async () => {
    const demoLink = async (path: string) =>
      (await renderComponent(SiteHeader, {}, path)).querySelectorAll('a').find((link) => link.text.trim() === 'Schedule a demo')!.getAttribute('href')
    expect(await demoLink('/')).toBe('/#demo')
    expect(await demoLink('/solutions/delivery')).toBe('/solutions/delivery#demo')
    expect(await demoLink('/preview/home-b')).toBe('/preview/home-b#demo')
    expect(await demoLink('/careers')).toBe('/contact-us')
  })

  test('the phone menu button controls the menu it names', async () => {
    const header = await renderComponent(SiteHeader, {})
    const toggle = header.querySelector('[data-nav-toggle]')!
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(header.querySelector(`#${toggle.getAttribute('aria-controls')}`)).not.toBeNull()
  })
})

describe('VersionSwitcher', () => {
  test('on a homepage, links the other homepages and marks this one', async () => {
    const options = [...(await renderComponent(VersionSwitcher, { current: 'd' })).querySelectorAll('.switcher-option')]
    expect(options.map((option) => option.tagName)).toEqual(['A', 'A', 'A'])
    expect(options.map((option) => option.textContent?.trim())).toEqual(['A', 'B', 'D'])
    expect(options.find((option) => option.getAttribute('aria-current') === 'page')?.getAttribute('data-version')).toBe('d')
  })

  test('shows a hidden version only on its own homepage', async () => {
    const options = [...(await renderComponent(VersionSwitcher, { current: 'c' })).querySelectorAll('.switcher-option')]
    expect(options.map((option) => option.textContent?.trim())).toEqual(['A', 'B', 'C', 'D'])
  })

  test('on any other page, offers buttons that switch the look in place', async () => {
    const options = [...(await renderComponent(VersionSwitcher, {})).querySelectorAll('.switcher-option')]
    expect(options.every((option) => option.tagName === 'BUTTON' && option.getAttribute('aria-pressed') === 'false')).toBe(true)
    expect(options.map((option) => option.getAttribute('aria-label'))).toEqual(['Version A, Product first', 'Version B, Bento', 'Version D, Seamless'])
  })
})

describe('DemoForm', () => {
  test('every field has a label, a name and an autocomplete hint', async () => {
    const inputs = (await renderComponent(DemoForm)).querySelectorAll('input')
    expect(inputs.length).toBeGreaterThan(0)
    for (const input of inputs) {
      expect(input.closest('label')?.text.trim()).toBeTruthy()
      expect(input.getAttribute('name')).toBeTruthy()
      expect(input.getAttribute('autocomplete')).toBeTruthy()
    }
  })

  test('every field shows an example answer as its placeholder', async () => {
    const inputs = (await renderComponent(DemoForm)).querySelectorAll('input')
    for (const input of inputs) expect(input.getAttribute('placeholder')?.trim()).toBeTruthy()
  })

  test('every field is needed, says what is missing, and points to where its message shows', async () => {
    const form = await renderComponent(DemoForm)
    for (const input of form.querySelectorAll('input')) {
      expect(input.hasAttribute('required'), input.getAttribute('name')!).toBe(true)
      expect(input.getAttribute('data-missing')?.trim()).toBeTruthy()
      expect(input.getAttribute('maxlength')).toBeTruthy()
      const message = form.querySelector(`#${input.getAttribute('aria-describedby')}`)
      expect(message?.classList.contains('field-error')).toBe(true)
      expect(message?.text).toBe('')
    }
  })

  test('the ids of the messages start with idPrefix, so two forms on one page never share one', async () => {
    const form = await renderComponent(DemoForm, { idPrefix: 'contact' })
    for (const input of form.querySelectorAll('input')) expect(input.getAttribute('aria-describedby')).toMatch(/^contact-/)
  })

  test('names are unique and the email field is typed as email', async () => {
    const inputs = (await renderComponent(DemoForm)).querySelectorAll('input')
    const names = inputs.map((input) => input.getAttribute('name'))
    expect(new Set(names).size).toBe(names.length)
    expect(inputs.find((input) => input.getAttribute('name') === 'email')!.getAttribute('type')).toBe('email')
  })
})
