import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import GalleryCard from './GalleryCard'
import GalleryFilters from './GalleryFilters'
import GalleryLightbox from './GalleryLightbox'
import { galleryCategories, galleryData } from '../data/galleryData'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeIndex, setActiveIndex] = useState(null)

  const filteredItems = useMemo(
    () =>
      selectedCategory === 'all'
        ? galleryData
        : galleryData.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  )

  const hasImagePlaceholders = filteredItems.some((item) => !item.image)

  return (
    <section
      id="gallery"
      aria-label="Professional activity gallery"
      className="relative overflow-hidden bg-[#071525] py-24 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-tactical-grid opacity-35" />
      <div className="pointer-events-none absolute -right-36 top-24 h-96 w-96 rounded-full bg-[#E63935]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-40 h-96 w-96 rounded-full bg-[#FF8C00]/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Professional Moments"
          title="Behind the Courage"
          subtitle="Professional training, aviation safety, rescue operations and a commitment to protecting lives."
          dark
        />

        <GalleryFilters
          categories={galleryCategories}
          selectedCategory={selectedCategory}
          onSelect={(category) => {
            setSelectedCategory(category)
            setActiveIndex(null)
          }}
        />

        {hasImagePlaceholders && (
          <p className="mb-5 text-center text-xs text-[#AAB7C4]">
            Placeholder cards need approved photographs and captions before publication.
          </p>
        )}

        <motion.div
          layout
          className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={index}
                onOpen={() => setActiveIndex(index)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="mt-20 border-t border-white/10 pt-12 text-center sm:mt-24 sm:pt-16"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF8C00]">
            Preparedness in every detail
          </p>
          <h3 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-5xl">
            Courage in Action. Commitment to Safety.
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#AAB7C4] sm:text-base">
            Every training exercise represents preparation, teamwork and dedication to protecting
            lives.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-7 h-1 w-24 origin-center rounded-full bg-gradient-to-r from-[#E63935] to-[#FF8C00]"
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && filteredItems[activeIndex] && (
          <GalleryLightbox
            items={filteredItems}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
