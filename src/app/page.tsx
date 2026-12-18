import type { Metadata } from "next"
import { HeroSection } from "@/components/home/hero-section"
import { ScrollingBanner } from "@/components/home/scrolling-banner"
import { AdmissionOfferPopupLoader } from "@/components/home/admission-offer-popup-loader"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { DualVerticalCarouselSection } from "@/components/gallery/dual-vertical-carousel-section"
import { Testimonials } from "@/components/home/testimonials"
import { CareSection } from "@/components/home/care-section"
import { QuickLinksSection } from "@/components/home/quick-links-section"
import { CTASection } from "@/components/home/cta-section"
import { getAcademicSession } from "@/lib/academic-session.server"
import { SITE_NAME, SITE_URL, serializeJsonLd } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const session = await getAcademicSession()
  const description = `Decent Public School (DPS), a premier CBSE-based school in Japorigog, Guwahati, Assam. Admissions open for ${session.sessionLabel} (Nursery to Class IX) with zero April fee & free books offer for Nursery–VIII.`

  return {
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: "/",
      siteName: SITE_NAME,
      title: "Decent Public School | CBSE School in Japorigog, Guwahati",
      description,
      images: [
        {
          url: "/School-app/dps_logo.png",
          width: 1200,
          height: 630,
          alt: "Decent Public School Logo",
        },
      ],
    },
  }
}

export default async function HomePage() {
  const session = await getAcademicSession()

  // Google Site Names requires WebSite structured data exclusively on the home page
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: [
      "Decent Public School, Guwahati",
      "DPS Guwahati",
      "decentedu.co.in",
    ],
    publisher: { "@id": `${SITE_URL}/#school` },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
      />
      <ScrollingBanner sessionLabel={session.sessionLabel} />
      <HeroSection sessionLabel={session.sessionLabel} />
      <AdmissionOfferPopupLoader sessionLabel={session.sessionLabel} />
      <WhyChooseUs />
      <DualVerticalCarouselSection />
      <Testimonials />
      <CareSection />
      <QuickLinksSection />
      <CTASection sessionLabel={session.sessionLabel} />
    </>
  )
}
