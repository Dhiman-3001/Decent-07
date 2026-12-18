import { HeroSection } from "@/components/home/hero-section"
import { ScrollingBanner } from "@/components/home/scrolling-banner"
import { AdmissionOfferPopupLoader } from "@/components/home/admission-offer-popup-loader"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { DualVerticalCarouselSection } from "@/components/gallery/dual-vertical-carousel-section"
import { Testimonials } from "@/components/home/testimonials"
import { CareSection } from "@/components/home/care-section"
import { CTASection } from "@/components/home/cta-section"
import { getAcademicSession } from "@/lib/academic-session.server"

export default async function HomePage() {
  const session = await getAcademicSession()

  return (
    <>
      <ScrollingBanner sessionLabel={session.sessionLabel} />
      <HeroSection sessionLabel={session.sessionLabel} />
      <AdmissionOfferPopupLoader sessionLabel={session.sessionLabel} />
      <WhyChooseUs />
      <DualVerticalCarouselSection />
      <Testimonials />
      <CareSection />
      <CTASection sessionLabel={session.sessionLabel} />
    </>
  )
}
