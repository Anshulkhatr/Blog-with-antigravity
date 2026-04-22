import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar, User, ArrowRight } from 'lucide-react'
import Tag from '../ui/Tag'
import { formatDate } from '../../utils/formatDate'

const BlogCard = ({ post, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1]
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.95, 
      y: 10,
      transition: { duration: 0.3 }
    }
  }

  return (
    <motion.div
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ 
        y: -12, 
        scale: 1.03,
        transition: { type: "spring", stiffness: 400, damping: 15 } 
      }}
      className="group relative bg-[#0a0f1d]/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-primary-500/30 transition-all duration-500 h-full flex flex-col"
    >
      {/* Cosmic Aura Glow - Shifts colors on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-purple-500/5 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      {/* Multi-colored Shadow Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 via-purple-500/20 to-blue-500/20 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

      <Link to={`/blog/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden shrink-0">
        <motion.img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/10 to-transparent opacity-90" />
        <div className="absolute top-6 left-6">
          <Tag className="bg-primary-600/30 border-primary-500/40 text-primary-300 backdrop-blur-xl px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
            {post.category}
          </Tag>
        </div>
      </Link>

      <div className="p-8 flex flex-col flex-grow relative z-10">
        <div className="flex items-center gap-6 text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-6 font-mono">
          <div className="flex items-center gap-2">
            <Calendar size={12} className="text-primary-500/60" />
            <span>{formatDate(post.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <User size={12} className="text-primary-500/60" />
            <span>{post.author}</span>
          </div>
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h3 className="text-xl font-black text-white mb-4 group-hover:text-primary-400 transition-colors line-clamp-2 tracking-tighter leading-[1.2]">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-gray-400 text-xs leading-relaxed mb-8 line-clamp-3 flex-grow font-medium">
          {post.excerpt}
        </p>

        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 group-hover:text-primary-500 group-hover:gap-4 transition-all mt-auto"
        >
          Explore transmission
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Light Sweep Animation on Hover */}
      <div className="absolute top-0 -left-[100%] group-hover:left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-25deg] transition-all duration-1000 ease-in-out pointer-events-none" />
    </motion.div>
  )
}

export default BlogCard
