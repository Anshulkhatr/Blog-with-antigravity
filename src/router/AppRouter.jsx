import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import LandingPage from '../pages/LandingPage'
import AllBlogsPage from '../pages/AllBlogsPage'
import SingleBlogPage from '../pages/SingleBlogPage'
import CreateBlogPage from '../pages/CreateBlogPage'
import UpdateBlogPage from '../pages/UpdateBlogPage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'

const AppRouter = () => {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/blogs" element={<AllBlogsPage />} />
        <Route path="/blog/:slug" element={<SingleBlogPage />} />
        <Route path="/create" element={<CreateBlogPage />} />
        <Route path="/edit/:slug" element={<UpdateBlogPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </AnimatePresence>
  )
}

export default AppRouter
