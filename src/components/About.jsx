import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Shield, Flame, Compass, Award } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { aboutData, officerProfile } from '../data/officerData'

gsap.registerPlugin(ScrollTrigger)

const VALUE_ICONS = [Flame, Shield, Compass]

export default function About() {
  const sectionRef = useRef(null)
  const imageWrapRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { y: 26 },
        {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-28 bg-[#F5F5F5] dark:bg-[#0B1117] transition-colors duration-300 overflow-hidden"
    >
      <div className="absolute inset-0 bg-tactical-grid-light dark:bg-tactical-grid pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Profile &amp; Mission"
          title="About the Officer"
          subtitle="A professional profile template for an Indian airport fire-service officer. Personal details and experience are intentionally left editable."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Command Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div ref={imageWrapRef} className="relative">
              <div className="absolute -top-4 -left-4 w-28 h-28 border-t-4 border-l-4 border-[#D62828] rounded-tl-2xl pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-28 h-28 border-b-4 border-r-4 border-[#FF8C00] rounded-br-2xl pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10">
                <img
                  src={officerProfile.images.aboutCommand}
                  alt="Airfield firefighting vehicle at Oslo Airport, illustrative reference image"
                  className="w-full h-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#101820]/95 via-[#101820]/70 to-transparent text-white">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FF8C00]">
                    <Award className="w-4 h-4" />
                    <span>Airfield Firefighting Vehicle · Oslo Airport</span>
                  </div>
                  <p className="text-sm text-slate-200 mt-1">
                    © W. Bulach / CC BY-SA 4.0 via Wikimedia Commons.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Values */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#101820] dark:text-white leading-tight">
              {aboutData.headline}
            </h3>

            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
              {aboutData.summary}
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {aboutData.journey}
            </p>

            {/* Personal Mission Quote */}
            <div className="p-5 rounded-2xl bg-[#101820] text-white border-l-4 border-[#D62828] shadow-lg">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF8C00] mb-1.5">
                Professional Mission
              </p>
              <p className="text-sm sm:text-base italic text-slate-200 leading-relaxed">
                &ldquo;{aboutData.missionStatement}&rdquo;
              </p>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {aboutData.values.map((val, idx) => {
                const Icon = VALUE_ICONS[idx] || Shield
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.12 }}
                    whileHover={{ y: -4 }}
                    className="p-4 rounded-xl bg-white dark:bg-[#131d27] border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#D62828]/10 text-[#D62828] dark:text-[#FF8C00] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-display text-lg font-bold uppercase text-[#101820] dark:text-white">
                      {val.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {val.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
