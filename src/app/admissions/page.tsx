import { Metadata } from "next"
import { AdmissionsHero } from "@/components/admissions/admissions-hero"
import { AdmissionOffer } from "@/components/shared/admission-offer"
import { AdmissionProcess } from "@/components/admissions/admission-process"
import { EligibilityDocs } from "@/components/admissions/eligibility-docs"
import { AdmissionCTA } from "@/components/admissions/admission-cta"

import { DigitalFruitApp } from "@/components/admissions/digital-fruit-app"
import { getAcademicSession } from "@/lib/academic-session.server"

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Apply for admission at Decent Public School, Guwahati. Learn about our admission process, eligibility criteria, and required documents.",
}

export default async function AdmissionsPage() {
  const session = await getAcademicSession()

  return (
    <>
      <AdmissionsHero sessionLabel={session.sessionLabel} />
      <AdmissionOffer sessionLabel={session.sessionLabel} />
      <AdmissionProcess />
      <EligibilityDocs />
      <DigitalFruitApp />
      <AdmissionCTA />
    </>
  )
}
