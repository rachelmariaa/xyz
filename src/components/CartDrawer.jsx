import { useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { CartContext } from '../App'

function CartDrawer() {
  const {
    cartItems, removeFromCart, updateQuantity,
    cartOpen, setCartOpen, cartTotal
  } = useContext(CartContext)

  return (
    <>
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            className="cart-overlay open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className={`cart-drawer ${cartOpen ? 'open' : ''}`} id="cart-drawer">
        <div className="cart-header">
          <h3>Shopping Bag ({cartItems.length})</h3>
          <button className="cart-close" onClick={() => setCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={64} strokeWidth={1} />
              <p>Your bag is empty</p>
              <span>Discover our latest collections</span>
            </div>
          ) : (
            <AnimatePresence>
              {cartItems.map(item => (
                <motion.div
                  key={item.id}
                  className="cart-item"
                  layout
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <div className="product-brand">{item.brand}</div>
                    <div className="product-name">{item.name}</div>
                    <div className="product-price">${item.price.toLocaleString()}</div>
                    <div className="cart-item-qty">
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontWeight: 500, minWidth: '20px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        className="qty-btn"
                        onClick={() => removeFromCart(item.id)}
                        style={{ marginLeft: 'auto', color: 'var(--color-text-muted)' }}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>${cartTotal.toLocaleString()}</span>
            </div>
            <motion.button
              className="checkout-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Proceed to Checkout
            </motion.button>
          </div>
        )}
      </div>
    </>
  )
}

export default CartDrawer
