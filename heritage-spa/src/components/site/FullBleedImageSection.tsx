import { motion } from 'framer-motion'
import type { Locale } from '../../copy'
import { PortalReveal } from '../portal/PortalReveal'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'

type Props = {
  id: string
  kicker: string
  title: string
  body: string
  src: string
  alt: string
  locale?: Locale
}

export function FullBleedImageSection({ id, kicker, title, body, src, alt, locale = 'en' }: Props) {
  return (
    <section id={id} className="portal-section portal-section-alt pad1 scroll-mt-28">
      <div className="wp">
        <PortalSectionTitle label={kicker} title={title} subtitle={locale === 'cn' ? '专题' : 'FEATURE'} />

        <PortalReveal>
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">{body}</p>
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
          <div className="portal-bleed-frame">
            <div className="portal-bleed-shade" aria-hidden />
            <div className="relative aspect-[21/9] w-full overflow-hidden md:aspect-[24/9]">
              <img src={src} alt={alt} className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
            </div>
          </div>
        </motion.div>
      </PortalReveal>
    </section>
  )
}
