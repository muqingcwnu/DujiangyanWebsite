import { motion } from 'framer-motion'
import { useState } from 'react'
import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

export function MapSection({ t }: Props) {
  const [failed, setFailed] = useState(false)
  const resolvedSrc = t.mapImage.startsWith('/')
    ? `${import.meta.env.BASE_URL}${t.mapImage.slice(1)}`
    : t.mapImage
  return (
    <section id="map" className="scroll-mt-28 border-b border-ink/10 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.map}</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.mapTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.mapBody}</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto mt-10 max-w-[92rem] px-3 sm:px-6"
      >
        <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-paper shadow-[0_34px_110px_-54px_rgba(26,26,26,0.28)] ring-1 ring-black/5">
          <div className="relative aspect-[21/12] w-full bg-[linear-gradient(135deg,rgba(26,26,26,0.04),rgba(69,181,173,0.06),rgba(26,26,26,0.03))] md:aspect-[24/12]">
            {!failed ? (
              <img
                src={resolvedSrc}
                alt={t.mapAlt}
                className="h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-ink/70">
                <div>
                  <div className="font-semibold">{t.mapAlt}</div>
                  <div className="mt-1 text-xs text-ink/60">Missing image: {resolvedSrc}</div>
                </div>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-water/20" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

