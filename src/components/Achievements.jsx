import { motion } from 'framer-motion'
import { Award, Medal, Star } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { achievementsData } from '../data/officerData'

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24 sm:py-28 bg-[#F5F5F5] dark:bg-[#0B1117] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Recognition &amp; Contributions"
          title="Achievements"
          subtitle="Add only recognitions and contributions that are accurate and appropriate to share publicly."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((ach, idx) => (
            <motion.article
              key={ach.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="group relative p-7 rounded-2xl bg-white dark:bg-[#131E29] border border-slate-200 dark:border-white/10 shadow-md hover:shadow-2xl hover:border-[#FF8C00]/50 transition-all overflow-hidden flex flex-col justify-between"
            >
              {/* Top Red/Amber Accent Strip */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D62828] via-[#FF8C00] to-[#D62828] opacity-80 group-hover:opacity-100" />

              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#D62828]/10 text-[#D62828] dark:text-[#FF8C00] flex items-center justify-center">
                    {idx === 0 ? <Medal className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                  </div>
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#101820] text-[#FF8C00] dark:bg-white/10">
                    {ach.year}
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D62828] dark:text-[#FF8C00] font-semibold">
                  {ach.category}
                </p>

                <h3 className="font-display text-2xl font-bold uppercase text-[#101820] dark:text-white mt-1.5 leading-snug">
                  {ach.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101820] dark:text-slate-200">
                  <Star className="w-3.5 h-3.5 text-[#FF8C00] fill-[#FF8C00]" />
                  {ach.badge}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  Editable entry
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
