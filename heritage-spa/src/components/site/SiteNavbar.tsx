import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import type { HeritageCopy } from '../../copy'

const NAV_KEYS = ['home', 'intro', 'features', 'timeline', 'today', 'gallery', 'unesco', 'water', 'methodology', 'dujiangyan', 'map'] as const

type Props = {
  t: HeritageCopy
  langHref: string
  langLabel: string
}

export function SiteNavbar({ t, langHref, langLabel }: Props) {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  const linkClass =
    'rounded-full px-3 py-1.5 text-sm text-ink/85 transition hover:bg-ink/5 hover:text-ink md:text-[0.95rem]'

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/80 shadow-sm backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8">
        <a
          href="#home"
          className="shrink-0 font-semibold tracking-tight text-ink md:text-lg"
          onClick={close}
        >
          {t.nav.brand}
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_KEYS.map((key) => (
            <a key={key} className={linkClass} href={`#${key}`}>
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={langHref}
            className="rounded-full border border-ink/12 bg-paper/90 px-3 py-1.5 text-sm text-ink shadow-sm transition hover:border-vermilion/45 hover:text-vermilion md:px-4"
          >
            {langLabel}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 bg-paper/90 text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-4 rounded-full bg-ink transition ${open ? 'translate-y-[7px] rotate-45' : ''}`}
              />
              <span
                className={`absolute left-0 top-[6px] h-0.5 w-4 rounded-full bg-ink transition ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`absolute left-0 top-[12px] h-0.5 w-4 rounded-full bg-ink transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-ink/10 bg-paper/95 md:hidden"
            aria-label="Mobile primary"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              {NAV_KEYS.map((key) => (
                <a
                  key={key}
                  className="rounded-xl px-3 py-2.5 text-base text-ink/90 hover:bg-ink/5"
                  href={`#${key}`}
                  onClick={close}
                >
                  {t.nav[key]}
                </a>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
