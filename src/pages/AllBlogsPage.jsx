import { useState } from 'react'
import { useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter } from 'lucide-react'
import PageTransition from '../components/ui/PageTransition'
import BlogCard from '../components/blog/BlogCard'
import { selectAllPosts } from '../features/blog/blogSelectors'
import { CATEGORIES } from '../constants/categories'

const AllBlogsPage = () => {
  const allPosts = useSelector(selectAllPosts)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <PageTransition>
      <section className="pt-32 pb-32 min-h-screen relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-none"
            >
              Explore the <span className="text-primary-500">Universe.</span>
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              A curated collection of stories, tutorials, and insights from the best creators in the digital world.
            </motion.p>
          </motion.div>

          {/* Filters & Search */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col lg:flex-row gap-8 mb-16 items-center justify-between bg-white/5 p-4 rounded-[2.5rem] border border-white/5 backdrop-blur-sm"
          >
            <div className="relative w-full lg:w-96 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-500 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-dark-bg border border-white/5 rounded-2xl pl-16 pr-6 py-5 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-semibold placeholder:text-gray-600"
              />
            </div>

            <div className="flex items-center gap-3 overflow-x-auto pb-2 w-full lg:w-auto scrollbar-hide">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`shrink-0 px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all ${selectedCategory === 'All' ? 'bg-primary-600 text-white shadow-xl shadow-primary-900/40' : 'bg-transparent text-gray-400 border border-white/5 hover:bg-white/5'}`}
              >
                All Posts
              </button>
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all ${selectedCategory === category ? 'bg-primary-600 text-white shadow-xl shadow-primary-900/40' : 'bg-transparent text-gray-400 border border-white/5 hover:bg-white/5'}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredPosts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-32 bg-white/5 rounded-[3rem] border border-dashed border-white/10"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/5 rounded-3xl mb-8 text-gray-600">
                <Search size={40} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">No articles match your search</h3>
              <p className="text-gray-500 text-lg">Try adjusting your filters or checking your spelling.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="mt-10 px-8 py-4 bg-primary-600 text-white rounded-2xl font-bold hover:bg-primary-700 transition-colors"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}

export default AllBlogsPage
