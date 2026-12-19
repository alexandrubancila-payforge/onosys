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
    text: 'We can already see what a smoother ordering experience does for us. This past weekend, a record share of our out-the-door orders came through online ordering, the highest we have ever had.',
  },
  {
    brand: 'Chop Stop',
    logo: chopStopReview,
    logoHeight: 40,
    text: 'Setting up marketplaces with Onosys was trouble free from start to finish. We manage our menus and prices in one place, and every order flows straight into the POS at all of our locations. The Onosys team has been supportive and dedicated the whole way through.',
  },
  {
    brand: 'Winking Lizard Tavern',
    logo: winkingLizardReview,
    logoHeight: 76,
    text: 'The new online ordering platform is making a real difference. More of our guests now order online instead of calling, which makes service run more smoothly for our teams. I also get far fewer calls from our restaurants about problems with online orders.',
  },
  {
    brand: 'Beggars Pizza',
    logo: beggarsReview,
    logoHeight: 52,
    text: 'Leaving one platform and starting on another can be painful. This time it was not. The Onosys team communicated clearly, paid attention to every detail, answered quickly and truly cared about getting it right for us. The move was a pleasure and a refreshing change.',
  },
]
