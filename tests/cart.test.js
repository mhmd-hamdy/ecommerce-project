import test from 'node:test'
import assert from 'node:assert/strict'

import {
  FLAT_SHIPPING,
  FREE_SHIPPING_OVER,
  addToCart,
  lineTotal,
  orderTotals,
  removeFromCart,
  setQuantity,
} from '../src/lib/cart.js'

const product = (id, price, stock = 10) => ({ id, title: `Item ${id}`, price, stock })

test('line total is price times quantity', () => {
  assert.equal(lineTotal({ price: 9.99, quantity: 3 }), 29.97)
  assert.equal(lineTotal({ price: 0.1, quantity: 3 }), 0.3)
})

test('subtotal, shipping and total add up', () => {
  const items = [
    { ...product(1, 9.99), quantity: 2 },
    { ...product(2, 19.99), quantity: 1 },
  ]
  const totals = orderTotals(items)
  assert.equal(totals.subtotal, 39.97)
  assert.equal(totals.shipping, FLAT_SHIPPING)
  assert.equal(totals.total, 44.97)
  assert.equal(totals.itemCount, 3)
})

test('shipping is free once the subtotal clears the threshold', () => {
  const items = [{ ...product(3, FREE_SHIPPING_OVER + 1), quantity: 1 }]
  const totals = orderTotals(items)
  assert.equal(totals.shipping, 0)
  assert.equal(totals.total, totals.subtotal)
})

test('an empty cart costs nothing', () => {
  assert.deepEqual(orderTotals([]), {
    itemCount: 0,
    subtotal: 0,
    shipping: 0,
    total: 0,
  })
})

test('adding the same product bumps the quantity instead of duplicating it', () => {
  const once = addToCart([], product(1, 5))
  const twice = addToCart(once, product(1, 5))
  assert.equal(twice.length, 1)
  assert.equal(twice[0].quantity, 2)
})

test('quantity never goes above stock', () => {
  const items = addToCart([], product(1, 5, 2), 5)
  assert.equal(items[0].quantity, 2)
  const bumped = setQuantity(items, 1, 9)
  assert.equal(bumped[0].quantity, 2)
})

test('setting a quantity to zero removes the line', () => {
  const items = addToCart([], product(1, 5))
  assert.equal(setQuantity(items, 1, 0).length, 0)
  assert.equal(removeFromCart(items, 1).length, 0)
})
