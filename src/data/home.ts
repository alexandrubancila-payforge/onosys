import type { IconName } from '../lib/icons'

/** Homepage copy shared by the homepage (A) and the previews (B, C). */

export const SOLUTIONS = [
  {
    title: 'Online ordering',
    text: 'Your own branded ordering on web and mobile. Not a generic template with your logo on top.',
    link: 'See online ordering',
  },
  {
    title: 'Marketplace management',
    text: 'Menus, orders and reports for DoorDash, Uber Eats, Grubhub and Skip the Dishes, in one place.',
    link: 'See marketplaces',
  },
  {
    title: 'Call center',
    text: 'A web app for agents. Order history, favorites and saved cards, so a phone order takes a minute.',
    link: 'See the call center',
  },
]

export const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'plug', title: 'Flexible integration', text: 'Works with the major POS, loyalty, payment, gift card, CRM, delivery and marketplace providers.' },
  { icon: 'swap', title: 'Adaptive ordering', text: 'Web, mobile, app and call center. Guests and teams order the way that suits them.' },
  { icon: 'bag', title: 'Fulfillment', text: 'Pickup, delivery, curbside and drive-through, each with your own rules. Catering too.' },
  { icon: 'gauge', title: 'Demand and capacity', text: 'Lead times and limits that follow the rush, so no kitchen gets buried.' },
  { icon: 'menu', title: 'Custom menus', text: 'Unlimited nested modifiers, sizes and layouts for your most complex items.' },
  { icon: 'map', title: 'Menus and locations', text: 'Update prices and menus for many locations at once. Schedule LTOs by time and day.' },
]

export const PEOPLE_POINTS = [
  'We work as part of your team, inside the systems you already use.',
  'Our leaders and developers have built for brands with 10 to 1,500 locations.',
  'A dedicated client success team with years in restaurant technology.',
  'A modern platform, made to grow with your brand.',
]

export const NEWS = [
  {
    tag: 'Product',
    date: 'Sep 16, 2026',
    iso: '2026-09-16',
    title: 'Onosys expands its integration ecosystem',
    text: 'More POS, payment, loyalty, delivery, catering and gift card choices for brands with many locations.',
  },
  {
    tag: 'Company',
    date: 'Apr 20, 2026',
    iso: '2026-04-20',
    title: 'Chris Anderle promoted to CEO and President',
    text: 'Onosys enters its next stage of growth.',
  },
  {
    tag: 'Company',
    date: 'Feb 17, 2026',
    iso: '2026-02-17',
    title: 'New board members and a Strategic Advisory Council',
    text: 'Part of a wider relaunch of the business.',
  },
]
