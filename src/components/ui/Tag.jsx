import { motion } from 'framer-motion'

const Tag = ({ children, className = '' }) => {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`px-3 py-1 rounded-full text-xs font-semibold bg-primary-950/30 text-primary-400 border border-primary-500/20 backdrop-blur-sm ${className}`}
    >
      {children}
    </motion.span>
  )
}

export default Tag
