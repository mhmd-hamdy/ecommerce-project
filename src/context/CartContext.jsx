import { createContext, useContext, useEffect, useMemo, useState } from 'react'

import { addToCart, orderTotals, removeFromCart, setQuantity } from '../lib/cart'

const STORAGE_KEY = 'mhmd-store-cart'
const CartContext = createContext(null)

function readStoredCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id !== 'undefined' &&
        typeof item.price === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0,
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage failures; the cart still works for this session.
    }
  }, [items])

  const value = useMemo(
    () => ({
      items,
      ...orderTotals(items),
      add: (product, quantity = 1) => setItems((current) => addToCart(current, product, quantity)),
      updateQuantity: (id, quantity) => setItems((current) => setQuantity(current, id, quantity)),
      remove: (id) => setItems((current) => removeFromCart(current, id)),
      clear: () => setItems([]),
    }),
    [items],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside <CartProvider>')
  return context
}
