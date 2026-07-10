import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { HeritageCopy } from '../../copy'
import { PortalReveal } from './PortalReveal'

type Props = { t: HeritageCopy; langHref: string; langLabel: string }

export function PortalFooter({ t, langHref, langLabel }: Props) {
  return (
    <footer className="portal-footer">
      <div className="portal-footer-main wp flexjs">
        <PortalReveal className="portal-footer-brand">
          <p className="portal-footer-logo">{t.nav.brand}</p>
          <p className="portal-footer-tagline">{t.footer}</p>
          <ul className="portal-footer-quick">
            <li>
              <Link to="/admin/login">Admin</Link>
            </li>
            <li>
              <Link to={langHref}>{langLabel}</Link>
            </li>
            <li>
              <a href="#map">{t.nav.map}</a>
            </li>
          </ul>
        </PortalReveal>

        <PortalReveal delay={0.08} className="portal-footer-links">
          <p className="portal-footer-links-title">Site</p>
          <ul>
            <li>
              <a href="#intro">{t.nav.intro}</a>
            </li>
            <li>
              <a href="#features">{t.nav.features}</a>
            </li>
            <li>
              <a href="#timeline">{t.nav.timeline}</a>
            </li>
            <li>
              <a href="#gallery">{t.nav.gallery}</a>
            </li>
            <li>
              <a href="#unesco">{t.nav.unesco}</a>
            </li>
            <li>
              <a href="#water">{t.nav.water}</a>
            </li>
          </ul>
        </PortalReveal>
      </div>

      <motion.div
        className="portal-footer-bottom wp"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <p>Dujiangyan · Anlan Bridge Heritage Portal · Spring Boot CMS Demo</p>
        <p>Static assets, self-hosted fonts · No third-party trackers</p>
      </motion.div>
    </footer>
  )
}
