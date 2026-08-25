import { motion } from 'framer-motion'
import { Brain, Bot, Workflow, Server, Globe, Plug, ShieldCheck, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const iconMap = {
  Brain, Bot, Workflow, Server, Globe, Plug, ShieldCheck
}

export default function ServiceCard({ service, index }) {
  const Icon = iconMap[service.icon] || Brain

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="glass-card p-6 lg:p-8 group"
    >
      <motion.div 
        whileHover={{ rotate: 5, scale: 1.1 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center mb-6 group-hover:from-[var(--color-primary)]/30 group-hover:to-[var(--color-accent)]/30 transition-all"
      >
        <Icon size={24} className="text-[var(--color-primary-light)]" />
      </motion.div>
      
      <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
      <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6">{service.description}</p>
      
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Capabilities</h4>
        <ul className="space-y-2">
          {service.capabilities.map((cap, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] mt-1.5 flex-shrink-0" />
              {cap}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Technologies</h4>
        <div className="flex flex-wrap gap-2">
          {service.technologies.map((tech, i) => (
            <span key={i} className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)]">
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary-light)] hover:text-[var(--color-cyan-light)] transition-colors group/link">
        {service.cta}
        <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  )
}