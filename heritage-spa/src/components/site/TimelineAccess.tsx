import { motion } from 'framer-motion'
import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

export function TimelineAccess({ t }: Props) {
  return (
    <div className="border-b border-ink/10 bg-paper/40">
      <section id="timeline" className="scroll-mt-28 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.timeline}</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.timelineTitle}</h2>
            <p className="mt-4 text-base text-ink-soft md:text-lg">{t.timelineSubtitle}</p>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {t.milestones.map((m, i) => (
              <motion.li
                key={m.year}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="rounded-2xl border border-ink/10 bg-paper/75 p-5 shadow-sm backdrop-blur-sm"
              >
                <p className="font-mono text-sm text-water md:text-base">{m.year}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft md:text-base">{m.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
