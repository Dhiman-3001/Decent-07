"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"

const CarouselPlaceholder = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" aria-hidden="true">
    {["Campus Photographs", "Campus Videos"].map((title) => (
      <div
        key={title}
        className="flex flex-col rounded-2xl border border-border/60 bg-card shadow-sm overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border/50 bg-muted/30">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-10 w-10 shrink-0 rounded-xl bg-primary/10" />
            <div className="min-w-0 space-y-1">
              <div className="text-base font-semibold text-foreground">{title}</div>
              <div className="text-xs text-muted-foreground">Loading gallery...</div>
            </div>
          </div>
          <div className="h-9 w-28" />
        </div>
        <div className="w-full h-[420px] sm:h-[500px] bg-neutral-950" />
      </div>
    ))}
  </div>
)

const LazyDualVerticalCarousel = dynamic(
  () => import("./dual-vertical-carousel").then((m) => m.DualVerticalCarousel),
  { ssr: false, loading: () => <CarouselPlaceholder /> }
)

export function DualVerticalCarouselLoader() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const trigger = () => setShouldLoad(true)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trigger()
          observer.disconnect()
        }
      },
      { rootMargin: "700px 0px" }
    )
    observer.observe(el)

    // Also hydrate gracefully after initial paint & TBT window settles
    const timer = window.setTimeout(trigger, 5500)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  return <div ref={containerRef}>{shouldLoad ? <LazyDualVerticalCarousel /> : <CarouselPlaceholder />}</div>
}
