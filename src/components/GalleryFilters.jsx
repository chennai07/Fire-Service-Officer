import { LayoutGroup, motion } from 'framer-motion'

export default function GalleryFilters({ categories, selectedCategory, onSelect }) {
  return (
    <div
      role="group"
      aria-label="Filter gallery by activity"
      className="mb-10 -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:overflow-visible sm:px-0"
    >
      <LayoutGroup>
        <div className="flex w-max min-w-full justify-start gap-2 sm:w-auto sm:min-w-0 sm:flex-wrap sm:justify-center">
          {categories.map((category) => {
            const isSelected = selectedCategory === category.value

            return (
              <button
                key={category.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(category.value)}
                className={`relative shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071525] ${
                  isSelected
                    ? 'border-[#FF8C00]/50 bg-[#FF8C00]/10 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="gallery-filter-active"
                    className="absolute inset-0 rounded-full border border-[#FF8C00]/45"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="relative">{category.label}</span>
              </button>
            )
          })}
        </div>
      </LayoutGroup>
    </div>
  )
}
