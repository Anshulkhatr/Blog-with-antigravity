import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import PageTransition from '../components/ui/PageTransition'
import BlogForm from '../components/blog/BlogForm'
import { updatePost } from '../features/blog/blogSlice'
import { selectPostBySlug } from '../features/blog/blogSelectors'

const UpdateBlogPage = () => {
  const { slug } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const post = useSelector((state) => selectPostBySlug(state, slug))

  if (!post) {
    navigate('/blogs')
    return null
  }

  const handleSubmit = (formData) => {
    dispatch(updatePost({ ...formData, id: post.id }))
    navigate(`/blog/${post.slug}`)
  }

  return (
    <PageTransition>
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <BlogForm 
            title="Edit Story" 
            initialData={post}
            onSubmit={handleSubmit} 
            onCancel={() => navigate(-1)} 
          />
        </div>
      </section>
    </PageTransition>
  )
}

export default UpdateBlogPage
