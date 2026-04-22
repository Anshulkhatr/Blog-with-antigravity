export const selectAllPosts = (state) => state.blog.posts
export const selectPostBySlug = (state, slug) => 
  state.blog.posts.find((post) => post.slug === slug)
export const selectBlogStatus = (state) => state.blog.status
export const selectBlogError = (state) => state.blog.error
