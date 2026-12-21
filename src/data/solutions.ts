/*
 * Content of the six Solutions pages (Figma section 273:57260, D look). The sample brand is Fennel & Fire, and
 * every sum on these pages adds up. The 15 to 20% figures are Onosys's own, from the live Catering and Pizza pages.
 */
import doordash from '../assets/images/logos/marketplaces/doordash.jpg'
import grubhub from '../assets/images/logos/marketplaces/grubhub.png'
import skip from '../assets/images/logos/marketplaces/skip-the-dishes.jpg'
import uberEats from '../assets/images/logos/marketplaces/uber-eats.jpg'
import { formatPrice, sumPrices } from '../lib/money'
import type { Brand } from './brands'
import { FEATURE_STORIES, MARKETPLACES_TODAY } from './home'

/**
 * A soft light under the grain of a first screen: a radial gradient in an ellipse, in Figma's 1440 frame. `a0` is
 * its strength at the centre; at 45% out it is 55% of that.
 */
export type Glow = { tone: 'deep' | 'mint' | 'butter' | 'apricot'; x: number; y: number; w: number; h: number; a0: number }

/** Each first screen mixes its own lights, so the six heroes are not the same green (Daniel, 2026-12-19). */
export const HERO_GLOWS: Record<'ordering' | 'marketplace' | 'callCenter' | 'catering' | 'delivery' | 'pizza' | 'partners' | 'olo' | 'lunchbox', Glow[]> = {
  ordering: [
    { tone: 'deep', x: -204, y: 360, w: 980, h: 640, a0: 0.55 },
    { tone: 'mint', x: 636, y: -160, w: 960, h: 800, a0: 0.3 },
    { tone: 'butter', x: 996, y: 380, w: 600, h: 520, a0: 0.14 },
  ],
  marketplace: [
    { tone: 'deep', x: -264, y: -220, w: 980, h: 680, a0: 0.5 },
    { tone: 'butter', x: 616, y: 40, w: 900, h: 680, a0: 0.2 },
    { tone: 'mint', x: 1016, y: -220, w: 640, h: 540, a0: 0.22 },
  ],
  callCenter: [
    { tone: 'deep', x: -224, y: 420, w: 900, h: 600, a0: 0.5 },
    { tone: 'apricot', x: 856, y: -180, w: 760, h: 660, a0: 0.26 },
    { tone: 'mint', x: 556, y: 360, w: 800, h: 620, a0: 0.22 },
  ],
  catering: [
    { tone: 'deep', x: -244, y: -180, w: 900, h: 640, a0: 0.5 },
    { tone: 'apricot', x: 556, y: -200, w: 680, h: 560, a0: 0.18 },
    { tone: 'butter', x: 816, y: 280, w: 800, h: 680, a0: 0.22 },
  ],
  delivery: [
    { tone: 'deep', x: -264, y: 380, w: 940, h: 640, a0: 0.5 },
    { tone: 'mint', x: 576, y: 180, w: 1100, h: 480, a0: 0.26 },
    { tone: 'butter', x: 1056, y: -140, w: 560, h: 440, a0: 0.16 },
  ],
  pizza: [
    { tone: 'deep', x: -224, y: -220, w: 900, h: 660, a0: 0.55 },
    { tone: 'apricot', x: 656, y: 0, w: 820, h: 820, a0: 0.3 },
    { tone: 'butter', x: 856, y: 220, w: 400, h: 400, a0: 0.18 },
  ],
  // Partners and the two comparison pages share the Solutions first screen, each with lights of its own.
  partners: [
    { tone: 'deep', x: -244, y: 340, w: 960, h: 620, a0: 0.5 },
    { tone: 'mint', x: 716, y: -120, w: 880, h: 760, a0: 0.24 },
    { tone: 'apricot', x: 1036, y: 420, w: 520, h: 420, a0: 0.16 },
  ],
  olo: [
    { tone: 'deep', x: -204, y: -200, w: 940, h: 660, a0: 0.55 },
    { tone: 'butter', x: 676, y: 300, w: 880, h: 600, a0: 0.2 },
    { tone: 'mint', x: 1016, y: -160, w: 560, h: 480, a0: 0.2 },
  ],
  lunchbox: [
    { tone: 'deep', x: -224, y: 380, w: 920, h: 620, a0: 0.5 },
    { tone: 'apricot', x: 736, y: -180, w: 820, h: 700, a0: 0.24 },
    { tone: 'butter', x: 936, y: 360, w: 560, h: 480, a0: 0.16 },
  ],
}

export const ORDERING_POINTS = ['Differentiate your brand', 'Maximize profits', 'Grow sales', 'Minimize friction']

/** Shorter texts for the six features on Online ordering. */
const NEED_TEXT: Record<(typeof FEATURE_STORIES)[number]['id'], string> = {
  integrations: 'Out-of-the-box and custom integrations for all major POS, loyalty, payment, gift card, CRM, delivery and marketplace providers.',
  channels: 'Web, mobile, app and call center: guests and teams order the way that suits them, on any screen.',
  fulfillment: 'Pickup, delivery, curbside and drive-through, for takeout and catering, each with its own rules.',
  capacity: 'Capacity rules keep a location from being overwhelmed, and lead times follow rushes and seasons.',
  menus: 'Unlimited nested modifiers for the most complex items, so menus raise ticket sizes instead of adding friction.',
  locations: 'Update many locations at once with shared prices and menus, coupons, and items by time and day.',
}

/**
 * "Everything a location needs" on Online ordering: the homepage's six feature stories (onosys.com's features), one
 * tab each, with shorter texts. Two panels keep the colours drawn for this page (Figma 273:57260) where the homepage
 * moved on: the integrations hub on mint (the homepage's is pistachio), Adaptive ordering on butter (crust there).
 */
const NEED_TONE: Partial<Record<(typeof FEATURE_STORIES)[number]['id'], string>> = { integrations: 'mint', channels: 'butter' }
export const LOCATION_NEEDS = FEATURE_STORIES.map(({ id, icon, tab, tone }) => ({ id, icon, title: tab, text: NEED_TEXT[id], tone: NEED_TONE[id] ?? tone }))

/** The integrations around Onosys in the hub, in Figma's 600 x 570 panel. */
export const HUB_TILES = [
  { label: 'POS', x: 258, y: 38 },
  { label: 'Loyalty', x: 408, y: 122 },
  { label: 'Payments', x: 438, y: 311 },
  { label: 'Gift cards', x: 328, y: 462 },
  { label: 'CRM', x: 168, y: 462 },
  { label: 'Delivery', x: 45, y: 311 },
  { label: 'Marketplaces', x: 66, y: 122 },
]

export type Feature = { id: string; title: string; text: string }

export const MARKETPLACE_FEATURES: Feature[] = [
  { id: 'portal', title: 'One portal, every marketplace', text: 'Connect and manage DoorDash, Uber Eats, Grubhub and Skip the Dishes from one place.' },
  { id: 'menu', title: 'One menu for every channel', text: 'One menu runs online ordering and every marketplace. Change a price once and it changes everywhere.' },
  { id: 'pos', title: 'Straight into the POS', text: 'Orders arrive in your point of sale and print at the line, so there are no tablets to watch.' },
  { id: 'rekey', title: 'No order typed twice', text: 'Better accuracy and time back for your staff, because nobody re-keys a marketplace order.' },
  { id: 'cancel', title: 'An email for every cancel', text: 'The location gets an email as soon as a marketplace cancels an order.' },
  { id: 'report', title: 'Every channel, one report', text: 'Reporting and analytics for first-party and third-party orders, side by side.' },
]

/** The four marketplaces, in the order the pages list them. The live site's logo files, not official brand files. */
export const MARKETPLACES: Brand[] = [
  { name: 'DoorDash', logo: doordash },
  { name: 'Uber Eats', logo: uberEats },
  { name: 'Grubhub', logo: grubhub },
  { name: 'Skip the Dishes', logo: skip },
]

/** Orders today at Elm Street: 64 first-party, then the marketplaces' counts from the homepage's sample. */
export const CHANNEL_ORDERS: { name: string; orders: number; own?: boolean }[] = [
  { name: 'Online ordering', orders: 64, own: true },
  ...MARKETPLACES_TODAY.map(({ name, orders }) => ({ name, orders })),
]

/** The POS ticket on Marketplace: one marketplace order each. */
export const POS_TICKET = [
  { number: '#2291', channel: 'DoorDash', total: 24.5 },
  { number: '#4472', channel: 'Uber Eats', total: 34.25 },
  { number: '#1180', channel: 'Grubhub', total: 13 },
  { number: '#0931', channel: 'Skip', total: 21 },
]
export const POS_TOTAL = sumPrices(POS_TICKET.map((line) => line.total))

export const CALL_CENTER_POINTS = [
  'Quick ordering for staff and agents',
  'The same restaurants and menus as online ordering',
  'Shared guest accounts',
  'Your online ordering integrations, ready to use',
  'Agent, call and sales reports',
]

export const CALL_CENTER_FEATURES: Feature[] = [
  { id: 'guests', title: 'Guest management', text: 'Look up a guest, see past orders and favorites, and reorder in a click.' },
  { id: 'find', title: 'Find a location fast', text: 'Search by zip code, name, phone number or address to find the right location.' },
  { id: 'lead', title: 'Live lead times', text: 'Every location’s lead time, updated as it changes, so agents promise the right time.' },
  { id: 'cti', title: 'CTI ready', text: 'Computer-telephony integration opens the caller’s guest profile as the phone rings.' },
  { id: 'zones', title: 'Delivery zones', text: 'Manage delivery zones, and send an address to a specific location when needed.' },
  { id: 'resume', title: 'Resume an order', text: 'Pick up a guest’s order in progress, right where it was left.' },
]

export const CATERING_POINTS = ['Rules for catering, apart from takeout', 'Your own delivery areas and minimums', 'No 15 to 20% cut to a third party']

export const CATERING_SETTINGS = [
  { label: 'Lead time', value: '24 hours' },
  { label: 'Hours', value: '7:00 AM to 8:00 PM' },
  { label: 'Delivery area', value: '10 miles' },
  { label: 'Minimum order', value: '$150.00' },
  { label: 'Menu', value: 'Catering menu' },
]

/** The office lunch in the catering hero. */
export const CATERING_ORDER = [
  { name: 'Pizza party pack, feeds 20', price: 180 },
  { name: 'Garden salad tray', price: 45 },
  { name: 'Garlic knots, 40', price: 30 },
  { name: 'Iced tea, 2 gallons', price: 25 },
]
export const CATERING_TOTAL = sumPrices(CATERING_ORDER.map((line) => line.price))

export const CATERING_FEATURES: Feature[] = [
  { id: 'accounts', title: 'Shared guest accounts', text: 'Recent orders, favorites, payment methods and contact details are saved for a quick reorder.' },
  { id: 'upsell', title: 'Bigger orders', text: 'Suggested add-ons raise the size of every catering order.' },
  { id: 'capacity', title: 'Capacity you can plan', text: 'Catering capacity per location, so you can say yes even in a busy week.' },
  { id: 'pos', title: 'Lower costs', text: 'Orders go straight into the POS. No re-keying from tablets or printers.' },
  { id: 'delivery', title: 'Delivery options', text: 'Send catering with DoorDash Drive, First Delivery, Nash and more.' },
  { id: 'reports', title: 'Reports that guide you', text: 'See how catering performs and where to improve next.' },
]

export const DELIVERY_POINTS = ['Works with leading delivery providers', 'Lower marketplace fees', 'Cover the delivery fee, or pass it on', 'White-glove catering delivery and setup']

/** The delivery fee in the Delivery page's examples, and the guest's part of it when it is split. */
export const DELIVERY_FEE = 3.99
const GUEST_SHARE = 1.99

/** Who pays the delivery fee: the guest, about half each, or the restaurant. */
export const FEE_OPTIONS = [
  { label: 'The guest pays', value: formatPrice(DELIVERY_FEE) },
  { label: 'Split it', value: `${formatPrice(GUEST_SHARE)} guest, ${formatPrice(sumPrices([DELIVERY_FEE, -GUEST_SHARE]))} you` },
  { label: 'You cover it', value: formatPrice(DELIVERY_FEE) },
]

/** The delivery order: two items and the delivery fee. */
export const DELIVERY_ORDER = [
  { name: 'Pepperoni, 14 in', price: 16 },
  { name: 'Garlic knots', price: 6.5 },
  { name: 'Delivery', price: DELIVERY_FEE },
]
export const DELIVERY_TOTAL = sumPrices(DELIVERY_ORDER.map((line) => line.price))

export const DELIVERY_STEPS: Feature[] = [
  { id: 'order', title: 'The guest orders on your site', text: 'Your menu, your prices and your brand, from the first tap to checkout.' },
  { id: 'driver', title: 'A driver is booked', text: 'Onosys sends the order to your delivery partner as soon as it is placed.' },
  { id: 'delivered', title: 'Delivered, and still your guest', text: 'The receipt, the reorder and the guest’s details stay with you.' },
]

/** The five pizza cards. `tone` is the card's ground. */
export const PIZZA_CARDS = [
  {
    id: 'toppings',
    tone: 'mint',
    title: 'Pizza toppings',
    points: ['Side, half, light and extra toppings', 'Prices by size and crust', 'Tiered, threshold, free and substitute toppings', 'Half-and-half specialty pizzas'],
  },
  {
    id: 'delivery',
    tone: 'butter',
    title: 'Delivery',
    points: ['Zones with their own price, lead time and hours', 'Block the areas you do not deliver to', 'Your own drivers through the POS, or a third party'],
  },
  {
    id: 'coupons',
    tone: 'apricot',
    title: 'Coupons and discounts',
    points: ['A discount engine for any kind of program', 'Promotions by day, time and location', 'Auto applied, shared coupon and one-time use'],
  },
  {
    id: 'callCenter',
    tone: 'mint',
    title: 'Call center',
    points: ['For in-house or third-party call teams', 'Pick up the 15 to 20% of calls that often go unanswered', 'POS, payments, gift cards and loyalty built in'],
  },
  {
    id: 'marketplaces',
    tone: 'butter',
    title: 'Marketplace integrations',
    points: ['DoorDash, Uber Eats, Postmates, Grubhub and more', 'Orders straight into the POS, one menu to manage', 'Prices, stock and availability synced with the POS'],
  },
] as const

/** The pizza builder. A choice that costs nothing extra shows "Included". */
export const PIZZA_BUILD = [
  { label: 'Size: 16 in, thin crust', price: 16 },
  { label: 'Left half: Pepperoni, extra', price: 0 },
  { label: 'Right half: Margherita', price: 1.25 },
  { label: 'Whole pizza: Extra cheese', price: 2.5 },
]
export const PIZZA_TOTAL = sumPrices(PIZZA_BUILD.map((line) => line.price))
