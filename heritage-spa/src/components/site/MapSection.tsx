import { motion } from 'framer-motion'
import { useState } from 'react'
import type { HeritageCopy, Locale } from '../../copy'
import { PortalReveal } from '../portal/PortalReveal'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'

type Props = { t: HeritageCopy; locale: Locale }

export function MapSection({ t, locale }: Props) {
  const [failed, setFailed] = useState(false)
  const resolvedSrc = t.mapImage.startsWith('/')
    ? `${import.meta.env.BASE_URL}${t.mapImage.slice(1)}`
    : t.mapImage

  return (
    <section id="map" className="portal-section pad1 scroll-mt-28">
      <div className="wp">
        <PortalSectionTitle
          label={locale === 'cn' ? '位置' : 'Location'}
          title={t.mapTitle}
          subtitle={locale === 'cn' ? 'Map' : 'MAP'}
        />

        <PortalReveal>
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">{t.mapBody}</p>
        </PortalReveal>
      </div>

      <PortalReveal delay={0.08}>
        <motion.div
          className="portal-bleed-wrap"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="portal-bleed-frame portal-map-frame">
            <div className="relative aspect-[21/12] w-full md:aspect-[24/12]">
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
      </PortalReveal>
    </section>
  )
}
