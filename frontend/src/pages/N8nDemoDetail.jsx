import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Play, Zap, Download, Copy, Check } from 'lucide-react'
import { config } from '../config' 

const API_URL = `${config.backendApiUrl}/n8n-demos/`

export default function N8nDemoDetail() {
  const { slug } = useParams()
  const [workflow, setWorkflow] = useState(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetch(`${API_URL}/${slug}/`)
      .then(res => res.json())
      .then(data => {
        setWorkflow(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [slug])

  const copyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(workflow.workflow_json, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) return <div className="pt-32 text-center text-[var(--color-text-muted)]">Loading...</div>
  if (!workflow) return <div className="pt-32 text-center text-[var(--color-text-muted)]">Workflow not found.</div>

  return (
    <div className="pt-20">
      <section className="py-12 lg:py-20 border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto section-padding">
          <Link to="/n8n-demos" className="inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary-light)] mb-8">
            <ArrowLeft size={16} /> Back to n8n Demos
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20">
              n8n Workflow
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">{workflow.title}</h1>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-3xl mb-8">{workflow.description}</p>

          <div className="flex flex-wrap gap-3">
            {workflow.demo_video && (
              <a href={workflow.demo_video} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                <Play size={18} /> Watch Demo
              </a>
            )}
            <button onClick={copyJSON} className="btn-secondary inline-flex items-center gap-2">
              {copied ? <><Check size={18} /> Copied!</> : <><Copy size={18} /> Copy JSON</>}
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              {workflow.screenshot_url && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Workflow Screenshot</h2>
                  <div className="rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
                    <img src={workflow.screenshot_url} alt={workflow.title} className="w-full" />
                  </div>
                </div>
              )}

              <div>
                <h2 className="text-xl font-bold text-white mb-4">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">
                  {workflow.technologies?.map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-md text-sm font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">Workflow Steps</h2>
              <div className="space-y-4">
                {workflow.steps?.map((step, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border)]">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-[var(--color-primary-light)]">{i + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{step.name || step}</h3>
                      {step.description && <p className="text-xs text-[var(--color-text-secondary)] mt-1">{step.description}</p>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-bold text-white mb-4">Workflow JSON</h2>
                <div className="relative">
                  <pre className="p-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)] overflow-x-auto max-h-96">
                    <code>{JSON.stringify(workflow.workflow_json, null, 2)}</code>
                  </pre>
                  <button onClick={copyJSON} className="absolute top-3 right-3 p-2 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-white transition-colors">
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}