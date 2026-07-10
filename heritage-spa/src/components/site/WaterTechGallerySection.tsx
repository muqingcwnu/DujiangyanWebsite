import { motion } from 'framer-motion'
import type { HeritageCopy, Locale } from '../../copy'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'
import { PortalStagger, PortalStaggerItem } from '../portal/PortalReveal'

type Props = { t: HeritageCopy; locale: Locale }

export function WaterTechGallerySection({ t, locale }: Props) {
  return (
    <section id="water-tech" className="portal-section pad1 scroll-mt-28">
      <div className="wp">
        <PortalSectionTitle
          label={t.nav.water}
          title={t.waterTechTitle}
          subtitle={locale === 'cn' ? 'Water Tech' : 'TECH'}
        />
        <p className="mb-8 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">{t.waterTechSubtitle}</p>

        <PortalStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.waterTechGallery.map((item, i) => (
            <PortalStaggerItem key={`${item.src}-${i}`}>
              <motion.figure
                className="portal-card group overflow-hidden"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="portal-card-media-img h-full w-full"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="border-t border-ink/10 px-3 py-2 text-xs text-ink-soft md:text-sm">
                  {item.caption}
                </figcaption>
              </motion.figure>
            </PortalStaggerItem>
          ))}
        </PortalStagger>
      </div>
    </section>
  )
}
