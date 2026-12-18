/** Site-wide settings. Everything that more than one page needs to agree on lives here. */
export const SITE = {
  name: 'Onosys',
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

/** The legal pages, linked from the footer. Their text is in src/data/legal/, copied from the live onosys.com. */
export const LEGAL_PAGES = [
  { path: '/privacy-policy', label: 'Privacy Policy' },
  { path: '/terms-and-conditions-of-use', label: 'Terms and Conditions' },
]

/** Homepage takes. A is the real homepage; B and C are design previews kept out of search. */
export const HOME_VARIANTS = [
  { id: 'a', name: 'Product first', path: '/' },
  { id: 'b', name: 'Bento', path: '/preview/home-b' },
  { id: 'c', name: 'Editorial', path: '/preview/home-c' },
] as const

export type HomeVariant = (typeof HOME_VARIANTS)[number]['id']

export const HOME_PATHS: string[] = HOME_VARIANTS.map((variant) => variant.path)
