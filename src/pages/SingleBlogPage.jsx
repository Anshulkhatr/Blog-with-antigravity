import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { Edit2, Trash2 } from 'lucide-react'
import PageTransition from '../components/ui/PageTransition'
import BlogDetail from '../components/blog/BlogDetail'
import { selectPostBySlug } from '../features/blog/blogSelectors'
import { deletePost } from '../features/blog/blogSlice'
import AnimatedButton from '../components/ui/AnimatedButton'
import UniverseBackground from '../components/layout/UniverseBackground'

const SingleBlogPage = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const post = useSelector((state) => selectPostBySlug(state, slug))

  if (!post) {
    return (
      <PageTransition>
        <div className="relative min-h-screen">
          <UniverseBackground />
          <section className="pt-40 pb-20 text-center relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Post not found</h2>
            <AnimatedButton onClick={() => navigate('/blogs')} variant="primary">
              Explore other articles
            </AnimatedButton>
          </section>
        </div>
      </PageTransition>
    )
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(post.id))
      navigate('/blogs')
    }
  }

  return (
    <PageTransition>
      <div className="pt-20 relative min-h-screen">
        <UniverseBackground />
        
        <div className="relative z-10">
          <BlogDetail post={post} />
        </div>
        
        {/* Admin floating actions */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed bottom-10 right-10 flex flex-col gap-4 z-40"
        >
          <AnimatedButton 
            onClick={() => navigate(`/edit/${post.slug}`)} 
            variant="secondary"
            className="w-14 h-14 rounded-full p-0 flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-white/10 backdrop-blur-xl"
          >
            <Edit2 size={20} />
          </AnimatedButton>
          <AnimatedButton 
            onClick={handleDelete} 
            variant="secondary"
            className="w-14 h-14 rounded-full p-0 flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] text-red-500 hover:bg-red-500/10 border-red-500/20 backdrop-blur-xl"
          >
            <Trash2 size={20} />
          </AnimatedButton>
        </motion.div>
      </div>
    </PageTransition>
  )
}

export default SingleBlogPage
