import { ArrowRight } from "lucide-react"
import { getDefaultAcademicSession } from "@/lib/session-utils"

export function ScrollingBanner({ sessionLabel }: { sessionLabel?: string }) {
    const label = sessionLabel || getDefaultAcademicSession().sessionLabel
    const yearsOfService = new Date().getFullYear() - 2007
    return (
        <div className="absolute top-24 md:top-21 w-full bg-yellow-300 border-y border-amber-600/40 py-1 overflow-hidden flex z-40 shadow-md">
            <div className="flex animate-marquee whitespace-nowrap items-center">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex items-center mx-6">
                        <span className="text-[10px] md:text-xs font-bold text-red-900 tracking-wide uppercase">
                            Excellence in glorious service to education over {yearsOfService} long years • Admissions open for the batch {label} • Limited seats available
                        </span>
                        <a href="/admissions" className="ml-2 inline-flex items-center gap-1 px-3 py-1 min-h-[24px] rounded-full bg-red-800 hover:bg-red-900 text-white text-[10px] font-bold shadow-md hover:scale-105 transition-transform">
                            APPLY
                            <ArrowRight className="w-3 h-3 text-yellow-200" />
                        </a>
                    </div>
                ))}
            </div>
        </div>
    )
}
