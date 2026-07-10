import { AnimatePresence, motion } from 'framer-motion'
import { forwardRef, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { HeritageCopy } from '../../copy'

type Props = {
  t: HeritageCopy
}

type LineSeg = { x1: number; y1: number; x2: number; y2: number }

const TOUR_MS = 4200

function KineticTitle({ text, reduceMotion }: { text: string; reduceMotion: boolean }) {
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.018, delayChildren: 0.02 },
    },
  } as const

  const char = {
    hidden: { opacity: 0, y: 10, rotate: -6, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      rotate: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 520, damping: 32 },
    },
  } as const

  const chars = Array.from(text)

  if (reduceMotion) {
    return <span className="truncate">{text}</span>
  }

  return (
    <span className="relative inline-block max-w-full align-bottom">
      <span className="sr-only">{text}</span>

      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 translate-x-[1px] text-water/85"
        animate={{ opacity: [0, 0.55, 0], x: [0, 2, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {text}
      </motion.span>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-[1px] text-vermilion/55"
        animate={{ opacity: [0, 0.4, 0], x: [0, -2, 0] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        {text}
      </motion.span>

      <motion.span
        aria-hidden
        className="relative inline-block whitespace-nowrap"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {chars.map((c, i) => (
          <motion.span
            key={`${c}-${i}`}
            variants={char}
            className="inline-block"
            style={{ willChange: 'transform, filter, opacity' }}
          >
            {c === ' ' ? '\u00A0' : c}
          </motion.span>
        ))}
      </motion.span>

      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-2 h-6 bg-[linear-gradient(90deg,transparent,rgba(234,247,245,0.18),transparent)] blur-[0.5px]"
        animate={{ y: [0, 26, 0], opacity: [0.0, 0.55, 0.0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ mixBlendMode: 'screen' }}
      />
    </span>
  )
}

const HotspotMarker = forwardRef<
  HTMLButtonElement,
  {
    index: number
    active: boolean
    title: string
    reduceMotion: boolean
    style: React.CSSProperties
    onClick: () => void
  }
>(function HotspotMarker({ index, active, title, reduceMotion, style, onClick }, ref) {
  const bracket = (corner: 'tl' | 'tr' | 'bl' | 'br') => {
    const base =
      'pointer-events-none absolute h-4 w-4 border-vermilion transition-colors duration-300 md:h-[1.125rem] md:w-[1.125rem]'
    const inactive = active ? '' : 'border-ink/30 group-hover:border-vermilion/55'
    const activeCls = active ? 'border-vermilion' : inactive
    switch (corner) {
      case 'tl':
        return `-left-0.5 -top-0.5 border-l-2 border-t-2 ${base} ${activeCls}`
      case 'tr':
        return `-right-0.5 -top-0.5 border-r-2 border-t-2 ${base} ${activeCls}`
      case 'bl':
        return `-bottom-0.5 -left-0.5 border-b-2 border-l-2 ${base} ${activeCls}`
      case 'br':
        return `-bottom-0.5 -right-0.5 border-b-2 border-r-2 ${base} ${activeCls}`
    }
  }

  return (
    <button
      ref={ref}
      type="button"
      style={style}
      className="group absolute z-[6] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion focus-visible:ring-offset-2 focus-visible:ring-offset-paper/80 md:h-[4.25rem] md:w-[4.25rem]"
      aria-current={active ? 'step' : undefined}
      aria-label={title}
      onClick={onClick}
    >
      <motion.div
        className="relative h-12 w-12 md:h-[3.25rem] md:w-[3.25rem]"
        animate={active && !reduceMotion ? { scale: [1, 1.045, 1] } : { scale: 1 }}
        transition={{ duration: 2.35, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className={bracket('tl')} />
        <span className={bracket('tr')} />
        <span className={bracket('bl')} />
        <span className={bracket('br')} />

        <span
          className={`absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 md:h-3 md:w-3 ${
            active ? 'bg-vermilion' : 'bg-ink/55 group-hover:bg-vermilion/80'
          }`}
        />
        <span
          className={`pointer-events-none absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[0.5px] transition-opacity duration-300 md:h-7 md:w-7 ${
            active ? 'bg-vermilion/35 opacity-100' : 'bg-water/25 opacity-70 group-hover:opacity-90'
          }`}
          aria-hidden
        />

        <div
          className={`absolute left-1/2 top-1/2 flex h-6 min-w-6 -translate-y-[1.55rem] translate-x-[0.85rem] items-center justify-center rounded-full border px-2 text-[0.75rem] font-semibold tabular-nums shadow-[0_10px_28px_-14px_rgba(26,26,26,0.28)] backdrop-blur-md transition-colors duration-300 md:h-7 md:min-w-7 md:text-[0.8125rem] ${
            active
              ? 'border-vermilion/40 bg-paper/95 text-ink ring-1 ring-vermilion/25'
              : 'border-ink/15 bg-paper/85 text-ink/90 group-hover:border-vermilion/35'
          }`}
        >
          {index + 1}
        </div>
      </motion.div>
    </button>
  )
})

export function HeroAnatomyExplorer({ t }: Props) {
  const steps = t.heroAnatomySteps
  const rootRef = useRef<HTMLDivElement>(null)
  const popRef = useRef<HTMLDivElement>(null)
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [line, setLine] = useState<LineSeg | null>(null)
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fn = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])

  const updateLine = useCallback(() => {
    const root = rootRef.current
    const pop = popRef.current
    const btn = btnRefs.current[active]
    if (!root || !pop || !btn) {
      setLine(null)
      return
    }
    const R = root.getBoundingClientRect()
    const B = btn.getBoundingClientRect()
    const P = pop.getBoundingClientRect()
    const sx = B.left + B.width / 2 - R.left
    const sy = B.top + B.height / 2 - R.top
    const tx = P.left + P.width * 0.06 - R.left
    const ty = P.top + P.height / 2 - R.top
    setLine({ x1: sx, y1: sy, x2: tx, y2: ty })
  }, [active])

  useLayoutEffect(() => {
    updateLine()
  }, [active, updateLine, steps])

  useEffect(() => {
    const onResize = () => updateLine()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [updateLine])

  useEffect(() => {
    if (reduceMotion || steps.length === 0) return
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % steps.length)
    }, TOUR_MS)
    return () => window.clearInterval(id)
  }, [reduceMotion, steps.length])

  const step = steps[active]

  return (
    <div
      ref={rootRef}
      className="relative mx-auto min-h-[72vh] w-full max-w-7xl overflow-hidden rounded-2xl border border-[rgba(143,29,29,0.1)] bg-black/5 shadow-[0_1rem_2.5rem_-1rem_rgba(107,18,18,0.2)] ring-0 md:min-h-[78vh]"
    >
      <img
        src="/images/bridge/anatomy.jpeg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-paper/55 via-transparent to-water/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-paper/22 via-transparent to-paper/16" />

      {line ? (
        <svg className="pointer-events-none absolute inset-0 z-[5] h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="anatomy-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#45b5ad" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#2e8b8b" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#45b5ad" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="anatomy-line-core" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#eaf7f5" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#45b5ad" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#eaf7f5" stopOpacity="0.65" />
            </linearGradient>
            <filter id="anatomy-line-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="anatomy-line-softglow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5.2" result="bb" />
              <feColorMatrix
                in="bb"
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 0.55 0"
                result="bbb"
              />
              <feMerge>
                <feMergeNode in="bbb" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <motion.line
            key={`a-${active}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#anatomy-line-grad)"
            strokeWidth="6.5"
            strokeLinecap="round"
            filter="url(#anatomy-line-softglow)"
            initial={{ opacity: 0 }}
            animate={reduceMotion ? { opacity: 0.6 } : { opacity: [0.55, 0.72, 0.55] }}
            transition={
              reduceMotion
                ? { duration: 0.35 }
                : { opacity: { duration: 2.1, repeat: Infinity, ease: 'easeInOut' } }
            }
          />

          <motion.line
            key={`c-${active}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#anatomy-line-core)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#anatomy-line-glow)"
            initial={{ opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: [0.85, 1, 0.85] }}
            transition={
              reduceMotion
                ? { duration: 0.35 }
                : { opacity: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } }
            }
          />

          <motion.circle
            key={`b-${active}`}
            r="4.2"
            fill="#eaf7f5"
            filter="url(#anatomy-line-softglow)"
            initial={{ opacity: 0 }}
            animate={
              reduceMotion
                ? { opacity: 0.85, cx: line.x2, cy: line.y2 }
                : {
                    opacity: [0.0, 0.9, 0.0],
                    cx: [line.x1, line.x2],
                    cy: [line.y1, line.y2],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0.35 }
                : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
            }
          />
        </svg>
      ) : null}

      {steps.map((s, i) => (
        <HotspotMarker
          key={s.id}
          ref={(el) => {
            btnRefs.current[i] = el
          }}
          index={i}
          active={i === active}
          title={s.title}
          reduceMotion={reduceMotion}
          style={{ left: `${s.xPct}%`, top: `${s.yPct}%` }}
          onClick={() => setActive(i)}
        />
      ))}

      {t.heroAnatomyHelper.trim() ? (
        <p className="absolute bottom-4 left-4 right-4 z-[6] mx-auto max-w-2xl rounded-xl bg-paper/85 px-3 py-2 text-center text-xs text-ink-soft shadow-sm backdrop-blur-sm md:bottom-6 md:text-sm">
          {t.heroAnatomyHelper}
        </p>
      ) : null}

      <AnimatePresence mode="wait">
        {step ? (
          <motion.div
            key={step.id}
            ref={popRef}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onAnimationComplete={updateLine}
            className="absolute left-3 right-3 top-[5.5rem] z-[7] mx-auto w-auto max-w-[min(calc(100vw-1.5rem),460px)] overflow-hidden rounded-3xl border border-water/35 bg-paper/92 p-4 shadow-[0_0_0_1px_rgba(26,26,26,0.06),0_22px_60px_-10px_rgba(46,139,139,0.28),0_0_56px_-10px_rgba(69,181,173,0.18)] ring-2 ring-water/15 backdrop-blur-md sm:left-auto sm:right-6 sm:top-1/2 sm:mx-0 sm:w-[min(calc(100vw-3rem),440px)] sm:-translate-y-1/2 md:right-10 md:w-[460px] md:p-5"
          >
            <motion.div
              className="pointer-events-none absolute -inset-x-24 -inset-y-24 opacity-35"
              animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 18, repeat: Infinity, ease: 'linear' }}
              style={{
                background:
                  'conic-gradient(from 180deg, rgba(69,181,173,0.0), rgba(69,181,173,0.18), rgba(46,139,139,0.0), rgba(69,181,173,0.12), rgba(69,181,173,0.0))',
              }}
            />
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={false}
              animate={reduceMotion ? { opacity: 0.25, x: 0 } : { opacity: [0.12, 0.26, 0.12], x: [-20, 20, -20] }}
              transition={reduceMotion ? { duration: 0 } : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background:
                  'linear-gradient(120deg, rgba(255,255,255,0.0) 35%, rgba(255,255,255,0.10) 50%, rgba(255,255,255,0.0) 65%)',
                mixBlendMode: 'screen',
              }}
            />
            <div className="space-y-3">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -inset-3 rounded-[1.6rem] opacity-70 blur-xl"
                  style={{
                    background:
                      'radial-gradient(60% 60% at 30% 10%, rgba(69,181,173,0.42), transparent 62%), radial-gradient(55% 55% at 85% 85%, rgba(46,139,139,0.34), transparent 60%)',
                  }}
                  aria-hidden
                />

                <motion.div
                  className="pointer-events-none absolute -inset-[2px] rounded-[1.35rem]"
                  animate={reduceMotion ? { opacity: 0.45 } : { opacity: [0.25, 0.55, 0.25] }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    background:
                      'conic-gradient(from 120deg, rgba(69,181,173,0.0), rgba(69,181,173,0.38), rgba(234,247,245,0.18), rgba(46,139,139,0.34), rgba(69,181,173,0.0))',
                    filter: 'blur(0.5px)',
                  }}
                  aria-hidden
                />

                <div className="relative overflow-hidden rounded-2xl border border-water/30 bg-paper/60 shadow-[0_18px_50px_-30px_rgba(46,139,139,0.35)] ring-1 ring-black/5">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_0%,rgba(69,181,173,0.18),transparent_60%),radial-gradient(ellipse_at_95%_70%,rgba(46,139,139,0.16),transparent_55%)]" />
                  <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[16/9]">
                    <img src={step.thumb} alt="" className="h-full w-full object-cover object-center" loading="lazy" />
                    <motion.div
                      className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full bg-water/35 blur-2xl"
                      animate={reduceMotion ? { opacity: 0.35 } : { opacity: [0.18, 0.4, 0.18] }}
                      transition={reduceMotion ? { duration: 0 } : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      aria-hidden
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-water/30" />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-water shadow-[0_0_0_6px_rgba(46,139,139,0.18)]" aria-hidden />
                <h3 className="min-w-0 text-base font-semibold tracking-tight text-ink md:text-lg">
                  <KineticTitle text={step.title} reduceMotion={reduceMotion} />
                </h3>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
