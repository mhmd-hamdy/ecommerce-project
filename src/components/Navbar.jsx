import { NavLink } from 'react-router-dom'

import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { itemCount } = useCart()

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="brand">
          <span className="brand__mark" aria-hidden="true">
            M
          </span>
          <span className="brand__name">MHMD Store</span>
        </NavLink>

        <nav className="site-nav" aria-label="Main">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart" className="site-nav__cart">
            Cart
            <span className="badge" aria-label={`${itemCount} items in cart`}>
              {itemCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
