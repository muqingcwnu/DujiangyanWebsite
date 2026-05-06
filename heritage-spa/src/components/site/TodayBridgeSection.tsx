import { motion } from 'framer-motion'
import { useState } from 'react'
import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

export function TodayBridgeSection({ t }: Props) {
  const [failed, setFailed] = useState(false)
  const resolvedSrc = t.todayImage.startsWith('/')
    ? `${import.meta.env.BASE_URL}${t.todayImage.slice(1)}`
    : t.todayImage

  return (
    <section id="today" className="scroll-mt-28 border-b border-ink/10 bg-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.today}</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.todayTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.todayBody}</p>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="overflow-hidden rounded-3xl border border-ink/10 bg-paper/60 shadow-[0_28px_90px_-42px_rgba(26,26,26,0.24)] ring-1 ring-black/5"
        >
          <div className="aspect-[16/10] w-full overflow-hidden md:aspect-[16/9]">
            {!failed ? (
              <img
                src={resolvedSrc}
                alt={t.todayAlt}
                className="h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
              />
            ) : (
              <div className="flex h-full min-h-[12rem] items-center justify-center bg-paper/80 px-4 text-center text-sm text-ink-soft">
                {resolvedSrc}
              </div>
            )}
          </div>
          <figcaption className="border-t border-ink/10 bg-paper/70 px-4 py-3 text-sm text-ink-soft backdrop-blur-sm md:px-5">
            {t.todayCaption}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}

