import { useEffect } from 'react'
import type { Locale } from '../copy'
import { COPY } from '../copy'
import { CoreFeaturesGrid } from '../components/site/CoreFeaturesGrid'
import { DujiangyanArchitectureGallery } from '../components/site/DujiangyanArchitectureGallery'
import { FullBleedImageSection } from '../components/site/FullBleedImageSection'
import { GallerySection } from '../components/site/GallerySection'
import { HeroSection } from '../components/site/HeroSection'
import { IntroSection } from '../components/site/IntroSection'
import { MethodologySection } from '../components/site/MethodologySection'
import { MapSection } from '../components/site/MapSection'
import { PandaGuide } from '../components/site/PandaGuide'
import { SiteNavbar } from '../components/site/SiteNavbar'
import { TimelineAccess } from '../components/site/TimelineAccess'
import { TodayBridgeSection } from '../components/site/TodayBridgeSection'
import { UnescoSection } from '../components/site/UnescoSection'
import { WaterTechGallerySection } from '../components/site/WaterTechGallerySection'
import { PortalBanner } from '../components/portal/PortalBanner'
import { PortalFooter } from '../components/portal/PortalFooter'
import { PortalQuickAccess } from '../components/portal/PortalQuickAccess'
import { PortalStatsStrip } from '../components/portal/PortalStatsStrip'
import { PortalTabbedUpdates } from '../components/portal/PortalTabbedUpdates'

type Props = { locale: Locale }

export function HeritagePage({ locale }: Props) {
  const t = COPY[locale]
  const font = locale === 'cn' ? 'font-cn' : 'font-en'

  useEffect(() => {
    if (locale === 'cn') {
      void import('@fontsource/noto-serif-sc/400.css')
      void import('@fontsource/noto-serif-sc/700.css')
    } else {
      void import('@fontsource/cormorant-garamond/400.css')
      void import('@fontsource/cormorant-garamond/600.css')
    }
  }, [locale])

  return (
    <div className={`portal-site heritage-paper relative min-h-screen text-ink ${font}`} data-theme="heritage">
      <SiteNavbar t={t} langHref={t.navOtherHref} langLabel={t.navOther} />
      <PortalBanner t={t} />
      <main className="relative z-10">
        <PortalStatsStrip locale={locale} />
        <IntroSection t={t} locale={locale} />
        <PortalTabbedUpdates locale={locale} />
        <PortalQuickAccess t={t} locale={locale} />
        <CoreFeaturesGrid t={t} locale={locale} />
        <HeroSection t={t} />
        <TimelineAccess t={t} locale={locale} />
        <TodayBridgeSection t={t} locale={locale} />
        <GallerySection t={t} locale={locale} />
        <UnescoSection t={t} locale={locale} />
        <FullBleedImageSection
          id="water"
          kicker={t.nav.water}
          title={t.waterTitle}
          body={t.waterBody}
          src={t.waterImage}
          alt={t.waterAlt}
          locale={locale}
        />
        <WaterTechGallerySection t={t} locale={locale} />
        <MethodologySection t={t} locale={locale} />
        <DujiangyanArchitectureGallery t={t} locale={locale} />
        <MapSection t={t} locale={locale} />
      </main>

      <PortalFooter t={t} langHref={t.navOtherHref} langLabel={t.navOther} />
      <PandaGuide t={t} locale={locale} />
    </div>
  )
}
