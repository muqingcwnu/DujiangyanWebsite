import { motion } from 'framer-motion'
import type { HeritageCopy, Locale } from '../../copy'
import { PortalReveal } from '../portal/PortalReveal'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'

type Props = { t: HeritageCopy; locale: Locale }

export function UnescoSection({ t, locale }: Props) {
  return (
    <section id="unesco" className="portal-section pad1 scroll-mt-28">
      <div className="portal-section-bg" aria-hidden />
      <div className="wp relative">
        <PortalSectionTitle
          label={locale === 'cn' ? '荣誉' : 'Recognition'}
          title={t.unescoTitle}
          subtitle="UNESCO"
          centered
        />

        <PortalReveal>
          <motion.div
            className="portal-card portal-unesco-card p-7 md:p-10"
            whileHover={{ scale: 1.005 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          >
            <div className="portal-split-grid items-center">
              <div className="max-w-3xl">
                <span className="portal-news-tag">{locale === 'cn' ? '世界遗产' : 'World Heritage'}</span>
                <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.unescoBody}</p>
              </div>

              <div className="portal-card overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={t.recognitionImage}
                    alt={t.recognitionAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </PortalReveal>
      </div>
    </section>
  )
}
