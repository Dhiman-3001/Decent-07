"use client"

import { useEffect, useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Gift, CheckCircle2, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react"
import { useAcademicSession } from "@/components/providers/session-provider"

const GALLERY_POOL = Array.from({ length: 32 }, (_, i) => `/gallery/images/img-${i + 2}.jpeg`)

export function AdmissionOfferPopup() {
  const { session } = useAcademicSession()
  const [open, setOpen] = useState(false)
  const [carouselImages, setCarouselImages] = useState<string[]>(() => GALLERY_POOL.slice(0, 10))
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const pool = [...GALLERY_POOL]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
        ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    setCarouselImages(pool.slice(0, 10))
    setCurrentSlide(Math.floor(Math.random() * 10))
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 250)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 3000)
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-offer-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-5xl rounded-2xl bg-white border border-amber-200 shadow-2xl overflow-hidden grid md:grid-cols-[1.2fr_1fr]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close offer popup"
              className="absolute top-3 right-3 z-20 rounded-full p-1.5 bg-white/90 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: Gallery Image Carousel */}
            <div className="relative h-56 sm:h-64 md:h-auto min-h-[280px] bg-slate-100 overflow-hidden">
              {carouselImages.map((src, idx) => (
                <div
                  key={src}
                  className={`absolute inset-0 transition-opacity duration-500 ${idx === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                >
                  <Image
                    src={src}
                    alt={`Decent Public School campus highlight ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    quality={100}
                    className="object-cover"
                    priority={idx === 0}
                  />
                </div>
              ))}

              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
                }
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/85 p-1.5 text-slate-800 hover:bg-white shadow cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % carouselImages.length)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/85 p-1.5 text-slate-800 hover:bg-white shadow cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${idx === currentSlide ? "w-5 bg-white" : "w-1.5 bg-white/60"
                      }`}
                  />
                ))}
              </div>
            </div>

            {/* Right: Admission Offer Content */}
            <div className="p-6 md:p-8 flex flex-col justify-center space-y-4">
              <div className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
                <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                Special Admission Offer {session.sessionLabel}
              </div>

              <h2
                id="popup-offer-heading"
                className="text-xl md:text-2xl font-bold tracking-tight text-slate-900"
              >
                Newcomer Admission Benefit
              </h2>

              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Admissions are currently open exclusively from{" "}
                <strong className="text-slate-900">Class Nursery to Class IX (9th)</strong>.
                For all newcomers taking admission in{" "}
                <strong className="text-slate-900">Class Nursery to Class VIII (8th)</strong>{" "}
                for the {session.sessionLabel} session,{" "}
                <strong className="text-slate-900">paying admission fee includes:</strong>
              </p>

              <ul className="space-y-2 text-sm md:text-base text-slate-800">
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

              <p className="text-xs text-slate-500">
                *Offer subject to terms and conditions. Applicable only to new admissions from Class Nursery to Class VIII for the {session.sessionLabel} academic session.
              </p>

              <div className="pt-2">
                <Link
                  href="/admissions"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 transition-colors"
                >
                  Enquire Now
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
