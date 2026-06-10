import { useContext } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { PageContext } from '../App'
import { products } from '../data/products'

function Hero() {
  const { openProductDetail } = useContext(PageContext)

  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 6,
    duration: 4 + Math.random() * 4,
    size: 2 + Math.random() * 3
  }))

  return (
    <section className="hero" id="hero-section">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&h=1080&fit=crop&q=80"
          alt="Luxury fashion editorial"
          loading="eager"
        />
      </div>
      <div className="hero-overlay" />
      
      <div className="hero-particles">
        {particles.map(p => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`
            }}
          />
        ))}
      </div>

      <div className="container hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="dot" />
          Summer 2026 Collection
        </motion.div>

        <h1 className="hero-title">
          <motion.span
            className="line"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Redefine Your
          </motion.span>
          <motion.span
            className="line italic gold-text"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Elegance
          </motion.span>
        </h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Discover curated collections from the world's most coveted designers. 
          Where timeless sophistication meets contemporary vision.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <button
            className="btn-primary"
            onClick={() => document.getElementById('featured-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Collection
            <ArrowRight size={16} />
          </button>
          <button className="btn-outline" onClick={() => openProductDetail(products[0])}>
            <Play size={14} />
            View Lookbook
          </button>
        </motion.div>
      </div>

      <motion.div
        className="hero-scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span>Scroll</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  )
}

export default Hero
