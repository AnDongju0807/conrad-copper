import { motion, useMotionValue, useSpring } from 'motion/react'
import { useMotion } from './lib/motion.jsx'

export const SPRING = { type: 'spring', stiffness: 260, damping: 22, mass: 0.7 }

export function Logo({ size = 30, label }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden={label ? undefined : true} aria-label={label} role={label ? 'img' : undefined}>
      <circle className="ring" cx="16" cy="16" r="13" fill="none" stroke="#D98C4A" strokeWidth="2.4" strokeDasharray="54 28" strokeLinecap="round" />
      <circle cx="16" cy="16" r="5.4" fill="#2A9A8E" />
      <circle cx="16" cy="16" r="2.1" fill="#F6B068" />
    </svg>
  )
}

/* Card with a spring lift and a soft pointer-tracking light. */
export function Card({ className = '', children, as = 'div', ...rest }) {
  const { paused } = useMotion()
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const Comp = motion[as]
  return (
    <Comp
      className={'card ' + className}
      whileHover={paused ? undefined : { y: -6 }}
      transition={SPRING}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
        e.currentTarget.style.setProperty('--mx', mx.get() + '%')
        e.currentTarget.style.setProperty('--my', my.get() + '%')
      }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/* Button that leans toward the pointer (spring). */
export function MagneticButton({ children, className = '', ...rest }) {
  const { paused } = useMotion()
  const x = useSpring(0, { stiffness: 300, damping: 18 })
  const y = useSpring(0, { stiffness: 300, damping: 18 })
  return (
    <motion.button
      type="button"
      className={'mbtn ' + className}
      style={{ x, y }}
      whileTap={{ scale: 0.94 }}
      onPointerMove={(e) => {
        if (paused) return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.25)
        y.set((e.clientY - r.top - r.height / 2) * 0.35)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

export function Kicker({ n, children }) {
  return (
    <p className="kicker" data-reveal>
      {n && <span className="kicker-n">{n}</span>}
      {children}
    </p>
  )
}
