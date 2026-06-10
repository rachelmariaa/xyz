import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function Lookbook() {
  return (
    <section className="lookbook-section" id="lookbook">
      <div className="container">
        <div className="lookbook-grid">
          <motion.div
            className="lookbook-image-wrap"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&fit=crop&q=80"
              alt="Summer 2026 Lookbook editorial"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="lookbook-text"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="section-label">Editorial</div>
            <h2 className="section-title">
              The Art of <br />
              <span className="italic gold-text">Timeless Style</span>
            </h2>
            <p>
              Our Summer 2026 lookbook captures the essence of modern luxury — 
              where every silhouette tells a story and every texture invites touch. 
              Photographed against the golden Mediterranean light, this collection 
              embodies the free-spirited elegance of the contemporary woman.
            </p>

            <div className="lookbook-stats">
              <div className="lookbook-stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Pieces</div>
              </div>
              <div className="lookbook-stat">
                <div className="stat-number">48</div>
                <div className="stat-label">Designers</div>
              </div>
              <div className="lookbook-stat">
                <div className="stat-number">12</div>
                <div className="stat-label">Countries</div>
              </div>
            </div>

            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              View Full Lookbook
              <ArrowRight size={16} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Lookbook
