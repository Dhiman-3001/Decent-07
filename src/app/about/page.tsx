import { Metadata } from "next"
import { AboutHero } from "@/components/about/about-hero"
import { VisionMission } from "@/components/about/vision-mission"
import { PrincipalMessage } from "@/components/about/principal-message"
import { VicePrincipalMessage } from "@/components/about/vice-principal-message"
import { CoreValues } from "@/components/about/core-values"
import { FacultySection } from "@/components/about/faculty-section"
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "About Us & Educators",
  description:
    "Learn about Decent Public School's philosophy, vision, leadership messages, and dedicated educators in Japorigog, Guwahati, Assam.",
  path: "/about",
})

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "About Us & Educators", path: "/about" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <AboutHero />
      <VisionMission />
      <PrincipalMessage />
      <VicePrincipalMessage />
      <CoreValues />
      <FacultySection />
    </>
  )
}
