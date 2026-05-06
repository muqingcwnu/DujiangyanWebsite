import { AnimatePresence, motion } from 'framer-motion'
import type { Locale } from '../../copy'

type Props = {
  locale: Locale
  phase: number
  hint?: string
}

const LABELS: Record<
  Locale,
  {
    outer: string
    inner: string
    yuzui: string
    feisha: string
    baopin: string
    bridge: string
    system: string
  }
> = {
  en: {
    outer: 'Outer channel',
    inner: 'Inner channel',
    yuzui: 'Fish Mouth',
    feisha: 'Flying Sand Weir',
    baopin: 'Bottle-Neck',
    bridge: 'Anlan Bridge',
    system: 'Min River · system',
  },
  cn: {
    outer: '外江',
    inner: '内江',
    yuzui: '鱼嘴分水',
    feisha: '飞沙堰',
    baopin: '宝瓶口',
    bridge: '安澜索桥',
    system: '岷江 · 水工总览',
  },
}

const WEIGHTS: { o: number; y: number; f: number; b: number; br: number }[] = [
  { o: 0.95, y: 0.55, f: 0.5, b: 0.5, br: 0.45 },
  { o: 0.45, y: 1, f: 0.45, b: 0.45, br: 0.4 },
  { o: 0.45, y: 0.55, f: 1, b: 0.55, br: 0.45 },
  { o: 0.45, y: 0.55, f: 0.5, b: 1, br: 0.45 },
  { o: 0.45, y: 0.5, f: 0.45, b: 0.5, br: 1 },
  { o: 0.75, y: 0.65, f: 0.6, b: 0.6, br: 0.55 },
]

export function DujiangyanSchematic({ locale, phase, hint }: Props) {
  const L = LABELS[locale]
  const w = WEIGHTS[Math.min(Math.max(phase, 0), WEIGHTS.length - 1)]!

  return (
    <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-ink/10 bg-paper/80 p-4 shadow-[0_28px_90px_-30px_rgba(26,26,26,0.22)] ring-1 ring-vermilion/15 backdrop-blur-md md:max-w-2xl md:p-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_0%,rgba(46,139,139,0.14),transparent_55%),radial-gradient(ellipse_at_100%_40%,rgba(195,60,35,0.08),transparent_45%)]" />
      <div className="relative aspect-[4/3] w-full max-h-[320px] md:aspect-[16/11] md:max-h-[360px]">
        <svg viewBox="0 0 520 340" className="h-full w-full" role="img" aria-label={L.yuzui}>
          <defs>
            <linearGradient id="waterBody" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#1f6f6f" stopOpacity="0.55" />
              <stop offset="40%" stopColor="#2e8b8b" stopOpacity="0.78" />
              <stop offset="70%" stopColor="#45b5ad" stopOpacity="0.86" />
              <stop offset="100%" stopColor="#1f6f6f" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="waterSurface" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#eaf7f5" stopOpacity="0.25" />
              <stop offset="55%" stopColor="#eaf7f5" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#eaf7f5" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="stoneFace" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#f3ede2" />
              <stop offset="60%" stopColor="#d8ccb8" />
              <stop offset="100%" stopColor="#bcae97" />
            </linearGradient>
            <linearGradient id="stoneDepth" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#a1937c" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#6f6453" stopOpacity="0.9" />
            </linearGradient>

            <radialGradient id="foam" cx="40%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#eaf7f5" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#eaf7f5" stopOpacity="0" />
            </radialGradient>

            <filter id="stoneNoise" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="n" />
              <feColorMatrix
                in="n"
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 0.12 0"
                result="nn"
              />
              <feComposite in="nn" in2="SourceGraphic" operator="in" />
            </filter>

            <filter id="ink" x="-8%" y="-8%" width="116%" height="116%">
              <feDropShadow dx="0" dy="1.2" stdDeviation="0.8" floodColor="#1a1a1a" floodOpacity="0.32" />
            </filter>
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2.6" stdDeviation="2.2" floodColor="#1a1a1a" floodOpacity="0.22" />
            </filter>
          </defs>

          <path
            d="M-20,120 C120,90 200,150 260,130 C340,105 420,118 540,95 L540,250 L-20,250 Z"
            fill="url(#stoneDepth)"
            opacity="0.26"
          />
          <path
            d="M-20,120 C120,90 200,150 260,130 C340,105 420,118 540,95 L540,220 L-20,220 Z"
            fill="url(#stoneFace)"
            opacity="0.42"
            filter="url(#softShadow)"
          />

          <motion.path
            d="M-20,120 C120,90 200,150 260,130 C340,105 420,118 540,95 L540,220 L-20,220 Z"
            fill="url(#waterBody)"
            initial={false}
            animate={{ opacity: 0.76 }}
            transition={{ duration: 0.5 }}
          />
          <path
            d="M-20,120 C120,90 200,150 260,130 C340,105 420,118 540,95"
            fill="none"
            stroke="url(#waterSurface)"
            strokeWidth="18"
            strokeLinecap="round"
            opacity="0.9"
          />

          <motion.path
            d="M260,130 C300,118 360,125 400,140 L400,230 L260,230 Z"
            fill="url(#waterBody)"
            initial={false}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 0.5 }}
          />

          <motion.path
            d="M260,130 C220,118 160,125 40,140 L40,230 L260,230 Z"
            fill="url(#waterBody)"
            initial={false}
            animate={{ opacity: 0.66 }}
            transition={{ duration: 0.5 }}
          />

          <motion.path
            d="M248,95 L272,88 L285,210 L255,218 Z"
            fill="url(#stoneFace)"
            stroke="#1a1a1a"
            strokeWidth="1.4"
            filter="url(#ink)"
            initial={false}
            animate={{
              opacity: 0.5 + w.y * 0.48,
              strokeWidth: 1.4 + w.y * 0.9,
            }}
            transition={{ duration: 0.5 }}
          />
          <motion.path
            d="M248,95 L272,88 L285,210 L255,218 Z"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="0.8"
            opacity={0.18 + w.y * 0.24}
            filter="url(#stoneNoise)"
          />

          <motion.path
            d="M368,126 C388,118 410,118 430,126 L430,138 C410,130 388,130 368,138 Z"
            fill="#c33c23"
            initial={false}
            animate={{ opacity: 0.24 + w.f * 0.76 }}
            transition={{ duration: 0.5 }}
          />
          <motion.path
            d="M405,140 C420,158 438,174 458,190"
            fill="none"
            stroke="#eaf7f5"
            strokeWidth="8"
            strokeLinecap="round"
            initial={false}
            animate={{ opacity: 0.12 + w.f * 0.62 }}
            transition={{ duration: 0.5 }}
            filter="url(#softShadow)"
          />
          <motion.ellipse
            cx="462"
            cy="196"
            rx="30"
            ry="20"
            fill="url(#foam)"
            initial={false}
            animate={{ opacity: 0.08 + w.f * 0.64, scale: w.f > 0.8 ? 1 : 0.95 }}
            transition={{ duration: 0.5 }}
          />

          <motion.path
            d="M400,165 L400,225"
            stroke="#1a1a1a"
            strokeWidth="5"
            strokeLinecap="square"
            initial={false}
            animate={{ opacity: 0.32 + w.b * 0.68 }}
            transition={{ duration: 0.5 }}
          />
          <motion.path
            d="M392,165 L408,165"
            stroke="#1a1a1a"
            strokeWidth="5"
            initial={false}
            animate={{ opacity: 0.32 + w.b * 0.68 }}
            transition={{ duration: 0.5 }}
          />
          <motion.path
            d="M392,165 L408,165 L408,225 L392,225 Z"
            fill="#0f2f2f"
            initial={false}
            animate={{ opacity: 0.08 + w.b * 0.34 }}
            transition={{ duration: 0.5 }}
          />

          <motion.path
            d="M180,108 L300,108"
            stroke="#c33c23"
            strokeWidth="1.8"
            initial={false}
            animate={{ opacity: 0.22 + w.br * 0.72 }}
            transition={{ duration: 0.5 }}
          />
          <motion.g initial={false} animate={{ opacity: 0.25 + w.br * 0.75 }} transition={{ duration: 0.5 }}>
            <text x="248" y="124" textAnchor="middle" fontSize="10" fill="#1a1a1a">
              {L.bridge}
            </text>
          </motion.g>

          <motion.g
            initial={false}
            animate={{ opacity: 0.55 + 0.35 * w.o }}
            transition={{ duration: 0.5 }}
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.circle
                key={`o-${i}`}
                r={i % 3 === 0 ? 2.2 : 1.7}
                fill="#eaf7f5"
                opacity={0.55}
                initial={{ x: 70 + i * 24, y: 146 + (i % 2 ? 2 : -2) }}
                animate={
                  {
                    x: [70 + i * 24, 240 + (i % 2 ? -6 : 6), 70 + i * 24],
                    y: [146 + (i % 2 ? 2 : -2), 134 + (i % 3) - 2, 146 + (i % 2 ? 2 : -2)],
                    opacity: [0.25, 0.65, 0.25],
                  } as any
                }
                transition={{ duration: 2.8 + i * 0.08, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </motion.g>
          <motion.g
            initial={false}
            animate={{ opacity: 0.5 + 0.4 * w.b }}
            transition={{ duration: 0.5 }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.circle
                key={`i-${i}`}
                r={i % 3 === 0 ? 2 : 1.6}
                fill="#eaf7f5"
                opacity={0.5}
                initial={{ x: 300 + i * 20, y: 140 + (i % 2 ? -2 : 2) }}
                animate={
                  {
                    x: [300 + i * 20, 392, 300 + i * 20],
                    y: [140 + (i % 2 ? -2 : 2), 156 + (i % 3) * 2, 140 + (i % 2 ? -2 : 2)],
                    opacity: [0.22, 0.7, 0.22],
                  } as any
                }
                transition={{ duration: 2.3 + i * 0.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </motion.g>

          <g fontSize="11" fill="#1a1a1a" style={{ fontFamily: 'inherit' }} opacity="0.88">
            <text x="70" y="100">
              {L.outer}
            </text>
            <text x="300" y="100">
              {L.inner}
            </text>
            <text x="248" y="82" textAnchor="middle">
              {L.yuzui}
            </text>
            <text x="400" y="112" textAnchor="middle">
              {L.feisha}
            </text>
            <text x="400" y="248" textAnchor="middle">
              {L.baopin}
            </text>
            <text x="248" y="98" textAnchor="middle" fill="#c33c23" opacity="0.92">
              {L.system}
            </text>
          </g>
        </svg>
      </div>

      <AnimatePresence mode="wait">
        {hint ? (
          <motion.p
            key={hint}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.35 }}
            className="relative mt-3 border-t border-ink/10 pt-3 text-sm leading-relaxed text-ink-soft md:text-base"
          >
            {hint}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
