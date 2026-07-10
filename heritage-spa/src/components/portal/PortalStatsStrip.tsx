import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import type { Locale } from '../../copy'
import { useCountUp } from '../../hooks/useCountUp'

type Stat = { value: number; suffix: string; label: string; sub?: string }

const STATS: Record<Locale, Stat[]> = {
  en: [
    { value: 2280, suffix: '+', label: 'Years of service', sub: 'Since 256 BC' },
    { value: 2000, suffix: '', label: 'UNESCO inscribed', sub: 'World Heritage' },
    { value: 3, suffix: '', label: 'Great hydraulic works', sub: 'Fish Mouth · Weir · Channel' },
    { value: 40, suffix: 'km+', label: 'Irrigation reach', sub: 'Chengdu Plain' },
  ],
  cn: [
    { value: 2280, suffix: '+', label: '年持续运行', sub: '公元前256年起' },
    { value: 2000, suffix: '年', label: '列入世界遗产', sub: '联合国教科文组织' },
    { value: 3, suffix: '大', label: '核心水利工程', sub: '鱼嘴 · 飞沙堰 · 宝瓶口' },
    { value: 40, suffix: 'km+', label: '灌溉范围', sub: '成都平原' },
  ],
}

function StatCell({ stat, active }: { stat: Stat; active: boolean }) {
  const count = useCountUp(stat.value, active)
  return (
    <motion.div
      className="portal-stat-cell"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55 }}
    >
      <div className="portal-stat-value">
        <span className="portal-stat-num">{count.toLocaleString()}</span>
        {stat.suffix ? <span className="portal-stat-suffix">{stat.suffix}</span> : null}
      </div>
      <p className="portal-stat-label">{stat.label}</p>
      {stat.sub ? <p className="portal-stat-sub">{stat.sub}</p> : null}
    </motion.div>
  )
}

type Props = { locale: Locale }

export function PortalStatsStrip({ locale }: Props) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })

  return (
    <section ref={ref} className="portal-stats-strip" aria-label={locale === 'cn' ? '数读都江堰' : 'Dujiangyan in numbers'}>
      <div className="portal-stats-strip-bg" aria-hidden />
      <div className="wp relative">
        <div className="portal-stats-header">
          <span className="portal-stats-kicker">{locale === 'cn' ? '数读' : 'By the numbers'}</span>
          <h2 className="portal-stats-title">{locale === 'cn' ? '都江堰' : 'Dujiangyan'}</h2>
        </div>
        <div className="portal-stats-grid">
          {STATS[locale].map((s) => (
            <StatCell key={s.label} stat={s} active={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
