import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function GlowCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }
    
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', updateMousePosition)
    document.body.addEventListener('mouseleave', handleMouseLeave)
    document.body.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', updateMousePosition)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
      document.body.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [isVisible])

  // Only show on desktop (lg and above)
  if (typeof window !== 'undefined' && window.innerWidth < 1024) return null

  return (
    <motion.div
      className="fixed pointer-events-none z-[100] hidden lg:block"
      animate={{
        x: mousePosition.x - 100,
        y: mousePosition.y - 100,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ 
        type: 'spring', 
        damping: 25, 
        stiffness: 150,
        mass: 0.5 
      }}
    >
      <div className="w-[200px] h-[200px] rounded-full bg-[var(--color-primary)]/10 blur-[80px]" />
    </motion.div>
  )
}