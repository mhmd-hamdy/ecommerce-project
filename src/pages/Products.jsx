import { useMemo, useState } from 'react'

import ProductCard from '../components/ProductCard'
import products from '../data/products.json'

const categories = ['all', ...new Set(products.map((product) => product.category))]

export default function Products() {
  const [category, setCategory] = useState('all')

  const visible = useMemo(
    () => (category === 'all' ? products : products.filter((p) => p.category === category)),
    [category],
  )

  return (
    <section className="section">
      <div className="container">
        <div className="section__head section__head--stack">
          <div>
            <p className="eyebrow">Catalogue</p>
            <h1>{visible.length} products</h1>
          </div>
          <div className="filters" role="group" aria-label="Filter by category">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                className={name === category ? 'chip chip--active' : 'chip'}
                aria-pressed={name === category}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
