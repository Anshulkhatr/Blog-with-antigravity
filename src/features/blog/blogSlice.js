import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  posts: [
    {
      id: '1',
      title: 'The Future of AI in Web Development',
      slug: 'the-future-of-ai-in-web-development',
      excerpt: 'Explore how Artificial Intelligence is revolutionizing the way we build and maintain modern websites.',
      content: '<p>Artificial Intelligence is no longer just a buzzword. It is actively changing how developers write code, design interfaces, and optimize performance...</p>',
      category: 'Technology',
      author: 'John Doe',
      date: '2024-03-20',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '2',
      title: 'Mastering Framer Motion for Premium Animations',
      slug: 'mastering-framer-motion-for-premium-animations',
      excerpt: 'Learn the secrets of creating smooth, high-performance web animations that wow your users.',
      content: '<p>Animations are the secret sauce of a premium user experience. Framer Motion makes it incredibly easy to create complex motions with simple syntax...</p>',
      category: 'Design',
      author: 'Jane Smith',
      date: '2024-03-18',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '3',
      title: 'Building Scalable Apps with Redux Toolkit',
      slug: 'building-scalable-apps-with-redux-toolkit',
      excerpt: 'State management doesn\'t have to be complicated. Discover the power and simplicity of RTK.',
      content: '<p>Redux has come a long way. With Redux Toolkit, we can write less boilerplate and focus on the logic that matters for our application scale...</p>',
      category: 'Development',
      author: 'Mike Johnson',
      date: '2024-03-15',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '4',
      title: 'Minimalism: A Guide to Focused Productivity',
      slug: 'minimalism-a-guide-to-focused-productivity',
      excerpt: 'How stripping away the non-essential can lead to your most productive work yet.',
      content: '<p>In a world of constant noise, minimalism offers a sanctuary for the mind. By focusing on what truly matters, we can achieve more by doing less...</p>',
      category: 'Productivity',
      author: 'Sarah Lee',
      date: '2024-03-12',
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '5',
      title: 'The Rise of Remote Work Culture',
      slug: 'the-rise-of-remote-work-culture',
      excerpt: 'Understanding the shift in global workforce dynamics and how to thrive in a digital-first world.',
      content: '<p>Remote work is no longer an experiment; it is the new standard. Organizations that embrace flexible work arrangements are seeing higher retention...</p>',
      category: 'Business',
      author: 'David Wilson',
      date: '2024-03-10',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '6',
      title: 'Sustainable Living in a Fast-Paced World',
      slug: 'sustainable-living-in-a-fast-paced-world',
      excerpt: 'Small changes you can make today to reduce your carbon footprint and live more intentionally.',
      content: '<p>Sustainability is a journey, not a destination. From reducing plastic use to supporting local farmers, every action counts towards a greener future...</p>',
      category: 'Lifestyle',
      author: 'Emily Chen',
      date: '2024-03-08',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '7',
      title: 'Next.js 14: The New Era of Web Performance',
      slug: 'nextjs-14-the-new-era-of-web-performance',
      excerpt: 'Diving deep into Server Components, Streaming, and the latest optimizations in Next.js.',
      content: '<p>Server Components are shifting the paradigm of React development. Next.js 14 brings unparalleled performance through edge computing and streaming...</p>',
      category: 'Technology',
      author: 'Alex River',
      date: '2024-03-05',
      image: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '8',
      title: 'Typography Secrets for UI Designers',
      slug: 'typography-secrets-for-ui-designers',
      excerpt: 'Why your choice of typeface can make or break your application interface.',
      content: '<p>Typography is the voice of your interface. It conveys mood, hierarchy, and personality. Mastering font pairings and hierarchy is essential...</p>',
      category: 'Design',
      author: 'Julia Font',
      date: '2024-03-02',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '9',
      title: 'The Psychology of Color in Branding',
      slug: 'the-psychology-of-color-in-branding',
      excerpt: 'How the colors you choose influence consumer behavior and brand perception.',
      content: '<p>Blue evokes trust, red triggers urgency, and yellow radiates optimism. Understanding color theory is key to building an impactful brand identity...</p>',
      category: 'Business',
      author: 'Chris Color',
      date: '2024-02-28',
      image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '10',
      title: 'Deep Work: Staying Focused in the Age of Distraction',
      slug: 'deep-work-staying-focused-in-the-age-of-distraction',
      excerpt: 'Cal Newport\'s philosophy applied to the modern developer\'s daily routine.',
      content: '<p>Deep work is becoming increasingly rare and valuable. Cultivating the ability to focus without distraction on cognitively demanding tasks is a superpower...</p>',
      category: 'Productivity',
      author: 'Mark Focus',
      date: '2024-02-25',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '11',
      title: 'React Server Components: A Practical Guide',
      slug: 'react-server-components-a-practical-guide',
      excerpt: 'Everything you need to know to start building zero-bundle-size components.',
      content: '<p>Server Components allow developers to render components on the server and send zero client-side JavaScript to the browser. This is a game-changer...</p>',
      category: 'Development',
      author: 'Code Master',
      date: '2024-02-22',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: '12',
      title: 'The Art of Slow Coffee: A Lifestyle Choice',
      slug: 'the-art-of-slow-coffee-a-lifestyle-choice',
      excerpt: 'Why taking 15 minutes to brew the perfect cup might be the best part of your morning.',
      content: '<p>In our rush-driven world, slow coffee is a rebellion. It’s about being present, appreciating the aroma, and finding peace in the ritual...</p>',
      category: 'Lifestyle',
      author: 'Brew Lover',
      date: '2024-02-20',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000',
    }
  ],
  status: 'idle',
  error: null,
}

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.posts.push(action.payload)
    },
    updatePost: (state, action) => {
      const { id, title, content, category, excerpt, image } = action.payload
      const existingPost = state.posts.find((post) => post.id === id)
      if (existingPost) {
        existingPost.title = title
        existingPost.content = content
        existingPost.category = category
        existingPost.excerpt = excerpt
        existingPost.image = image
      }
    },
    deletePost: (state, action) => {
      state.posts = state.posts.filter((post) => post.id !== action.payload)
    },
  },
})

export const { addPost, updatePost, deletePost } = blogSlice.actions
export default blogSlice.reducer
