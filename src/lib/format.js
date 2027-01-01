const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

/** $1,234.50 */
export function formatPrice(value) {
  return currency.format(Number(value) || 0)
}
