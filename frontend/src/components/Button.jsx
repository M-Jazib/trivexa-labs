import { Link } from 'react-router-dom'

export default function Button({ 
  children, 
  to, 
  href, 
  variant = 'primary', 
  className = '', 
  onClick,
  type = 'button',
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 text-sm lg:text-base'

  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary-light)] bg-transparent'
  }

  const classes = `${baseClasses} ${variants[variant] || variants.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
