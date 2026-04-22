import { motion } from 'framer-motion'

const AnimatedButton = ({ children, onClick, type = 'button', variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-900/20',
    secondary: 'bg-dark-accent hover:bg-dark-accent/80 text-white border border-gray-700',
    outline: 'bg-transparent border-2 border-primary-600 text-primary-400 hover:bg-primary-600/10',
    ghost: 'bg-transparent hover:bg-white/5 text-gray-300'
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02, translateY: -2 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      className={`px-6 py-2.5 rounded-xl font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 flex items-center justify-center gap-2 ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  )
}

export default AnimatedButton
