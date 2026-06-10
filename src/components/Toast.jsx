import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'

function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast.show && (
        <motion.div
          className="toast show"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <div className="toast-icon">
            <Check size={16} />
          </div>
          <span className="toast-message">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast
