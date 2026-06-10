import { useContext } from 'react'
import { motion } from 'framer-motion'
import { Heart, Eye, ShoppingBag } from 'lucide-react'
import { CartContext, PageContext } from '../App'
import { products } from '../data/products'

function ProductCard({ product, index }) {
  const { addToCart, likedProducts, toggleLike } = useContext(CartContext)
  const { openProductDetail } = useContext(PageContext)
  const isLiked = likedProducts.has(product.id)

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="product-image-wrap" onClick={() => openProductDetail(product)} style={{ cursor: 'pointer' }}>
        <img src={product.image} alt={product.name} loading="lazy" />
        
        {product.badge && (
          <span className={`product-badge ${product.badge}`}>
            {product.badge === 'sale' ? 'Sale' : product.badge === 'new' ? 'New' : 'Limited'}
          </span>
        )}

        <div className="product-quick-actions">
          <motion.button
            className={`quick-action-btn ${isLiked ? 'liked' : ''}`}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => { e.stopPropagation(); toggleLike(product.id) }}
          >
            <Heart size={16} fill={isLiked ? '#ef4444' : 'none'} />
          </motion.button>
          <motion.button
            className="quick-action-btn"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => { e.stopPropagation(); openProductDetail(product) }}
          >
            <Eye size={16} />
          </motion.button>
        </div>

        <div className="product-add-cart">
          <motion.button
            className="add-cart-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => { e.stopPropagation(); addToCart(product) }}
          >
            <ShoppingBag size={14} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
            Add to Bag
          </motion.button>
        </div>
      </div>

      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-price-row">
          <span className="product-price">${product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="product-original-price">${product.originalPrice.toLocaleString()}</span>
          )}
        </div>
        <div className="product-colors">
          {product.colors.map((color, i) => (
            <div
              key={i}
              className={`color-dot ${i === 0 ? 'active' : ''}`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function FeaturedProducts() {
  const featured = products.slice(0, 4)

  return (
    <section className="featured-section" id="featured-section">
      <div className="container">
        <motion.div
          className="featured-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">Curated for You</div>
          <h2 className="section-title">
            Featured <span className="italic gold-text">Pieces</span>
          </h2>
          <p className="section-subtitle">
            Hand-selected by our style directors, these pieces define the season's most coveted looks.
          </p>
        </motion.div>

        <div className="products-grid">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export { ProductCard }
export default FeaturedProducts
