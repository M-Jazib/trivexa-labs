import SectionHeading from '../components/SectionHeading'
import TeamCard from '../components/TeamCard'
import CTA from '../components/CTA'
import { teamMembers } from '../data/team'

export default function Team() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-28 border-b border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto section-padding text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20 mb-6">
            Team
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Meet the Team Behind <span className="gradient-text">Trivexa Labs</span>
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-3xl mx-auto">
            We are a small but capable team of software engineers, AI specialists, and automation experts.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </div>
  )
}
