import { Link, useParams } from 'react-router-dom'

import { formatPrice } from '../lib/format'
import { getOrder } from '../lib/orders'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const order = getOrder(orderId)

  if (!order) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h1>Order not found</h1>
          <p>
            No order with the id <code>{orderId}</code> is stored in this browser. Orders are saved
            locally, so this can happen after clearing site data.
          </p>
          <Link to="/products" className="button">
            Back to products
          </Link>
        </div>
      </section>
    )
  }

  const placed = new Date(order.placedAt).toLocaleString('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <section className="section">
      <div className="container">
        <div className="confirmation">
          <p className="eyebrow">Order placed</p>
          <h1>Thanks. Your order is confirmed.</h1>
          <p className="muted">
            Order <strong data-testid="order-id">{order.id}</strong> · {placed}
          </p>
          <p>
            This is a demo storefront, so nothing was charged and nothing ships. The record below
            was written to this browser only.
          </p>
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
                {order.items.map((item) => (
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
            <h2>Paid</h2>
            <dl>
              <div>
                <dt>Items</dt>
                <dd>{order.itemCount}</dd>
              </div>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(order.subtotal)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</dd>
              </div>
              <div className="summary__total">
                <dt>Total</dt>
                <dd data-testid="confirmed-total">{formatPrice(order.total)}</dd>
              </div>
            </dl>
            <Link to="/products" className="button button--block">
              Keep shopping
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}
