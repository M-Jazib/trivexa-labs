import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import MagneticButton from './MagneticButton'

export default function CTA() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-primary)]/5 to-transparent"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-primary)]/10 rounded-full blur-3xl"
      />
      
      <div className="max-w-4xl mx-auto section-padding relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight"
        >
          Ready to Build Something{' '}
          <motion.span 
            className="gradient-text inline-block"
            whileHover={{ scale: 1.05 }}
          >
            Amazing?
          </motion.span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-[var(--color-text-secondary)] mb-8 max-w-2xl mx-auto"
        >
          Let's discuss your project and explore how Trivexa Labs can help you achieve your goals with AI, automation, and modern software engineering.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <MagneticButton>
            <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
              Start a Project
              <ArrowRight size={18} />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link to="/projects" className="btn-secondary inline-flex items-center justify-center gap-2">
              View Our Work
            </Link>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}