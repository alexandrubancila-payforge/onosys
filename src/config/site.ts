import type { IconName } from '../lib/icons'

/** Site-wide settings. Everything that more than one page needs to agree on lives here. */
export const SITE = {
  name: 'Onosys',
  /** The company's name as the legal pages give it, for the copyright line. */
  legalName: 'Onosys, Inc.',
  url: 'https://www.onosys.com',
  /**
   * Launch switch. While false, every page carries `noindex` so this build never competes with the
   * live onosys.com in search. Set it to true when this site replaces the live one.
   */
  indexable: false,
  description:
    'Online ordering, marketplace management and a call center for restaurant brands with 10 to 1,500 locations.',
  locale: 'en_US',
  themeColor: '#1f6b4f',
}

export const CONTACT = {
  phoneLabel: '888.ONOSYS.NOW',
  phoneNumber: '888.666.7976',
  phoneHref: 'tel:8886667976',
  supportEmail: 'support@onosys.com',
  jobsEmail: 'jobs@onosys.com',
}

/** A page in one of the header menus, with the icon drawn beside its name. */
export interface MenuPage {
  path: string
  label: string
  icon: IconName
}

/** The pages under "Company" in the header, in menu order. */
export const COMPANY_PAGES = [
  { path: '/about-us', label: 'About us', icon: 'building' },
  { path: '/careers', label: 'Careers', icon: 'briefcase' },
  { path: '/contact-us', label: 'Contact us', icon: 'mail' },
] satisfies MenuPage[]

/**
 * The pages under "Resources" in the header, in menu order, with the live onosys.com's URLs: its blog has always
 * been at /faq. Onosys in action moved here from Company (Daniel, 2026-12-22).
 */
export const RESOURCE_PAGES = [
  { path: '/faq', label: 'Blog', icon: 'article' },
  { path: '/news', label: 'News', icon: 'megaphone' },
  { path: '/onosys-in-action', label: 'Onosys in action', icon: 'trend' },
] satisfies MenuPage[]

/** The Resources pages that share the Blog and News first screen and its switch. */
export const RESOURCE_SWITCH_PATHS = ['/faq', '/news']

/** The pages under "Solutions" in the header, in menu order. The URLs are the live onosys.com's, so links keep working. */
export const SOLUTION_PAGES = [
  { path: '/solutions/ordering', label: 'Online ordering', icon: 'device' },
  { path: '/solutions/marketplace', label: 'Marketplace management', icon: 'store' },
  { path: '/solutions/call-center-technology', label: 'Call center', icon: 'headset' },
  { path: '/solutions/catering-service-management', label: 'Catering', icon: 'cloche' },
  { path: '/solutions/delivery', label: 'Delivery', icon: 'truck' },
  { path: '/solutions/pizza', label: 'Pizza', icon: 'pizza' },
  { path: '/partners', label: 'Partners & integrations', icon: 'plug' },
] satisfies MenuPage[]

/**
 * The comparison pages, at the live onosys.com's addresses. No menu links to them (the live site doesn't either):
 * sales sends them, and search finds them.
 */
export const COMPARE_PAGES = [
  { path: '/onosys-vs-olo', rival: 'Olo' },
  { path: '/landing/onosys-vs-lunchbox', rival: 'Lunchbox' },
]

/**
 * The legal pages, linked from the footer. Their text is in src/data/legal/: Privacy and Terms copied from the
 * live onosys.com, the Cookie Policy written for this site.
 */
export const LEGAL_PAGES = [
  { path: '/privacy-policy', label: 'Privacy Policy' },
  { path: '/terms-and-conditions-of-use', label: 'Terms and Conditions' },
  { path: '/cookie-policy', label: 'Cookie Policy' },
]

/**
 * The analytics the live onosys.com runs, by their IDs. They load only after a visitor chooses Accept in the
 * cookie banner, and only on the launched site (`SITE.indexable`): never before launch and never on the dev
 * copy, so preview visits don't reach Onosys's own reports. The Cookie Policy lists the cookies they set.
 */
export const TRACKING = {
  googleTagManager: 'GTM-P7WDQZ5',
  hubspot: '8666871',
}

/**
 * Site versions, each named for its homepage. D is the real homepage, at `/`, and the default look of every page
 * (Daniel, 2026-12-19); A, B and C are design previews kept out of search. A version is a homepage and a look for
 * every other page: `classic` is the coloured bands of the Figma pages, `seamless` (D) is one paper ground with
 * the dark sections as rounded islands (styles/seamless.css).
 * `inSwitcher` says whether the switcher offers it: only D is (C hidden 2026-12-18, A and B 2026-12-22, by Daniel),
 * so the switcher shows nowhere but on the previews, whose pages still open by URL. Set it back to true to compare.
 * `hasHomeSections`: its homepage has A's sections (#solutions, #features, #news), so links to
 * them can land there instead of on A.
 */
export const HOME_VARIANTS = [
  { id: 'a', name: 'Product first', path: '/preview/home-a', look: 'classic', inSwitcher: false, hasHomeSections: true },
  { id: 'b', name: 'Bento', path: '/preview/home-b', look: 'classic', inSwitcher: false, hasHomeSections: false },
  { id: 'c', name: 'Editorial', path: '/preview/home-c', look: 'classic', inSwitcher: false, hasHomeSections: false },
  { id: 'd', name: 'Seamless', path: '/', look: 'seamless', inSwitcher: true, hasHomeSections: true },
] as const

export type HomeVariant = (typeof HOME_VARIANTS)[number]['id']

/** The version a visitor gets until they pick another in the switcher: its homepage is at `/`. */
export const DEFAULT_VERSION: HomeVariant = 'd'

/** Where the browser keeps the version picked in the switcher (local storage, never a cookie). */
export const VERSION_STORAGE_KEY = 'onosys-version'

/** Whether the page at `path` is one of the homepages. */
export function isHomePath(path: string): boolean {
  return HOME_VARIANTS.some((variant) => variant.path === path)
}

/**
 * Where "Schedule a demo" goes from the page at `path`, in the header and the footer: the form at the end of the
 * page on the homepages, the Solutions pages and the comparison pages, Contact us elsewhere.
 */
export function demoHref(path: string): string {
  const endsInDemo = isHomePath(path) || [...SOLUTION_PAGES, ...COMPARE_PAGES].some((page) => page.path === path)
  return endsInDemo ? `${path}#demo` : '/contact-us'
}
