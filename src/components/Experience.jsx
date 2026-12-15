import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Briefcase, CheckCircle2, Shield } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { experienceData } from '../data/officerData'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const containerRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      className="py-24 sm:py-28 bg-white dark:bg-[#0E161E] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Service Record"
          title="Professional Experience"
          subtitle="Add verified roles, responsibilities and dates. Keep sensitive airport, security and operational details out of the public profile."
        />

        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Static Background Spine */}
          <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-white/10" />

          {/* GSAP Animated Progress Spine */}
          <div
            ref={lineRef}
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#D62828] via-[#FF8C00] to-[#D62828]"
          />

          <div className="space-y-12">
            {experienceData.map((item, idx) => {
              const isEven = idx % 2 === 0
              return (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 mt-1.5 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#101820] border-2 border-[#FF8C00] text-white shadow-lg shadow-[#D62828]/25">
                    {idx === 0 ? (
                      <Shield className="w-4 h-4 text-[#FF8C00]" />
                    ) : (
                      <Briefcase className="w-4 h-4 text-[#D62828]" />
                    )}
                  </div>

                  {/* Card Container */}
                  <div
                    className={`w-full md:w-[calc(50%-2.5rem)] pl-14 md:pl-0 ${
                      isEven ? 'md:pr-6' : 'md:pl-6'
                    }`}
                  >
                    <div className="p-6 sm:p-7 rounded-2xl bg-[#F5F5F5] dark:bg-[#141F2A] border border-slate-200 dark:border-white/10 shadow-md hover:shadow-xl hover:border-[#D62828]/40 transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D62828]/12 text-[#D62828] dark:text-[#FF8C00] font-mono text-xs font-semibold">
                          {item.period}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {item.type}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold uppercase text-[#101820] dark:text-white">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#D62828] dark:text-[#FF8C00] mt-0.5">
                        {item.organization}
                      </p>

                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-slate-200 dark:border-white/10 pt-4">
                        {item.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
