import { motion } from 'framer-motion'

export function HydraulicBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -left-1/4 -top-1/4 h-[70%] w-[70%] rounded-full bg-water/20 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 24, 0], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-1/4 -right-1/4 h-[65%] w-[65%] rounded-full bg-vermilion/15 blur-[110px]"
        animate={{ x: [0, -32, 0], y: [0, -20, 0], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(115deg, transparent 40%, rgba(26,26,26,0.06) 50%, transparent 60%)',
          backgroundSize: '200% 200%',
          animation: 'paper-sheen 14s ease-in-out infinite',
        }}
      />
      <svg
        className="absolute bottom-0 left-0 right-0 h-32 text-water/25 md:h-44"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="wave-fade" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          fill="url(#wave-fade)"
          d="M0,80 Q360,40 720,70 T1440,55 L1440,120 L0,120 Z"
          animate={{ d: ['M0,80 Q360,40 720,70 T1440,55 L1440,120 L0,120 Z', 'M0,75 Q360,55 720,65 T1440,62 L1440,120 L0,120 Z', 'M0,80 Q360,40 720,70 T1440,55 L1440,120 L0,120 Z'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
      <style>{`@keyframes paper-sheen { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }`}</style>
    </div>
  )
}
