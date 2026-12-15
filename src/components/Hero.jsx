import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ChevronDown, Mail, ShieldCheck, Flame, Plane, UserRound } from 'lucide-react'
import { officerProfile } from '../data/officerData'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef(null)
  const bgRef = useRef(null)
  const [phraseIndex, setPhraseIndex] = useState(0)

  // Rotate animated intro statement
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % officerProfile.heroIntroPhrases.length)
    }, 4200)
    return () => clearInterval(timer)
  }, [])

  // GSAP subtle background zoom & scroll parallax
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.12 },
        {
          scale: 1.0,
          duration: 2.2,
          ease: 'power2.out',
        }
      )

      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-[#101820] text-white"
    >
      {/* Background Photography with GSAP zoom + parallax */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          ref={bgRef}
          src={officerProfile.images.heroBg}
          alt="Airport crash tender on the apron at Budapest Airport"
          className="w-full h-full object-cover object-center will-change-transform"
        />
        {/* Cinematic Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/78 to-[#101820]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-transparent to-[#101820]/65" />
        <div className="absolute inset-0 bg-tactical-grid opacity-55" />
      </div>

      {/* Subtle Ambient Ember Glow */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#D62828]/20 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-[#FF8C00]/15 blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-dark text-xs font-mono uppercase tracking-[0.18em] text-[#FF8C00]"
            >
              <Flame className="w-4 h-4 text-[#D62828]" />
              <span>INDIAN AIRPORT FIRE &amp; RESCUE SERVICES</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-wide leading-[0.98] text-white"
            >
              PROTECTING LIVES.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] via-[#FFB703] to-white">
                SECURING THE SKIES.
              </span>{' '}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="text-xl sm:text-2xl font-medium text-slate-200 max-w-2xl leading-snug"
            >
              {officerProfile.heroSubtitle}
            </motion.p>

            {/* Animated Introduction Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="min-h-[3.5rem] flex items-center border-l-2 border-[#FF8C00] pl-4"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={phraseIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl"
                >
                  {officerProfile.heroIntroPhrases[phraseIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#D62828] to-[#b91c1c] hover:from-[#e03131] hover:to-[#D62828] text-white font-semibold text-sm uppercase tracking-wider shadow-xl shadow-[#D62828]/30 transition-all cursor-pointer"
              >
                <span>View My Profile</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('expertise')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl glass-dark hover:border-[#FF8C00]/60 text-white font-semibold text-sm uppercase tracking-wider transition-all cursor-pointer"
              >
                <Plane className="w-4 h-4 text-[#FF8C00]" />
                <span>Explore ARFF Expertise</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-white/15 hover:border-white/35 text-slate-200 hover:text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#FF8C00]" />
                <span>Get in touch</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Officer Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Outer Tactical Frame Glow */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-[#D62828]/50 via-[#FF8C00]/30 to-white/10 blur-md opacity-70" />

              <div className="relative rounded-3xl overflow-hidden glass-dark p-2.5 shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-gradient-to-br from-[#123B5D] via-[#0B223B] to-[#071B33]">
                  {officerProfile.images.officerPortrait ? (
                    <>
                      <img
                        src={officerProfile.images.officerPortrait}
                        alt={`${officerProfile.fullTitle} portrait`}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071B33] via-[#071B33]/25 to-transparent" />
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-tactical-grid opacity-50" />
                      <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full border border-white/10" />
                      <div className="absolute top-12 -right-5 w-56 h-56 rounded-full border border-[#FF8C00]/20" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center pb-20">
                        <div className="w-40 h-40 rounded-full border border-[#FF8C00]/45 bg-white/5 flex items-center justify-center shadow-[0_0_70px_rgba(255,140,0,0.12)]">
                          <UserRound className="w-24 h-24 text-slate-300/80" strokeWidth={1} />
                        </div>
                        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.24em] text-[#FFB34D]">
                          Add approved officer portrait
                        </p>
                      </div>
                    </>
                  )}

                  <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl glass-dark">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF8C00]">
                        AIRPORT FIRE &amp; RESCUE
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
                        <Plane className="w-3.5 h-3.5 text-[#FF8C00]" />
                        INDIA
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {officerProfile.fullTitle}
                    </h2>
                    <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D62828]" />
                      <span>{officerProfile.rank} · {officerProfile.department}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.button
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="p-1.5 rounded-full border border-white/20 bg-white/5"
        >
          <ChevronDown className="w-4 h-4 text-[#FF8C00]" />
        </motion.div>
      </motion.button>
    </section>
  )
}
