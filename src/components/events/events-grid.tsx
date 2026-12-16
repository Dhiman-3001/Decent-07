"use client"

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Clock, MapPin, ChevronDown, ChevronLeft, ChevronRight, X, Loader2, Plus, Edit2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminStatus } from "@/components/admin/inline-edit"
import NextImage from "next/image"

const MAX_EVENTS = 20
const categories = ["All", "Events", "Achievements", "Announcements"]

const categoryColors = {
  Events: "bg-blue-100 text-blue-800 border border-blue-200",
  Achievements: "bg-green-100 text-green-800 border border-green-200",
  Announcements: "bg-amber-100 text-amber-800 border border-amber-200",
}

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

const emptyForm = {
  title: "",
  category: "Events",
  date: "",
  time: "",
  location: "",
  description: "",
  image: "/School-app/dps_logo.png",
  featured: false,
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
      <div className="aspect-[4/3] w-full relative overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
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
  const { isAdmin } = useAdminStatus()
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [events, setEvents] = useState<EventItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Admin modal state
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null)
  const [formData, setFormData] = useState(emptyForm)
  const [isSaving, setIsSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const ITEMS_PER_PAGE = 50
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/admin/events', { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        setEvents(data)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  const openAddModal = () => {
    setEditingEvent(null)
    setFormData(emptyForm)
    setFormError(null)
    setModalOpen(true)
  }

  const openEditModal = (event: EventItem) => {
    setEditingEvent(event)
    setFormData({
      title: event.title,
      category: event.category,
      date: event.date,
      time: event.time || "",
      location: event.location || "",
      description: event.description,
      image: event.image,
      featured: Boolean(event.featured),
    })
    setFormError(null)
    setModalOpen(true)
  }

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.date.trim() || !formData.description.trim()) {
      setFormError("Title, date, and description are required.")
      return
    }

    setIsSaving(true)
    setFormError(null)
    try {
      const method = editingEvent ? "PUT" : "POST"
      const payload = editingEvent ? { ...formData, id: editingEvent.id } : formData
      const res = await fetch("/api/admin/events", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) {
        setFormError(data.error || "Failed to save event.")
        return
      }

      if (editingEvent && data.item) {
        setEvents((prev) => prev.map((ev) => (String(ev.id) === String(editingEvent.id) ? data.item : ev)))
      } else if (data.item) {
        setEvents((prev) => [data.item, ...prev])
      }
      setModalOpen(false)
    } catch {
      setFormError("Network error while saving event.")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteEvent = async (event: EventItem) => {
    if (!confirm(`Delete "${event.title}"?`)) return
    try {
      const res = await fetch("/api/admin/events", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: event.id }),
      })
      if (res.ok) {
        setEvents((prev) => prev.filter((ev) => String(ev.id) !== String(event.id)))
      }
    } catch (err) {
      console.error("Failed to delete event:", err)
    }
  }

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

  if (isLoading) {
    return <div className="py-24 flex justify-center"><Loader2 className="animate-spin text-muted-foreground" /></div>
  }

  return (
    <section className="py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Admin Add Event control */}
        {isAdmin && (
          <div className="flex justify-end mb-8">
            <Button
              onClick={openAddModal}
              disabled={events.length >= MAX_EVENTS}
              title={events.length >= MAX_EVENTS ? `Maximum limit of ${MAX_EVENTS} events reached. Delete an event first.` : "Add Event"}
              className="rounded-full gap-2 cursor-pointer disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              Add Event ({events.length}/{MAX_EVENTS})
            </Button>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedEvents.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.5) }}
              onClick={() => openEventModal(event)}
              className="group relative flex flex-col h-full bg-card text-card-foreground rounded-2xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 border border-border cursor-pointer"
            >
              {isAdmin && (
                <div
                  className="absolute top-3 left-3 z-20 flex items-center gap-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => openEditModal(event)}
                    aria-label={`Edit ${event.title}`}
                    className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteEvent(event)}
                    aria-label={`Delete ${event.title}`}
                    className="p-2 rounded-lg bg-red-600 hover:bg-red-700 text-white shadow-md cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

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
            </motion.article>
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

        {/* Add / Edit Event Modal */}
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingEvent ? "Edit Event" : "Add New Event"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSaveEvent} className="space-y-4 mt-2">
              <div className="space-y-1.5">
                <Label htmlFor="event-title">Title</Label>
                <Input
                  id="event-title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Annual Sports Day"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="event-category">Category</Label>
                  <select
                    id="event-category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Events">Events</option>
                    <option value="Achievements">Achievements</option>
                    <option value="Announcements">Announcements</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="event-date">Date</Label>
                  <Input
                    id="event-date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    placeholder="e.g. February 15, 2027"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="event-time">Time (optional)</Label>
                  <Input
                    id="event-time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    placeholder="e.g. 9:00 AM - 2:00 PM"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="event-location">Location (optional)</Label>
                  <Input
                    id="event-location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. School Campus"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="event-image">Image URL</Label>
                <Input
                  id="event-image"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="/School-app/dps_logo.png or Cloudinary URL"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="event-description">Description</Label>
                <Textarea
                  id="event-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  required
                />
              </div>

              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="rounded border-input"
                />
                <span>Feature this event</span>
              </label>

              {formError && (
                <p className="text-sm text-destructive" role="alert">{formError}</p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSaving} className="cursor-pointer">
                  {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {editingEvent ? "Save Changes" : "Create Event"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Event Detail Popup Modal (matches Admission Offer Popup style) */}
        <AnimatePresence>
          {selectedEvent && (() => {
            const eventImages: EventImage[] =
              selectedEvent.images && selectedEvent.images.length > 0
                ? selectedEvent.images
                : [{ src: selectedEvent.image, caption: selectedEvent.title }]
            const activeSlide = eventImages[currentSlide] || eventImages[0]

            return (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="event-modal-heading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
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
              </motion.div>
            )
          })()}
        </AnimatePresence>
      </div>
    </section>
  )
}
