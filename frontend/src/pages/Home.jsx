import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Zap, Layers, Brain, Shield, Clock } from 'lucide-react'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import TechStack from '../components/TechStack'
import CTA from '../components/CTA'
import AnimatedSection from '../components/AnimatedSection'
import { projects } from '../data/projects'
import { services } from '../data/services'
import { teamMembers } from '../data/team'

const whatWeBuild = [
  { icon: Brain, title: "AI & AI Agents", description: "Build intelligent AI systems and assistants capable of interacting with tools, APIs and business workflows." },
  { icon: Zap, title: "n8n Automation", description: "Automate repetitive business processes using n8n, webhooks, APIs and AI." },
  { icon: Layers, title: "Backend Development", description: "Build secure and scalable backend systems using Python, Django and Django REST Framework." },
  { icon: CheckCircle2, title: "Web Development", description: "Create modern, responsive and user-friendly web applications." },
  { icon: Shield, title: "API Development", description: "Build and integrate REST APIs that connect applications and services." },
  { icon: Clock, title: "Software Testing", description: "Test applications, APIs, workflows and software systems for reliability and quality." }
]

const whyChooseUs = [
  { title: "Practical Solutions", description: "We focus on solving real problems rather than adding unnecessary complexity." },
  { title: "AI + Automation", description: "We combine AI with workflow automation to reduce repetitive work." },
  { title: "Full-Stack Capability", description: "Our team covers frontend, backend, APIs, AI and testing." },
  { title: "Modern Technology", description: "We use modern tools and frameworks to build maintainable solutions." }
]

const processSteps = [
  { number: "01", title: "Discover", description: "Understand the problem and requirements." },
  { number: "02", title: "Plan", description: "Design the architecture and workflow." },
  { number: "03", title: "Build", description: "Develop the software, automation or AI solution." },
  { number: "04", title: "Test", description: "Test functionality, APIs, workflows and edge cases." },
  { number: "05", title: "Deploy", description: "Deploy and deliver the final solution." },
  { number: "06", title: "Improve", description: "Monitor, maintain and improve when needed." }
]

export default function Home() {
  const featuredProjects = projects.filter(p => p.featured).slice(0, 4)
  const featuredTeam = teamMembers.filter(m => m.featured)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <Hero />

      <section className="py-20 lg:py-28 border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto section-padding">
          <SectionHeading label="Services" title="What We Build" subtitle="Technology solutions designed to automate, simplify and scale." />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {whatWeBuild.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass-card glass-card-hover p-6 lg:p-8 group"
                >
                  <motion.div whileHover={{ rotate: 5, scale: 1.1 }} className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center mb-5 group-hover:from-[var(--color-primary)]/30 group-hover:to-[var(--color-accent)]/30 transition-all">
                    <Icon size={24} className="text-[var(--color-primary-light)]" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="max-w-7xl mx-auto section-padding">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20 mb-4">Portfolio</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
              </div>
              <Link to="/projects" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary-light)] hover:text-[var(--color-cyan-light)] transition-colors">
                View All Projects <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto section-padding">
          <SectionHeading label="Process" title="How We Work" subtitle="A structured approach to delivering quality solutions." />
          
          <div className="mt-16 relative">
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-primary)]/20 via-[var(--color-accent)]/20 to-[var(--color-primary)]/20" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
              {processSteps.map((step, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="glass-card p-6 lg:p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-3xl font-bold gradient-text font-['Space_Grotesk']">{step.number}</span>
                      <div className="hidden lg:block w-8 h-0.5 bg-[var(--color-border)]" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)]">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="max-w-7xl mx-auto section-padding">
          <SectionHeading label="Why Us" title="Why Choose Trivexa Labs?" subtitle="We bring a unique combination of skills and approach to every project." />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
            {whyChooseUs.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 lg:p-8"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center mb-4">
                  <span className="text-lg font-bold text-[var(--color-primary-light)]">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto section-padding">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20 mb-4">Team</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Meet the Team</h2>
              </div>
              <Link to="/team" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary-light)] hover:text-[var(--color-cyan-light)] transition-colors">
                View Full Team <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTeam.map((member, index) => (
              <motion.div 
                key={member.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center border-2 border-[var(--color-border)] group-hover:border-[var(--color-primary)]/30 transition-all">
                  <span className="text-2xl font-bold gradient-text">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-[var(--color-primary-light)] mb-3">{member.shortRole}</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {member.skills.slice(0, 4).map((skill, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]">{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TechStack />
      <CTA />
    </motion.div>
  )
}