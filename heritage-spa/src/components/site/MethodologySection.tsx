import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { HeritageCopy, Locale } from '../../copy'
import { DujiangyanSchematic } from '../hydraulics/DujiangyanSchematic'

type Props = { t: HeritageCopy; locale: Locale }

export function MethodologySection({ t, locale }: Props) {
  const steps = t.sections
  const [phase, setPhase] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fn = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])

  const rail = useMemo(
    () => steps.map((s, i) => ({ i, id: s.id, label: s.kicker.replace(/\s+·\s+/g, ' · ') })),
    [steps],
  )

  useEffect(() => {
    if (steps.length === 0) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]
        if (!visible) return
        const idx = Number((visible.target as HTMLElement).dataset.phase ?? 0)
        setPhase((p) => (Number.isFinite(idx) ? idx : p))
      },
      { root: null, rootMargin: '-20% 0px -55% 0px', threshold: [0.18, 0.28, 0.38, 0.55] },
    )
    cardRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [steps.length])

  useEffect(() => {
    if (reduceMotion || steps.length === 0) return
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % steps.length)
    }, 5200)
    return () => window.clearInterval(id)
  }, [reduceMotion, steps.length])

  const jump = (idx: number) => {
    const el = cardRefs.current[idx]
    if (!el) return
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section id="methodology" className="scroll-mt-28 border-b border-ink/10 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.methodology}</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.methodologyTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.methodologyBody}</p>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-7xl items-start gap-14 px-5 md:px-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 xl:gap-20">
        <aside className="lg:sticky lg:top-28">
          <div className="space-y-4">
            <DujiangyanSchematic locale={locale} phase={phase} hint={steps[phase]?.diagramHint} />

            <div className="rounded-2xl border border-ink/10 bg-paper/70 p-3 shadow-sm ring-1 ring-black/5 backdrop-blur-sm">
              <div className="flex flex-wrap items-center gap-2">
                {rail.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => jump(r.i)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold tracking-wide transition md:text-sm ${
                      r.i === phase
                        ? 'border-vermilion bg-vermilion text-paper shadow-sm'
                        : 'border-ink/12 bg-paper/80 text-ink/80 hover:border-vermilion/45 hover:text-ink'
                    }`}
                    aria-current={r.i === phase ? 'step' : undefined}
                  >
                    <span className="font-mono text-[0.7rem] opacity-90 md:text-xs">{String(r.i + 1).padStart(2, '0')}</span>
                    <span className="mx-2 text-ink/25" aria-hidden>
                      /
                    </span>
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-vermilion via-water to-vermilion"
                  initial={false}
                  animate={{ width: `${steps.length ? ((phase + 1) / steps.length) * 100 : 0}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.55 }}
                />
              </div>
            </div>
          </div>
        </aside>

        <div className="space-y-10 lg:space-y-14">
          {steps.map((section, i) => (
            <motion.article
              key={section.id}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              data-phase={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: 0.55, delay: Math.min(i * 0.03, 0.18) }}
              className={`relative overflow-hidden rounded-2xl border bg-paper/70 p-7 shadow-[0_18px_50px_-24px_rgba(26,26,26,0.18)] ring-1 ring-black/5 backdrop-blur-md transition md:p-9 ${
                i === phase ? 'border-vermilion/35 shadow-[0_26px_70px_-34px_rgba(195,60,35,0.22)]' : 'border-ink/10'
              }`}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-water/10 blur-3xl" aria-hidden />
              <div className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-vermilion/10 blur-3xl" aria-hidden />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-vermilion/35 to-transparent opacity-0 transition-opacity"
                style={{ opacity: i === phase ? 1 : 0 }}
                aria-hidden
              />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{section.kicker}</p>
              <h3 className="mt-3 text-2xl font-semibold text-ink md:text-4xl">{section.title}</h3>
              <p className="mt-5 text-base leading-relaxed text-ink-soft md:text-lg md:leading-relaxed">{section.body}</p>
              <div className="mt-6 flex items-center gap-3 text-xs text-ink-soft/80 md:text-sm">
                <span className="font-mono text-[0.7rem] text-water md:text-xs">{String(i + 1).padStart(2, '0')}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-ink/15 to-transparent" aria-hidden />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

