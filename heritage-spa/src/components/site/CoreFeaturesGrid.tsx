import { motion } from 'framer-motion'
import type { FeatureCard, HeritageCopy } from '../../copy'

function FeatureCardView({ card, index }: { card: FeatureCard; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
      className="relative overflow-hidden rounded-2xl border border-ink/10 bg-paper/70 shadow-[0_18px_50px_-28px_rgba(26,26,26,0.2)] ring-1 ring-black/5"
    >
      <div className="relative h-36 w-full overflow-hidden sm:h-40 md:h-44">
        <img
          src={card.image}
          alt={card.alt}
          className="h-full w-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-transparent opacity-80" />
      </div>
      <div className="relative space-y-2 p-4 md:p-5">
        <h3 className="text-base font-semibold text-ink md:text-lg">{card.title}</h3>
        <p className="text-xs leading-relaxed text-ink-soft md:text-sm">{card.body}</p>
      </div>
    </motion.article>
  )
}

type Props = { t: HeritageCopy }

export function CoreFeaturesGrid({ t }: Props) {
  return (
    <section id="features" className="scroll-mt-28 border-b border-ink/10 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.features}</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.featuresTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.featuresSubtitle}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {t.features.map((card, i) => (
            <FeatureCardView key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
