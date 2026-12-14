import { motion, useReducedMotion } from 'motion/react'

export default function SuccessView({ children, className = '' }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.section
      className={`section success-view ${className}`.trim()}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.32 }}
      aria-live="polite"
    >
      {children}
    </motion.section>
  )
}
