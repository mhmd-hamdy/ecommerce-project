import { formatPrice } from '../lib/format'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { add } = useCart()
  const inStock = product.stock > 0

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img src={`/${product.image}`} alt={product.title} loading="lazy" width="400" height="400" />
      </div>

      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__title" title={product.title}>
          {product.title}
        </h3>

        <dl className="product-card__meta">
          <div>
            <dt>Rating</dt>
            <dd>{product.rating.toFixed(2)}</dd>
          </div>
          <div>
            <dt>Stock</dt>
            <dd>{product.stock}</dd>
          </div>
        </dl>

        <div className="product-card__footer">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <button
            type="button"
            className="button button--small"
            onClick={() => add(product)}
            disabled={!inStock}
          >
            {inStock ? 'Add to cart' : 'Out of stock'}
          </button>
        </div>
      </div>
    </article>
  )
}
