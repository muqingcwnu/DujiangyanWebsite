import { motion } from 'framer-motion'
import type { HeritageCopy } from '../../copy'

type Props = { t: HeritageCopy }

export function UnescoSection({ t }: Props) {
  return (
    <section id="unesco" className="scroll-mt-28 border-b border-ink/10 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-vermilion/20 bg-[radial-gradient(ellipse_at_10%_0%,rgba(195,60,35,0.14),transparent_55%),radial-gradient(ellipse_at_85%_55%,rgba(46,139,139,0.12),transparent_55%)] p-7 shadow-[0_28px_90px_-36px_rgba(26,26,26,0.22)] ring-1 ring-black/5 md:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{t.nav.unesco}</p>
              <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{t.unescoTitle}</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.unescoBody}</p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper/70 shadow-sm ring-1 ring-black/5">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img src={t.recognitionImage} alt={t.recognitionAlt} className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

