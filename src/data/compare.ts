/*
 * Content of the two comparison pages, Onosys vs. Olo and Onosys vs. Lunchbox. The claims are Onosys's own, from
 * the live onosys.com pages (read 2026-12-21), lightly edited. docs/03-olo.md checks the Olo ones: two of them are
 * contradicted by Olo's own site, so Onosys should confirm the table before launch.
 */
import type { Feature } from './solutions'

/** One row of a comparison table: the topic, what the other platform does, what Onosys does. */
export type CompareRow = { area: string; rival: string; onosys: string }

/** "Key differentiators" on Onosys vs. Olo. The ids pick the small pictures in `OloVisual`. */
export const OLO_DIFFERENCES: Feature[] = [
  { id: 'brand', title: 'Your brand, your guest experience', text: 'A fully branded, configurable interface that matches your concept. Your colors, your imagery, your guest experience.' },
  { id: 'switch', title: 'Switching made easy', text: 'Proven migration tools move menus, integrations and data with little risk. Most brands go live in 3 to 6 weeks.' },
  { id: 'payments', title: 'No payment lock-ins or hidden fees', text: 'Keep the payment processor of your choice, and your margins. No proprietary lock-in, no added transaction fees.' },
  { id: 'architecture', title: 'Fully modern architecture', text: 'A cloud-native, API-first platform that connects to the systems you already run, with speed and security built in.' },
  { id: 'service', title: 'Service and customization', text: 'Work directly with experienced engineers and account specialists who know your business, not a ticket queue.' },
  { id: 'cost', title: 'All at a fraction of the cost', text: 'Enterprise functionality, modern technology and close service, for significantly less than Olo.' },
]

export const OLO_ROWS: CompareRow[] = [
  { area: 'Ownership and control', rival: 'Now owned by Thoma Bravo; a profit-first focus can put customers second.', onosys: 'Independent. You own your data and your guest experience.' },
  { area: 'Brand experience', rival: 'The same look for everyone; costly third parties are needed to brand it.', onosys: 'A fully branded interface, made for your concept.' },
  { area: 'Architecture', rival: 'Legacy components, slower to adapt, a heavier integration lift.', onosys: 'Modern, multi-channel, API-first and modular.' },
  { area: 'Service and customization', rival: 'Tiered service, longer response times, a single-template solution.', onosys: 'Direct access to the support and success teams, with rapid updates.' },
  { area: 'Pricing', rival: 'Expensive to start, price increases expected after the sale, added transaction fees.', onosys: 'Transparent and flexible, with no hidden fees or payment lock-ins.' },
  { area: 'Implementation', rival: 'Complex, rigid deployment models with costly add-ons.', onosys: 'Proven migration tools and onboarding specialists. Most projects finish in 3 to 6 weeks.' },
  { area: 'Industry expertise', rival: 'A broader tech focus, with less operational insight.', onosys: 'Leaders with deep restaurant experience: quick service, fast casual, pizza and casual dining.' },
]

/** The four promises under "Onosys delivers more", on Onosys vs. Lunchbox. */
export const LUNCHBOX_POINTS = ['Faster for guests', 'Easier to navigate', 'Brand-forward by design', 'Built to raise conversion and order value']

export const LUNCHBOX_ROWS: CompareRow[] = [
  { area: 'Brand experience', rival: 'Ordering that looks nearly the same from brand to brand.', onosys: 'Fully customized, brand-forward ordering that matches your website and what your guests expect.' },
  { area: 'Site performance', rival: 'Slow-loading pages and delays opening modifiers.', onosys: 'Fast, responsive ordering, tuned for conversion.' },
  { area: 'Menu browsing', rival: 'Guests are sent through order setup before they can see the menu or an item.', onosys: 'Guests browse the menu freely and finish setup only when it’s needed.' },
  { area: 'Cart persistence', rival: 'Switching locations clears the whole cart.', onosys: 'The cart keeps every item the new location offers, and asks for edits only when needed.' },
  { area: 'Customization', rival: 'Confusing modifiers and inconsistent editing.', onosys: 'A dedicated customization flow with clear checks and intuitive steps.' },
  { area: 'Favorites and reordering', rival: 'Favorites are hard to reach and work inconsistently.', onosys: 'Named favorites, quick reorders and repeat ordering inside the menu.' },
  { area: 'Upselling', rival: 'Limited merchandising in context.', onosys: 'Upsells on the item, in the cart, and suggested from what’s in the cart.' },
  { area: 'Promotions and discounts', rival: 'Limited promotion management.', onosys: 'Coupons, discounts, delivery promos and daypart offers.' },
  { area: 'Multi-concept support', rival: 'Little room for dual-brand ordering.', onosys: 'Dual concepts and complex multi-brand restaurants.' },
  { area: 'Payments', rival: 'Limited payment options.', onosys: 'Split payments, gift card and credit card together, and enterprise-ready options.' },
]

/** The PDF of the Lunchbox comparison that the live page offers, on Onosys's HubSpot. */
export const LUNCHBOX_PDF = 'https://8666871.fs1.hubspotusercontent-na1.net/hubfs/8666871/competitive/Onosys%20vs.%20Lunchbox.pdf'
