import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import PageTransition from '../components/ui/PageTransition'
import BlogForm from '../components/blog/BlogForm'
import { addPost } from '../features/blog/blogSlice'
import { slugify } from '../utils/slugify'

const CreateBlogPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = (formData) => {
    const newPost = {
      ...formData,
      id: Date.now().toString(),
      slug: slugify(formData.title),
      author: 'Current User', // Placeholder for actual auth
      date: new Date().toISOString().split('T')[0],
    }
    dispatch(addPost(newPost))
    navigate(`/blog/${newPost.slug}`)
  }

  return (
    <PageTransition>
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <BlogForm 
            title="Create New Story" 
            onSubmit={handleSubmit} 
            onCancel={() => navigate(-1)} 
          />
        </div>
      </section>
    </PageTransition>
  )
}

export default CreateBlogPage
