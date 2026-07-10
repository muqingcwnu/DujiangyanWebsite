import type { HeritageCopy } from '../../copy'
import { HeroAnatomyExplorer } from './HeroAnatomyExplorer'

type Props = { t: HeritageCopy }

export function HeroSection({ t }: Props) {
  return (
    <section
      id="dujiangyan"
      className="portal-section portal-section-alt scroll-mt-28 border-b border-[rgba(143,29,29,0.08)] bg-white py-8 md:py-12"
    >
      <HeroAnatomyExplorer t={t} />
    </section>
  )
}
