"use client"

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Clock, MapPin, ArrowRight, ChevronDown, Loader2, Plus, Edit2, Trash2 } from "lucide-react"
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

type EventItem = {
  id: string | number
  title: string
  category: string
  date: string
  time?: string
  location?: string
  description: string
  image: string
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

export function EventsGrid() {
  const { isAdmin } = useAdminStatus()
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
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

  const filteredEvents = useMemo(() => {
    return activeCategory === "All"
      ? events
      : events.filter(event => event.category === activeCategory)
  }, [events, activeCategory])

  const displayedEvents = useMemo(() => {
    return filteredEvents.slice(0, displayCount)
  }, [filteredEvents, displayCount])

  const hasMoreEvents = displayCount < filteredEvents.length
  const remainingCount = filteredEvents.length - displayCount

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + ITEMS_PER_PAGE, filteredEvents.length))
  }

  useEffect(() => {
    setDisplayCount(ITEMS_PER_PAGE)
  }, [activeCategory])

  if (isLoading) {
    return <div className="py-24 flex justify-center"><Loader2 className="animate-spin text-muted-foreground" /></div>
  }

  return (
    <section className="py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Controls: centered category tabs, Add Event on the rightmost */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 mb-12">
          <div className="hidden md:block" aria-hidden="true" />
          <div className="flex flex-wrap justify-center gap-2 md:justify-self-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${activeCategory === category
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-slate-800 border border-slate-200 hover:bg-slate-100 shadow-sm"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {isAdmin && (
            <Button
              onClick={openAddModal}
              disabled={events.length >= MAX_EVENTS}
              title={events.length >= MAX_EVENTS ? `Maximum limit of ${MAX_EVENTS} events reached. Delete an event first.` : "Add Event"}
              className="rounded-full gap-2 cursor-pointer justify-self-center md:justify-self-end disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              Add Event ({events.length}/{MAX_EVENTS})
            </Button>
          )}
        </div>

        {/* Items count info */}
        <div className="text-center text-sm text-muted-foreground mb-6">
          Showing {displayedEvents.length} of {filteredEvents.length} events
        </div>

        {/* Events Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayedEvents.map((event, index) => (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.5) }}
                className={`relative bg-card text-card-foreground rounded-2xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 border border-border ${event.featured ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
              >
                {isAdmin && (
                  <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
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

                {/* Event Image */}
                <div
                  className="aspect-[4/3] relative overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-zoom-in"
                  onClick={() => setSelectedImage(event.image)}
                >
                  <NextImage
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    style={{ objectPosition: "center 25%" }}
                  />
                  {event.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-bold backdrop-blur-sm shadow-md">
                      Featured
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${categoryColors[event.category as keyof typeof categoryColors] || categoryColors.Events}`}>
                    {event.category}
                  </span>

                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3 line-clamp-2">
                    {event.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    {event.time && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{event.time}</span>
                      </div>
                    )}
                    {event.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>

                  <Button variant="ghost" className="mt-4 p-0 h-auto text-primary hover:text-primary/80">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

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

        {/* Image Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-4xl max-h-[90vh] w-full rounded-2xl overflow-hidden bg-white"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-[85vh]">
                  <NextImage
                    src={selectedImage}
                    alt="Event Full View"
                    fill
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
