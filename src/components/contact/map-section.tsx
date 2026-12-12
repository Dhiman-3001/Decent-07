"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { MapPin, Navigation, MessageCircle, Youtube, Instagram, Facebook, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SectionHeader } from "@/components/shared/section-header"
import { useAdminStatus } from "@/components/admin/inline-edit"

interface MapContactData {
  whatsappNumbers: string[]
  schoolName: string
  addressLines: string[]
  landmarks: string[]
  mapsUrl: string
  youtubeUrl: string
  youtubeVisible: boolean
  instagramUrl: string
  instagramVisible: boolean
  facebookUrl: string
  facebookVisible: boolean
}

const defaultMapData: MapContactData = {
  whatsappNumbers: ["+91 60027 17101", "+91 69008 25830"],
  schoolName: "Decent Public School",
  addressLines: ["Bikrampur Path, Krishna Nagar", "Japorigog, Guwahati", "Assam - 781005"],
  landmarks: [
    "Near Krishna Nagar Main Road",
    "5 mins from Japorigog Chariali",
    "Opposite to Community Hall",
  ],
  mapsUrl:
    "https://www.google.com/maps/dir/Decent+Public+School,+CBSE/Guwahati,+Assam,+5Q6H%2BHFQ,+Sree+Nagar,+Guwahati,+Assam+781005/@26.1580453,91.7929874,18.67z",
  youtubeUrl: "https://www.youtube.com/@decentpublicschoolguwahati2915",
  youtubeVisible: true,
  instagramUrl: "https://www.instagram.com/dps_ghy_2007/",
  instagramVisible: true,
  facebookUrl: "https://www.facebook.com/profile.php?id=61585434036869",
  facebookVisible: true,
}

type ModalType = "socials" | "whatsapp" | "location" | null

export function MapSection() {
  const { isAdmin } = useAdminStatus()
  const [data, setData] = useState<MapContactData>(defaultMapData)
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [draft, setDraft] = useState<MapContactData>(defaultMapData)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetch('/api/admin/content?section=contact&subsection=map', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((loaded) => {
        if (loaded) setData({ ...defaultMapData, ...loaded })
      })
      .catch(() => {})
  }, [])

  const openModal = (type: Exclude<ModalType, null>) => {
    setDraft(data)
    setActiveModal(type)
  }

  const saveDraft = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setData(draft)
    try {
      await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          section: 'contact',
          subsection: 'map',
          data: draft,
        }),
      })
      setActiveModal(null)
    } finally {
      setIsSaving(false)
    }
  }

  const contact1 = data.whatsappNumbers[0] || "+91 60027 17101"
  const contact2 = data.whatsappNumbers[1] || "+91 69008 25830"
  const primaryWhatsappDigits = contact1.replace(/\D/g, "")

  return (
    <div className="bg-white relative">
      {/* Section 1: Social Media Links */}
      <section className="py-16 border-b border-slate-100 group">
        <div className="container mx-auto px-4 lg:px-8 space-y-10 relative">
          {isAdmin && (
            <button
              type="button"
              onClick={() => openModal("socials")}
              aria-label="Edit Social Media Links"
              className="opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 absolute top-0 right-4 lg:right-8 p-2.5 rounded-xl bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white transition-all shadow-sm cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}

          <SectionHeader
            badge="Social Media"
            title="Follow Our Official Channels"
            description="Stay connected with school announcements, events, and student highlights."
          />

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {data.youtubeVisible && (
              <a
                href={data.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] flex items-center justify-center gap-3 rounded-2xl border border-red-200 bg-red-50/70 hover:bg-red-100/80 px-5 py-4 text-red-700 font-semibold transition-colors"
              >
                <Youtube className="w-5 h-5 shrink-0" />
                <span>YouTube</span>
              </a>
            )}
            {data.instagramVisible && (
              <a
                href={data.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] flex items-center justify-center gap-3 rounded-2xl border border-pink-200 bg-pink-50/70 hover:bg-pink-100/80 px-5 py-4 text-pink-700 font-semibold transition-colors"
              >
                <Instagram className="w-5 h-5 shrink-0" />
                <span>Instagram</span>
              </a>
            )}
            {data.facebookVisible && (
              <a
                href={data.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] flex items-center justify-center gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100/80 px-5 py-4 text-blue-700 font-semibold transition-colors"
              >
                <Facebook className="w-5 h-5 shrink-0" />
                <span>Facebook</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: Visit Our Campus */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 space-y-10">
          <SectionHeader
            badge="Connect & Visit"
            title="Visit Our Campus"
            description="Reach us directly on WhatsApp or get navigation directions to our school."
          />

          <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            {/* WhatsApp Support Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group h-full bg-green-600 rounded-3xl p-7 sm:p-8 shadow-lg flex flex-col justify-between text-white cursor-pointer"
            >
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => openModal("whatsapp")}
                  aria-label="Edit WhatsApp Contacts"
                  className="opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 absolute top-4 right-4 p-2 rounded-lg bg-white/20 hover:bg-white text-white hover:text-green-700 transition-all cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              )}

              <div>
                <div className="flex items-center gap-3 mb-4 pr-10">
                  <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-sans text-2xl font-bold">
                    Quick Response on WhatsApp
                  </h3>
                </div>

                <p className="text-green-50 text-base leading-relaxed mb-6">
                  Get instant answers regarding admissions, school timings, or any other queries directly from our helpdesk.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[contact1, contact2].map((num, idx) => (
                    <div
                      key={idx}
                      className="bg-white/15 rounded-2xl p-4 border border-white/20 space-y-1"
                    >
                      <div className="text-xs text-green-100 font-semibold uppercase tracking-wider">
                        School Office Contact {idx + 1}
                      </div>
                      <div className="font-bold text-base text-white">{num}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={`https://wa.me/${primaryWhatsappDigits}?text=Hello! I would like to inquire about admissions at Decent Public School.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full h-11 rounded-xl text-sm bg-white text-green-700 hover:bg-green-50 font-semibold shadow-md cursor-pointer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Start Conversation
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Our Location Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group h-full bg-white rounded-3xl p-7 sm:p-8 shadow-lg border border-slate-200 flex flex-col justify-between cursor-pointer"
            >
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => openModal("location")}
                  aria-label="Edit Campus Location"
                  className="opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 absolute top-4 right-4 p-2 rounded-lg bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white transition-all cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              )}

              <div>
                <div className="flex items-center gap-3 mb-4 pr-10">
                  <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-sans text-2xl font-bold text-slate-900">
                    Our Location
                  </h3>
                </div>

                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  Visit our campus in Japorigog, Guwahati or use the nearby landmarks below for easy navigation.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="font-sans text-xs text-blue-900 font-semibold uppercase tracking-wider">
                      {data.schoolName}
                    </div>
                    <div className="space-y-0.5 text-sm text-slate-700 font-medium">
                      {data.addressLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <h4 className="font-sans text-xs text-blue-900 font-semibold uppercase tracking-wider">
                      Key Landmarks
                    </h4>
                    <ul className="space-y-1 text-sm text-slate-700 font-medium">
                      {data.landmarks.map((lm, i) => (
                        <li key={i}>• {lm}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={data.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button variant="gradient" className="w-full h-11 rounded-xl text-sm shadow-md shadow-blue-500/20 cursor-pointer">
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Navigation Directions
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Centered Edit Modals */}
      <Dialog open={activeModal !== null} onOpenChange={(open) => !open && setActiveModal(null)}>
        <DialogContent className="sm:max-w-lg bg-white text-slate-900 border-slate-200 rounded-2xl p-6 shadow-2xl">
          <DialogHeader className="border-b border-slate-100 pb-3">
            <DialogTitle className="font-sans text-lg font-bold text-slate-900">
              {activeModal === "socials" && "Edit Social Media Links"}
              {activeModal === "whatsapp" && "Edit WhatsApp Contacts"}
              {activeModal === "location" && "Edit Campus Location"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={saveDraft} className="space-y-4 mt-2">
            {activeModal === "socials" && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="yt-url">YouTube URL</Label>
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.youtubeVisible}
                        onChange={(e) => setDraft({ ...draft, youtubeVisible: e.target.checked })}
                      />
                      <span>Show</span>
                    </label>
                  </div>
                  <Input
                    id="yt-url"
                    type="url"
                    value={draft.youtubeUrl}
                    onChange={(e) => setDraft({ ...draft, youtubeUrl: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="ig-url">Instagram URL</Label>
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.instagramVisible}
                        onChange={(e) => setDraft({ ...draft, instagramVisible: e.target.checked })}
                      />
                      <span>Show</span>
                    </label>
                  </div>
                  <Input
                    id="ig-url"
                    type="url"
                    value={draft.instagramUrl}
                    onChange={(e) => setDraft({ ...draft, instagramUrl: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="fb-url">Facebook URL</Label>
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.facebookVisible}
                        onChange={(e) => setDraft({ ...draft, facebookVisible: e.target.checked })}
                      />
                      <span>Show</span>
                    </label>
                  </div>
                  <Input
                    id="fb-url"
                    type="url"
                    value={draft.facebookUrl}
                    onChange={(e) => setDraft({ ...draft, facebookUrl: e.target.value })}
                  />
                </div>
              </div>
            )}

            {activeModal === "whatsapp" && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="wa-1">School Office Contact 1</Label>
                  <Input
                    id="wa-1"
                    value={draft.whatsappNumbers[0] || ""}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        whatsappNumbers: [e.target.value, draft.whatsappNumbers[1] || ""],
                      })
                    }
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="wa-2">School Office Contact 2</Label>
                  <Input
                    id="wa-2"
                    value={draft.whatsappNumbers[1] || ""}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        whatsappNumbers: [draft.whatsappNumbers[0] || "", e.target.value],
                      })
                    }
                    required
                  />
                </div>
              </div>
            )}

            {activeModal === "location" && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="loc-name">School Name</Label>
                  <Input
                    id="loc-name"
                    value={draft.schoolName}
                    onChange={(e) => setDraft({ ...draft, schoolName: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="loc-addr">Address Lines (one per line)</Label>
                  <Textarea
                    id="loc-addr"
                    value={draft.addressLines.join('\n')}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        addressLines: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    rows={3}
                    className="resize-none bg-slate-50 border-slate-200 text-slate-900"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="loc-lm">Key Landmarks (one per line)</Label>
                  <Textarea
                    id="loc-lm"
                    value={draft.landmarks.join('\n')}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        landmarks: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    rows={3}
                    className="resize-none bg-slate-50 border-slate-200 text-slate-900"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="loc-maps">Google Maps Navigation URL</Label>
                  <Input
                    id="loc-maps"
                    type="url"
                    value={draft.mapsUrl}
                    onChange={(e) => setDraft({ ...draft, mapsUrl: e.target.value })}
                    required
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <Button type="button" variant="outline" onClick={() => setActiveModal(null)} className="cursor-pointer">
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving} className="cursor-pointer">
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
