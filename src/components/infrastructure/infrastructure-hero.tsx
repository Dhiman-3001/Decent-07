import { Building2 } from "lucide-react"

export function InfrastructureHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden md:min-h-[90dvh] md:flex md:items-center md:justify-center">
      <div className="absolute inset-0 bg-linear-to-b from-slate-900 from-15% via-slate-800 to-indigo-900" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[40px_40px]" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-linear-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl">
            <Building2 className="w-10 h-10 text-white" />
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            <span className="text-sky-400">Infrastructure &amp;</span>{" "}
            <span className="text-white">
              Facilities
            </span>
          </h1>

          <p className="text-lg text-slate-300 leading-relaxed">
            Our campus is equipped with modern facilities designed to provide a conducive learning environment. From smart classrooms to sports grounds, we have everything your child needs to thrive.
          </p>
        </div>
      </div>
    </section>
  )
}
