import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react'
import AnimatedButton from '../components/ui/AnimatedButton'
import PageTransition from '../components/ui/PageTransition'

const LoginPage = () => {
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
      <div className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 relative overflow-hidden">
        {/* Background Decorative Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/10 rounded-full -z-10" />

        {/* Floating Glows */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-600/20 rounded-full blur-[100px] -z-10" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -z-10" 
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md"
        >
          <div className="text-center mb-10">
            <motion.div variants={itemVariants} className="inline-block p-3 rounded-2xl bg-primary-600/10 border border-primary-500/20 mb-4">
              <Lock className="text-primary-500 w-8 h-8" />
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-3xl font-bold text-white mb-2">Welcome Back</motion.h1>
            <motion.p variants={itemVariants} className="text-gray-400">Log in to your account to continue</motion.p>
          </div>

          <motion.div 
            variants={itemVariants}
            className="bg-dark-card border border-white/10 rounded-[2.5rem] p-8 md:p-10 backdrop-blur-xl shadow-2xl relative"
          >
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate('/'); }}>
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
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-medium text-gray-400">Password</label>
                  <a href="#" className="text-xs text-primary-500 hover:underline">Forgot password?</a>
                </div>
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

              <AnimatedButton type="submit" variant="primary" className="w-full h-14 rounded-2xl text-lg mt-4">
                Sign In
                <ArrowRight size={20} />
              </AnimatedButton>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-dark-card px-2 text-gray-500">Or continue with</span></div>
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
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-500 font-semibold hover:underline">Create one</Link>
          </motion.p>
        </motion.div>
      </div>
    </PageTransition>
  )
}

export default LoginPage
