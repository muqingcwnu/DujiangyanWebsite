import { motion } from 'framer-motion'
import { useState } from 'react'
import type { HeritageCopy, Locale } from '../../copy'
import { PortalReveal } from '../portal/PortalReveal'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'

type Props = { t: HeritageCopy; locale: Locale }

export function TodayBridgeSection({ t, locale }: Props) {
  const [failed, setFailed] = useState(false)
  const resolvedSrc = t.todayImage.startsWith('/')
    ? `${import.meta.env.BASE_URL}${t.todayImage.slice(1)}`
    : t.todayImage

  return (
    <section id="today" className="portal-section portal-section-alt pad1 scroll-mt-28">
      <div className="wp">
        <PortalSectionTitle
          label={locale === 'cn' ? '现场' : 'Field'}
          title={t.todayTitle}
          subtitle={locale === 'cn' ? 'Today' : 'TODAY'}
        />

        <div className="portal-split-grid">
          <PortalReveal>
            <div className="max-w-xl">
              <p className="text-base leading-relaxed text-ink-soft md:text-lg">{t.todayBody}</p>
            </div>
          </PortalReveal>

          <PortalReveal delay={0.1}>
            <motion.figure
              className="portal-card portal-card-glow overflow-hidden"
              whileHover={{ scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            >
              <div className="aspect-[16/10] w-full overflow-hidden md:aspect-[16/9]">
                {!failed ? (
                  <img
                    src={resolvedSrc}
                    alt={t.todayAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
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
              <figcaption className="border-t border-ink/10 px-4 py-3 text-sm text-ink-soft md:px-5">
                {t.todayCaption}
              </figcaption>
            </motion.figure>
          </PortalReveal>
        </div>
      </div>
    </section>
  )
}
