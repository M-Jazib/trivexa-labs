import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Play, Zap, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const API_URL = 'http://127.0.0.1:8000/api/n8n'

export default function N8nDemos() {
  const [workflows, setWorkflows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setWorkflows(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="pt-20">
      <section className="py-20 lg:py-28 border-b border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto section-padding text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20 mb-6">
            Live Demos
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            n8n <span className="gradient-text">Workflow Demos</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Explore our real n8n automation workflows with live screenshots and JSON exports.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto section-padding">
          {loading ? (
            <div className="text-center text-[var(--color-text-muted)]">Loading...</div>
          ) : workflows.length === 0 ? (
            <div className="text-center text-[var(--color-text-muted)]">No n8n demos yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workflows.map(wf => (
                <Link key={wf.slug} to={`/n8n-demos/${wf.slug}`} className="glass-card glass-card-hover overflow-hidden group">
                  <div className="aspect-video bg-[var(--color-bg-elevated)] relative overflow-hidden">
                    {wf.screenshot_url ? (
                      <img src={wf.screenshot_url} alt={wf.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Zap size={48} className="text-[var(--color-primary)]/30" />
                      </div>
                    )}
                    {wf.demo_video && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-14 h-14 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
                          <Play size={24} className="text-white ml-1" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--color-primary-light)] transition-colors">{wf.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-4">{wf.description}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {wf.technologies?.map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 rounded text-xs bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]">{tech}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}