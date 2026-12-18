"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Gift, CheckCircle2, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react"
import { getDefaultAcademicSession } from "@/lib/session-utils"

const GALLERY_POOL = Array.from({ length: 29 }, (_, i) => `/gallery/images/img-${i + 1}.jpeg`)

function getShuffledSlides() {
  const pool = [...GALLERY_POOL]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, 6)
}

export function AdmissionOfferPopup({ sessionLabel }: { sessionLabel?: string }) {
  const label = sessionLabel || getDefaultAcademicSession().sessionLabel
  const [open, setOpen] = useState(true)
  const [carouselImages] = useState<string[]>(getShuffledSlides)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (!open) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [open, carouselImages.length])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  if (!open) return null

  const activeSrc = carouselImages[currentSlide] ?? carouselImages[0]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-offer-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 animate-in fade-in duration-200"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl bg-white border border-amber-200 shadow-2xl overflow-hidden grid md:grid-cols-[1.2fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close offer popup"
          className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Active Gallery Image (only active slide mounted to avoid downloading 10 images at once) */}
        <div className="relative h-56 sm:h-64 md:h-auto min-h-[260px] bg-slate-100 overflow-hidden">
          <Image
            key={activeSrc}
            src={activeSrc}
            alt={`Decent Public School campus highlight ${currentSlide + 1}`}
            fill
            sizes="(max-width: 768px) 92vw, 560px"
            quality={85}
            className="object-cover"
          />

          <button
            type="button"
            aria-label="Previous image"
            onClick={() =>
              setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
            }
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 text-slate-800 hover:bg-white shadow cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => setCurrentSlide((prev) => (prev + 1) % carouselImages.length)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 text-slate-800 hover:bg-white shadow cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1">
            {carouselImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setCurrentSlide(idx)}
                className="min-w-[24px] min-h-[24px] flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`h-1.5 rounded-full transition-all ${idx === currentSlide ? "w-5 bg-white" : "w-1.5 bg-white/70"
                    }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Admission Offer Content */}
        <div className="p-6 md:p-8 flex flex-col justify-center space-y-4">
          <div className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
            <Gift className="w-3.5 h-3.5" aria-hidden="true" />
            Special Admission Offer {label}
          </div>

          <h2
            id="popup-offer-heading"
            className="text-xl md:text-2xl font-bold tracking-tight text-slate-900"
          >
            Newcomer Admission Benefit
          </h2>

          <p className="text-slate-700 text-sm md:text-base leading-relaxed">
            Admissions are currently open exclusively from{" "}
            <strong className="text-slate-900">Class Nursery to Class IX (9th)</strong>.
            For all newcomers taking admission in{" "}
            <strong className="text-slate-900">Class Nursery to Class VIII (8th)</strong>{" "}
            for the {label} session,{" "}
            <strong className="text-slate-900">paying admission fee includes:</strong>
          </p>

          <ul className="space-y-2 text-sm md:text-base text-slate-800">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>April Month&apos;s Fee</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>Free Books</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>Free Copies and Other Stationeries</strong></span>
            </li>
          </ul>

          <p className="text-xs text-slate-600">
            *Offer subject to terms and conditions. Applicable only to new admissions from Class Nursery to Class VIII for the {label} academic session.
          </p>

          <div className="pt-2">
            <Link
              href="/admissions"
              onClick={() => setOpen(false)}
              className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors"
            >
              Enquire Now
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
