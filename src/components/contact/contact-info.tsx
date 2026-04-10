"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, MessageCircle, Edit2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAdminStatus, EditableText } from "@/components/admin/inline-edit"

interface ContactInfo {
  address: string[]
  phone: string[]
  email: string
  hours: string[]
  whatsapp: string
}

const defaultContact: ContactInfo = {
  address: ["Bikrampur Path, Krishna Nagar", "Japorigog, Guwahati", "Assam - 781005"],
  phone: ["+91 60027 17101"],
  email: "decentpublicschool2007@gmail.com",
  hours: ["Monday - Friday: 8:00 AM - 4:00 PM", "Saturday: 8:00 AM - 1:00 PM", "Sunday: Closed"],
  whatsapp: "916002717101"
}

export function ContactInfo() {
  const { isAdmin } = useAdminStatus()
  const [contact, setContact] = useState<ContactInfo>(defaultContact)

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await fetch('/api/admin/content?section=contact&subsection=info')
        if (res.ok) {
          const data = await res.json()
          if (data) setContact({ ...defaultContact, ...data })
        }
      } catch (error) {
        console.error("Failed to load contact:", error)
      }
    }

    fetchContact()
  }, [])

  const updateContact = async (field: keyof ContactInfo, value: string | string[]) => {
    const newContact = { ...contact, [field]: value }
    setContact(newContact)

    await fetch('/api/admin/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        section: 'contact',
        subsection: 'info',
        data: newContact
      })
    })
  }

  const contactDetails = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: contact.address,
      textClass: "text-blue-400",
      bgClass: "bg-blue-900/20",
      borderClass: "border-blue-500/20",
      field: "address" as const
    },
    {
      icon: Phone,
      title: "Call Us",
      details: contact.phone,
      btnClass: "bg-green-600 text-white hover:bg-green-700 hover:shadow-lg hover:shadow-green-500/30 border-none font-medium",
      action: { label: "Call Now", href: `tel:${contact.phone[0]?.replace(/\s/g, '')}` },
      field: "phone" as const
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [contact.email],
      textClass: "text-indigo-400",
      bgClass: "bg-indigo-900/20",
      borderClass: "border-indigo-500/20",
      btnClass: "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 border-none font-medium",
      action: { label: "Send Email", href: `mailto:${contact.email}` },
      field: "email" as const
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: contact.hours,
      textClass: "text-amber-400",
      bgClass: "bg-amber-900/20",
      borderClass: "border-amber-500/20",
      field: "hours" as const
    },
  ]

  return (
    <section className="py-24 relative">
      {/* Admin Indicator */}
      {isAdmin && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/90 text-white text-xs font-medium">
          <Edit2 className="w-3 h-3" />
          Editing Contact Info
        </div>
      )}

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactDetails.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group bg-slate-900 hover:bg-slate-800 transition-colors duration-300 rounded-2xl p-6 shadow-xl text-center border border-slate-800"
            >
              <div className={`w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4 border ${item.bgClass} ${item.borderClass}`}>
                <item.icon className={`w-7 h-7 ${item.textClass}`} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-white mb-3">
                {item.title}
              </h3>
              <div className={`space-y-1 text-slate-400 mb-4 ${item.title === "Working Hours" ? "text-xs" : "text-sm"}`}>
                {isAdmin ? (
                  item.field === "email" ? (
                    <EditableText
                      value={contact.email}
                      onSave={(v) => updateContact('email', v)}
                      inputClassName="text-sm text-center"
                    >
                      <p>{contact.email}</p>
                    </EditableText>
                  ) : (
                    <EditableText
                      value={item.details.join('\n')}
                      onSave={(v) => updateContact(item.field, v.split('\n').filter(Boolean))}
                      multiline
                      inputClassName="text-sm text-center"
                    >
                      {item.details.map((detail, i) => (
                        <p key={i}>{detail}</p>
                      ))}
                    </EditableText>
                  )
                ) : (
                  item.details.map((detail, i) => (
                    <p key={i}>{detail}</p>
                  ))
                )}
              </div>
              {item.action && (
                <a href={item.action.href}>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className={`w-full transition-all duration-300 ${(item as any).btnClass || "border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"}`}
                  >
                    {item.action.label}
                  </Button>
                </a>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
