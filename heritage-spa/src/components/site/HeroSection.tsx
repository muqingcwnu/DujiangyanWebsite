import type { HeritageCopy } from '../../copy'
import { HeroAnatomyExplorer } from './HeroAnatomyExplorer'

type Props = { t: HeritageCopy }

export function HeroSection({ t }: Props) {
  return (
    <section
      id="home"
      className="relative z-10 min-h-[100svh] scroll-mt-24 border-b border-ink/10 bg-paper"
    >
      <HeroAnatomyExplorer t={t} />
    </section>
  )
}
