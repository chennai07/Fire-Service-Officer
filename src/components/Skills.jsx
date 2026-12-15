import { motion } from 'framer-motion'
import {
  Flame,
  LifeBuoy,
  ClipboardCheck,
  ShieldAlert,
  HeartPulse,
  FlameKindling,
  Users,
  Plane,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { skillsData } from '../data/officerData'

const ICON_MAP = {
  Flame,
  LifeBuoy,
  ClipboardCheck,
  ShieldAlert,
  HeartPulse,
  FlameKindling,
  Users,
  Plane,
}

export default function Skills() {
  return (
    <section
      id="expertise"
      className="relative py-24 sm:py-28 bg-[#101820] text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-tactical-grid opacity-55 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#D62828]/10 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Aviation Safety &amp; Emergency Readiness"
          title="ARFF Expertise"
          subtitle="Use these editable cards to describe relevant Aircraft Rescue and Fire Fighting capabilities, training and experience. No proficiency scores are assumed."
          dark
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((skill, idx) => {
            const Icon = ICON_MAP[skill.iconName] || Flame
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="group relative p-6 rounded-2xl glass-dark hover:border-[#FF8C00]/55 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D62828]/25 to-[#FF8C00]/15 border border-[#D62828]/40 flex items-center justify-center text-[#FF8C00] group-hover:bg-[#D62828] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {skill.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white group-hover:text-[#FF8C00] transition-colors">
                    {skill.title}
                  </h3>

                  <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
