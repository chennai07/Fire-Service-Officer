import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Menu, X, Sun, Moon, Mail } from 'lucide-react'
import { officerProfile } from '../data/officerData'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'experience', label: 'Experience', path: '/experience' },
  { id: 'expertise', label: 'ARFF Expertise', path: '/expertise' },
  { id: 'certifications', label: 'Training', path: '/certifications' },
  { id: 'achievements', label: 'Achievements', path: '/achievements' },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
  { id: 'contact', label: 'Contact', path: '/contact' },
]

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const matched = NAV_ITEMS.find((item) => item.path === location.pathname)
    if (matched && location.pathname !== '/') {
      const target = document.getElementById(matched.id)
      target?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.pathname])

  const handleNavClick = (item) => {
    setMobileOpen(false)
    setActiveSection(item.id)
    if (location.pathname !== item.path) {
      navigate(item.path, { replace: false })
    }
    const target = document.getElementById(item.id)
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#101820]/95 backdrop-blur-md shadow-2xl border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#101820]/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Emblem */}
        <button
          onClick={() => handleNavClick(NAV_ITEMS[0])}
          className="flex items-center gap-3 text-left group cursor-pointer"
          aria-label="Go to top"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#D62828] to-[#FF8C00] text-white shadow-lg shadow-[#D62828]/30 group-hover:scale-105 transition-transform">
            <Shield className="w-5 h-5" strokeWidth={2.2} />
          </div>
          <div>
            <p className="font-display text-lg sm:text-xl font-extrabold tracking-wider uppercase text-white leading-none">
              {officerProfile.name}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8C00] mt-0.5">
              {officerProfile.rank}
            </p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-2 bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#D62828] to-[#FF8C00]"
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden xl:flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:text-white hover:border-[#FF8C00]/60 transition-colors cursor-pointer"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#FF8C00]" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => handleNavClick(NAV_ITEMS.find((item) => item.id === 'contact'))}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D62828] to-[#b91c1c] hover:from-[#e03131] hover:to-[#D62828] text-white text-xs font-semibold uppercase tracking-wider shadow-lg shadow-[#D62828]/25 transition-all cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg border border-white/15 bg-white/5 text-slate-200 cursor-pointer"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#FF8C00]" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg border border-white/15 bg-white/10 text-white cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden bg-[#101820]/98 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-4 py-5 space-y-1.5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => handleNavClick(item)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#D62828]/20 text-white border border-[#D62828]/40'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#FF8C00]" />}
                  </motion.button>
                )
              })}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
