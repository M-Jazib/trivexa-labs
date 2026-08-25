import { motion } from 'framer-motion'
import { Github, Linkedin, User } from 'lucide-react'

export default function TeamCard({ member, index }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="glass-card glass-card-hover overflow-hidden"
    >
      <div className="relative aspect-[4/5] bg-gradient-to-b from-[var(--color-bg-elevated)] to-[var(--color-bg-card)] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center border-2 border-[var(--color-border)]"
            >
              <User size={40} className="text-[var(--color-text-muted)]" />
            </motion.div>
            <span className="text-sm text-[var(--color-text-muted)]">{member.name}</span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[var(--color-bg-card)] to-transparent" />
      </div>
      
      <div className="p-6 -mt-4 relative z-10">
        <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
        <p className="text-[var(--color-primary-light)] text-sm font-medium mb-4">{member.role}</p>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">{member.bio}</p>
        
        <div className="mb-5">
          <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {member.skills.map((skill, i) => (
              <span key={i} className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)]">
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <motion.a whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} href={member.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-white hover:border-[var(--color-primary)]/30 transition-all" aria-label={`${member.name}'s GitHub`}>
            <Github size={18} />
          </motion.a>
          <motion.a whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} href={member.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-white hover:border-[var(--color-primary)]/30 transition-all" aria-label={`${member.name}'s LinkedIn`}>
            <Linkedin size={18} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}