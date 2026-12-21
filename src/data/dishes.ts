import pepperoni from '../assets/images/food/pepperoni-pizza.jpg'
import burger from '../assets/images/food/smash-burger.jpg'
import ramen from '../assets/images/food/tonkotsu-ramen.jpg'

/**
 * The sample brand's three dishes as small square thumbnails (`Food`): the photo and its crop, so every card that
 * lists them shows them alike. Spread one into an item: `{ name, price, ...DISHES.burger }`.
 */
export const DISHES = {
  pepperoni: { image: pepperoni, position: '47% 50%', zoom: '122%' },
  burger: { image: burger, position: '42% 62%', zoom: '210%' },
  ramen: { image: ramen, position: '46% 52%', zoom: '118%' },
}
