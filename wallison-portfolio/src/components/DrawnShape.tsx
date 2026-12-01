import { motion, useReducedMotion } from 'motion/react'

type Stroke = {
  d: string
  className?: string
  duration?: number
  delay?: number
  ease?: 'easeInOut' | 'easeOut'
  vectorEffect?: 'non-scaling-stroke'
}

const strokeReveal = { hidden: { pathLength: 0 }, visible: { pathLength: 1 } }

export default function DrawnShape({ className, viewBox, paths, speed = 1 }: {
  className: string
  viewBox: string
  paths: Stroke[]
  speed?: number
}) {
  const reduced = useReducedMotion()
  return <motion.svg className={className} viewBox={viewBox} fill="none" aria-hidden="true"
    initial={reduced ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.6 }}>
    {paths.map(path => <motion.path key={path.d} d={path.d} className={path.className}
      vectorEffect={path.vectorEffect} variants={strokeReveal}
      transition={{ duration: reduced ? 0 : (path.duration ?? 1.8) / speed, delay: reduced ? 0 : (path.delay ?? 0) / speed, ease: path.ease ?? 'easeInOut' }} />)}
  </motion.svg>
}
