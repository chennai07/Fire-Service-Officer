import { useState } from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { Clock, Siren, GraduationCap, ShieldCheck } from 'lucide-react'
import { statisticsData } from '../data/officerData'

const STAT_ICONS = {
  years: Clock,
  operations: Siren,
  training: GraduationCap,
  awareness: ShieldCheck,
}

export default function Statistics() {
  const [inView, setInView] = useState(false)

  return (
    <section className="relative py-20 bg-[#101820] text-white overflow-hidden border-y border-white/10">
      <div className="absolute inset-0 bg-tactical-grid opacity-60 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D62828] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF8C00] to-transparent" />

      <motion.div
        onViewportEnter={() => setInView(true)}
        viewport={{ once: true, amount: 0.35 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statisticsData.map((stat, idx) => {
            const Icon = STAT_ICONS[stat.id] || ShieldCheck
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative p-6 rounded-2xl glass-dark group hover:border-[#FF8C00]/50 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D62828]/25 to-[#FF8C00]/20 border border-[#D62828]/35 flex items-center justify-center text-[#FF8C00] group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    0{idx + 1} // EDITABLE
                  </span>
                </div>

                <div className="font-display text-5xl font-extrabold tracking-tight text-white">
                  {stat.value !== null && inView ? (
                    <CountUp
                      end={stat.value}
                      duration={2.4}
                      separator=","
                      suffix={stat.suffix}
                    />
                  ) : (
                    stat.value === null ? '—' : `0${stat.suffix}`
                  )}
                </div>

                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#FF8C00] mt-2">
                  {stat.label}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{stat.detail}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
