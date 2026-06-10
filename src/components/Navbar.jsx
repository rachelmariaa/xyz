import { useState, useEffect, useContext } from 'react'
import { motion } from 'framer-motion'
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react'
import { CartContext, PageContext } from '../App'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { cartCount, setCartOpen } = useContext(CartContext)
  const { goHome, currentPage } = useContext(PageContext)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-navbar">
      <div className="container">
        <motion.a
          className="nav-logo"
          onClick={goHome}
          style={{ cursor: 'pointer' }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          SAVANA
        </motion.a>

        <div className="nav-links">
          <a href="#" className={currentPage === 'home' ? 'active' : ''} onClick={(e) => { e.preventDefault(); goHome() }}>Home</a>
          <a href="#collections">Collections</a>
          <a href="#new-arrivals">New Arrivals</a>
          <a href="#lookbook">Lookbook</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <motion.button
            className="nav-action-btn"
            id="search-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search size={20} />
          </motion.button>
          <motion.button
            className="nav-action-btn"
            id="wishlist-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart size={20} />
          </motion.button>
          <motion.button
            className="nav-action-btn"
            id="account-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <User size={20} />
          </motion.button>
          <motion.button
            className="nav-action-btn"
            id="cart-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <motion.span
                className="badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
