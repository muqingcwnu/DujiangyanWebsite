import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type CSSProperties } from 'react'
import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

const SLIDES = [
  { src: '/images/bridge/todays-bridge.webp', alt: 'Anlan Bridge today' },
  { src: '/images/water-tech/Dujiangyan Hydraluic System.jpg', alt: 'Dujiangyan hydraulic system' },
  { src: '/images/bridge/pavilion.jpeg', alt: 'Bridge pavilion' },
  { src: '/images/bridge/anatomy.jpeg', alt: 'Bridge anatomy' },
  { src: '/images/water/bamboo.jpeg', alt: 'Bamboo weir' },
] as const

const SLIDE_MS = 5800

export function PortalBanner({ t }: Props) {
  const [active, setActive] = useState(0)
  const [progressKey, setProgressKey] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length)
      setProgressKey((k) => k + 1)
    }, SLIDE_MS)
    return () => window.clearInterval(timer)
  }, [])

  const goTo = (index: number) => {
    setActive(index)
    setProgressKey((k) => k + 1)
  }

  return (
    <section id="home" className="portal-banner scroll-mt-[7.5rem]">
      <div className="portal-banner-track">
        <AnimatePresence mode="sync">
          <motion.div
            key={SLIDES[active].src}
            className="portal-banner-slide is-active"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.1, ease: 'easeInOut' }, scale: { duration: 8, ease: 'linear' } }}
          >
            <motion.img
              src={SLIDES[active].src}
              alt={SLIDES[active].alt}
              loading={active === 0 ? 'eager' : 'lazy'}
              decoding="async"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 8, ease: 'linear' }}
            />
            <div className="portal-banner-shade" aria-hidden />
            <div className="portal-banner-glow" aria-hidden />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="portal-banner-particles" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="portal-banner-particle" style={{ '--i': i } as CSSProperties} />
        ))}
      </div>

      <div className="portal-banner-caption wp">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              className="portal-banner-kicker"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08, duration: 0.5 }}
            >
              {t.badge}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.55 }}
            >
              {t.heroIntroTitle}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.55 }}
            >
              {t.heroIntroBody}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="portal-banner-controls">
        <div className="portal-banner-dots" role="tablist" aria-label="Banner slides">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Slide ${i + 1}`}
              className={i === active ? 'is-active' : ''}
              onClick={() => goTo(i)}
            >
              <span className="portal-banner-dot-fill" />
            </button>
          ))}
        </div>

        <div className="portal-banner-progress" key={progressKey}>
          <motion.span
            className="portal-banner-progress-bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
          />
        </div>
      </div>

      <motion.a
        href="#intro"
        className="portal-banner-scroll"
        aria-label="Scroll to content"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span>{String(active + 1).padStart(2, '0')}</span>
        <span className="portal-banner-scroll-line" />
      </motion.a>
    </section>
  )
}
