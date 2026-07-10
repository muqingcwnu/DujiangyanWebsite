import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { HeritageCopy } from '../../copy'

const PRIMARY_NAV = ['intro', 'features', 'timeline', 'gallery', 'unesco', 'water', 'map'] as const
const ALL_NAV = [
  'home',
  'intro',
  'features',
  'timeline',
  'today',
  'gallery',
  'unesco',
  'water',
  'methodology',
  'dujiangyan',
  'map',
] as const

type Props = {
  t: HeritageCopy
  langHref: string
  langLabel: string
}

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0 },
}

export function SiteNavbar({ t, langHref, langLabel }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`portal-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="portal-htop">
        <div className="wp flexjs">
          <ul className="portal-st1">
            <li>
              <a href="#intro">{t.nav.intro}</a>
            </li>
            <li aria-hidden>｜</li>
            <li>
              <a href="#timeline">{t.nav.timeline}</a>
            </li>
            <li aria-hidden>｜</li>
            <li>
              <a href="#gallery">{t.nav.gallery}</a>
            </li>
            <li aria-hidden>｜</li>
            <li>
              <a href="#map">{t.nav.map}</a>
            </li>
          </ul>

          <ul className="portal-st2">
            <li>
              <Link to="/admin/login">{langLabel === '中文' ? 'Admin' : '管理后台'}</Link>
            </li>
            <li aria-hidden>｜</li>
            <li>
              <a href="#features">{t.nav.features}</a>
            </li>
            <li aria-hidden>｜</li>
            <li>
              <a href="#unesco">{t.nav.unesco}</a>
            </li>
            <li aria-hidden>｜</li>
            <li>
              <Link to={langHref}>{langLabel}</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="portal-hbot">
        <div className="wp flexjs">
          <a href="#home" className="portal-logo" onClick={close}>
            <span className="portal-logo-main">{t.nav.brand}</span>
            <span className="portal-logo-sub">Heritage Portal</span>
          </a>

          <nav className="portal-topnav hidden lg:flex" aria-label="Primary">
            <ul>
              {PRIMARY_NAV.map((key) => (
                <li key={key}>
                  <a href={`#${key}`}>{t.nav[key]}</a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="portal-menu-btn lg:hidden"
            aria-expanded={open}
            aria-controls="portal-mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (langLabel === '中文' ? 'Close' : '关闭') : langLabel === '中文' ? 'Menu' : '网站导航'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="portal-mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="portal-mobile-nav lg:hidden"
            aria-label="Mobile primary"
          >
            <motion.div
              className="wp"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } },
              }}
            >
              {ALL_NAV.map((key) => (
                <motion.a
                  key={key}
                  href={`#${key}`}
                  onClick={close}
                  variants={itemVariants}
                >
                  {t.nav[key]}
                </motion.a>
              ))}
              <motion.div variants={itemVariants}>
                <Link to="/admin/login" onClick={close}>
                  Admin
                </Link>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Link to={langHref} onClick={close}>
                  {langLabel}
                </Link>
              </motion.div>
            </motion.div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
