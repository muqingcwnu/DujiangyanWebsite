import { motion } from 'framer-motion'

type Props = {
  id: string
  kicker: string
  title: string
  body: string
  src: string
  alt: string
}

export function FullBleedImageSection({ id, kicker, title, body, src, alt }: Props) {
  return (
    <section id={id} className="scroll-mt-28 border-b border-ink/10 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-vermilion md:text-sm">{kicker}</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink md:text-5xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{body}</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mx-auto mt-10 max-w-[92rem] px-3 sm:px-6"
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 shadow-[0_34px_110px_-54px_rgba(26,26,26,0.28)] ring-1 ring-black/5">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(46,139,139,0.16),transparent_55%),radial-gradient(ellipse_at_90%_65%,rgba(195,60,35,0.12),transparent_58%)]" />
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-paper md:aspect-[24/9]">
            <img src={src} alt={alt} className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

