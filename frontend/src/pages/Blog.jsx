import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, User, ArrowRight, Tag } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { config } from '../config' 

const API_URL = `${config.backendApiUrl}/n8n-demos/`

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setPosts(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="pt-20">
      <section className="py-20 lg:py-28 border-b border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto section-padding text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20 mb-6">
            Blog
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Our <span className="gradient-text">Insights</span>
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Thoughts on AI, automation, web development and software engineering.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto section-padding">
          {loading ? (
            <div className="text-center text-[var(--color-text-muted)]">Loading...</div>
          ) : posts.length === 0 ? (
            <div className="text-center text-[var(--color-text-muted)]">No blog posts yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map(post => (
                <Link key={post.slug} to={`/blog/${post.slug}`} className="glass-card glass-card-hover overflow-hidden group">
                  <div className="aspect-video bg-[var(--color-bg-elevated)] relative overflow-hidden">
                    {post.image_url ? (
                      <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-4xl font-bold gradient-text">{post.title.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)] mb-3">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(post.created_at).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--color-primary-light)] transition-colors">{post.title}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] line-clamp-3 mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {post.tags?.map((tag, i) => (
                        <span key={i} className="flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]">
                          <Tag size={10} /> {tag}
                        </span>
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