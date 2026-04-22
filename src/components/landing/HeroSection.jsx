import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AnimatedButton from '../ui/AnimatedButton'
import { useTypingEffect } from '../../hooks/useTypingEffect'
import UniverseBackground from '../layout/UniverseBackground'

const HeroSection = () => {
  const navigate = useNavigate()
  const typedTitle = useTypingEffect("The BlogVerse Awaits.", 100)
  const { scrollY } = useScroll()
  
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])
  const scale = useTransform(scrollY, [0, 300], [1, 0.8])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5
      }
    }
  }

  const titleVariants = {
    hidden: { opacity: 0, scale: 0.8, z: -100, rotateX: 45 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      z: 0, 
      rotateX: 0,
      transition: { 
        duration: 1.2, 
        ease: [0.22, 1, 0.36, 1] 
      }
    }
  }

  const childVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden perspective-1000">
      <UniverseBackground />
      
      {/* Central Galaxy Core Glow */}
      <motion.div 
        style={{ y: y1, opacity, scale }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-600/20 rounded-full blur-[160px] -z-10"
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
      >
        <motion.div
          variants={childVariants}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-primary-400 text-xs font-bold uppercase tracking-[0.2em] mb-12 backdrop-blur-xl shadow-[0_0_20px_rgba(14,165,233,0.1)]"
        >
          <Star size={14} className="animate-spin-slow" />
          Gateway to Knowledge
        </motion.div>

        <motion.div variants={titleVariants} className="mb-8">
          <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-[1.1] mb-2 text-glow">
            {typedTitle}
          </h1>
          <motion.span 
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="block text-2xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-blue-500 to-indigo-600 bg-[length:200%_auto]"
          >
            Infinite Creation.
          </motion.span>
        </motion.div>

        <motion.p
          variants={childVariants}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
        >
          Embark on a journey through the most innovative thoughts in the galaxy. Built for those who dare to dream in code.
        </motion.p>

        <motion.div
          variants={childVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <AnimatedButton
            onClick={() => navigate('/blogs')}
            variant="primary"
            className="w-full sm:w-auto h-14 px-8 text-base font-bold rounded-2xl group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10 flex items-center gap-2">
              Enter the Abyss
              <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
            </span>
          </AnimatedButton>
          <AnimatedButton
            onClick={() => navigate('/create')}
            variant="secondary"
            className="w-full sm:w-auto h-14 px-8 text-base font-bold rounded-2xl border border-white/10 hover:border-primary-500/50"
          >
            Create Nebula
          </AnimatedButton>
        </motion.div>

        {/* Cinematic Scroll Indicator */}
        <motion.div
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute pt-32 pb-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-1 h-32 bg-gradient-to-b from-primary-600 via-blue-500 to-transparent rounded-full shadow-[0_0_15px_rgba(14,165,233,0.5)]" />
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.6em] rotate-180 [writing-mode:vertical-lr]">Scroll To Discover</p>
        </motion.div>
      </motion.div>
      
      {/* Warp Speed Lines - only visible on high scroll speed or hover? */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-0 w-32 h-px bg-gradient-to-r from-transparent to-primary-500" />
        <div className="absolute top-3/4 right-0 w-48 h-px bg-gradient-to-l from-transparent to-blue-500" />
        <div className="absolute top-1/2 left-1/4 w-px h-24 bg-gradient-to-b from-transparent to-white/20" />
      </div>
    </section>
  )
}

export default HeroSection
