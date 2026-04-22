import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Save, X, Image as ImageIcon } from 'lucide-react'
import AnimatedButton from '../ui/AnimatedButton'
import { CATEGORIES } from '../../constants/categories'

const BlogForm = ({ initialData = {}, onSubmit, onCancel, title }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: CATEGORIES[0],
    excerpt: '',
    content: '',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000',
    ...initialData
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-dark-card border border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-white transition-colors">
          <X size={24} />
        </button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Post Title</label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
              placeholder="Enter a catchy title..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all appearance-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Featured Image URL</label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <ImageIcon size={18} />
            </div>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full bg-dark-bg border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-mono text-sm"
              placeholder="https://images.unsplash.com/..."
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Excerpt</label>
          <textarea
            name="excerpt"
            required
            rows="2"
            value={formData.excerpt}
            onChange={handleChange}
            className="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all resize-none"
            placeholder="A brief summary of your post..."
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Content (supports simple HTML)</label>
          <textarea
            name="content"
            required
            rows="8"
            value={formData.content}
            onChange={handleChange}
            className="w-full bg-dark-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-mono text-sm"
            placeholder="Write your story here..."
          />
        </div>

        <div className="flex gap-4 pt-4">
          <AnimatedButton type="submit" variant="primary" className="flex-1">
            <Save size={18} />
            Publish Post
          </AnimatedButton>
          <AnimatedButton type="button" onClick={onCancel} variant="secondary">
            Cancel
          </AnimatedButton>
        </div>
      </form>
    </motion.div>
  )
}

export default BlogForm
