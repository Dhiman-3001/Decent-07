import { Metadata } from "next"
import { AdmissionsHero } from "@/components/admissions/admissions-hero"
import { AdmissionOffer } from "@/components/shared/admission-offer"
import { AdmissionProcess } from "@/components/admissions/admission-process"
import { EligibilityDocs } from "@/components/admissions/eligibility-docs"
import { AdmissionCTA } from "@/components/admissions/admission-cta"
import { DigitalFruitApp } from "@/components/admissions/digital-fruit-app"
import { getAcademicSession } from "@/lib/academic-session.server"
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const session = await getAcademicSession()
  return buildPageMetadata({
    title: "Admissions & Procedure",
    description: `Apply for admission (${session.sessionLabel}) at Decent Public School, Guwahati. View our 5-step admission procedure, age eligibility, required documents, and Nursery–VIII newcomer fee benefit.`,
    path: "/admissions",
  })
}

export default async function AdmissionsPage() {
  const session = await getAcademicSession()
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Admissions & Procedure", path: "/admissions" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <AdmissionsHero sessionLabel={session.sessionLabel} />
      <AdmissionOffer sessionLabel={session.sessionLabel} />
      <AdmissionProcess />
      <EligibilityDocs />
      <DigitalFruitApp />
      <AdmissionCTA />
    </>
  )
}
