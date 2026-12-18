import { UserPlus } from "lucide-react"
import { getDefaultAcademicSession } from "@/lib/session-utils"

export function AdmissionsHero({ sessionLabel }: { sessionLabel?: string }) {
  const label = sessionLabel || getDefaultAcademicSession().sessionLabel
  return (
    <section className="relative pt-32 pb-20 overflow-hidden md:min-h-[90dvh] md:flex md:items-center md:justify-center">
      <div className="absolute inset-0 bg-linear-to-b from-slate-900 from-15% via-slate-800 to-indigo-900" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[40px_40px]" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/25 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Admissions Open for {label}
          </div>

          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-premium flex items-center justify-center shadow-xl">
            <UserPlus className="w-10 h-10 text-white" />
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            <span className="text-sky-400">Join Our</span>{" "}
            <span className="text-white">
              School Family
            </span>
          </h1>

          <p className="text-lg text-slate-300 leading-relaxed">
            Begin your child&apos;s journey towards excellence. Our simple admission process ensures a smooth transition into our community.
          </p>
        </div>
      </div>
    </section>
  )
}
