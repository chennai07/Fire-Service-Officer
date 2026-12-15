import { motion } from 'framer-motion'
import {
  Award,
  ShieldCheck,
  Compass,
  FileCheck2,
  AlertTriangle,
  Stethoscope,
  Calendar,
  CircleHelp,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { certificationsData } from '../data/officerData'

const CERT_ICONS = {
  Award,
  ShieldCheck,
  Compass,
  FileCheck2,
  AlertTriangle,
  Stethoscope,
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 sm:py-28 bg-white dark:bg-[#0E161E] transition-colors duration-300 border-t border-slate-200 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Training &amp; Qualifications"
          title="Training &amp; Certifications"
          subtitle="Replace each sample with a qualification you have completed. Confirm the issuing authority, dates and status before publishing."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => {
            const Icon = CERT_ICONS[cert.iconName] || Award
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-[#F5F5F5] dark:bg-[#141F2A] border border-slate-200 dark:border-white/10 hover:border-[#D62828]/45 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#101820] text-[#FF8C00] flex items-center justify-center shrink-0 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FF8C00]/10 text-[#9A5700] dark:text-[#FFB34D] font-mono text-[11px] font-semibold">
                      <CircleHelp className="w-3.5 h-3.5" />
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold uppercase text-[#101820] dark:text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#D62828] dark:text-[#FF8C00]" />
                    {cert.date}
                  </span>
                  <span>ID: {cert.credentialId}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
