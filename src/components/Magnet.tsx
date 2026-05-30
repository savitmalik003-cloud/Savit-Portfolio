import { useRef, type ReactNode } from 'react'

interface MagnetProps {
  children: ReactNode
  padding?: number
  strength?: number
}

export default function Magnet({ children, padding = 150, strength = 3 }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const active = useRef(false)

  function onMouseMove(e: MouseEvent) {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const inZone =
      e.clientX > r.left - padding &&
      e.clientX < r.right + padding &&
      e.clientY > r.top - padding &&
      e.clientY < r.bottom + padding
    if (inZone) {
      el.style.transition = 'transform 0.3s ease-out'
      el.style.transform = `translate3d(${dx / strength}px,${dy / strength}px,0)`
      active.current = true
    } else if (active.current) {
      el.style.transition = 'transform 0.6s ease-in-out'
      el.style.transform = 'translate3d(0,0,0)'
      active.current = false
    }
  }

  return (
    <div
      ref={ref}
      style={{ willChange: 'transform', display: 'inline-block' }}
      onMouseEnter={() => window.addEventListener('mousemove', onMouseMove)}
      onMouseLeave={() => {
        window.removeEventListener('mousemove', onMouseMove)
        if (ref.current) {
          ref.current.style.transition = 'transform 0.6s ease-in-out'
          ref.current.style.transform = 'translate3d(0,0,0)'
        }
        active.current = false
      }}
    >
      {children}
    </div>
  )
}
