import { motion } from 'framer-motion'

interface SectionTitleProps {
  title: string
  subtitle?: string
  accent?: string
  align?: 'left' | 'center' | 'right'
}

export function SectionTitle({
  title,
  subtitle,
  accent,
  align = 'center',
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-16 text-${align}`}
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        {title}
        {accent && <span className="text-orange-500"> {accent}</span>}
      </h2>
      {subtitle && <p className="text-xl text-slate-600 max-w-2xl">{subtitle}</p>}
    </motion.div>
  )
}
