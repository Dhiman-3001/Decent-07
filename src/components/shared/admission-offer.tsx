import Link from "next/link"
import { Gift, CheckCircle2, ArrowRight } from "lucide-react"
import { getDefaultAcademicSession } from "@/lib/session-utils"

export function AdmissionOffer({ sessionLabel }: { sessionLabel?: string }) {
  const label = sessionLabel || getDefaultAcademicSession().sessionLabel

  return (
    <section
      id="fee-offer"
      aria-labelledby="admission-offer-heading"
      className="py-10 md:py-14 bg-amber-50/70 border-y border-amber-200/80 scroll-mt-24"
    >
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="rounded-2xl bg-white border border-amber-200 shadow-sm p-6 md:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
                <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                Special Admission Offer {label}
              </div>

              <h2
                id="admission-offer-heading"
                className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900"
              >
                Newcomer Admission Benefit ({label})
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                Admissions are currently open exclusively from{" "}
                <strong className="text-slate-900">Class Nursery to Class IX (9th)</strong>.
                For all newcomers taking admission in{" "}
                <strong className="text-slate-900">Class Nursery to Class VIII (8th)</strong>{" "}
                for the {label} session,{" "}
                <strong className="text-slate-900">paying admission fee includes:</strong>
              </p>

              <ul className="grid sm:grid-cols-3 gap-2.5 pt-1 text-sm md:text-base text-slate-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>April Month&apos;s Fee</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Free Books</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Free Copies and Other Stationeries</strong></span>
                </li>
              </ul>

              <p className="text-xs text-slate-600 pt-1">
                *Offer subject to terms and conditions. Applicable only to new admissions from Class Nursery to Class VIII for the {label} academic session.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Apply for {label}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
