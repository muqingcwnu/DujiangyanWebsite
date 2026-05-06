import { motion } from 'framer-motion'
import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

export function DujiangyanArchitectureGallery({ t }: Props) {
  return (
    <section id="dujiangyan" className="scroll-mt-28 border-b border-ink/10 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.dujiangyan}</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.dujiangyanGalleryTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.dujiangyanGallerySubtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {t.dujiangyanGallery.map((item, i) => (
            <motion.figure
              key={`${item.src}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.22) }}
              className="overflow-hidden rounded-2xl border border-ink/10 bg-paper/65 shadow-sm ring-1 ring-black/5"
            >
              <div className="aspect-square w-full overflow-hidden">
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
              </div>
              <figcaption className="border-t border-ink/10 px-3 py-2 text-xs text-ink-soft md:text-sm">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

