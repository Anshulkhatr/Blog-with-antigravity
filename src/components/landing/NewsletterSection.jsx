import { motion } from 'framer-motion'
import { Send, Zap, Rocket, Star } from 'lucide-react'
import AnimatedButton from '../ui/AnimatedButton'

const NewsletterSection = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-[#02040a]">
      {/* Background Portal Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1)_0%,transparent_70%)] blur-[100px] -z-10" 
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-white/[0.02] border border-white/10 rounded-[4rem] p-12 md:p-24 text-center overflow-hidden group shadow-[0_0_100px_rgba(0,0,0,0.5)]"
        >
          {/* Animated Internal Border Ring */}
          <div className="absolute inset-0 border-2 border-primary-500/10 rounded-[4rem] scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-1000" />
          
          <div className="max-w-3xl mx-auto relative z-10">
            <motion.div
              initial={{ rotate: -20, scale: 0 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 0.3 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-primary-600/10 rounded-[2rem] mb-10 text-primary-500 shadow-[0_0_40px_rgba(14,165,233,0.2)]"
            >
              <Rocket size={40} className="animate-bounce" />
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-[1.1] tracking-tighter text-glow">
              Signal the <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-600">Multiverse.</span>
            </h2>
            <p className="text-lg md:text-xl mb-12 font-medium leading-relaxed text-gray-400">
              Stay synchronized with the latest frequency of innovation. Join the cosmic collective.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Frequency target (Email)"
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-8 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all font-bold text-base placeholder:text-gray-700 backdrop-blur-md"
                required
              />
              <AnimatedButton variant="primary" className="sm:w-auto h-[60px] px-10 rounded-2xl text-base font-bold shadow-[0_0_30px_rgba(14,165,233,0.3)]">
                Ignition
                <Send size={18} />
              </AnimatedButton>
            </form>
            
            <div className="flex items-center justify-center gap-4 mt-16 text-gray-500">
              <Star size={12} className="text-primary-500" />
              <p className="text-[12px] font-black uppercase tracking-[0.6em]">Encrypted Connection Secured</p>
              <Star size={12} className="text-primary-500" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default NewsletterSection
