import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { Locale } from '../../copy'
import { api, type HeritageSection } from '../../api/client'
import { PortalReveal, PortalStagger, PortalStaggerItem } from '../portal/PortalReveal'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'

type Props = { locale: Locale }

export function ApiHeritageSection({ locale }: Props) {
  const [sections, setSections] = useState<HeritageSection[]>([])
  const [error, setError] = useState('')
  const [activeSide, setActiveSide] = useState(0)

  useEffect(() => {
    api
      .listHeritage(false)
      .then(setSections)
      .catch(() => setError('Could not load content from Spring Boot API.'))
  }, [])

  if (error) return null
  if (!sections.length) return null

  const sideItems = sections.slice(1, 5)

  return (
    <section id="api-heritage" className="portal-section portal-section-news pad1">
      <div className="portal-section-bg" aria-hidden />
      <div className="wp relative">
        <PortalSectionTitle
          label={locale === 'cn' ? '动态' : 'Live'}
          title={locale === 'cn' ? '要闻' : 'News'}
          subtitle={locale === 'cn' ? 'News' : 'NEWS'}
          centered
        />

        <div className="portal-news-row">
          <PortalReveal delay={0.05}>
            <motion.article
              className="portal-card portal-card-featured p-6 md:p-8"
              whileHover={{ scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            >
              <span className="portal-news-tag">{locale === 'cn' ? '头条' : 'Headline'}</span>
              <h3 className="text-xl font-semibold text-[var(--color-portal-burgundy-dark)] md:text-2xl">
                {locale === 'cn' ? sections[0].titleCn : sections[0].titleEn}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft md:text-base">
                {locale === 'cn' ? sections[0].bodyCn : sections[0].bodyEn}
              </p>
            </motion.article>
          </PortalReveal>

          <PortalStagger className="portal-news-list grid gap-3">
            {sideItems.map((s, i) => (
              <PortalStaggerItem key={s.id}>
                <motion.div
                  className={`portal-card portal-news-item p-4 md:p-5 ${activeSide === i ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveSide(i)}
                  onFocus={() => setActiveSide(i)}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                >
                  <div className="portal-news-item-inner">
                    <div className="portal-news-date">
                      <div className="portal-news-date-ring" aria-hidden />
                      <span className="portal-news-date-num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="portal-news-date-sub">2026</span>
                    </div>
                    <div className="portal-news-item-text">
                      <h4 className="text-base font-semibold text-ink md:text-lg">
                        {locale === 'cn' ? s.titleCn : s.titleEn}
                      </h4>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                        {locale === 'cn' ? s.bodyCn : s.bodyEn}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </PortalStaggerItem>
            ))}
          </PortalStagger>
        </div>
      </div>
    </section>
  )
}
