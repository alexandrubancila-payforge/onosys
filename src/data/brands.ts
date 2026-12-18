import type { ImageMetadata } from 'astro'
import bostonPizza from '../assets/images/logos/trusted/boston-pizza.png'
import chopStop from '../assets/images/logos/trusted/chop-stop.png'
import dions from '../assets/images/logos/trusted/dions.png'
import giordanos from '../assets/images/logos/trusted/giordanos.png'
import jeffersons from '../assets/images/logos/trusted/jeffersons.png'
import mrHero from '../assets/images/logos/trusted/mr-hero.png'
import pizzaRanch from '../assets/images/logos/trusted/pizza-ranch.png'
import rudys from '../assets/images/logos/trusted/rudys.png'
import beggarsReview from '../assets/images/logos/reviews/beggars-pizza.png'
import chopStopReview from '../assets/images/logos/reviews/chop-stop.png'
import pizzaRanchReview from '../assets/images/logos/reviews/pizza-ranch.png'
import winkingLizardReview from '../assets/images/logos/reviews/winking-lizard-tavern.png'

export type Brand = { name: string; logo: ImageMetadata }

/** Client logos, captured from onosys.com. */
export const BRANDS = {
  bostonPizza: { name: 'Boston Pizza', logo: bostonPizza },
  chopStop: { name: 'Chop Stop', logo: chopStop },
  dions: { name: 'Dion’s', logo: dions },
  giordanos: { name: 'Giordano’s', logo: giordanos },
  jeffersons: { name: 'Jefferson’s', logo: jeffersons },
  mrHero: { name: 'Mr. Hero', logo: mrHero },
  pizzaRanch: { name: 'Pizza Ranch', logo: pizzaRanch },
  rudys: { name: 'Rudy’s', logo: rudys },
} satisfies Record<string, Brand>

/** "Trusted by" row on the homepages, left to right. */
export const TRUSTED_BY: Brand[] = [
  BRANDS.jeffersons,
  BRANDS.mrHero,
  BRANDS.rudys,
  BRANDS.dions,
  BRANDS.giordanos,
  BRANDS.pizzaRanch,
  BRANDS.bostonPizza,
  BRANDS.chopStop,
]

export type Review = { brand: string; logo: ImageMetadata; logoHeight: number; text: string }

/** Client reviews, reworded from onosys.com. `logoHeight` is the logo's height in px on homepages A and C. */
export const REVIEWS: Review[] = [
  {
    brand: 'Pizza Ranch',
    logo: pizzaRanchReview,
    logoHeight: 60,
    text: 'A record share of out-the-door orders came through online ordering on the first weekend.',
  },
  {
    brand: 'Chop Stop',
    logo: chopStopReview,
    logoHeight: 40,
    text: 'Marketplace setup was trouble free. Menu and price changes are quick, and orders reach the POS at every location.',
  },
  {
    brand: 'Winking Lizard Tavern',
    logo: winkingLizardReview,
    logoHeight: 76,
    text: 'More guests order online instead of calling, and the restaurants get fewer calls about orders.',
  },
  {
    brand: 'Beggars Pizza',
    logo: beggarsReview,
    logoHeight: 52,
    text: 'Moving from the old platform went smoothly, thanks to clear communication and personal attention.',
  },
]
