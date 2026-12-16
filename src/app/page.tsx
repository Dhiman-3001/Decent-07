import { HeroSection } from "@/components/home/hero-section"
import { ScrollingBanner } from "@/components/home/scrolling-banner"
import { AdmissionOfferPopup } from "@/components/home/admission-offer-popup"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { DualVerticalCarousel } from "@/components/gallery/dual-vertical-carousel"
import { Testimonials } from "@/components/home/testimonials"
import { CareSection } from "@/components/home/care-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <ScrollingBanner />
      <HeroSection />
      <AdmissionOfferPopup />
      <WhyChooseUs />
      <DualVerticalCarousel />
      <Testimonials />
      <CareSection />
      <CTASection />
    </>
  )
}
