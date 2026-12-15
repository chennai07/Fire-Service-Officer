import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Image as ImageIcon, MapPin, X } from 'lucide-react'

export default function GalleryLightbox({ items, activeIndex, setActiveIndex }) {
  const activeItem = items[activeIndex]
  const activeIndexRef = useRef(activeIndex)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const touchStartX = useRef(null)
  activeIndexRef.current = activeIndex

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null)
        return
      }

      if (event.key === 'ArrowRight' && items.length > 1) {
        setActiveIndex((activeIndexRef.current + 1) % items.length)
      }

      if (event.key === 'ArrowLeft' && items.length > 1) {
        setActiveIndex((activeIndexRef.current - 1 + items.length) % items.length)
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus instanceof HTMLElement && previousFocus.focus()
    }
  }, [items.length, setActiveIndex])

  const move = (offset) => {
    if (items.length < 2) return
    setActiveIndex((activeIndexRef.current + offset + items.length) % items.length)
  }

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const delta = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) > 55) move(delta < 0 ? 1 : -1)
  }

  if (!activeItem) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) setActiveIndex(null)
      }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#030A12]/95 p-3 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-lightbox-title"
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[94dvh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/10 bg-[#071525] shadow-[0_32px_120px_rgba(0,0,0,0.65)] focus:outline-none"
      >
        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-3 sm:p-4">
          <span className="rounded-full border border-white/10 bg-[#071525]/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFD08A] backdrop-blur-md">
            {activeItem.category}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image viewer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#071525]/75 text-white backdrop-blur-md transition-colors hover:border-[#E63935] hover:bg-[#E63935] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C00]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          className="relative flex min-h-[38vh] items-center justify-center overflow-hidden bg-[#030A12]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {activeItem.image ? (
            <img
              src={activeItem.image}
              alt={activeItem.description}
              decoding="async"
              className="max-h-[68vh] w-full select-none object-contain"
            />
          ) : (
            <div className="flex min-h-[38vh] flex-col items-center justify-center gap-4 px-6 text-center text-slate-300">
              <ImageIcon className="h-12 w-12 text-[#FF8C00]" strokeWidth={1.3} />
              <p className="font-mono text-xs uppercase tracking-[0.18em]">
                Add an approved image before publishing
              </p>
            </div>
          )}

          {items.length > 1 && (
            <>
              <motion.button
                type="button"
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => move(-1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#071525]/75 text-white backdrop-blur-md transition-colors hover:border-[#FF8C00] hover:text-[#FFB34D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C00] sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => move(1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#071525]/75 text-white backdrop-blur-md transition-colors hover:border-[#FF8C00] hover:text-[#FFB34D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C00] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </>
          )}
        </div>

        <div className="border-t border-white/10 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8C00]">
                Professional Moments
              </p>
              <h2
                id="gallery-lightbox-title"
                className="mt-1 font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl"
              >
                {activeItem.title}
              </h2>
            </div>
            {activeItem.location && (
              <span className="inline-flex items-center gap-2 text-xs text-[#AAB7C4]">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF8C00]" />
                {activeItem.location}
              </span>
            )}
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#AAB7C4] sm:text-base">
            {activeItem.description}
          </p>
          {items.length > 1 && (
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              <span className="ml-3 hidden sm:inline">Use arrow keys or swipe to navigate</span>
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
