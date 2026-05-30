import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  style?: React.CSSProperties
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const words = text.split(' ')

  return (
    <p ref={ref} className={className} style={{ ...style, display: 'flex', flexWrap: 'wrap', gap: '0 0.25em' }}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: 'inline-flex' }}>
          {word.split('').map((char, ci) => {
            const charIndex = words.slice(0, wi).join('').length + wi + ci
            const totalChars = text.length
            const start = charIndex / totalChars
            const end = Math.min(start + 0.05, 1)
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1])
            return (
              <motion.span key={ci} style={{ opacity }}>
                {char}
              </motion.span>
            )
          })}
        </span>
      ))}
    </p>
  )
}
