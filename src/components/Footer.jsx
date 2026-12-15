import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, ArrowUp, Mail, Phone } from 'lucide-react'
import { officerProfile } from '../data/officerData'

export default function Footer() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer className="relative bg-[#101820] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            {/* Brand Summary */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D62828] to-[#FF8C00] flex items-center justify-center text-white">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold uppercase text-white leading-none">
                    {officerProfile.fullTitle}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF8C00] mt-1">
                    {officerProfile.department}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                A portfolio template for aviation safety, Aircraft Rescue and Fire Fighting, and
                airport emergency response. Replace every sample detail before publishing.
              </p>
              <p className="text-xs text-slate-500 leading-relaxed max-w-md">
                Airport crash-tender image:{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Airport_crash_tender_-_Rosenbauer_Panther_-_Airport_Budapest_(9437).jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 underline underline-offset-2 hover:text-[#FFB34D]"
                >
                  © Raimond Spekking
                </a>{' '}
                /{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 underline underline-offset-2 hover:text-[#FFB34D]"
                >
                  CC BY-SA 4.0
                </a>{' '}
                via Wikimedia Commons (thumbnail unmodified).
              </p>
              <p className="text-xs text-slate-500 leading-relaxed max-w-md">
                Oslo Airport vehicle image:{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:00_7679_Feuerwehrfahrzeug_-_Norwegen.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 underline underline-offset-2 hover:text-[#FFB34D]"
                >
                  © W. Bulach
                </a>{' '}
                /{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 underline underline-offset-2 hover:text-[#FFB34D]"
                >
                  CC BY-SA 4.0
                </a>{' '}
                via Wikimedia Commons (thumbnail unmodified).
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-3">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white mb-4">
                Navigation
              </h4>
              <ul className="space-y-2 text-sm">
                {[
                  ['About', 'about'],
                  ['Experience', 'experience'],
                  ['ARFF Expertise', 'expertise'],
                  ['Training', 'certifications'],
                  ['Achievements', 'achievements'],
                  ['Gallery', 'gallery'],
                  ['Contact', 'contact'],
                ].map(([label, id]) => (
                    <li key={label}>
                      <a
                        href={`#${id}`}
                        className="hover:text-[#FF8C00] transition-colors"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Social & Resume */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white">
                Connect &amp; Credentials
              </h4>
              <div className="flex items-center gap-3">
                {officerProfile.email && (
                  <a
                    href={`mailto:${officerProfile.email}`}
                    aria-label="Email"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF8C00] hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
                {officerProfile.phone && (
                  <a
                    href={`tel:${officerProfile.phone.replace(/[^+\d]/g, '')}`}
                    aria-label="Phone"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF8C00] hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                )}
              </div>

              {officerProfile.resumeUrl && (
                <a
                  href={officerProfile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 hover:border-[#D62828] text-white text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  <span>Download Resume</span>
                </a>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
            <p>&copy; {new Date().getFullYear()} {officerProfile.fullTitle}.</p>
            <p className="text-slate-400">
              Preparedness &bull; Teamwork &bull; Service
            </p>
          </div>
        </div>
      </footer>

      {/* Back-to-Top Floating Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-gradient-to-br from-[#D62828] to-[#FF8C00] text-white shadow-xl shadow-[#D62828]/35 cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
