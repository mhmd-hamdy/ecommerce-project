import { Link } from 'react-router-dom'

import { useCart } from '../context/CartContext'
import { FLAT_SHIPPING, FREE_SHIPPING_OVER } from '../lib/cart'
import { formatPrice } from '../lib/format'

export default function Cart() {
  const { items, itemCount, subtotal, shipping, total, updateQuantity, remove } = useCart()

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h1>Your cart is empty</h1>
          <p>Pick something from the catalogue and it will show up here.</p>
          <Link to="/products" className="button">
            Browse products
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <h1>
            Cart <span className="muted">({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
          </h1>
          <Link to="/products" className="link-arrow">
            Keep shopping
          </Link>
        </div>

        <div className="cart-layout">
          <ul className="cart-lines">
            {items.map((item) => (
              <li className="cart-line" key={item.id}>
                <img className="cart-line__image" src={`/${item.image}`} alt={item.title} width="96" height="96" />

                <div className="cart-line__details">
                  <h2>{item.title}</h2>
                  <p className="muted">
                    {formatPrice(item.price)} each · {item.stock} in stock
                  </p>
                </div>

                <div className="stepper" aria-label={`Quantity for ${item.title}`}>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span data-testid={`qty-${item.id}`}>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <span className="cart-line__total" data-testid={`line-${item.id}`}>
                  {formatPrice(item.price * item.quantity)}
                </span>

                <button type="button" className="link-button" onClick={() => remove(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <aside className="summary">
            <h2>Summary</h2>
            <dl>
              <div>
                <dt>Subtotal</dt>
                <dd data-testid="subtotal">{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>
                  Shipping
                  <span className="summary__note">
                    {shipping === 0
                      ? `free over ${formatPrice(FREE_SHIPPING_OVER)}`
                      : `flat ${formatPrice(FLAT_SHIPPING)} demo rate`}
                  </span>
                </dt>
                <dd data-testid="shipping">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
              </div>
              <div className="summary__total">
                <dt>Total</dt>
                <dd data-testid="total">{formatPrice(total)}</dd>
              </div>
            </dl>
            <Link to="/checkout" className="button button--block">
              Checkout
            </Link>
            <p className="summary__note summary__note--block">
              Demo checkout. No payment details are collected and no money changes hands.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
