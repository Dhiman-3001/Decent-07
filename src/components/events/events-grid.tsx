"use client"

import { useState, useEffect, useMemo } from "react"
import { Calendar, Clock, MapPin, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import NextImage from "next/image"
import eventsData from "@/data/events.json"

type EventImage = {
  src: string
  caption?: string
}

type EventItem = {
  id: string | number
  title: string
  category: string
  date: string
  time?: string
  location?: string
  description: string
  image: string
  images?: EventImage[]
  featured?: boolean
}

function EventCardImage({ event }: { event: EventItem }) {
  const images = event.images && event.images.length > 0 ? event.images : [{ src: event.image, caption: event.title }]
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return
    const delay = images.length <= 3 ? 7000 : 4000
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % images.length)
    }, delay)
    return () => clearInterval(timer)
  }, [images.length])

  const current = images[idx] || images[0]

  return (
    <div className="pt-3 px-3 shrink-0">
      <div className="aspect-[4/3] w-full relative overflow-hidden rounded-xl bg-slate-100">
        <NextImage
          src={current.src}
          alt={current.caption || event.title}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
          style={{ objectPosition: "center 25%" }}
        />
      </div>
    </div>
  )
}

export function EventsGrid() {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const events = eventsData as EventItem[]

  const ITEMS_PER_PAGE = 50
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE)

  const displayedEvents = useMemo(() => {
    return events.slice(0, displayCount)
  }, [events, displayCount])

  const hasMoreEvents = displayCount < events.length
  const remainingCount = events.length - displayCount

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + ITEMS_PER_PAGE, events.length))
  }

  const openEventModal = (event: EventItem) => {
    setSelectedEvent(event)
    setCurrentSlide(0)
  }

  useEffect(() => {
    if (!selectedEvent) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedEvent(null)
      } else if (e.key === "ArrowRight") {
        const imgs = selectedEvent.images && selectedEvent.images.length > 0 ? selectedEvent.images : [{ src: selectedEvent.image }]
        if (imgs.length > 1) setCurrentSlide((prev) => (prev + 1) % imgs.length)
      } else if (e.key === "ArrowLeft") {
        const imgs = selectedEvent.images && selectedEvent.images.length > 0 ? selectedEvent.images : [{ src: selectedEvent.image }]
        if (imgs.length > 1) setCurrentSlide((prev) => (prev - 1 + imgs.length) % imgs.length)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selectedEvent])

  return (
    <section className="py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedEvents.map((event) => (
            <article
              key={event.id}
              onClick={() => openEventModal(event)}
              className="group relative flex flex-col h-full bg-card text-card-foreground rounded-2xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 border border-border cursor-pointer"
            >
              {/* Event Image with top, left, and right padding + lightweight auto-rotation */}
              <EventCardImage event={event} />

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3 line-clamp-2">
                  {event.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                  {event.description}
                </p>

                <div className="space-y-2 text-sm text-muted-foreground pt-2 border-t border-border/50">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 shrink-0 text-primary" />
                    <span>{event.date}</span>
                  </div>
                  {event.time && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 shrink-0 text-primary" />
                      <span>{event.time}</span>
                    </div>
                  )}
                  {event.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 shrink-0 text-primary" />
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        {hasMoreEvents && (
          <div className="flex justify-center mt-12">
            <Button
              size="lg"
              variant="outline"
              onClick={handleLoadMore}
              className="rounded-full px-8 gap-2 border-2"
            >
              <ChevronDown className="w-5 h-5" />
              Load More ({remainingCount} remaining)
            </Button>
          </div>
        )}

        {/* Event Detail Popup Modal (matches Admission Offer Popup style) */}
        {selectedEvent && (() => {
          const eventImages: EventImage[] =
            selectedEvent.images && selectedEvent.images.length > 0
              ? selectedEvent.images
              : [{ src: selectedEvent.image, caption: selectedEvent.title }]
          const activeSlide = eventImages[currentSlide] || eventImages[0]

          return (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="event-modal-heading"
              onClick={() => setSelectedEvent(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-[92vw] max-w-6xl rounded-3xl overflow-hidden bg-card text-card-foreground shadow-2xl border border-border grid grid-cols-1 md:grid-cols-[1.5fr_1fr]"
                >
                  {/* Close button */}
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(null)}
                    aria-label="Close event details"
                    className="absolute top-3 right-3 z-30 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Left: Larger fixed-size Image Carousel showing full image with caption */}
                  <div className="relative w-full h-[340px] md:h-[75vh] md:max-h-[640px] bg-slate-950 flex items-center justify-center overflow-hidden">
                    <NextImage
                      key={activeSlide.src}
                      src={activeSlide.src}
                      alt={activeSlide.caption || selectedEvent.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 55vw"
                      className="object-contain"
                    />

                    {/* Caption */}
                    {activeSlide.caption && (
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 pt-8 pb-3 text-white">
                        <p className="text-sm font-medium text-center">{activeSlide.caption}</p>
                      </div>
                    )}

                    {/* Carousel Controls */}
                    {eventImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => setCurrentSlide((prev) => (prev - 1 + eventImages.length) % eventImages.length)}
                          aria-label="Previous image"
                          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setCurrentSlide((prev) => (prev + 1) % eventImages.length)}
                          aria-label="Next image"
                          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                        <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-black/55 text-white text-xs font-medium">
                          {currentSlide + 1} / {eventImages.length}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Right: Event Details (updates caption per image) */}
                  <div className="p-6 md:p-8 flex flex-col justify-between bg-card">
                    <div>
                      <h2 id="event-modal-heading" className="font-serif text-2xl font-bold text-foreground mb-3 pr-8">
                        {selectedEvent.title}
                      </h2>
                      {activeSlide.caption && (
                        <p className="text-sm font-medium text-primary mb-4">
                          {activeSlide.caption}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {selectedEvent.description}
                      </p>
                    </div>

                    <div className="space-y-3 text-sm text-muted-foreground pt-4 border-t border-border">
                      <div className="flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 shrink-0 text-primary" />
                        <span>{selectedEvent.date}</span>
                      </div>
                      {selectedEvent.time && (
                        <div className="flex items-center gap-2.5">
                          <Clock className="w-4 h-4 shrink-0 text-primary" />
                          <span>{selectedEvent.time}</span>
                        </div>
                      )}
                      {selectedEvent.location && (
                        <div className="flex items-center gap-2.5">
                          <MapPin className="w-4 h-4 shrink-0 text-primary" />
                          <span>{selectedEvent.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
          )
        })()}
      </div>
    </section>
  )
}
