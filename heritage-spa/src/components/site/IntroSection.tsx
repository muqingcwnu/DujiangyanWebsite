import type { HeritageCopy } from '../../copy'
import { PortalReveal } from '../portal/PortalReveal'
import { PortalSectionTitle } from '../portal/PortalSectionTitle'
import { PortalWaveDivider } from '../portal/PortalWaveDivider'

type Props = { t: HeritageCopy; locale: 'en' | 'cn' }

export function IntroSection({ t, locale }: Props) {
  return (
    <>
      <PortalWaveDivider />
      <section id="intro" className="portal-section pad1 scroll-mt-28">
        <div className="wp">
          <PortalSectionTitle
            label={locale === 'cn' ? '概览' : 'About'}
            title={locale === 'cn' ? '简介' : 'Introduction'}
            subtitle={locale === 'cn' ? 'Overview' : 'INTRO'}
          />

          <PortalReveal>
            <article className="portal-card portal-card-glow p-7 md:p-10">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-semibold text-[var(--color-portal-burgundy-dark)] md:text-4xl">
                  {t.heroIntroTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{t.heroIntroBody}</p>
              </div>
            </article>
          </PortalReveal>
        </div>
      </section>
    </>
  )
}
