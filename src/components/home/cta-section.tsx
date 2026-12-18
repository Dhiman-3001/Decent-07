import { ArrowRight, Phone, Calendar } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getDefaultAcademicSession } from "@/lib/session-utils"

export function CTASection({ sessionLabel }: { sessionLabel?: string }) {
  const label = sessionLabel || getDefaultAcademicSession().sessionLabel
  return (
    <section className="py-24 relative overflow-hidden cv-auto">
      {/* Background */}
      <div className="absolute inset-0 bg-blue-900" />
      <div className="absolute inset-0 bg-gradient-premium opacity-90" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-size-[24px_24px]" />

      {/* Decorative Radial Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_70%)] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_70%)] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-white border border-white/25 text-sm font-medium mb-6">
            <Calendar className="w-4 h-4" />
            Admissions Open for {label}
          </span>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Give Your Child the Gift of{" "}
            <span className="text-amber-300">Quality Education</span>
          </h2>

          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Join Decent Public School and be part of a community that values academic excellence, moral values, and holistic development. Limited seats available.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/admissions" prefetch={false}>
              <Button
                size="xl"
                className="bg-white text-blue-900 hover:bg-slate-100 shadow-xl shadow-black/10 font-semibold"
              >
                Admission Criteria
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <a
              href="https://api.whatsapp.com/send/?phone=916002717101&text=Hello%21+I+would+like+to+inquire+about+admissions+at+Decent+Public+School.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="xl"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/15 bg-white/10"
              >
                <Phone className="w-5 h-5 mr-2" />
                Understand More
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
