import { motion } from 'framer-motion'
import type { HeritageCopy } from '../../copy'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'
import { PortalStagger, PortalStaggerItem } from '../portal/PortalReveal'

type Props = { t: HeritageCopy; locale?: 'en' | 'cn' }

export function GallerySection({ t, locale = 'en' }: Props) {
  return (
    <section id="gallery" className="portal-section portal-section-alt pad1 scroll-mt-28">
      <div className="wp">
        <PortalSectionTitle
          label={locale === 'cn' ? '图集' : 'Gallery'}
          title={t.galleryTitle}
          subtitle={locale === 'cn' ? 'Gallery' : 'GALLERY'}
        />
        <p className="-mt-2 mb-10 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">
          {t.gallerySubtitle}
        </p>

        <PortalStagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {t.gallery.map((item, i) => (
            <PortalStaggerItem key={item.src + i}>
              <motion.figure
                className="portal-card portal-card-media group overflow-hidden"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
              >
                <div className="portal-card-media-wrap aspect-[4/3]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="portal-card-media-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="portal-card-media-shade opacity-60" />
                </div>
                <figcaption className="border-t border-[rgba(143,29,29,0.08)] px-3 py-2 text-xs text-ink-soft md:text-sm">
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
