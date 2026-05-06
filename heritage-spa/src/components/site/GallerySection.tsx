import { motion } from 'framer-motion'
import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

export function GallerySection({ t }: Props) {
  return (
    <section id="gallery" className="scroll-mt-28 border-b border-ink/10 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.gallery}</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.galleryTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.gallerySubtitle}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {t.gallery.map((item, i) => (
            <motion.figure
              key={item.src + i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.25) }}
              className="overflow-hidden rounded-xl border border-ink/10 bg-paper/60 shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="border-t border-ink/10 px-2 py-1.5 text-xs text-ink-soft md:text-sm">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
