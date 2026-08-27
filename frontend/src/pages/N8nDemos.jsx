import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Play, Zap, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { config } from '../config'  // 👈 IMPORTANT - config import karo

export default function N8nDemos() {
  const [workflows, setWorkflows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // 👇 YAHAN FIX - config.backendApiUrl use karo
    const API_URL = `${config.backendApiUrl}/n8n-demos/`
    
    console.log('Fetching from:', API_URL) // Debug ke liye
    
    fetch(API_URL)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        return res.json()
      })
      .then(data => {
        console.log('Data received:', data) // Debug ke liye
        setWorkflows(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Fetch error:', err)
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-[var(--color-text-muted)]">Loading n8n demos...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-red-400">Error: {error}</div>
      </div>
    )
  }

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
          {workflows.length === 0 ? (
            <div className="text-center text-[var(--color-text-muted)] py-20">
              <p className="text-xl">No n8n demos available yet.</p>
              <p className="text-sm mt-2">Add one from the admin panel: <br />
                <span className="text-[var(--color-primary-light)]">https://trivexa-labs.onrender.com/admin/n8n_demo/n8ndemo/</span>
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workflows.map(wf => (
                <Link 
                  key={wf.slug} 
                  to={`/n8n-demos/${wf.slug}`} 
                  className="glass-card overflow-hidden group hover:border-[var(--color-primary)]/30 transition-all duration-300"
                >
                  <div className="aspect-video bg-[var(--color-dark)] relative overflow-hidden">
                    {wf.screenshot ? (
                      <img 
                        src={wf.screenshot} 
                        alt={wf.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Zap size={48} className="text-[var(--color-primary)]/30" />
                      </div>
                    )}
                    {wf.demo_video_url && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-14 h-14 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
                          <Play size={24} className="text-white ml-1" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--color-primary-light)] transition-colors">
                      {wf.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-4">
                      {wf.description}
                    </p>
                    {wf.steps && (
                      <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                        <span>{wf.steps} steps</span>
                      </div>
                    )}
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