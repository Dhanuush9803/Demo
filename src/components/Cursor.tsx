import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

type CursorState = {
  variant: 'default' | 'hover' | 'view'
  label: string
}

export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  const dotX = useSpring(x, { stiffness: 900, damping: 48, mass: 0.25 })
  const dotY = useSpring(y, { stiffness: 900, damping: 48, mass: 0.25 })
  const ringX = useSpring(x, { stiffness: 170, damping: 20, mass: 0.45 })
  const ringY = useSpring(y, { stiffness: 170, damping: 20, mass: 0.45 })

  const [cursor, setCursor] = useState<CursorState>({ variant: 'default', label: '' })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)

      const target = event.target instanceof Element ? event.target : null
      const labelled = target?.closest<HTMLElement>('[data-cursor]')
      let next: CursorState = { variant: 'default', label: '' }

      if (labelled) {
        const label = labelled.dataset.cursor ?? ''
        const variant = (labelled.dataset.cursorVariant as CursorState['variant']) || 'view'
        next = { variant, label }
      } else if (target?.closest('a, button, [role="button"], input, textarea')) {
        next = { variant: 'hover', label: '' }
      }

      setCursor((prev) =>
        prev.variant === next.variant && prev.label === next.label ? prev : next,
      )
    }

    const handleDown = () => setCursor({ variant: 'default', label: '' })
    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerdown', handleDown, { passive: true })
    document.documentElement.addEventListener('pointerleave', handleLeave)
    document.documentElement.addEventListener('pointerenter', handleEnter)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
      document.documentElement.removeEventListener('pointerleave', handleLeave)
      document.documentElement.removeEventListener('pointerenter', handleEnter)
    }
  }, [x, y])

  return (
    <div className={`cursor ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY }}>
        <div className={`cursor-ring-inner is-${cursor.variant}`}>
          <span>{cursor.label}</span>
        </div>
      </motion.div>
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY }}>
        <div className={`cursor-dot-inner is-${cursor.variant}`} />
      </motion.div>
    </div>
  )
}
