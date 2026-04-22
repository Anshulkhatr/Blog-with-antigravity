import { motion } from 'framer-motion'
import { CATEGORIES } from '../../constants/categories'

const CategoryMarquee = () => {
  // Duplicate categories to create a seamless loop
  const duplicateCategories = [...CATEGORIES, ...CATEGORIES, ...CATEGORIES]

  return (
    <div className="py-12 bg-dark-bg/30 border-y border-white/5 overflow-hidden">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{
            x: [0, -1000],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
          className="flex gap-12 items-center"
        >
          {duplicateCategories.map((category, index) => (
            <div
              key={index}
              className="text-4xl md:text-6xl font-black text-white/5 hover:text-primary-500/20 transition-colors uppercase tracking-tighter"
            >
              {category}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default CategoryMarquee
