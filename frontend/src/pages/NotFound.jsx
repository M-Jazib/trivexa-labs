import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center section-padding">
        <div className="relative mb-8">
          <div className="text-8xl md:text-9xl font-bold gradient-text font-['Space_Grotesk'] opacity-20">
            404
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 flex items-center justify-center border border-[var(--color-border)]">
              <span className="text-4xl font-bold text-white">?</span>
            </div>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
          Looks like this page doesn't exist. The page you are looking for might have been moved or deleted.
        </p>

        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <Home size={18} />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
