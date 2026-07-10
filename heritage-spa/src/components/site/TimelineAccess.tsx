import { motion } from 'framer-motion'
import type { HeritageCopy } from '../../copy'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'
import { PortalStagger, PortalStaggerItem } from '../portal/PortalReveal'

type Props = { t: HeritageCopy; locale?: 'en' | 'cn' }

export function TimelineAccess({ t, locale = 'en' }: Props) {
  return (
    <section id="timeline" className="portal-section pad1 scroll-mt-28">
      <div className="wp">
        <PortalSectionTitle
          label={locale === 'cn' ? '历程' : 'History'}
          title={t.timelineTitle}
          subtitle={locale === 'cn' ? 'Timeline' : 'TIMELINE'}
        />
        <p className="-mt-2 mb-10 max-w-3xl text-base text-ink-soft md:text-lg">{t.timelineSubtitle}</p>

        <PortalStagger className="portal-timeline grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.milestones.map((m) => (
            <PortalStaggerItem key={m.year}>
              <motion.li
                className="portal-card portal-timeline-item list-none p-5 md:p-6"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              >
                <div className="portal-timeline-year-wrap">
                  <span className="portal-timeline-dot" aria-hidden />
                  <p className="portal-timeline-year">{m.year}</p>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[var(--color-portal-burgundy-dark)]">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft md:text-base">{m.body}</p>
              </motion.li>
            </PortalStaggerItem>
          ))}
        </PortalStagger>
      </div>
    </section>
  )
}
