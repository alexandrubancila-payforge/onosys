import { SOLUTION_PAGES } from '../config/site'
import type { IconName } from '../lib/icons'

/** Homepage copy shared by the homepage (A) and the previews (B, C). */

/** The four views of the Onosys app the first screen shows, one per slide. */
export type HeroView = 'locations' | 'marketplaces' | 'call-center' | 'catering'

/**
 * First screen: four slides, each a view of the app a restaurant brand runs on (sample brand Fennel & Fire),
 * with a widget beside the window and a card with the result. The views carry their own sample data.
 */
export const HERO_SLIDES: {
  view: HeroView
  /** The sidebar button's name */
  name: string
  icon: IconName
  /** What the view shows, for screen readers (the drawing is one image) */
  alt: string
  card: { title: string; detail: string }
}[] = [
  {
    view: 'locations',
    name: 'All locations',
    icon: 'map',
    alt: 'The Onosys app: 214 orders today across four Fennel & Fire locations, Elm Street busy',
    card: { title: 'New order #487', detail: '$27.50, pickup at Elm Street' },
  },
  {
    view: 'marketplaces',
    name: 'Marketplaces',
    icon: 'plug',
    alt: 'The Onosys app: the smash burger marked sold out and paused on online ordering, DoorDash, Uber Eats and Grubhub at once',
    card: { title: 'Courier at 7:18 PM', detail: 'Uber Eats order, 5th Street' },
  },
  {
    view: 'call-center',
    name: 'Call center',
    icon: 'phone',
    alt: 'The Onosys app: a call center agent reorders a returning guest’s last order, $25.00, and sends it to Downtown',
    card: { title: 'Ready at 7:25 PM', detail: 'Phone order, Downtown' },
  },
  {
    view: 'catering',
    name: 'Catering',
    icon: 'bag',
    alt: 'The Onosys app: three catering orders this week, $1,360.00 in all, the largest an office lunch for 40',
    card: { title: 'Catering for 40', detail: 'Delivery Monday, 11:30 AM' },
  },
]

/** Today's orders by marketplace at the sample brand (MarketCard on B, MarketplacesLaptop on A): 18 + 12 + 7 + 3 = 40. */
export const MARKETPLACES_TODAY: { name: string; orders: number; status: string; paused?: boolean }[] = [
  { name: 'DoorDash', orders: 18, status: 'Menu in sync' },
  { name: 'Uber Eats', orders: 12, status: 'Menu in sync' },
  { name: 'Grubhub', orders: 7, status: '2 items paused', paused: true },
  { name: 'Skip the Dishes', orders: 3, status: 'Menu in sync' },
]

// The homepage's three Solutions cards link to the first three Solutions pages.
const [orderingPage, marketplacePage, callCenterPage] = SOLUTION_PAGES

export const SOLUTIONS = [
  {
    title: 'Online ordering',
    text: 'Your own branded ordering on web and mobile. Not a generic template with your logo on top.',
    link: 'See online ordering',
    path: orderingPage.path,
  },
  {
    title: 'Marketplace management',
    text: 'Menus, orders and reports for DoorDash, Uber Eats, Grubhub and Skip the Dishes, in one place.',
    link: 'See marketplaces',
    path: marketplacePage.path,
  },
  {
    title: 'Call center',
    text: 'A web app for agents. Order history, favorites and saved cards, so a phone order takes a minute.',
    link: 'See the call center',
    path: callCenterPage.path,
  },
]

export const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'plug', title: 'Flexible integration', text: 'Works with the major POS, loyalty, payment, gift card, CRM, delivery and marketplace providers.' },
  { icon: 'swap', title: 'Adaptive ordering', text: 'Web, mobile, app and call center. Guests and teams order the way that suits them.' },
  { icon: 'bag', title: 'Fulfillment', text: 'Pickup, delivery, curbside and drive-through, each with your own rules. Catering too.' },
  { icon: 'gauge', title: 'Demand and capacity', text: 'Lead times and limits that follow the rush, so no location gets overwhelmed.' },
  { icon: 'menu', title: 'Custom menus', text: 'Unlimited nested modifiers, sizes and layouts for your most complex items.' },
  { icon: 'map', title: 'Menus and locations', text: 'Update prices and menus for many locations at once. Schedule LTOs by time and day.' },
]

/**
 * The feature stories on homepage A: one tab and one panel each, with a picture drawn in FeaturesSection.
 * Titles and texts are onosys.com's own (read 2026-12-16), in sentence case; the tabs are shortened.
 */
export const FEATURE_STORIES = [
  { id: 'integrations', icon: 'plug', tab: 'Flexible integration', tone: 'oat', title: 'Flexible integration', text: 'Out-of-the-box and custom integrations that provide flexibility and stability for all major POS, loyalty, payment, gift cards, CRM, delivery, marketplace providers and more.' },
  { id: 'channels', icon: 'phone', tab: 'Adaptive ordering', tone: 'butter', title: 'Adaptive ordering', text: 'For teams and customers on the go or at home, our responsive design for web, mobile, app and call center provides optimal guest experiences.' },
  { id: 'fulfillment', icon: 'bag', tab: 'Fulfillment', tone: 'mint', title: 'Fulfillment', text: 'Pickup, delivery, curbside and drive-through fulfillment features for your takeout and catering ordering channels, each with their own business rules.' },
  { id: 'capacity', icon: 'gauge', tab: 'Demand and capacity', tone: 'moss', title: 'Demand and capacity management', text: 'Complex capacity management rules allow the control of orders to ensure restaurants are not overwhelmed. Flexible and configurable lead times handle rushes and seasonality by location.' },
  { id: 'menus', icon: 'menu', tab: 'Custom menus', tone: 'apricot', title: 'Custom menus', text: 'Increase transactions and ticket sizes and reduce friction with custom menus that work for your brand. Unlimited nested modifiers for all menu items, for the most complex menu item setups and layouts.' },
  { id: 'locations', icon: 'map', tab: 'Menus and locations', tone: 'bottle', title: 'Backend menu and location management', text: 'Quickly update multiple locations with shared pricing and menu configurations. Use a robust coupon engine to create targeted offers, and control item or category availability by time and day, or program LTOs automatically.' },
] as const

export const PEOPLE_POINTS = [
  'We work as part of your team, inside the systems you already use.',
  'Our leaders and developers have built for brands with 10 to 1,500 locations.',
  'A dedicated client success team with years in restaurant technology.',
  'A modern platform, made to grow with your brand.',
]

/** `cover` is the picture on top of the card on homepage A: a photo or one of two drawn covers. */
export const NEWS: { tag: string; date: string; iso: string; title: string; text: string; cover: 'photo' | 'rings' | 'circles' }[] = [
  {
    tag: 'Product',
    date: 'Sep 16, 2026',
    iso: '2026-09-16',
    cover: 'photo',
    title: 'Onosys expands its integration ecosystem',
    text: 'More POS, payment, loyalty, delivery, catering and gift card choices for brands with many locations.',
  },
  {
    tag: 'Company',
    date: 'Apr 20, 2026',
    iso: '2026-04-20',
    cover: 'rings',
    title: 'Chris Anderle promoted to CEO and President',
    text: 'Onosys enters its next stage of growth.',
  },
  {
    tag: 'Company',
    date: 'Feb 17, 2026',
    iso: '2026-02-17',
    cover: 'circles',
    title: 'New board members and a Strategic Advisory Council',
    text: 'Part of a wider relaunch of the business.',
  },
]
