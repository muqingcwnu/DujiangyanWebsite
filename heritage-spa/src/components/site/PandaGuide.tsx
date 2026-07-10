import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useMemo, useRef, useState, type PointerEvent } from 'react'
import type { HeritageCopy, Locale } from '../../copy'

type ChatMsg = { role: 'user' | 'assistant'; content: string }
type UiMode = 'hidden' | 'chooser' | 'text' | 'voice'

async function readChatError(res: Response): Promise<string> {
  const t = await res.text().catch(() => '')
  if (!t) return `HTTP ${res.status}`
  try {
    const j = JSON.parse(t) as { error?: string; detail?: string }
    if (j.error) return j.detail ? `${j.error} (${j.detail})` : j.error
  } catch {
    /* plain text */
  }
  return t
}

function getReduceMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function plainTextForSpeech(raw: string): string {
  let t = raw.trim()
  if (!t) return ''
  t = t.replace(/```[\s\S]*?```/g, ' ')
  t = t.replace(/`{3,}[a-z]*\s*[\s\S]*?`{3,}/gi, ' ')
  t = t.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
  t = t.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  t = t.replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1')
  t = t.replace(/^#{1,6}\s+/gm, '')
  t = t.replace(/^>\s?/gm, '')
  t = t.replace(/^\s*[-*+•·]\s+/gm, '')
  t = t.replace(/^\s*\d{1,3}\.\s+/gm, '')
  for (let i = 0; i < 4; i++) {
    t = t.replace(/\*\*([^*]+)\*\*/g, '$1')
    t = t.replace(/__([^_]+)__/g, '$1')
  }
  t = t.replace(/\*([^*\n]+)\*/g, '$1')
  t = t.replace(/_([^_\n]+)_/g, '$1')
  t = t.replace(/`([^`\n]+)`/g, '$1')
  t = t.replace(/^-{3,}\s*$/gm, ' ')
  t = t.replace(/^\s{0,3}[*+-]{3,}\s*$/gm, ' ')
  t = t.replace(/[\\#{}[\]|]/g, '')
  t = t.replace(/\*/g, '')
  t = t.replace(/`/g, '')
  t = t.replace(/_{2,}/g, ' ')
  t = t.replace(/\s+/g, ' ')
  return t.trim()
}

function buildContext(t: HeritageCopy) {
  const pick = (s: string, max = 520) => (s.length > max ? `${s.slice(0, max)}…` : s)

  const anatomy = t.heroAnatomySteps
    .slice(0, 12)
    .map((s, i) => `${i + 1}. ${s.title} — ${pick(s.body, 160)}`)
    .join('\n')

  const features = t.features
    .slice(0, 10)
    .map((f) => `- ${f.title}: ${pick(f.body, 170)}`)
    .join('\n')

  const timeline = t.milestones
    .slice(0, 14)
    .map((m) => `- ${m.year}: ${m.title} — ${pick(m.body, 170)}`)
    .join('\n')

  const waterTech = t.waterTechGallery
    .slice(0, 16)
    .map((w) => `- ${w.caption}`)
    .join('\n')

  return [
    `Brand: ${t.nav.brand}`,
    `Intro: ${t.heroIntroTitle} — ${pick(t.heroIntroBody, 520)}`,
    `UNESCO: ${pick(t.unescoBody, 720)}`,
    `Bridge anatomy hotspots:\n${anatomy}`,
    `Core features:\n${features}`,
    `Timeline:\n${timeline}`,
    `Water control: ${pick(t.waterTitle, 120)} — ${pick(t.waterBody, 620)}`,
    `Water technology gallery captions:\n${waterTech}`,
    `Methodology: ${pick(t.methodologyTitle, 140)} — ${pick(t.methodologyBody, 760)}`,
    `Places gallery: ${t.dujiangyanGallery.map((p) => p.caption).slice(0, 18).join(', ')}`,
  ].join('\n\n')
}

function PandaAvatar({
  talking,
  walking,
  facing,
  waving,
}: {
  talking: boolean
  walking: boolean
  facing: 'left' | 'right'
  waving: boolean
}) {
  const rid = useId().replace(/:/g, '')
  const fur = `pfur-${rid}`
  const belly = `pbelly-${rid}`
  const earIn = `pear-${rid}`
  const inkArm = `pink-${rid}`
  const rim = `prim-${rid}`
  const sh = `pshadow-${rid}`
  const flip = facing === 'left' ? '-scale-x-100' : ''

  return (
    <div className={`relative h-24 w-24 ${flip}`}>
      <svg width="96" height="96" viewBox="0 0 64 64" aria-hidden className="absolute inset-0 drop-shadow-[0_10px_22px_rgba(26,26,26,0.28)]">
        <defs>
          <linearGradient id={fur} x1="22%" y1="0%" x2="78%" y2="100%">
            <stop offset="0%" stopColor="#fffefb" />
            <stop offset="45%" stopColor="#f4ebe1" />
            <stop offset="100%" stopColor="#e2d5c8" />
          </linearGradient>
          <radialGradient id={belly} cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#fffcfa" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#f0e6dc" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e8dfd4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={earIn} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffe8ef" />
            <stop offset="100%" stopColor="#f5b8c8" />
          </radialGradient>
          <linearGradient id={inkArm} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2a2a2a" />
            <stop offset="100%" stopColor="#0f0f0f" />
          </linearGradient>
          <linearGradient id={rim} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#45b5ad" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#45b5ad" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#c45c52" stopOpacity="0.2" />
          </linearGradient>
          <filter id={sh} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.35" result="b" />
            <feOffset dx="0" dy="1.4" in="b" result="o" />
            <feComponentTransfer in="o" result="t">
              <feFuncA type="linear" slope="0.35" intercept="0" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="t" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="32" cy="58.5" rx="14" ry="3.2" fill="#1a1a1a" opacity="0.12" />

        <motion.g
          filter={`url(#${sh})`}
          animate={
            !getReduceMotion()
              ? {
                  y: walking ? [0, -0.65, 0] : [0, -0.38, 0],
                  rotate: walking ? [0.25, -0.55, 0.25] : [0.12, -0.18, 0.12],
                  scale: walking ? [1, 1.012, 1] : [1, 1.005, 1],
                }
              : undefined
          }
          transition={{ duration: walking ? 0.68 : 2.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '32px 40px' }}
        >
          <ellipse cx="32" cy="41.5" rx="19.5" ry="17.2" fill={`url(#${fur})`} stroke="#d4c9bd" strokeWidth="0.45" />
          <ellipse cx="32" cy="43.2" rx="12.6" ry="10.6" fill={`url(#${belly})`} />

          <motion.path
            d="M15.2 39.5c-2.8 1.2-5.2 4.6-4.2 8.2 1 3.6 4.6 4.8 8 3.6"
            fill="none"
            stroke={`url(#${inkArm})`}
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={
              waving && !getReduceMotion()
                ? { rotate: [-18, -52, -18], y: [-1.4, -3.4, -1.4] }
                : walking && !getReduceMotion()
                  ? { rotate: [9, -11, 9], y: [0.4, 1.5, 0.4] }
                  : { rotate: 0, y: 0 }
            }
            transition={{
              duration: waving ? 0.52 : 0.5,
              repeat: waving ? Infinity : walking ? Infinity : 0,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '17px 41px' }}
          />
          <motion.path
            d="M48.8 39.5c2.8 1.2 5.2 4.6 4.2 8.2-1 3.6-4.6 4.8-8 3.6"
            fill="none"
            stroke={`url(#${inkArm})`}
            strokeWidth="7.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={walking && !getReduceMotion() ? { rotate: [-9, 11, -9], y: [1.1, 0.15, 1.1] } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.5, repeat: walking ? Infinity : 0, ease: 'easeInOut' }}
            style={{ transformOrigin: '47px 41px' }}
          />

          <motion.g
            animate={!getReduceMotion() ? { rotate: [0, 5.5, 0] } : undefined}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '17px 15px' }}
          >
            <ellipse cx="17" cy="15" rx="10" ry="9.2" fill="#141414" />
            <ellipse cx="17.5" cy="15.5" rx="5.2" ry="4.8" fill={`url(#${earIn})`} opacity="0.92" />
          </motion.g>
          <motion.g
            animate={!getReduceMotion() ? { rotate: [0, -5, 0] } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '47px 15px' }}
          >
            <ellipse cx="47" cy="15" rx="10" ry="9.2" fill="#141414" />
            <ellipse cx="46.5" cy="15.5" rx="5.2" ry="4.8" fill={`url(#${earIn})`} opacity="0.92" />
          </motion.g>

          <circle cx="32" cy="24.2" r="17.2" fill={`url(#${fur})`} stroke="#d4c9bd" strokeWidth="0.4" />

          <ellipse cx="32" cy="29" rx="10" ry="7.2" fill="#faf6f1" opacity="0.88" />

          <ellipse cx="25.4" cy="23.8" rx="6.6" ry="7.8" fill="#1c1c1c" />
          <ellipse cx="38.6" cy="23.8" rx="6.6" ry="7.8" fill="#1c1c1c" />
          <ellipse cx="25.6" cy="24" rx="2.35" ry="2.55" fill="#fdfcfa" />
          <ellipse cx="37.4" cy="24" rx="2.35" ry="2.55" fill="#fdfcfa" />
          <circle cx="25.9" cy="24.1" r="1.35" fill="#0d0d0d" />
          <circle cx="37.1" cy="24.1" r="1.35" fill="#0d0d0d" />
          <circle cx="26.35" cy="23.75" r="0.45" fill="#fff" opacity="0.95" />
          <circle cx="37.55" cy="23.75" r="0.45" fill="#fff" opacity="0.95" />

          <motion.rect
            x="18.1"
            y="19"
            width="14.8"
            height="9.8"
            rx="4.9"
            fill={`url(#${fur})`}
            animate={!getReduceMotion() ? { opacity: [0, 0, 0, 1, 0, 0, 0] } : undefined}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'linear', times: [0, 0.42, 0.78, 0.82, 0.86, 0.9, 1] }}
          />
          <motion.rect
            x="33.1"
            y="19"
            width="14.8"
            height="9.8"
            rx="4.9"
            fill={`url(#${fur})`}
            animate={!getReduceMotion() ? { opacity: [0, 0, 0, 1, 0, 0, 0] } : undefined}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'linear', times: [0, 0.42, 0.78, 0.82, 0.86, 0.9, 1] }}
          />

          <path d="M29.2 31.4h5.6c.9 0 1.4.8 1 1.5l-2.8 4.6a1.2 1.2 0 0 1-2 0l-2.8-4.6c-.4-.7.1-1.5 1-1.5Z" fill="#121212" />
          <ellipse cx="31.1" cy="31.6" rx="0.9" ry="0.45" fill="#fff" opacity="0.35" />

          <motion.path
            d="M26.6 35.4c2.2 2.5 8.6 2.5 10.8 0"
            stroke="#141414"
            strokeWidth="2.45"
            strokeLinecap="round"
            fill="none"
            animate={
              talking && !getReduceMotion()
                ? {
                    d: [
                      'M26.6 35.4c2.2 2.5 8.6 2.5 10.8 0',
                      'M26.6 35.4c2.2 4 8.6 4 10.8 0',
                      'M26.6 35.4c2.2 2.5 8.6 2.5 10.8 0',
                    ],
                  }
                : undefined
            }
            transition={{ duration: 0.36, repeat: Infinity, ease: 'easeInOut' }}
          />

          <path
            d="M13.5 40.5c2.2-12.5 10-19.8 18.5-19.8s16.3 7.3 18.5 19.8"
            fill="none"
            stroke={`url(#${rim})`}
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.85"
          />
        </motion.g>

        <g>
          <motion.g
            style={{ transformOrigin: '22px 57px' }}
            animate={
              walking && !getReduceMotion()
                ? { rotate: [12, -12, 12], y: [0, -1.2, 0], x: [0, 0.6, 0] }
                : { rotate: 0, y: 0, x: 0 }
            }
            transition={{ duration: 0.44, repeat: walking ? Infinity : 0, ease: 'easeInOut' }}
          >
            <ellipse cx="22" cy="57.2" rx="5.2" ry="3.6" fill="#141414" />
            <ellipse cx="22" cy="56.4" rx="2.1" ry="1.1" fill="#3a3a3a" opacity="0.45" />
          </motion.g>
          <motion.g
            style={{ transformOrigin: '42px 57px' }}
            animate={
              walking && !getReduceMotion()
                ? { rotate: [-12, 12, -12], y: [-1.2, 0, -1.2], x: [0, -0.6, 0] }
                : { rotate: 0, y: 0, x: 0 }
            }
            transition={{ duration: 0.44, repeat: walking ? Infinity : 0, ease: 'easeInOut' }}
          >
            <ellipse cx="42" cy="57.2" rx="5.2" ry="3.6" fill="#141414" />
            <ellipse cx="42" cy="56.4" rx="2.1" ry="1.1" fill="#3a3a3a" opacity="0.45" />
          </motion.g>
        </g>
      </svg>
    </div>
  )
}

export function PandaGuide({ t, locale }: { t: HeritageCopy; locale: Locale }) {
  const [mode, setMode] = useState<UiMode>('hidden')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [mute, setMute] = useState(false)
  const [wander, setWander] = useState(true)
  const [lane, setLane] = useState<0 | 1>(0)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [facing, setFacing] = useState<'left' | 'right'>('left')
  const [helloing, setHelloing] = useState(false)
  const [voiceSupported, setVoiceSupported] = useState(false)
  const [listening, setListening] = useState(false)
  const [speechText, setSpeechText] = useState('')
  const [pendingWelcome, setPendingWelcome] = useState(false)
  const [pandaPointerDown, setPandaPointerDown] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const recRef = useRef<any>(null)
  const lastFinalRef = useRef<string>('')
  const greetedRef = useRef(false)
  const posRef = useRef({ x: 0, y: 0 })
  const dragSessionRef = useRef(false)
  const dragRef = useRef<{
    pointerId: number
    startClient: { x: number; y: number }
    startPos: { x: number; y: number }
    dragged: boolean
  } | null>(null)
  const ttsVoiceRef = useRef<SpeechSynthesisVoice | null>(null)

  const context = useMemo(() => buildContext(t), [t])

  const lastAssistant = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) if (messages[i]?.role === 'assistant') return messages[i]!.content
    return ''
  }, [messages])

  useEffect(() => {
    const k = `panda_welcomed_${locale}`
    try {
      const welcomed = localStorage.getItem(k) === '1'
      if (!welcomed) {
        setMode('hidden')
        setMessages([
          {
            role: 'assistant',
            content: locale === 'cn' ? '欢迎来到都江堰。想了解安澜桥与水利技术吗？' : 'Welcome to Dujiangyan. Want to explore Anlan Bridge and its water technology?',
          },
        ])
        setPendingWelcome(true)
        localStorage.setItem(k, '1')
      }
    } catch {}
  }, [locale])

  useEffect(() => {
    const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    setVoiceSupported(Boolean(SR))
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!('speechSynthesis' in window)) return
    const synth = window.speechSynthesis

    const pickFemale = (voices: SpeechSynthesisVoice[]) => {
      const langPrefix = locale === 'cn' ? 'zh' : 'en'
      const v = voices.filter((x) => (x.lang || '').toLowerCase().startsWith(langPrefix))
      const prefer =
        locale === 'cn'
          ? [
              'xiaoxiao',
              '晓晓',
              'xiaoyi',
              'xiaoyou',
              'xiaoshuang',
              'huihui',
              'yaoyao',
              'female',
              'woman',
              'girl',
            ]
          : ['jenny', 'aria', 'samantha', 'serena', 'tessa', 'zira', 'female', 'woman', 'girl']
      const best =
        v.find((x) => prefer.some((p) => x.name.toLowerCase().includes(p))) ||
        v.find((x) => prefer.some((p) => (x.voiceURI || '').toLowerCase().includes(p))) ||
        v.find((x) => /female|woman|girl/i.test(x.name)) ||
        v[0] ||
        voices[0]
      ttsVoiceRef.current = best ?? null
    }

    const update = () => pickFemale(synth.getVoices() || [])
    update()
    synth.onvoiceschanged = update
    return () => {
      try {
        if (synth.onvoiceschanged === update) synth.onvoiceschanged = null
      } catch {}
    }
  }, [locale])

  function speakNow(text: string) {
    if (typeof window === 'undefined') return
    if (!('speechSynthesis' in window)) return
    const spoken = plainTextForSpeech(text)
    if (!spoken) return
    try {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(spoken)
      u.lang = locale === 'cn' ? 'zh-CN' : 'en'
      u.rate = 1
      u.pitch = 1
      if (ttsVoiceRef.current) u.voice = ttsVoiceRef.current
      window.speechSynthesis.speak(u)
    } catch {}
  }

  function tryWelcomeVoice() {
    if (greetedRef.current) return
    if (!pendingWelcome) return
    if (mute) return
    if (getReduceMotion()) return
    greetedRef.current = true
    setPendingWelcome(false)
    const text =
      locale === 'cn'
        ? '欢迎来到都江堰。我可以帮你介绍安澜桥和水利技术，随时问我。'
        : 'Welcome to Dujiangyan. I can help you—ask me questions about Anlan Bridge and the water technology.'
    speakNow(text)
  }

  useEffect(() => {
    if (typeof window === 'undefined') return
    const w = window.innerWidth
    const h = window.innerHeight
    setPos({ x: Math.max(16, w - 160), y: Math.max(16, h - 220) })
  }, [])

  useEffect(() => {
    posRef.current = pos
  }, [pos])

  function clampPandaPos(x: number, y: number) {
    if (typeof window === 'undefined') return { x: 16, y: 16 }
    const pad = 8
    const size = 112
    const maxX = Math.max(pad, window.innerWidth - size)
    const maxY = Math.max(pad, window.innerHeight - size)
    return { x: Math.max(pad, Math.min(maxX, x)), y: Math.max(pad, Math.min(maxY, y)) }
  }

  useEffect(() => {
    if (getReduceMotion()) return
    setHelloing(true)
    const id = window.setTimeout(() => setHelloing(false), 2200)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (mute) return
    if (!lastAssistant) return
    if (typeof window === 'undefined') return
    if (!('speechSynthesis' in window)) return
    try {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(plainTextForSpeech(lastAssistant).slice(0, 480))
      u.lang = locale === 'cn' ? 'zh-CN' : 'en'
      u.rate = 1
      u.pitch = 1
      if (ttsVoiceRef.current) u.voice = ttsVoiceRef.current
      window.speechSynthesis.speak(u)
      return () => {
        try {
          window.speechSynthesis.cancel()
        } catch {}
      }
    } catch {}
  }, [lastAssistant, locale, mute])

  useEffect(() => {
    if (mode !== 'hidden' || busy || !wander) return
    if (getReduceMotion()) return

    const id = window.setInterval(() => {
      if (dragSessionRef.current) return
      setLane((l) => (l === 0 ? 1 : 0))
      setPos((p) => {
        const w = window.innerWidth
        const h = window.innerHeight
        const minX = 16
        const minY = 16
        const maxX = Math.max(16, w - 130)
        const maxY = Math.max(16, h - 130)

        const dx = (Math.random() < 0.5 ? -1 : 1) * (140 + Math.round(Math.random() * 260))
        const dy = (Math.random() < 0.5 ? -1 : 1) * (70 + Math.round(Math.random() * 200))
        const nx = Math.max(minX, Math.min(maxX, p.x + dx))
        const ny = Math.max(minY, Math.min(maxY, p.y + dy))
        setFacing(nx < p.x ? 'left' : 'right')
        return { x: nx, y: ny }
      })
    }, 2200)
    return () => window.clearInterval(id)
  }, [busy, mode, wander])

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [messages.length, mode])

  async function send() {
    const text = input.trim()
    if (!text || busy) return
    setInput('')
    setError(null)
    const next = [...messages, { role: 'user', content: text } satisfies ChatMsg]
    setMessages(next)
    setBusy(true)
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next, locale, context }),
      })
      if (!r.ok) throw new Error(await readChatError(r))
      const data = (await r.json()) as { content?: string }
      setMessages((m) => [...m, { role: 'assistant', content: data.content || (locale === 'cn' ? '我先想一想，再说。' : 'Let me think, then I’ll answer.') }])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Request failed')
    } finally {
      setBusy(false)
    }
  }

  async function sendVoice(text: string) {
    const q = text.trim()
    if (!q || busy) return
    setError(null)
    setSpeechText('')
    const next = [...messages, { role: 'user', content: q } satisfies ChatMsg]
    setMessages(next)
    setBusy(true)
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next, locale, context }),
      })
      if (!r.ok) throw new Error(await readChatError(r))
      const data = (await r.json()) as { content?: string }
      setMessages((m) => [...m, { role: 'assistant', content: data.content || (locale === 'cn' ? '我先想一想，再说。' : 'Let me think, then I’ll answer.') }])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Request failed')
    } finally {
      setBusy(false)
    }
  }

  function startListening() {
    if (listening) return
    const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) {
      setError(locale === 'cn' ? '此浏览器不支持语音输入。' : 'This browser does not support voice input.')
      return
    }
    try {
      const rec = new SR()
      recRef.current = rec
      lastFinalRef.current = ''
      rec.lang = locale === 'cn' ? 'zh-CN' : 'en-US'
      rec.interimResults = true
      rec.continuous = true
      rec.maxAlternatives = 1
      rec.onresult = (ev: any) => {
        const parts: string[] = []
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          parts.push(ev.results[i][0]?.transcript ?? '')
        }
        setSpeechText(parts.join(' ').trim())
        const last = ev.results[ev.results.length - 1]
        if (last && last.isFinal) lastFinalRef.current = String(last[0]?.transcript ?? '').trim()
      }
      rec.onerror = () => setListening(false)
      rec.onend = () => {
        setListening(false)
      }
      setListening(true)
      setSpeechText(locale === 'cn' ? '正在听…' : 'Listening…')
      rec.start()
    } catch {
      setListening(false)
    }
  }

  function stopListening() {
    setListening(false)
    try {
      recRef.current?.stop?.()
    } catch {}
    const finalText = (lastFinalRef.current || speechText || '').trim()
    if (finalText) void sendVoice(finalText)
  }

  const walking = mode === 'hidden' && !busy && wander && !getReduceMotion() && !pandaPointerDown
  const talking = mode !== 'hidden' || busy
  const waving = helloing && mode === 'hidden' && !busy

  function onPandaPointerDown(e: PointerEvent<HTMLButtonElement>) {
    if (e.button !== 0) return
    tryWelcomeVoice()
    setPandaPointerDown(true)
    dragSessionRef.current = true
    dragRef.current = {
      pointerId: e.pointerId,
      startClient: { x: e.clientX, y: e.clientY },
      startPos: { ...posRef.current },
      dragged: false,
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {}
  }

  function onPandaPointerMove(e: PointerEvent<HTMLButtonElement>) {
    const d = dragRef.current
    if (!d || e.pointerId !== d.pointerId) return
    const dx = e.clientX - d.startClient.x
    const dy = e.clientY - d.startClient.y
    if (dx * dx + dy * dy > 64) {
      d.dragged = true
      const next = clampPandaPos(d.startPos.x + dx, d.startPos.y + dy)
      setPos(next)
      setFacing(dx < 0 ? 'left' : 'right')
    }
  }

  function endPandaPointer(e: PointerEvent<HTMLButtonElement>) {
    const d = dragRef.current
    const same = d && e.pointerId === d.pointerId
    if (same) {
      dragRef.current = null
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
      } catch {}
      dragSessionRef.current = false
      setPandaPointerDown(false)
      if (d.dragged) {
        setWander(false)
        return
      }
      setMode((m) => (m === 'hidden' ? 'chooser' : 'hidden'))
      return
    }
    dragRef.current = null
    dragSessionRef.current = false
    setPandaPointerDown(false)
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {}
  }

  function onPandaPointerUp(e: PointerEvent<HTMLButtonElement>) {
    endPandaPointer(e)
  }

  return (
    <div className="fixed left-0 top-0 z-[70]" style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}>
      <div className="relative">
        <AnimatePresence>
          {helloing && mode === 'hidden' ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute -top-16 left-10 max-w-[14rem] rounded-2xl border border-ink/10 bg-paper/92 px-3 py-2 text-xs font-semibold text-ink/80 shadow-[0_22px_70px_-48px_rgba(26,26,26,0.65)] backdrop-blur-md"
            >
              {locale === 'cn' ? '你好！欢迎来到都江堰。' : 'Hello! Welcome to Dujiangyan.'}
              <div className="absolute -bottom-2 left-7 h-4 w-4 rotate-45 border-b border-l border-ink/10 bg-paper/92" />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.div
          className="relative"
          animate={
            walking
              ? { x: 0, y: lane === 0 ? 0 : -14, rotate: [0, -0.9, 0], scale: [1, 1.01, 1] }
              : { x: 0, y: 0, rotate: 0, scale: 1 }
          }
          transition={walking ? { duration: 1.8, ease: 'easeInOut' } : { duration: 0.18 }}
        >
          <motion.button
            type="button"
            className="group relative flex h-24 w-24 touch-none select-none items-center justify-center rounded-full border border-transparent bg-transparent shadow-[0_22px_80px_-40px_rgba(26,26,26,0.55)]"
            style={{ cursor: pandaPointerDown ? 'grabbing' : 'grab' }}
            onPointerDown={onPandaPointerDown}
            onPointerMove={onPandaPointerMove}
            onPointerUp={onPandaPointerUp}
            onPointerCancel={endPandaPointer}
            whileTap={{ scale: 0.985 }}
            aria-label={locale === 'cn' ? '拖动熊猫或打开导览' : 'Drag panda or open guide'}
          >
            <motion.div
              animate={walking ? { y: [0, -4, 0], rotate: [0, -1.4, 0] } : { y: 0, rotate: 0 }}
              transition={walking ? { duration: 0.62, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.18 }}
            >
              <PandaAvatar talking={talking} walking={walking} facing={facing} waving={waving} />
            </motion.div>
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-water/70 shadow-[0_0_0_7px_rgba(69,181,173,0.12)]" />
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {mode === 'chooser' ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute bottom-full right-0 z-[71] mb-4 w-[min(92vw,18rem)] overflow-hidden rounded-2xl border border-ink/10 bg-paper/92 shadow-[0_26px_90px_-50px_rgba(26,26,26,0.7)] backdrop-blur-md"
            >
              <div className="border-b border-ink/10 px-4 py-3">
                <div className="text-sm font-semibold">{locale === 'cn' ? '熊猫导览' : 'Panda Guide'}</div>
                <div className="mt-1 text-xs text-ink/70">
                  {locale === 'cn' ? '选择交流方式：' : 'Choose how to chat:'}
                </div>
              </div>
              <div className="space-y-2 p-3">
                <button
                  type="button"
                  className="w-full rounded-xl border border-ink/10 bg-paper/70 px-3 py-2 text-left text-sm font-semibold hover:bg-paper"
                  onClick={() => setMode('text')}
                >
                  {locale === 'cn' ? '消息聊天' : 'Message chat'}
                  <div className="mt-0.5 text-xs font-normal text-ink/65">
                    {locale === 'cn' ? '打字提问，熊猫回答。' : 'Type questions, panda answers.'}
                  </div>
                </button>
                <button
                  type="button"
                  className="w-full rounded-xl border border-ink/10 bg-paper/70 px-3 py-2 text-left text-sm font-semibold hover:bg-paper disabled:opacity-50"
                  onClick={() => setMode('voice')}
                  disabled={!voiceSupported}
                >
                  {locale === 'cn' ? '语音聊天' : 'Talking chat'}
                  <div className="mt-0.5 text-xs font-normal text-ink/65">
                    {voiceSupported
                      ? locale === 'cn'
                        ? '点击说话，熊猫朗读回答。'
                        : 'Click to speak, panda reads replies.'
                      : locale === 'cn'
                        ? '此浏览器不支持语音输入（仍可用消息聊天）。'
                        : 'Voice input not supported (message chat still works).'}
                  </div>
                </button>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold hover:bg-paper ${
                      wander ? 'border-water/30 bg-paper/70 text-ink/80' : 'border-ink/10 bg-paper/70 text-ink/70'
                    }`}
                    onClick={() => setWander((v) => !v)}
                  >
                    {wander ? (locale === 'cn' ? '走动' : 'Walk') : locale === 'cn' ? '停下' : 'Stop'}
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-ink/10 bg-paper/70 px-2.5 py-1 text-xs font-semibold text-ink/80 hover:bg-paper"
                    onClick={() => setMode('hidden')}
                  >
                    {locale === 'cn' ? '关闭' : 'Close'}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {mode === 'text' ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute bottom-full right-0 z-[71] mb-4 w-[min(92vw,26rem)] overflow-hidden rounded-2xl border border-ink/10 bg-paper/92 shadow-[0_26px_90px_-50px_rgba(26,26,26,0.7)] backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">
                    {locale === 'cn' ? '欢迎来到都江堰 · 熊猫导览' : 'Welcome to Dujiangyan · Panda Guide'}
                  </div>
                  <div className="truncate text-xs text-ink/70">{locale === 'cn' ? '直接问，我会马上回答。' : 'Ask anything — I’ll answer directly.'}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold hover:bg-paper ${
                      mute ? 'border-ink/10 bg-paper/70 text-ink/75' : 'border-water/40 bg-water/10 text-ink'
                    }`}
                    onClick={() => setMute((v) => !v)}
                    aria-label={locale === 'cn' ? '切换语音' : 'Toggle voice'}
                    title={locale === 'cn' ? '语音（浏览器朗读）' : 'Voice (browser TTS)'}
                  >
                    {mute ? (locale === 'cn' ? '静音' : 'Mute') : locale === 'cn' ? '语音' : 'Voice'}
                  </button>
                  <button
                    type="button"
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold hover:bg-paper ${
                      wander ? 'border-water/30 bg-paper/70 text-ink/80' : 'border-ink/10 bg-paper/70 text-ink/70'
                    }`}
                    onClick={() => setWander((v) => !v)}
                    aria-label={locale === 'cn' ? '切换行走' : 'Toggle walking'}
                    title={locale === 'cn' ? '熊猫行走' : 'Panda walking'}
                  >
                    {wander ? (locale === 'cn' ? '走动' : 'Walk') : locale === 'cn' ? '停下' : 'Stop'}
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-ink/10 bg-paper/70 px-2.5 py-1 text-xs font-semibold text-ink/80 hover:bg-paper"
                    onClick={() => setMode('chooser')}
                  >
                    {locale === 'cn' ? '返回' : 'Back'}
                  </button>
                </div>
              </div>

              <div ref={listRef} className="max-h-[22rem] space-y-2 overflow-auto px-4 py-3">
                {messages.length === 0 ? (
                  <div className="text-sm text-ink/70">
                    {locale === 'cn'
                      ? '可直接提问：都江堰、安澜桥、分水与岁修等。'
                      : 'Ask about Dujiangyan, Anlan Bridge, flood control, or visits.'}
                  </div>
                ) : null}

                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-ink text-paper shadow-[0_12px_30px_-18px_rgba(26,26,26,0.55)]'
                          : 'bg-water/10 text-ink shadow-[0_12px_30px_-18px_rgba(69,181,173,0.45)]'
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                ))}

                {busy ? (
                  <div className="text-xs text-ink/60">{locale === 'cn' ? '熊猫正在回答…' : 'Panda is answering…'}</div>
                ) : null}
                {error ? (
                  <div className="rounded-xl border border-vermilion/25 bg-vermilion/10 px-3 py-2 text-xs text-ink/80">
                    {locale === 'cn' ? `请求失败：${error}` : `Request failed: ${error}`}
                  </div>
                ) : null}
              </div>

              <div className="border-t border-ink/10 p-3">
                <div className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') void send()
                    }}
                    placeholder={locale === 'cn' ? '问熊猫…' : 'Ask the panda…'}
                    className="h-10 flex-1 rounded-xl border border-ink/10 bg-paper/70 px-3 text-sm outline-none ring-0 placeholder:text-ink/45 focus:border-water/60"
                  />
                  <button
                    type="button"
                    disabled={busy || !input.trim()}
                    onClick={() => void send()}
                    className="h-10 rounded-xl bg-ink px-4 text-sm font-semibold text-paper disabled:opacity-50"
                  >
                    {locale === 'cn' ? '发送' : 'Send'}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {mode === 'voice' ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute bottom-full right-0 z-[71] mb-4 w-[min(92vw,22rem)] overflow-hidden rounded-2xl border border-ink/10 bg-paper/92 shadow-[0_26px_90px_-50px_rgba(26,26,26,0.7)] backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{locale === 'cn' ? '语音聊天' : 'Talking chat'}</div>
                  <div className="truncate text-xs text-ink/70">
                    {locale === 'cn' ? '点击麦克风说话。' : 'Press the mic and speak.'}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold hover:bg-paper ${
                      mute ? 'border-ink/10 bg-paper/70 text-ink/75' : 'border-water/40 bg-water/10 text-ink'
                    }`}
                    onClick={() => setMute((v) => !v)}
                    title={locale === 'cn' ? '语音（朗读回答）' : 'Voice (read replies)'}
                  >
                    {mute ? (locale === 'cn' ? '静音' : 'Mute') : locale === 'cn' ? '语音' : 'Voice'}
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-ink/10 bg-paper/70 px-2.5 py-1 text-xs font-semibold text-ink/80 hover:bg-paper"
                    onClick={() => {
                      stopListening()
                      setMode('chooser')
                    }}
                  >
                    {locale === 'cn' ? '返回' : 'Back'}
                  </button>
                </div>
              </div>

              <div className="space-y-3 px-4 py-4">
                <div className="rounded-2xl border border-ink/10 bg-paper/70 p-3 text-sm text-ink/80">
                  {speechText || (locale === 'cn' ? '按下麦克风开始说话。' : 'Press the mic to start speaking.')}
                </div>
                {error ? (
                  <div className="rounded-xl border border-vermilion/25 bg-vermilion/10 px-3 py-2 text-xs text-ink/80">
                    {locale === 'cn' ? `请求失败：${error}` : `Request failed: ${error}`}
                  </div>
                ) : null}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold ${
                      listening ? 'bg-vermilion text-paper' : 'bg-ink text-paper'
                    }`}
                    onPointerDown={() => startListening()}
                    onPointerUp={() => stopListening()}
                    onPointerLeave={() => listening && stopListening()}
                    onPointerCancel={() => listening && stopListening()}
                    disabled={busy || !voiceSupported}
                  >
                    {voiceSupported
                      ? listening
                        ? locale === 'cn'
                          ? '松开发送'
                          : 'Release to send'
                        : locale === 'cn'
                          ? '按住说话'
                          : 'Hold to speak'
                      : locale === 'cn'
                        ? '语音不可用'
                        : 'Voice unavailable'}
                  </button>
                  <button
                    type="button"
                    className="rounded-xl border border-ink/10 bg-paper/70 px-3 py-3 text-sm font-semibold text-ink/80 hover:bg-paper"
                    onClick={() => {
                      setSpeechText('')
                      setError(null)
                    }}
                  >
                    {locale === 'cn' ? '清空' : 'Clear'}
                  </button>
                </div>

                {busy ? <div className="text-xs text-ink/60">{locale === 'cn' ? '熊猫正在回答…' : 'Panda is answering…'}</div> : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}

