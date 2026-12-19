const USD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

/** A price as the site writes it: `$1,234.00`. */
export function formatPrice(amount: number): string {
  return USD.format(amount)
}

/** The sum of a list of prices, in whole cents first so it never comes out as 26.490000000000002. */
export function sumPrices(prices: readonly number[]): number {
  return prices.reduce((sum, price) => sum + Math.round(price * 100), 0) / 100
}
