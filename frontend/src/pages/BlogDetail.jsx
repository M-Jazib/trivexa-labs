import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react'
import { config } from '../config' 

const API_URL = `${config.backendApiUrl}/n8n-demos/`

export default function BlogDetail() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/${slug}/`)
      .then(res => res.json())
      .then(data => {
        setPost(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [slug])

  if (loading) return <div className="pt-32 text-center text-[var(--color-text-muted)]">Loading...</div>
  if (!post) return <div className="pt-32 text-center text-[var(--color-text-muted)]">Post not found.</div>

  return (
    <div className="pt-20">
      <article className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto section-padding">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary-light)] mb-8">
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          {post.image_url && (
            <div className="aspect-video rounded-2xl overflow-hidden mb-10 bg-[var(--color-bg-elevated)]">
              <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="flex items-center gap-4 text-sm text-[var(--color-text-muted)] mb-6">
            <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(post.created_at).toLocaleDateString()}</span>
            <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 tracking-tight">{post.title}</h1>

          <div className="prose prose-invert max-w-none">
            <div className="text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-wrap text-lg">
              {post.content}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--color-border)]">
            <div className="flex items-center gap-2 flex-wrap">
              {post.tags?.map((tag, i) => (
                <span key={i} className="flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border)]">
                  <Tag size={10} /> {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}