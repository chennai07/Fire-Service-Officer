import { motion } from 'framer-motion'

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl mb-14 ${alignment}`}
    >
      <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#D62828]/30 bg-[#D62828]/10 mb-4">
        <span className="h-2 w-2 rounded-full bg-[#FF8C00] animate-pulse" />
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D62828] dark:text-[#FF8C00]">
          {eyebrow}
        </span>
      </div>

      <h2
        className={`text-4xl sm:text-5xl font-extrabold uppercase tracking-wide leading-[1.05] ${
          dark ? 'text-white' : 'text-[#101820] dark:text-white'
        }`}
      >
        {title}
      </h2>

      <div
        className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#D62828] to-[#FF8C00] ${
          align === 'left' ? '' : 'mx-auto'
        }`}
      />

      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
