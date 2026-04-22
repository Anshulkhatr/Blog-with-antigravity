import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, ArrowRight, Github, Chrome, Check } from 'lucide-react'
import AnimatedButton from '../components/ui/AnimatedButton'
import PageTransition from '../components/ui/PageTransition'

const RegisterPage = () => {
  const navigate = useNavigate()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent_50%)]" />
        
        {/* Floating Particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute hidden md:block w-32 h-32 bg-primary-500/10 rounded-full blur-3xl -z-10"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 20}%`,
            }}
          />
        ))}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-lg"
        >
          <div className="text-center mb-8">
            <motion.div variants={itemVariants} className="inline-block p-3 rounded-2xl bg-primary-600/10 border border-primary-500/20 mb-4">
              <User className="text-primary-500 w-8 h-8" />
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-3xl font-bold text-white mb-2">Create Account</motion.h1>
            <motion.p variants={itemVariants} className="text-gray-400">Join the BlogVerse community today</motion.p>
          </div>

          <motion.div 
            variants={itemVariants}
            className="bg-dark-card border border-white/10 rounded-[2.5rem] p-8 md:p-10 backdrop-blur-xl shadow-2xl relative"
          >
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); navigate('/login'); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 ml-1">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-500 transition-colors" size={18} />
                    <input
                      type="text"
                      required
                      className="w-full bg-dark-bg border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-medium"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 ml-1">Username</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold group-focus-within:text-primary-500 transition-colors">@</div>
                    <input
                      type="text"
                      required
                      className="w-full bg-dark-bg border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-medium"
                      placeholder="johndoe"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-500 transition-colors" size={18} />
                  <input
                    type="email"
                    required
                    className="w-full bg-dark-bg border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-medium"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-500 transition-colors" size={18} />
                  <input
                    type="password"
                    required
                    className="w-full bg-dark-bg border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-medium"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 py-2">
                <div className="mt-1 w-5 h-5 rounded bg-primary-600 flex items-center justify-center shrink-0">
                  <Check size={14} className="text-white" />
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  I agree to the <a href="#" className="text-primary-500 hover:underline">Terms of Service</a> and <a href="#" className="text-primary-500 hover:underline">Privacy Policy</a>.
                </p>
              </div>

              <AnimatedButton type="submit" variant="primary" className="w-full h-14 rounded-2xl text-lg mt-2">
                Create Account
                <ArrowRight size={20} />
              </AnimatedButton>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-dark-card px-2 text-gray-500">Or sign up with</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 bg-white/5 border border-white/5 rounded-2xl py-3 hover:bg-white/10 transition-all text-gray-300">
                <Chrome size={18} />
                Google
              </button>
              <button className="flex items-center justify-center gap-2 bg-white/5 border border-white/5 rounded-2xl py-3 hover:bg-white/10 transition-all text-gray-300">
                <Github size={18} />
                Github
              </button>
            </div>
          </motion.div>

          <motion.p variants={itemVariants} className="text-center mt-8 text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 font-semibold hover:underline">Sign in</Link>
          </motion.p>
        </motion.div>
      </div>
    </PageTransition>
  )
}

export default RegisterPage
