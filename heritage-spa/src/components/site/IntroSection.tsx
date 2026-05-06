import { motion } from 'framer-motion'
import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

export function IntroSection({ t }: Props) {
  return (
    <section id="intro" className="scroll-mt-28 border-b border-ink/10 bg-paper py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-ink/10 bg-paper/70 p-7 shadow-[0_28px_90px_-34px_rgba(26,26,26,0.22)] ring-1 ring-black/5 backdrop-blur-md md:p-10"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(195,60,35,0.14),transparent_55%),radial-gradient(ellipse_at_90%_60%,rgba(46,139,139,0.12),transparent_55%)]"
            aria-hidden
          />
          <div className="relative max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.intro}</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.heroIntroTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.heroIntroBody}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

