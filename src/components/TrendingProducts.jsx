import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from './FeaturedProducts'
import { products } from '../data/products'

const tabs = ['All', 'New Arrivals', 'Best Sellers', 'Limited Edition']

function TrendingProducts() {
  const [activeTab, setActiveTab] = useState('All')

  const getFilteredProducts = () => {
    switch (activeTab) {
      case 'New Arrivals':
        return products.filter(p => p.badge === 'new')
      case 'Best Sellers':
        return products.filter(p => p.badge === 'sale' || !p.badge)
      case 'Limited Edition':
        return products.filter(p => p.badge === 'limited')
      default:
        return products.slice(4)
    }
  }

  const filtered = getFilteredProducts()

  return (
    <section className="trending-section" id="new-arrivals">
      <div className="container">
        <div className="trending-header">
          <div>
            <div className="section-label">Discover</div>
            <h2 className="section-title">
              Trending <span className="italic gold-text">Now</span>
            </h2>
          </div>

          <div className="trending-tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`trending-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          className="products-grid"
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>

        <motion.div
          style={{ textAlign: 'center', marginTop: 'var(--space-3xl)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <button className="btn-outline">
            View All Products
            <ArrowRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default TrendingProducts
