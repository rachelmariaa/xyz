import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { categories } from '../data/products'

function Categories() {
  return (
    <section className="categories-section" id="collections">
      <div className="container">
        <div className="categories-header">
          <div>
            <div className="section-label">Browse</div>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Explore our meticulously curated categories, each offering a unique journey through the world of luxury fashion.
            </p>
          </div>
          <button className="btn-outline" style={{ flexShrink: 0 }}>
            View All
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="categories-grid">
          {categories.map((cat, index) => (
            <motion.div
              className="category-card"
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <img
                className="card-image"
                src={cat.image}
                alt={cat.name}
                loading="lazy"
              />
              <div className="card-overlay" />
              <div className="card-content">
                <div className="card-count">{cat.count} Items</div>
                <h3 className="card-title">{cat.name}</h3>
                <a className="card-link" href="#">
                  Explore Now
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
