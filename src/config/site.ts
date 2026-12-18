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

/** The pages under "Company" in the header, in menu order. */
export const COMPANY_PAGES = [
  { path: '/about-us', label: 'About us' },
  { path: '/onosys-in-action', label: 'Onosys in action' },
  { path: '/careers', label: 'Careers' },
  { path: '/contact-us', label: 'Contact us' },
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
 * Homepage takes. A is the real homepage; B, C and D are design previews kept out of search. `inSwitcher` says
 * whether the switcher offers it: C is hidden there (Daniel, 2026-12-18) but its page still opens by URL.
 */
export const HOME_VARIANTS = [
  { id: 'a', name: 'Product first', path: '/', inSwitcher: true },
  { id: 'b', name: 'Bento', path: '/preview/home-b', inSwitcher: true },
  { id: 'c', name: 'Editorial', path: '/preview/home-c', inSwitcher: false },
  { id: 'd', name: 'Seamless', path: '/preview/home-d', inSwitcher: true },
] as const

export type HomeVariant = (typeof HOME_VARIANTS)[number]['id']

export const HOME_PATHS: string[] = HOME_VARIANTS.map((variant) => variant.path)
