import { Metadata } from "next"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactInfo } from "@/components/contact/contact-info"
import { MapSection } from "@/components/contact/map-section"
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Support",
  description:
    "Contact Decent Public School, Japorigog, Guwahati for admissions support, school timings, phone numbers, email, and campus location.",
  path: "/contact",
})

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Contact & Support", path: "/contact" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <ContactHero />
      <ContactInfo />
      <MapSection />
    </>
  )
}
