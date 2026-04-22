import { useSelector } from 'react-redux'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Star, Orbit } from 'lucide-react'
import { Link } from 'react-router-dom'
import BlogCard from '../blog/BlogCard'
import { selectAllPosts } from '../../features/blog/blogSelectors'

const FeaturedBlogs = () => {
  const posts = useSelector(selectAllPosts).slice(0, 3)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.2
      }
    }
  }

  return (
    <section className="py-32 bg-[#02040a] relative overflow-hidden">
      {/* Background Orbital Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border border-white/5 rounded-full -z-10 opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full -z-10 opacity-10" />
      
      <motion.div 
        style={{ opacity, scale }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-primary-500 font-black uppercase tracking-[0.4em] text-xs mb-6"
            >
              <Orbit size={18} className="animate-spin-slow" />
              Featured Dimensions
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-tight text-glow"
            >
              Latest from the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-600">Void.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed"
            >
              Signal received from the furthest edges of creation. Decrypt the latest transmissions.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.5 }}
          >
            <Link
              to="/blogs"
              className="group relative flex items-center justify-center p-8 rounded-full border border-white/10 overflow-hidden transition-all hover:border-primary-500/50"
            >
              <div className="absolute inset-0 bg-primary-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <ArrowRight size={32} className="text-white group-hover:rotate-[-45deg] transition-transform" />
            </Link>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {posts.map((post, index) => (
            <motion.div
              layout
              key={post.id}
              initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <BlogCard post={post} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default FeaturedBlogs
