import { motion } from 'framer-motion'
import { Calendar, User, Clock, ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Tag from '../ui/Tag'
import { formatDate } from '../../utils/formatDate'
import AnimatedButton from '../ui/AnimatedButton'

const BlogDetail = ({ post }) => {
  const navigate = useNavigate()

  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors mb-8 group"
      >
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Explore
      </motion.button>

      <header className="mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Tag>{post.category}</Tag>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight tracking-tight text-glow"
        >
          {post.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-8 text-gray-400 text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary-600/20 flex items-center justify-center text-primary-500 font-bold border border-primary-500/10">
              {post.author.charAt(0)}
            </div>
            <div>
              <p className="text-white font-medium">{post.author}</p>
              <p className="text-xs">Author</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-primary-500" />
            <span>{formatDate(post.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-primary-500" />
            <span>8 min read</span>
          </div>
        </motion.div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <div className="aspect-[21/9] rounded-3xl overflow-hidden border border-white/5 shadow-2xl shadow-primary-900/10 mb-12">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div 
          className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed space-y-6"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </motion.div>

      {/* Action Footer */}
      <footer className="border-t border-white/5 pt-12 mt-12 mb-20 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <p className="text-gray-400 text-sm italic">Loved this post? Share it!</p>
          {/* Add share buttons here if needed */}
        </div>
        <AnimatedButton onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} variant="secondary">
          Back to Top
        </AnimatedButton>
      </footer>
    </article>
  )
}

export default BlogDetail
