import { Metadata } from "next"
import { AcademicsHero } from "@/components/academics/academics-hero"
import { CurriculumOverview } from "@/components/academics/curriculum-overview"
import { AcademicSections } from "@/components/academics/academic-sections"
import { TeachingMethodology } from "@/components/academics/teaching-methodology"
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Academics & Curriculum",
  description:
    "Explore our CBSE-based curriculum, Primary, Middle, and Secondary school sections, and teaching methodology at Decent Public School, Guwahati.",
  path: "/academics",
})

export default function AcademicsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Academics & Curriculum", path: "/academics" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <AcademicsHero />
      <CurriculumOverview />
      <AcademicSections />
      <TeachingMethodology />
    </>
  )
}
