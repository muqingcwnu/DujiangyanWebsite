import { motion } from 'framer-motion'
import type { FeatureCard, HeritageCopy } from '../../copy'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'
import { PortalStagger, PortalStaggerItem } from '../portal/PortalReveal'

function FeatureCardView({ card, index }: { card: FeatureCard; index: number }) {
  return (
    <PortalStaggerItem>
      <motion.article
        className="portal-card portal-card-media group h-full"
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      >
        <div className="portal-card-media-wrap">
          <img
            src={card.image}
            alt={card.alt}
            className="portal-card-media-img"
            loading="lazy"
            decoding="async"
          />
          <div className="portal-card-media-shade" />
          <span className="portal-card-media-badge">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="space-y-2 p-4 md:p-5">
          <h3 className="text-base font-semibold text-[var(--color-portal-burgundy-dark)] md:text-lg">
            {card.title}
          </h3>
          <p className="text-xs leading-relaxed text-ink-soft md:text-sm">{card.body}</p>
        </div>
      </motion.article>
    </PortalStaggerItem>
  )
}

type Props = { t: HeritageCopy; locale: 'en' | 'cn' }

export function CoreFeaturesGrid({ t, locale }: Props) {
  return (
    <section id="features" className="portal-section portal-section-alt pad1 scroll-mt-28">
      <div className="wp">
        <PortalSectionTitle
          label={locale === 'cn' ? '特色' : 'Highlights'}
          title={t.featuresTitle}
          subtitle={locale === 'cn' ? 'Features' : 'FEATURES'}
          moreHref="#gallery"
          moreLabel={locale === 'cn' ? '更多' : 'More'}
        />
        <p className="-mt-2 mb-10 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">
          {t.featuresSubtitle}
        </p>
        <PortalStagger className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {t.features.map((card, i) => (
            <FeatureCardView key={card.id} card={card} index={i} />
          ))}
        </PortalStagger>
      </div>
    </section>
  )
}
