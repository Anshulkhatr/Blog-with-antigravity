import { motion } from 'framer-motion'
import { Users, FileText, Bookmark, Heart, Globe, Zap, Cpu, Sparkles } from 'lucide-react'

const StatsSection = () => {
  const stats = [
    { label: 'Stellar Readers', value: '10K+', icon: Globe, color: 'text-blue-400' },
    { label: 'Total Articles', value: '500+', icon: Sparkles, color: 'text-primary-400' },
    { label: 'Master Authors', value: '50+', icon: Cpu, color: 'text-indigo-400' },
    { label: 'Cosmic Likes', value: '25K+', icon: Zap, color: 'text-yellow-400' },
  ]

  return (
    <section className="py-32 bg-[#02040a] relative overflow-hidden border-y border-white/5">
      {/* Background Orbital lines */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-dashed border-white rounded-full animate-spin-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[1400px] border border-dashed border-white rounded-full animate-spin-slow-reverse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="flex flex-col items-center text-center group"
            >
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className={`p-6 rounded-[2.5rem] bg-white/5 border border-white/10 mb-8 transition-all group-hover:border-primary-500/50 group-hover:shadow-[0_0_30px_rgba(14,165,233,0.2)] ${stat.color}`}
              >
                <stat.icon size={44} strokeWidth={1.5} />
              </motion.div>
              <motion.h3 
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 100, delay: index * 0.1 + 0.3 }}
                className="text-4xl md:text-5xl font-black text-white mb-2 tabular-nums tracking-tighter"
              >
                {stat.value}
              </motion.h3>
              <p className="text-gray-500 font-black uppercase tracking-[0.4em] text-[10px]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
