import SectionHeading from '../components/SectionHeading'
import { teamMembers } from '../data/team'
import { technologies } from '../data/technologies'
import { Target, Eye, Heart, Lightbulb } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To build practical, intelligent software solutions that solve real problems and create measurable value for businesses and users."
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To become a trusted technology partner known for delivering reliable AI, automation, and software solutions that drive efficiency and innovation."
  },
  {
    icon: Heart,
    title: "What We Believe",
    description: "We believe in simplicity over complexity, automation over repetition, and practical solutions over theoretical perfection."
  },
  {
    icon: Lightbulb,
    title: "Our Approach",
    description: "We take a collaborative, iterative approach — understanding problems deeply, designing thoughtful solutions, and building with quality and maintainability in mind."
  }
]

export default function About() {
  const techEntries = Object.entries(technologies)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-28 border-b border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto section-padding text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20 mb-6">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            About <span className="gradient-text">Trivexa Labs</span>
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-3xl mx-auto">
            Trivexa Labs is a three-person software engineering team focused on building practical solutions across AI, automation, web development, backend engineering and software testing.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto section-padding">
          <SectionHeading
            title="What Drives Us"
            subtitle="Our core principles guide every project we undertake."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="glass-card p-6 lg:p-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center mb-5">
                    <Icon size={24} className="text-[var(--color-primary-light)]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 lg:py-28 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="max-w-7xl mx-auto section-padding">
          <SectionHeading
            label="Stack"
            title="Technologies We Work With"
            subtitle="Our team is proficient in a wide range of modern technologies."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {techEntries.map(([key, category], index) => {
              const icons = { Brain: Target, Monitor: Eye, Server: Heart, Database: Lightbulb, ShieldCheck: Target, Wrench: Lightbulb }
              const Icon = icons[category.icon] || Lightbulb
              return (
                <div key={key} className="glass-card p-6">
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
                        className="px-3 py-1.5 rounded-md text-sm font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)]"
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

      {/* Team */}
      <section className="py-20 lg:py-28 border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto section-padding">
          <SectionHeading
            label="Team"
            title="Meet Our Team"
            subtitle="The people behind Trivexa Labs."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {teamMembers.map((member, index) => (
              <div key={member.id} className="glass-card p-6 text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center border-2 border-[var(--color-border)]">
                  <span className="text-3xl font-bold gradient-text">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-[var(--color-primary-light)] mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-[var(--color-text-secondary)] mb-4">
                  {member.bio}
                </p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {member.skills.map((skill, i) => (
                    <span 
                      key={i}
                      className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
