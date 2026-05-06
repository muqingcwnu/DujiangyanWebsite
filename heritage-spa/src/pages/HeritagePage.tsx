import { useEffect } from 'react'
import type { Locale } from '../copy'
import { COPY } from '../copy'
import { HydraulicBackdrop } from '../components/hydraulics/HydraulicBackdrop'
import { CoreFeaturesGrid } from '../components/site/CoreFeaturesGrid'
import { DujiangyanArchitectureGallery } from '../components/site/DujiangyanArchitectureGallery'
import { FancyFooter } from '../components/site/FancyFooter'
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
    <div className={`heritage-paper relative min-h-screen bg-paper text-ink ${font}`}>
      <HydraulicBackdrop />
      <SiteNavbar t={t} langHref={t.navOtherHref} langLabel={t.navOther} />
      <HeroSection t={t} />
      <div className="relative z-10 bg-paper">
        <IntroSection t={t} />
        <CoreFeaturesGrid t={t} />
        <TimelineAccess t={t} />
        <TodayBridgeSection t={t} />
        <GallerySection t={t} />
        <UnescoSection t={t} />
        <FullBleedImageSection
          id="water"
          kicker={t.nav.water}
          title={t.waterTitle}
          body={t.waterBody}
          src={t.waterImage}
          alt={t.waterAlt}
        />
        <WaterTechGallerySection t={t} />
        <MethodologySection t={t} locale={locale} />
        <DujiangyanArchitectureGallery t={t} />
        <MapSection t={t} />
      </div>

      <FancyFooter t={t} />
      <PandaGuide t={t} locale={locale} />
    </div>
  )
}
