"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAdminStatus } from "@/components/admin/inline-edit"

interface ContactInfoData {
  address: string[]
  phone: string[]
  email: string
  hours: string[]
  whatsapp: string
}

const defaultContact: ContactInfoData = {
  address: ["Bikrampur Path, Krishna Nagar", "Japorigog, Guwahati", "Assam - 781005"],
  phone: ["+91 60027 17101"],
  email: "decentpublicschool2007@gmail.com",
  hours: ["Monday - Friday: 8:00 AM - 4:00 PM", "Saturday: 8:00 AM - 1:00 PM", "Sunday: Closed"],
  whatsapp: "916002717101",
}

type EditField = "address" | "phone" | "email" | "hours" | null

export function ContactInfo() {
  const { isAdmin } = useAdminStatus()
  const [contact, setContact] = useState<ContactInfoData>(defaultContact)
  const [editingField, setEditingField] = useState<EditField>(null)
  const [draftValue, setDraftValue] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetch('/api/admin/content?section=contact&subsection=info', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setContact({ ...defaultContact, ...data })
      })
      .catch((error) => console.error("Failed to load contact:", error))
  }, [])

  const openEditor = (field: Exclude<EditField, null>) => {
    setEditingField(field)
    setDraftValue(field === "email" ? contact.email : contact[field].join('\n'))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingField) return

    setIsSaving(true)
    const nextValue =
      editingField === "email"
        ? draftValue.trim()
        : draftValue.split('\n').map((s) => s.trim()).filter(Boolean)

    const newContact = { ...contact, [editingField]: nextValue }
    setContact(newContact)

    try {
      await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          section: 'contact',
          subsection: 'info',
          data: newContact,
        }),
      })
      setEditingField(null)
    } finally {
      setIsSaving(false)
    }
  }

  const contactDetails = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: contact.address,
      textClass: "text-blue-600",
      bgClass: "bg-blue-50",
      borderClass: "border-blue-200",
      field: "address" as const,
    },
    {
      icon: Phone,
      title: "Call Us",
      details: contact.phone,
      textClass: "text-green-600",
      bgClass: "bg-green-50",
      borderClass: "border-green-200",
      btnClass: "bg-green-600 text-white hover:bg-green-700 border-none font-medium",
      action: { label: "Call Now", href: `tel:${contact.phone[0]?.replace(/\s/g, '')}` },
      field: "phone" as const,
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [contact.email],
      textClass: "text-indigo-600",
      bgClass: "bg-indigo-50",
      borderClass: "border-indigo-200",
      btnClass: "bg-indigo-600 text-white hover:bg-indigo-700 border-none font-medium",
      action: { label: "Send Email", href: `mailto:${contact.email}` },
      field: "email" as const,
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: contact.hours,
      textClass: "text-amber-600",
      bgClass: "bg-amber-50",
      borderClass: "border-amber-200",
      field: "hours" as const,
    },
  ]

  return (
    <section className="pt-12 pb-20 bg-white relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactDetails.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative group bg-white hover:bg-slate-50/80 transition-colors duration-300 rounded-2xl p-6 shadow-md shadow-slate-200/70 text-center border border-slate-300 hover:border-blue-400 cursor-pointer"
            >
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => openEditor(item.field)}
                  aria-label={`Edit ${item.title}`}
                  className="opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 absolute top-3 right-3 p-2 rounded-lg bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white transition-all cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              )}

              <div className={`w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4 border ${item.bgClass} ${item.borderClass}`}>
                <item.icon className={`w-7 h-7 ${item.textClass}`} />
              </div>
              <h3 className="font-sans text-lg font-bold text-slate-900 mb-3">
                {item.title}
              </h3>
              <div className={`space-y-1 text-slate-700 font-medium mb-4 ${item.title === "Working Hours" ? "text-xs" : "text-sm"}`}>
                {item.details.map((detail, i) => (
                  <p key={i}>{detail}</p>
                ))}
              </div>
              {item.action && (
                <a href={item.action.href}>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`w-full transition-all duration-300 cursor-pointer ${item.btnClass || "border-slate-200 text-slate-700 hover:bg-slate-100"}`}
                  >
                    {item.action.label}
                  </Button>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Centered Edit Modal */}
      <Dialog open={editingField !== null} onOpenChange={(open) => !open && setEditingField(null)}>
        <DialogContent className="sm:max-w-md bg-white text-slate-900 border-slate-200 rounded-2xl p-6 shadow-2xl">
          <DialogHeader className="border-b border-slate-100 pb-3">
            <DialogTitle className="font-sans text-lg font-bold text-slate-900">
              Edit {contactDetails.find((c) => c.field === editingField)?.title}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="contact-edit-input" className="text-sm font-medium text-slate-700">
                {editingField === "email" ? "Email Address" : "Entries (one per line)"}
              </Label>
              {editingField === "email" ? (
                <Input
                  id="contact-edit-input"
                  type="email"
                  value={draftValue}
                  onChange={(e) => setDraftValue(e.target.value)}
                  className="bg-slate-50 border-slate-200 text-slate-900"
                  required
                />
              ) : (
                <Textarea
                  id="contact-edit-input"
                  value={draftValue}
                  onChange={(e) => setDraftValue(e.target.value)}
                  rows={4}
                  className="resize-none bg-slate-50 border-slate-200 text-slate-900"
                  required
                />
              )}
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <Button type="button" variant="outline" onClick={() => setEditingField(null)} className="cursor-pointer">
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving} className="cursor-pointer">
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
