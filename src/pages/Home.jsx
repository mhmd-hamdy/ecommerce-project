import { Link } from 'react-router-dom'

import ProductCard from '../components/ProductCard'
import products from '../data/products.json'

const featured = products.slice(0, 3)

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <p className="eyebrow">React · React Router · Vite</p>
          <h1>A small storefront, built end to end.</h1>
          <p className="hero__lead">
            Thirty products loaded from a JSON file, a cart that keeps its quantities between
            visits, and a checkout that writes a real order record. No backend and no payment
            provider: everything you can click here runs in the browser.
          </p>
          <div className="hero__actions">
            <Link to="/products" className="button">
              Browse products
            </Link>
            <Link to="/cart" className="button button--ghost">
              View cart
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Featured</h2>
            <Link to="/products" className="link-arrow">
              All 30 products
            </Link>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <div className="section__head">
            <h2>What is actually wired up</h2>
          </div>
          <div className="facts">
            <div className="fact">
              <h3>Routing</h3>
              <p>
                Client-side routes for the catalogue, cart, checkout and order confirmation. A
                direct link to any of them loads the page instead of 404ing.
              </p>
            </div>
            <div className="fact">
              <h3>Cart state</h3>
              <p>
                A React context holds the cart. Totals are computed from price times quantity in
                whole cents, and the cart is saved to localStorage so it survives a reload.
              </p>
            </div>
            <div className="fact">
              <h3>Checkout</h3>
              <p>
                Placing an order builds an order record with an id, saves it locally and routes to
                a confirmation page that lists every line. No payment is taken.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
