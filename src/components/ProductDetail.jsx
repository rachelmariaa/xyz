import { useState, useContext } from 'react'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, ArrowLeft, Star, Truck, Shield, RotateCcw } from 'lucide-react'
import { CartContext, PageContext } from '../App'

function ProductDetail({ product }) {
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const { addToCart, likedProducts, toggleLike } = useContext(CartContext)
  const { goHome } = useContext(PageContext)

  if (!product) return null

  const isLiked = likedProducts.has(product.id)

  return (
    <section className="product-detail" id="product-detail">
      <div className="container">
        <motion.button
          className="btn-outline"
          onClick={goHome}
          style={{ marginBottom: 'var(--space-2xl)', padding: '0.6rem 1.5rem' }}
          whileHover={{ x: -4 }}
        >
          <ArrowLeft size={16} />
          Back to Shop
        </motion.button>

        <div className="product-detail-grid">
          <motion.div
            className="product-gallery"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="gallery-thumbs">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className={`gallery-thumb ${selectedImage === i ? 'active' : ''}`}
                  onClick={() => setSelectedImage(i)}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </div>
              ))}
            </div>
            <motion.div
              className="gallery-main"
              key={selectedImage}
              initial={{ opacity: 0.8, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <img src={product.images[selectedImage]} alt={product.name} />
            </motion.div>
          </motion.div>

          <motion.div
            className="product-detail-info"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="product-brand">{product.brand}</div>
            <h1 className="product-name" style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>
              {product.name}
            </h1>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-md)' }}>
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={16} fill={i <= 4 ? 'var(--color-gold)' : 'none'} color="var(--color-gold)" />
              ))}
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>(128 reviews)</span>
            </div>

            <div className="product-price-row" style={{ marginBottom: 'var(--space-2xl)' }}>
              <span className="product-price" style={{ fontSize: '1.8rem' }}>
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="product-original-price" style={{ fontSize: '1.1rem' }}>
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.originalPrice && (
                <span style={{
                  padding: '2px 10px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(239, 68, 68, 0.15)',
                  color: '#ef4444',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}>
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            <p style={{
              color: 'var(--color-text-secondary)',
              lineHeight: 1.8,
              marginBottom: 'var(--space-2xl)',
              fontSize: '0.95rem'
            }}>
              {product.description}
            </p>

            {/* Color Selection */}
            <div style={{ marginBottom: 'var(--space-2xl)' }}>
              <h4 style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-md)'
              }}>
                Color
              </h4>
              <div className="product-colors">
                {product.colors.map((color, i) => (
                  <div
                    key={i}
                    className={`color-dot ${selectedColor === i ? 'active' : ''}`}
                    style={{ backgroundColor: color, width: '24px', height: '24px' }}
                    onClick={() => setSelectedColor(i)}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="product-sizes">
              <h4>Size</h4>
              <div className="sizes-grid">
                {product.sizes.map(size => (
                  <motion.button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ width: size === 'One Size' ? 'auto' : '48px', padding: size === 'One Size' ? '0 16px' : undefined }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="detail-actions">
              <motion.button
                className="btn-primary"
                onClick={() => addToCart(product)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ flex: 1, justifyContent: 'center', padding: '1rem 2rem' }}
              >
                <ShoppingBag size={18} />
                Add to Bag
              </motion.button>
              <motion.button
                className="wishlist-btn"
                onClick={() => toggleLike(product.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ color: isLiked ? '#ef4444' : undefined }}
              >
                <Heart size={20} fill={isLiked ? '#ef4444' : 'none'} />
              </motion.button>
            </div>

            {/* Features */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 'var(--space-md)',
              paddingTop: 'var(--space-xl)',
              borderTop: '1px solid var(--color-border)'
            }}>
              {[
                { icon: Truck, label: 'Free Shipping', desc: 'On orders over $500' },
                { icon: Shield, label: 'Authenticity', desc: '100% guaranteed' },
                { icon: RotateCcw, label: 'Easy Returns', desc: '30-day policy' }
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <Icon size={20} color="var(--color-gold)" style={{ marginBottom: '8px' }} />
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '2px' }}>{label}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{desc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProductDetail
