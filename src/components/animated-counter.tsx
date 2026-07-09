import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect } from 'react'

interface AnimatedCounterProps {
  from: number
  to: number
  duration?: number
  label: string
  suffix?: string
}

export function AnimatedCounter({
  from,
  to,
  duration = 2,
  label,
  suffix = '',
}: AnimatedCounterProps) {
  const count = useMotionValue(from)
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString())

  useEffect(() => {
    const animation = count.animate ? count.animate(to, { duration, ease: 'easeOut' }) : null
    return () => animation?.stop?.()
  }, [count, to, duration])

  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-orange-500 mb-2"
      >
        <motion.span>{rounded}</motion.span>
        <span>{suffix}</span>
      </motion.div>
      <p className="text-slate-600 font-medium">{label}</p>
    </div>
  )
}
