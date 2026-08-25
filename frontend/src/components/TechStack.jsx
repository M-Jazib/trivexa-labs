import { Brain, Monitor, Server, Database, ShieldCheck, Wrench } from 'lucide-react'
import { technologies } from '../data/technologies'

const iconMap = {
  Brain,
  Monitor,
  Server,
  Database,
  ShieldCheck,
  Wrench
}

export default function TechStack() {
  const techEntries = Object.entries(technologies)

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20 mb-4">
            Our Stack
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Technology Stack
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            We use modern, proven technologies to build reliable and scalable solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techEntries.map(([key, category], index) => {
            const Icon = iconMap[category.icon] || Wrench
            return (
              <div 
                key={key}
                className="glass-card p-6 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center">
                    <Icon size={20} className="text-[var(--color-primary-light)]" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1.5 rounded-md text-sm font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)] group-hover:border-[var(--color-primary)]/20 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
