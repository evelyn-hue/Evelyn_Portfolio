import { useCallback } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'

function TiltCard({
  as = 'div',
  max = 7,
  spotlight = true,
  className,
  style,
  children,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), { stiffness: 250, damping: 20 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 250, damping: 20 })
  const scale = useSpring(useMotionValue(1), { stiffness: 250, damping: 20 })
  const Component = motion[as]
  const {
    onPointerMove: onPointerMoveProp,
    onPointerLeave: onPointerLeaveProp,
    ...motionProps
  } = rest

  const handlePointerMove = useCallback(
    (event) => {
      onPointerMoveProp?.(event)
      if (shouldReduceMotion || event.pointerType !== 'mouse') return

      const rect = event.currentTarget.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height

      rotateX.set((0.5 - y) * max * 2)
      rotateY.set((x - 0.5) * max * 2)
      scale.set(1.02)
      event.currentTarget.style.setProperty('--mx', `${x * 100}%`)
      event.currentTarget.style.setProperty('--my', `${y * 100}%`)
    },
    [max, onPointerMoveProp, rotateX, rotateY, scale, shouldReduceMotion],
  )

  const handlePointerLeave = useCallback(
    (event) => {
      onPointerLeaveProp?.(event)
      if (event.pointerType === 'mouse') {
        rotateX.set(0)
        rotateY.set(0)
        scale.set(1)
      }
    },
    [onPointerLeaveProp, rotateX, rotateY, scale],
  )

  return (
    <Component
      {...motionProps}
      className={['tilt', spotlight && 'spotlight', className]
        .filter(Boolean)
        .join(' ')}
      style={{
        ...style,
        rotateX,
        rotateY,
        scale,
        transformPerspective: 900,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </Component>
  )
}

export default TiltCard
