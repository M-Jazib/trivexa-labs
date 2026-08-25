import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Github } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="glass-card glass-card-hover overflow-hidden group"
    >
      <div className="relative aspect-video bg-[var(--color-bg-elevated)] overflow-hidden">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center">
              <span className="text-2xl font-bold gradient-text">{project.title.charAt(0)}</span>
            </div>
            <span className="text-xs text-[var(--color-text-muted)]">{project.title}</span>
          </div>
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-bg)]/80 backdrop-blur-sm text-[var(--color-primary-light)] border border-[var(--color-primary)]/20">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--color-primary-light)] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.slice(0, 4).map((tech, i) => (
            <span key={i} className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-3">
          <Link to={`/projects/${project.id}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary-light)] hover:text-[var(--color-cyan-light)] transition-colors">
            View Details
            <ArrowUpRight size={14} />
          </Link>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors ml-auto" aria-label={`View ${project.title} on GitHub`}>
            <Github size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  )
}