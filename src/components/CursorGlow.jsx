import { useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'

function CursorGlow() {
  const shouldReduceMotion = useReducedMotion()
  const cursorX = useMotionValue(-1000)
  const cursorY = useMotionValue(-1000)
  const glowX = useSpring(cursorX, { stiffness: 35, damping: 25 })
  const glowY = useSpring(cursorY, { stiffness: 35, damping: 25 })
  const ringX = useSpring(cursorX, { stiffness: 500, damping: 35 })
  const ringY = useSpring(cursorY, { stiffness: 500, damping: 35 })
  const ringScale = useSpring(1, { stiffness: 400, damping: 25 })
  const ringOpacity = useMotionValue(0)

  useEffect(() => {
    if (shouldReduceMotion) return undefined

    const handlePointerMove = (event) => {
      if (event.pointerType !== 'mouse') return

      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
      ringOpacity.set(1)

      const target = event.target
      ringScale.set(
        target instanceof Element && target.closest('a, button') ? 2.4 : 1,
      )
    }

    const handlePointerLeave = (event) => {
      if (event.pointerType === 'mouse') ringOpacity.set(0)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [cursorX, cursorY, ringOpacity, ringScale, shouldReduceMotion])

  return (
    <>
      <motion.div
        className="cursor-glow"
        style={{ x: glowX, y: glowY }}
        aria-hidden="true"
      />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY, scale: ringScale, opacity: ringOpacity }}
        aria-hidden="true"
      />
    </>
  )
}

export default CursorGlow
