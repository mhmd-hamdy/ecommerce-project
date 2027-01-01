import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'
import { saveOrder } from '../lib/orders'

export default function Checkout() {
  const { items, itemCount, subtotal, shipping, total, clear } = useCart()
  const navigate = useNavigate()
  const [placing, setPlacing] = useState(false)

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h1>Nothing to check out</h1>
          <p>Your cart is empty, so there is no order to place.</p>
          <Link to="/products" className="button">
            Browse products
          </Link>
        </div>
      </section>
    )
  }

  function placeOrder() {
    setPlacing(true)
    const order = saveOrder(items, { itemCount, subtotal, shipping, total })
    clear()
    navigate(`/order/${order.id}`, { replace: true })
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="eyebrow">Checkout</p>
            <h1>Order summary</h1>
          </div>
          <Link to="/cart" className="link-arrow">
            Back to cart
          </Link>
        </div>

        <div className="cart-layout">
          <div className="panel">
            <table className="order-table">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Price</th>
                  <th scope="col">Line total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{item.quantity}</td>
                    <td>{formatPrice(item.price)}</td>
                    <td>{formatPrice(item.price * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="summary">
            <h2>Total</h2>
            <dl>
              <div>
                <dt>Items</dt>
                <dd>{itemCount}</dd>
              </div>
              <div>
                <dt>Subtotal</dt>
                <dd data-testid="checkout-subtotal">{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
              </div>
              <div className="summary__total">
                <dt>Total</dt>
                <dd data-testid="checkout-total">{formatPrice(total)}</dd>
              </div>
            </dl>
            <button
              type="button"
              className="button button--block"
              onClick={placeOrder}
              disabled={placing}
            >
              {placing ? 'Placing order…' : 'Place order'}
            </button>
            <p className="summary__note summary__note--block">
              This writes an order record in your browser and confirms it on the next screen. No
              payment is taken.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
