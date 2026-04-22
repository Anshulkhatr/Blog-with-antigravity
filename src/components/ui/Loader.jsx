import { motion } from 'framer-motion'

const Loader = ({ className = '' }) => {
  return (
    <div className={`flex items-center justify-center p-8 ${className}`}>
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
          borderRadius: ["20%", "50%", "20%"]
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="w-12 h-12 bg-primary-500 shadow-lg shadow-primary-500/30"
      />
    </div>
  )
}

export default Loader
