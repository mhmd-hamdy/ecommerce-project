import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <h1>404</h1>
        <p>That page does not exist. The catalogue is probably what you want.</p>
        <Link to="/products" className="button">
          Browse products
        </Link>
      </div>
    </section>
  )
}
