import { motion } from 'framer-motion'
import type { HeritageCopy, Locale } from '../../copy'
import { PortalReveal, PortalStagger, PortalStaggerItem } from './PortalReveal'
import { PortalSectionTitle } from './PortalSectionTitle'

type LinkItem = { href: string; label: string; icon: string; accent: string }

function buildLinks(t: HeritageCopy): LinkItem[] {
  return [
    { href: '#intro', label: t.nav.intro, icon: '📖', accent: 'gold' },
    { href: '#features', label: t.nav.features, icon: '🌉', accent: 'burgundy' },
    { href: '#timeline', label: t.nav.timeline, icon: '⏳', accent: 'teal' },
    { href: '#gallery', label: t.nav.gallery, icon: '🖼', accent: 'gold' },
    { href: '#unesco', label: t.nav.unesco, icon: '🏛', accent: 'burgundy' },
    { href: '#water', label: t.nav.water, icon: '💧', accent: 'teal' },
    { href: '#dujiangyan', label: t.nav.dujiangyan, icon: '🏔', accent: 'gold' },
    { href: '#map', label: t.nav.map, icon: '🗺', accent: 'burgundy' },
  ]
}

type Props = { t: HeritageCopy; locale: Locale }

export function PortalQuickAccess({ t, locale }: Props) {
  const links = buildLinks(t)

  return (
    <section className="portal-section portal-section-alt pad1">
      <div className="wp">
        <PortalSectionTitle
          label={locale === 'cn' ? '导航' : 'Navigate'}
          title={locale === 'cn' ? '快捷入口' : 'Quick access'}
          subtitle={locale === 'cn' ? 'Quick Links' : 'LINKS'}
          centered
        />

        <PortalStagger className="portal-quick-grid">
          {links.map((link) => (
            <PortalStaggerItem key={link.href}>
              <motion.a
                href={link.href}
                className={`portal-quick-item portal-quick-${link.accent}`}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              >
                <span className="portal-quick-icon" aria-hidden>
                  {link.icon}
                </span>
                <span className="portal-quick-label">{link.label}</span>
                <span className="portal-quick-arrow" aria-hidden>
                  →
                </span>
              </motion.a>
            </PortalStaggerItem>
          ))}
        </PortalStagger>

        <PortalReveal delay={0.15}>
          <p className="portal-quick-hint">
            {locale === 'cn'
              ? '点击图标快速跳转到对应专题板块'
              : 'Tap an icon to jump straight to each themed section.'}
          </p>
        </PortalReveal>
      </div>
    </section>
  )
}
