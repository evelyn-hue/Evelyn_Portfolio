import { useCallback } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'

function Magnetic({ children }) {
  const shouldReduceMotion = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 })
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 })

  const handlePointerMove = useCallback(
    (event) => {
      if (shouldReduceMotion || event.pointerType !== 'mouse') return

      const rect = event.currentTarget.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2 - x.get()
      const centerY = rect.top + rect.height / 2 - y.get()

      x.set((event.clientX - centerX) * 0.35)
      y.set((event.clientY - centerY) * 0.35)
    },
    [shouldReduceMotion, x, y],
  )

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'mouse') {
      x.set(0)
      y.set(0)
    }
  }

  return (
    <motion.div
      className="magnetic"
      style={{ display: 'inline-flex', x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </motion.div>
  )
}

export default Magnetic
