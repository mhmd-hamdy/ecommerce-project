// Cart math. Kept as plain functions so it can be unit tested without React.
//
// Money is handled in whole cents internally so totals never pick up float
// drift (0.1 + 0.2 problems) when quantities get large.

/** Flat shipping rate in dollars. Demo constant, shown in the cart UI. */
export const FLAT_SHIPPING = 5

/** Orders at or above this subtotal ship free. Demo constant. */
export const FREE_SHIPPING_OVER = 50

const toCents = (dollars) => Math.round(Number(dollars) * 100)
const fromCents = (cents) => cents / 100

/** Price x quantity for one cart line, rounded to cents. */
export function lineTotal(item) {
  return fromCents(toCents(item.price) * item.quantity)
}

/** Sum of every line, rounded to cents. */
export function subtotal(items) {
  return fromCents(items.reduce((sum, item) => sum + toCents(item.price) * item.quantity, 0))
}

/** Shipping charge for a given subtotal. */
export function shippingFor(sub) {
  if (sub <= 0) return 0
  return sub >= FREE_SHIPPING_OVER ? 0 : FLAT_SHIPPING
}

/** Everything the cart and checkout screens need. */
export function orderTotals(items) {
  const sub = subtotal(items)
  const shipping = shippingFor(sub)
  return {
    itemCount: items.reduce((n, item) => n + item.quantity, 0),
    subtotal: sub,
    shipping,
    total: fromCents(toCents(sub) + toCents(shipping)),
  }
}

/** Add a product, or bump its quantity, never above its stock. */
export function addToCart(items, product, quantity = 1) {
  const existing = items.find((item) => item.id === product.id)
  if (!existing) {
    return [...items, { ...product, quantity: Math.min(quantity, product.stock) }]
  }
  return items.map((item) =>
    item.id === product.id
      ? { ...item, quantity: Math.min(item.quantity + quantity, item.stock) }
      : item,
  )
}

/** Set an exact quantity. Zero or less removes the line. */
export function setQuantity(items, id, quantity) {
  const next = Math.floor(quantity)
  if (!Number.isFinite(next) || next <= 0) return removeFromCart(items, id)
  return items.map((item) => (item.id === id ? { ...item, quantity: Math.min(next, item.stock) } : item))
}

/** Drop a line entirely. */
export function removeFromCart(items, id) {
  return items.filter((item) => item.id !== id)
}
