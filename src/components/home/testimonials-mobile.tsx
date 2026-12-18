"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

export interface TestimonialItem {
  id: string
  name: string
  role: string
  content: string
  rating: number
}

export function TestimonialsMobile({ testimonials }: { testimonials: TestimonialItem[] }) {
  const [mobileIndex, setMobileIndex] = useState(0)

  if (testimonials.length === 0) return null

  const current = testimonials[mobileIndex]

  return (
    <div className="md:hidden mt-8">
      <div className="space-y-4">
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 relative">
          <div className="flex items-center gap-1 mb-3">
            {Array.from({ length: current?.rating || 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            ))}
          </div>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">
            &ldquo;{current?.content}&rdquo;
          </p>
          <div>
            <div className="font-semibold text-slate-900 text-sm">{current?.name}</div>
            <div className="text-xs text-slate-600">{current?.role}</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              setMobileIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
            }
            aria-label="Previous testimonial"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-100 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs font-medium text-slate-600">
            {mobileIndex + 1} / {testimonials.length}
          </span>
          <button
            type="button"
            onClick={() => setMobileIndex((prev) => (prev + 1) % testimonials.length)}
            aria-label="Next testimonial"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-100 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
