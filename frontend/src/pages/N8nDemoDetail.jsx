import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Play, Workflow } from 'lucide-react'
import { config } from '../config'

export default function N8nDemoDetail() {
  const { slug } = useParams()
  const [demo, setDemo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const API_URL = `${config.backendApiUrl}/n8n-demos/${slug}/`
    
    fetch(API_URL)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        return res.json()
      })
      .then(data => {
        setDemo(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error:', err)
        setError(err.message)
        setLoading(false)
      })
  }, [slug])

  const handleDownload = () => {
    if (demo && demo.workflow_json) {
      const blob = new Blob([demo.workflow_json], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${demo.slug}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  }

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-[var(--color-text-muted)]">Loading demo...</div>
      </div>
    )
  }

  if (error || !demo) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-red-400">Error: {error || 'Demo not found'}</div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>

            <Link to="/n8n-demos" className="inline-flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-white transition-colors mb-8">
              <ArrowLeft size={18} />
              Back to Demos
            </Link>

            <div className="glass-card overflow-hidden mb-8">
              {demo.screenshot ? (
                <img 
                  src={`${config.backendApiUrl}${demo.screenshot}`} 
                  alt={demo.title} 
                  className="w-full aspect-video object-cover" 
                />
              ) : (
                <div className="w-full aspect-video bg-[var(--color-dark)] flex items-center justify-center">
                  <Workflow size={64} className="text-[var(--color-primary)]/30" />
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] text-sm">
                <Workflow size={14} />
                {demo.steps || 0} steps
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">{demo.title}</h1>

            <p className="text-[var(--color-text-secondary)] leading-relaxed text-lg mb-8">
              {demo.description}
            </p>

            {/* Workflow JSON */}
            <div className="glass-card p-6 md:p-8 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">Workflow JSON</h3>
                <button onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] text-sm font-medium hover:bg-[var(--color-primary)]/20 transition-colors">
                  <Download size={16} />
                  Download JSON
                </button>
              </div>
              <pre className="bg-[var(--color-dark)] rounded-xl p-4 overflow-x-auto text-sm text-[var(--color-text-secondary)]">
                <code>{demo.workflow_json || 'No workflow JSON available'}</code>
              </pre>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <button onClick={handleDownload}
                className="btn-primary inline-flex items-center gap-2">
                <Download size={18} />
                Download Workflow
              </button>
              {demo.demo_video_url && (
                <a href={demo.demo_video_url} target="_blank" rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2">
                  <Play size={18} />
                  Watch Demo
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}