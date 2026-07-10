import { motion } from 'framer-motion'
import type { HeritageCopy, Locale } from '../../copy'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'
import { PortalStagger, PortalStaggerItem } from '../portal/PortalReveal'

type Props = { t: HeritageCopy; locale: Locale }

export function DujiangyanArchitectureGallery({ t, locale }: Props) {
  return (
    <section id="dujiangyan-gallery" className="portal-section portal-section-alt pad1 scroll-mt-28">
      <div className="wp">
        <PortalSectionTitle
          label={t.nav.dujiangyan}
          title={t.dujiangyanGalleryTitle}
          subtitle={locale === 'cn' ? 'Gallery' : 'GALLERY'}
        />
        <p className="mb-8 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">{t.dujiangyanGallerySubtitle}</p>

        <PortalStagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {t.dujiangyanGallery.map((item, i) => (
            <PortalStaggerItem key={`${item.src}-${i}`}>
              <motion.figure
                className="portal-card group overflow-hidden"
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              >
                <div className="aspect-square w-full overflow-hidden">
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
