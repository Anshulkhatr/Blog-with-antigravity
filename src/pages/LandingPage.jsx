import PageTransition from '../components/ui/PageTransition'
import HeroSection from '../components/landing/HeroSection'
import FeaturedBlogs from '../components/landing/FeaturedBlogs'
import StatsSection from '../components/landing/StatsSection'
import NewsletterSection from '../components/landing/NewsletterSection'
import CategoryMarquee from '../components/landing/CategoryMarquee'

const LandingPage = () => {
  return (
    <PageTransition>
      <HeroSection />
      <CategoryMarquee />
      <FeaturedBlogs />
      <StatsSection />
      <NewsletterSection />
    </PageTransition>
  )
}

export default LandingPage
