import type { ImageMetadata } from 'astro'
import squirrelSystems from '../assets/images/logos/partners/squirrel-systems.png'
import positouch from '../assets/images/logos/partners/positouch.png'
import oracleMicrosSimphony from '../assets/images/logos/partners/oracle-micros-simphony.png'
import focusPos from '../assets/images/logos/partners/focus-pos.png'
import par from '../assets/images/logos/partners/par.png'
import toast from '../assets/images/logos/partners/toast.png'
import thrivePos from '../assets/images/logos/partners/thrive-pos.png'
import oracleMicros3700 from '../assets/images/logos/partners/oracle-micros-3700-series.png'
import ncc from '../assets/images/logos/partners/ncc.png'
import xenial from '../assets/images/logos/partners/xenial.png'
import sicom from '../assets/images/logos/partners/sicom.png'
import speedline from '../assets/images/logos/partners/speedline.png'
import xpient from '../assets/images/logos/partners/xpient.png'
import starMicronics from '../assets/images/logos/partners/star-micronics.png'
import meritSolutions from '../assets/images/logos/partners/merit-solutions.png'
import itsacheckmate from '../assets/images/logos/partners/itsacheckmate.png'
import revelSystems from '../assets/images/logos/partners/revel-systems.png'
import resultStack from '../assets/images/logos/partners/result-stack.png'
import qu from '../assets/images/logos/partners/qu.png'
import clusterPos from '../assets/images/logos/partners/cluster-pos.png'
import authorizeNet from '../assets/images/logos/partners/authorize-net.png'
import tsys from '../assets/images/logos/partners/tsys.png'
import heartland from '../assets/images/logos/partners/heartland.png'
import worldpay from '../assets/images/logos/partners/worldpay.png'
import shift4 from '../assets/images/logos/partners/shift4.png'
import firstData from '../assets/images/logos/partners/first-data.png'
import payeezy from '../assets/images/logos/partners/payeezy.png'
import vantiv from '../assets/images/logos/partners/vantiv.png'
import bambora from '../assets/images/logos/partners/bambora.png'
import orbital from '../assets/images/logos/partners/orbital.png'
import elavon from '../assets/images/logos/partners/elavon.png'
import applePay from '../assets/images/logos/partners/apple-pay.png'
import googlePay from '../assets/images/logos/partners/google-pay.png'
import paypal from '../assets/images/logos/partners/paypal.png'
import fishbowl from '../assets/images/logos/partners/fishbowl.png'
import paytronix from '../assets/images/logos/partners/paytronix.png'
import punchh from '../assets/images/logos/partners/punchh.png'
import thanx from '../assets/images/logos/partners/thanx.png'
import incentivio from '../assets/images/logos/partners/incentivio.png'
import doordash from '../assets/images/logos/marketplaces/doordash.jpg'
import uberEats from '../assets/images/logos/marketplaces/uber-eats.jpg'
import grubhub from '../assets/images/logos/marketplaces/grubhub.png'
import skipTheDishes from '../assets/images/logos/marketplaces/skip-the-dishes.jpg'
import doordashDrive from '../assets/images/logos/delivery/doordash-drive.png'
import cartwheel from '../assets/images/logos/partners/cartwheel.png'
import firstDelivery from '../assets/images/logos/partners/first-delivery.png'
import nash from '../assets/images/logos/partners/nash.png'
import uberDirect from '../assets/images/logos/delivery/uber-direct.png'
import valutec from '../assets/images/logos/partners/valutec.png'
import givex from '../assets/images/logos/partners/givex.png'
import cayan from '../assets/images/logos/partners/cayan.png'
import ecardSystems from '../assets/images/logos/partners/ecard-systems.png'
import tattle from '../assets/images/logos/partners/tattle.png'
import kea from '../assets/images/logos/partners/kea.png'
import twilio from '../assets/images/logos/partners/twilio.png'
import sift from '../assets/images/logos/partners/sift.png'
import salesforce from '../assets/images/logos/partners/salesforce.png'
import facebook from '../assets/images/logos/partners/facebook.png'
import azure from '../assets/images/logos/partners/azure.png'
import sevenrooms from '../assets/images/logos/partners/sevenrooms.png'
import bloomIntelligence from '../assets/images/logos/partners/bloom-intelligence.png'

/** A partner on the Partners page. `role` is the caption under the logo (Other partnerships only). `soon`: announced, not live yet. */
export type Partner = { name: string; logo: ImageMetadata; role?: string; soon?: boolean }

export type PartnerGroup = { id: string; title: string; partners: Partner[] }

const p = (name: string, logo: ImageMetadata, extra: Pick<Partner, 'role' | 'soon'> = {}): Partner => ({ name, logo, ...extra })

/** The partner logos of the live onosys.com/partners, by group, in the live page's order. */
export const PARTNER_GROUPS: PartnerGroup[] = [
  {
    id: 'pos',
    title: 'Point of sale',
    partners: [
      p('Squirrel Systems', squirrelSystems),
      p('POSitouch', positouch),
      p('Oracle MICROS Simphony', oracleMicrosSimphony),
      p('Focus POS Systems', focusPos),
      p('PAR', par),
      p('Toast', toast),
      p('Thrive', thrivePos),
      p('Oracle MICROS 3700', oracleMicros3700),
      p('NCC', ncc),
      p('Xenial', xenial),
      p('SICOM', sicom),
      p('SpeedLine', speedline),
      p('Xpient', xpient),
      p('Star Micronics', starMicronics),
      p('Merit Solutions', meritSolutions),
      p('ItsaCheckmate', itsacheckmate),
      p('Revel Systems', revelSystems),
      p('Result Stack', resultStack),
      p('Qu', qu),
      p('Cluster', clusterPos),
    ],
  },
  {
    id: 'payment',
    title: 'Payment',
    partners: [
      p('Authorize.net', authorizeNet),
      p('TSYS', tsys),
      p('Heartland', heartland),
      p('Worldpay', worldpay),
      p('Shift4', shift4),
      p('First Data', firstData),
      p('Payeezy', payeezy),
      p('Vantiv', vantiv),
      p('Toast', toast),
      p('Bambora', bambora),
      p('Orbital', orbital),
      p('Elavon', elavon),
      p('Apple Pay', applePay),
      p('Google Pay', googlePay),
      p('PayPal', paypal),
    ],
  },
  {
    id: 'loyalty',
    title: 'Loyalty',
    partners: [
      p('Fishbowl', fishbowl),
      p('Paytronix', paytronix),
      p('Punchh', punchh),
      p('Thanx', thanx),
      p('Incentivio', incentivio, { soon: true }),
    ],
  },
  {
    id: 'marketplace',
    title: 'Marketplaces',
    partners: [
      p('DoorDash', doordash),
      p('Uber Eats', uberEats),
      p('Grubhub', grubhub),
      p('Skip the Dishes', skipTheDishes),
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery',
    partners: [
      p('DoorDash Drive', doordashDrive),
      p('Cartwheel', cartwheel),
      p('First Delivery', firstDelivery),
      p('Nash', nash),
      p('Uber Direct', uberDirect, { soon: true }),
    ],
  },
  {
    id: 'gift-card',
    title: 'Gift cards',
    partners: [
      p('Worldpay', worldpay),
      p('Paytronix', paytronix),
      p('Valutec', valutec),
      p('Heartland', heartland),
      p('Givex', givex),
      p('Vantiv', vantiv),
      p('Cayan', cayan),
      p('eCard Systems', ecardSystems),
      p('Toast', toast),
    ],
  },
  {
    id: 'other',
    title: 'Other partnerships',
    partners: [
      p('Tattle', tattle, { role: 'Customer Feedback Solution' }),
      p('Kea', kea, { role: 'Call Center Solution' }),
      p('Twilio', twilio, { role: 'Automated Failover Solution' }),
      p('Sift', sift, { role: 'Fraud Protection' }),
      p('Salesforce', salesforce, { role: 'Marketing Cloud Solution' }),
      p('Facebook', facebook, { role: 'Single Sign-On Solution' }),
      p('Paytronix', paytronix, { role: 'Single Sign-On Solution' }),
      p('Microsoft Azure', azure, { role: 'Hosting the Onosys Solution' }),
      p('SevenRooms', sevenrooms, { role: 'Dine-in Order Ahead' }),
      p('Bloom Intelligence', bloomIntelligence, { role: 'Restaurant Marketing' }),
    ],
  },
]


/**
 * The tiles around Onosys on the Partners first screen, one per kind of partner. Each tile shows its partners in
 * turn (PartnersHero); `label` names a partner's role where the tile mixes kinds.
 */
export type HubTile = { kind?: string; partners: (Partner & { label?: string })[] }

export const HUB_TILES: HubTile[] = [
  { kind: 'POS', partners: [p('Toast', toast), p('PAR', par), p('Oracle MICROS Simphony', oracleMicrosSimphony), p('Revel Systems', revelSystems)] },
  { kind: 'Loyalty', partners: [p('Punchh', punchh), p('Thanx', thanx), p('Fishbowl', fishbowl), p('Paytronix', paytronix)] },
  { kind: 'Payment', partners: [p('Worldpay', worldpay), p('Heartland', heartland), p('Shift4', shift4), p('Elavon', elavon)] },
  { kind: 'Delivery', partners: [p('DoorDash Drive', doordashDrive), p('Cartwheel', cartwheel), p('Nash', nash), p('First Delivery', firstDelivery)] },
  { kind: 'Gift cards', partners: [p('Givex', givex), p('Valutec', valutec), p('Cayan', cayan), p('eCard Systems', ecardSystems)] },
  {
    partners: [
      { ...p('Sift', sift), label: 'Fraud protection' },
      { ...p('Twilio', twilio), label: 'Automated failover' },
      { ...p('Salesforce', salesforce), label: 'Marketing cloud' },
      { ...p('SevenRooms', sevenrooms), label: 'Dine-in order ahead' },
    ],
  },
]

/** "How deal registration works" on Partner deal registration: the live page's terms, as three steps. */
export const DEAL_STEPS = [
  { id: 'register', title: 'Register the deal', text: 'Tell us about you and the restaurant brand you’re bringing. A registration counts once Onosys approves it.' },
  { id: 'review', title: 'Onosys reviews it', text: 'Brands already in our sales pipeline, or referred by another partner, can’t be registered again.' },
  { id: 'valid', title: 'Valid for six months', text: 'If the brand isn’t in our sales process within six months, the registration expires and no referral fee is due.' },
]
