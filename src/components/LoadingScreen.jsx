import { motion, AnimatePresence } from 'framer-motion'
import { Flame } from 'lucide-react'

export default function LoadingScreen({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101820] text-white overflow-hidden"
        >
          <div className="absolute inset-0 bg-tactical-grid opacity-60 pointer-events-none" />
          <div className="absolute w-96 h-96 rounded-full bg-[#D62828]/15 blur-[120px] pointer-events-none" />

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl border border-[#FF8C00]/40 bg-[#182532]/90 shadow-2xl mb-6">
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Flame className="w-10 h-10 text-[#FF8C00]" strokeWidth={2.2} />
              </motion.div>
              <span className="absolute -inset-1 rounded-2xl border border-[#D62828]/30 animate-ping opacity-30" />
            </div>

            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#FF8C00] mb-2">
              Indian Airport Fire &amp; Rescue Services
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-widest uppercase">
              Protecting Lives &bull; Securing the Skies
            </h1>

            <div className="mt-7 w-64 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#D62828] via-[#FF8C00] to-[#FFD166]"
              />
            </div>

            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
              Preparing professional portfolio...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
