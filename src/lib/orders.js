// Orders live in localStorage only. There is no backend and no payment step:
// placing an order writes a record locally so the confirmation page can show it.

const ORDERS_KEY = 'mhmd-store-orders'

function readAll() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function newOrderId() {
  const stamp = Date.now().toString(36).toUpperCase()
  const salt = Math.random().toString(36).slice(2, 5).toUpperCase()
  return `MHMD-${stamp}-${salt}`
}

/** Write an order and return it. */
export function saveOrder(items, totals) {
  const order = {
    id: newOrderId(),
    placedAt: new Date().toISOString(),
    items: items.map((item) => ({
      id: item.id,
      title: item.title,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    })),
    itemCount: totals.itemCount,
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    total: totals.total,
  }
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...readAll()].slice(0, 20)))
  } catch {
    // Storage can be full or blocked; the confirmation page still works for this order.
  }
  return order
}

/** Look up a stored order by id. */
export function getOrder(id) {
  return readAll().find((order) => order.id === id) ?? null
}
