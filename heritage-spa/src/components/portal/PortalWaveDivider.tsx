type Props = { flip?: boolean; className?: string }

export function PortalWaveDivider({ flip = false, className = '' }: Props) {
  return (
    <div className={`portal-wave-divider ${flip ? 'portal-wave-divider-flip' : ''} ${className}`.trim()} aria-hidden>
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
        <path
          className="portal-wave-path portal-wave-path-1"
          d="M0,24 C240,48 480,0 720,24 C960,48 1200,0 1440,24 L1440,48 L0,48 Z"
        />
        <path
          className="portal-wave-path portal-wave-path-2"
          d="M0,32 C360,8 720,40 1080,16 C1260,4 1380,28 1440,32 L1440,48 L0,48 Z"
        />
      </svg>
    </div>
  )
}
