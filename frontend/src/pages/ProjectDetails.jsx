import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { ArrowLeft, Github, ExternalLink, CheckCircle2, Layers, Server, Wifi, Database, Brain, Zap, Route, Send, GitBranch, Code, Lightbulb, Monitor, Plug, User, Check } from 'lucide-react'
import { projects } from '../data/projects'

const iconMap = {
  user: User,
  form: Layers,
  zap: Zap,
  brain: Brain,
  route: Route,
  send: Send,
  git: GitBranch,
  code: Code,
  lightbulb: Lightbulb,
  check: CheckCircle2,
  server: Server,
  api: Plug,
  database: Database,
  monitor: Monitor,
  wifi: Wifi,
  workflow: Layers,
  sync: Layers,
  bell: Send
}

export default function ProjectDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const found = projects.find(p => p.id === id)
    if (found) {
      setProject(found)
    }
    setLoading(false)
  }, [id])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-[var(--color-text-muted)]">Loading...</div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Project Not Found</h1>
          <Link to="/projects" className="btn-primary">
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  const relatedProjects = projects
    .filter(p => p.id !== project.id && p.categories.some(c => project.categories.includes(c)))
    .slice(0, 3)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-12 lg:py-20 border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto section-padding">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary-light)] transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </button>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20">
              {project.category}
            </span>
            {project.categories.filter(c => c !== project.category).map((cat, i) => (
              <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]">
                {cat}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-3xl mb-8">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <Github size={18} />
              View on GitHub
            </a>
            {project.demo !== '#' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Overview */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                  <h3 className="text-lg font-bold text-white mb-3">Problem</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div className="glass-card p-6">
                  <h3 className="text-lg font-bold text-white mb-3">Solution</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border)]">
                      <CheckCircle2 size={20} className="text-[var(--color-primary-light)] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-[var(--color-text-secondary)]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture */}
              {project.architecture && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">
                    {project.architecture.type === 'n8n-workflow' ? 'Workflow Architecture' : 'System Architecture'}
                  </h2>
                  <div className="glass-card p-6 lg:p-8">
                    <div className="flex flex-col items-center gap-4">
                      {project.architecture.steps.map((step, i) => {
                        const Icon = iconMap[step.icon] || Server
                        return (
                          <div key={i} className="w-full">
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center flex-shrink-0">
                                <Icon size={20} className="text-[var(--color-primary-light)]" />
                              </div>
                              <span className="text-sm font-medium text-white">{step.label}</span>
                            </div>
                            {i < project.architecture.steps.length - 1 && (
                              <div className="flex justify-center py-2">
                                <div className="w-0.5 h-6 bg-gradient-to-b from-[var(--color-primary)]/40 to-[var(--color-accent)]/40" />
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* How It Works */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">How It Works</h2>
                <div className="glass-card p-6">
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">
                    {project.overview} The solution leverages {project.technologies.join(', ')} to deliver a seamless experience. 
                    {project.architecture?.type === 'n8n-workflow' 
                      ? ' The workflow is triggered by incoming events, processed through n8n nodes, enhanced with AI capabilities, and routed to the appropriate destination.' 
                      : ' The architecture follows a clean separation between frontend and backend, ensuring scalability and maintainability.'}
                  </p>
                </div>
              </div>

              {/* Challenges & Results */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Challenges</h2>
                  <div className="glass-card p-6">
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      Building this solution required careful consideration of {project.technologies.slice(0, 3).join(', ')} integration, 
                      error handling, and ensuring reliable performance across different scenarios.
                    </p>
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Results</h2>
                  <div className="glass-card p-6">
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      The project demonstrates a working solution that addresses the core problem using modern technologies 
                      and best practices in {project.category.toLowerCase()}.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Technologies */}
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold text-white mb-4">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1.5 rounded-md text-sm font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold text-white mb-4">Links</h3>
                <div className="space-y-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors"
                  >
                    <Github size={20} className="text-[var(--color-text-secondary)]" />
                    <span className="text-sm text-white">GitHub Repository</span>
                  </a>
                  {project.demo !== '#' && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors"
                    >
                      <ExternalLink size={20} className="text-[var(--color-text-secondary)]" />
                      <span className="text-sm text-white">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Category */}
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold text-white mb-4">Category</h3>
                <div className="flex flex-wrap gap-2">
                  {project.categories.map((cat, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-12 lg:py-20 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
          <div className="max-w-7xl mx-auto section-padding">
            <h2 className="text-2xl font-bold text-white mb-8">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((proj, index) => (
                <Link 
                  key={proj.id}
                  to={`/projects/${proj.id}`}
                  className="glass-card p-6 hover:border-[var(--color-primary)]/30 transition-all"
                >
                  <span className="text-xs text-[var(--color-primary-light)] font-medium">{proj.category}</span>
                  <h3 className="text-lg font-bold text-white mt-2 mb-2">{proj.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">{proj.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
