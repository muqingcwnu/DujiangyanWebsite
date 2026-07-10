import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { Locale } from '../../copy'
import { api, type GalleryItem, type HeritageSection, type TimelineEvent } from '../../api/client'
import { PortalNoticeBoard } from './PortalNoticeBoard'
import { PortalReveal, PortalStagger, PortalStaggerItem } from './PortalReveal'
import { PortalSectionTitle } from './PortalSectionTitle'

type TabId = 'news' | 'gallery' | 'timeline'

const TABS: Record<Locale, { id: TabId; label: string }[]> = {
  en: [
    { id: 'news', label: 'Headlines' },
    { id: 'gallery', label: 'Spotlight' },
    { id: 'timeline', label: 'Milestones' },
  ],
  cn: [
    { id: 'news', label: '要闻' },
    { id: 'gallery', label: '影像' },
    { id: 'timeline', label: '大事记' },
  ],
}

type Props = { locale: Locale }

export function PortalTabbedUpdates({ locale }: Props) {
  const [tab, setTab] = useState<TabId>('news')
  const [heritage, setHeritage] = useState<HeritageSection[]>([])
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [timeline, setTimeline] = useState<TimelineEvent[]>([])
  const [error, setError] = useState('')
  const [activeSide, setActiveSide] = useState(0)

  useEffect(() => {
    Promise.all([api.listHeritage(false), api.listGallery(), api.listTimeline()])
      .then(([h, g, t]) => {
        setHeritage(h)
        setGallery(g)
        setTimeline(t)
      })
      .catch(() => setError('Could not load live updates from Spring Boot API.'))
  }, [])

  if (error) return null
  if (!heritage.length && !gallery.length && !timeline.length) return null

  const tabs = TABS[locale]
  const sideItems = heritage.slice(1, 5)

  return (
    <section id="updates" className="portal-section portal-section-news pad1">
      <div className="portal-section-bg" aria-hidden />
      <div className="wp relative">
        <PortalSectionTitle
          label={locale === 'cn' ? '动态' : 'Live'}
          title={locale === 'cn' ? '最新动态' : 'Latest updates'}
          subtitle={locale === 'cn' ? 'Updates' : 'UPDATES'}
          centered
        />

        <div className="portal-updates-layout">
          <div className="portal-updates-main">
            <div className="portal-tabs" role="tablist" aria-label={locale === 'cn' ? '动态分类' : 'Update categories'}>
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  className={`portal-tab ${tab === t.id ? 'is-active' : ''}`}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                  {tab === t.id ? (
                    <motion.span layoutId="portal-tab-underline" className="portal-tab-underline" aria-hidden />
                  ) : null}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {tab === 'news' ? (
                <motion.div
                  key="news"
                  className="portal-news-row"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <PortalReveal delay={0.05}>
                    <motion.article
                      className="portal-card portal-card-featured p-6 md:p-8"
                      whileHover={{ scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    >
                      <span className="portal-news-tag">{locale === 'cn' ? '头条' : 'Headline'}</span>
                      <h3 className="text-xl font-semibold text-[var(--color-portal-burgundy-dark)] md:text-2xl">
                        {locale === 'cn' ? heritage[0]?.titleCn : heritage[0]?.titleEn}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-ink-soft md:text-base">
                        {locale === 'cn' ? heritage[0]?.bodyCn : heritage[0]?.bodyEn}
                      </p>
                      {heritage[0]?.imageUrl ? (
                        <div className="portal-tab-featured-img mt-5 overflow-hidden rounded-lg">
                          <img
                            src={heritage[0].imageUrl}
                            alt=""
                            className="h-44 w-full object-cover md:h-52"
                            loading="lazy"
                          />
                        </div>
                      ) : null}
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
                </motion.div>
              ) : null}

              {tab === 'gallery' ? (
                <motion.div
                  key="gallery"
                  className="portal-tab-gallery grid gap-4 sm:grid-cols-2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  {gallery.map((item, i) => (
                    <motion.figure
                      key={item.id}
                      className="portal-card group overflow-hidden"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      whileHover={{ y: -4 }}
                    >
                      <div className="portal-card-media-wrap aspect-[16/10]">
                        <img
                          src={item.src}
                          alt={locale === 'cn' ? item.altCn : item.altEn}
                          className="portal-card-media-img"
                          loading="lazy"
                        />
                        <div className="portal-card-media-shade" />
                        <span className="portal-card-media-badge">{item.category}</span>
                      </div>
                      <figcaption className="p-4">
                        <p className="text-sm leading-relaxed text-ink-soft">
                          {locale === 'cn' ? item.captionCn : item.captionEn}
                        </p>
                      </figcaption>
                    </motion.figure>
                  ))}
                </motion.div>
              ) : null}

              {tab === 'timeline' ? (
                <motion.ul
                  key="timeline"
                  className="portal-timeline portal-tab-timeline grid gap-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  {timeline.map((ev, i) => (
                    <motion.li
                      key={ev.id}
                      className="portal-card portal-timeline-item p-5 md:p-6"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.4 }}
                    >
                      <div className="portal-timeline-year-wrap">
                        <span className="portal-timeline-dot" aria-hidden />
                        <p className="portal-timeline-year">{ev.eventYear}</p>
                      </div>
                      <h4 className="mt-3 text-lg font-semibold text-ink">
                        {locale === 'cn' ? ev.titleCn : ev.titleEn}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {locale === 'cn' ? ev.bodyCn : ev.bodyEn}
                      </p>
                    </motion.li>
                  ))}
                </motion.ul>
              ) : null}
            </AnimatePresence>
          </div>

          <PortalNoticeBoard locale={locale} />
        </div>
      </div>
    </section>
  )
}
