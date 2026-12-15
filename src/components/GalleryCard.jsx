import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Expand, Image as ImageIcon } from 'lucide-react'

const ASPECT_CLASSES = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[4/3]',
}

const GalleryCard = forwardRef(function GalleryCard({ item, index, onOpen }, ref) {
  const aspectClass = ASPECT_CLASSES[item.aspect] || ASPECT_CLASSES.landscape

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3) }}
      className="group relative"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${item.title}`}
        className={`relative block w-full ${aspectClass} overflow-hidden rounded-2xl border border-white/10 bg-[#10243A] text-left shadow-[0_18px_50px_rgba(0,0,0,0.2)] transition-[border-color,box-shadow] duration-300 hover:border-[#FF8C00]/55 hover:shadow-[0_24px_70px_rgba(0,0,0,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#071525]`}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.description}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] group-focus-visible:scale-[1.025]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_20%_20%,rgba(255,140,0,0.12),transparent_38%),linear-gradient(145deg,#10243A,#071525)] text-slate-400">
            <ImageIcon className="h-9 w-9 text-[#FF8C00]" strokeWidth={1.3} />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
              Add approved image
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#071525] via-[#071525]/35 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#071525]/40 to-transparent" />

        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#071525]/65 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#FFD08A] backdrop-blur-md">
          {item.category}
        </span>

        <span
          aria-hidden="true"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#071525]/60 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-4 w-4 text-[#FF8C00]" />
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <motion.h3
            initial={false}
            className="font-display text-2xl font-bold uppercase leading-tight tracking-wide text-white transition-transform duration-300 group-hover:-translate-y-1"
          >
            {item.title}
          </motion.h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#C3CFDA]">
            {item.description}
          </p>
        </div>
      </button>
    </motion.article>
  )
})

export default GalleryCard
