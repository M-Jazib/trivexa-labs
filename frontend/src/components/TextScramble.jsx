import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const chars = '!<>-_\\/[]{}—=+*^?#________'

export default function TextScramble({ text, className = '' }) {
  const [display, setDisplay] = useState(text)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    if (!isHovering) {
      setDisplay(text)
      return
    }
    let iteration = 0
    const interval = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((letter, index) => {
            if (index < iteration) return text[index]
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join('')
      )
      if (iteration >= text.length) clearInterval(interval)
      iteration += 1 / 3
    }, 30)
    return () => clearInterval(interval)
  }, [isHovering, text])

  return (
    <motion.span
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={`cursor-pointer ${className}`}
      whileHover={{ color: '#60a5fa' }}
    >
      {display}
    </motion.span>
  )
}