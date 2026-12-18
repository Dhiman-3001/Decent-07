import { Play } from "lucide-react"
import Link from "next/link"
import { preload } from "react-dom"
import { Button } from "@/components/ui/button"
import { getDefaultAcademicSession } from "@/lib/session-utils"

interface HeroContent {
  badgeText: string
  subBadgeText: string
  heading1: string
  heading2: string
  description: string
}

const defaultContent: HeroContent = {
  badgeText: "Admissions Open for the Session {{session}}",
  subBadgeText: "Limited seats available | Scholarship up to 90% on new admissions",
  heading1: "Shaping Minds",
  heading2: "for Tomorrow",
  description: "Decent Public School combines traditional values with modern academic excellence. We nurture intellectual curiosity, moral integrity, and social responsibility in every student.",
}

export function HeroSection({ sessionLabel }: { sessionLabel?: string }) {
  preload("/Heads/saraswati-720.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet: "/Heads/saraswati-640.avif 640w, /Heads/saraswati-720.avif 720w, /Heads/saraswati-1080.avif 1080w",
    imageSizes: "(max-width: 1024px) 92vw, 45vw",
    fetchPriority: "high",
  })

  const label = sessionLabel || getDefaultAcademicSession().sessionLabel
  const content = defaultContent

  const resolvedBadgeText = content.badgeText
    .replace(/\{\{session\}\}/g, label)
    .replace(/\b20\d{2}-\d{2}\b/g, label)

  return (
    <section className="relative min-h-dvh md:min-h-[98dvh] flex items-center justify-center pt-36 md:pt-32 pb-16 overflow-hidden">
      {/* Background Ambience (top matches bg-slate-900 navbar seamlessly) */}
      <div className="absolute inset-0 bg-linear-to-b from-slate-900 from-15% via-slate-800 to-indigo-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(var(--primary)/0.05),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,oklch(var(--secondary)/0.05),transparent_60%)]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-gradient(ellipse_at_center,black_60%,transparent_100%)]" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-x-16 lg:gap-y-6 items-center">
          {/* Top Badge */}
          <div className="order-1 lg:col-start-1 lg:self-end text-center lg:text-left flex flex-col gap-3 items-center lg:items-start">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 text-blue-200 border border-blue-400/25 text-xs font-semibold tracking-wide shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse shadow-[0_0_10px_currentColor]" />
              {resolvedBadgeText}
            </span>

            <p className="text-blue-100 text-sm font-medium tracking-wide">
              {content.subBadgeText.split('|')[0]}
              {content.subBadgeText.includes('|') && (
                <span className="text-amber-300">
                  |{content.subBadgeText.split('|')[1]}
                </span>
              )}
            </p>
          </div>

          {/* Single Responsive Pre-Compressed Static Hero Image (LCP element) */}
          <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 relative h-62.5 lg:h-125 w-full my-2 lg:my-0">
            <div className="absolute inset-0 bg-slate-900/50 rounded-4xl border border-white/10 overflow-hidden shadow-2xl">
              <picture className="block w-full h-full">
                <source
                  type="image/avif"
                  srcSet="/Heads/saraswati-640.avif 640w, /Heads/saraswati-720.avif 720w, /Heads/saraswati-1080.avif 1080w"
                  sizes="(max-width: 1024px) 92vw, 45vw"
                />
                <source
                  type="image/webp"
                  srcSet="/Heads/saraswati-640.webp 640w, /Heads/saraswati-750.webp 750w"
                  sizes="(max-width: 1024px) 92vw, 45vw"
                />
                <img
                  src="/Heads/saraswati-750.webp"
                  alt="Goddess Saraswati at Decent Public School"
                  width={750}
                  height={500}
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover object-center"
                />
              </picture>
            </div>

            {/* Subtle Ambient Glows */}
            <div className="absolute -top-4 -right-4 w-28 h-28 bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_70%)] rounded-full pointer-events-none" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[radial-gradient(circle,rgba(168,85,247,0.2),transparent_70%)] rounded-full pointer-events-none" />
          </div>

          {/* Heading, Description & CTAs */}
          <div className="order-3 lg:col-start-1 lg:self-start text-center lg:text-left space-y-6">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              <span className="text-sky-300">{content.heading1}</span> <br />
              <span className="text-white font-bold relative inline-block pb-2">
                {content.heading2}
                <svg className="absolute w-full h-2 -bottom-1 left-0 text-blue-500/30 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="text-base text-slate-200 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
              <span className="text-yellow-300 font-medium">Decent Public School</span> {content.description.replace('Decent Public School ', '')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center lg:justify-start">
              <Link href="/admissions" prefetch={false} className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto bg-white text-slate-900 hover:bg-slate-100 border-white shadow-xl shadow-blue-900/20 px-6 h-12 rounded-xl text-base font-semibold"
                >
                  <Play className="w-4 h-4 mr-2 fill-current" />
                  Admissions criteria
                </Button>
              </Link>

              <Link href="/gallery" prefetch={false} className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-white/25 text-white hover:bg-white/15 bg-white/10 px-6 h-12 rounded-xl text-base"
                >
                  <Play className="w-4 h-4 mr-2 fill-current" />
                  View Gallery
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#why-choose-us"
        aria-label="Scroll down to highlights"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-1 text-white/85 hover:text-white transition-colors"
      >
        <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
        <svg
          className="w-5 h-5 animate-bounce"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </a>
    </section>
  )
}
