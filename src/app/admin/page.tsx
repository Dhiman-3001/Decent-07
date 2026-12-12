"use client"

import { useState, useEffect, useId } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import {
  FileText,
  Image as ImageIcon,
  Calendar,
  Users,
  Home,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Save,
  ArrowRight,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAcademicSession } from "@/components/providers/session-provider"
import {
  formatAcademicSession,
  getSessionYearOptions,
} from "@/lib/session-utils"
import dpsLogo from "../../../public/School-app/dps_logo.png"

export default function AdminPage() {
  const router = useRouter()
  const { session, setSession } = useAcademicSession()
  const shouldReduceMotion = useReducedMotion()

  // Animation stages: 'intro' (center big -> rotate 180) -> 'settled' (moves to header & reveals content)
  const [introDone, setIntroDone] = useState(Boolean(shouldReduceMotion))

  const currentYear = new Date().getFullYear()
  const { startYears, endYears } = getSessionYearOptions(currentYear)

  const [startYear, setStartYear] = useState<number>(session.startYear)
  const [endYear, setEndYear] = useState<number>(session.endYear)
  const [isSaving, setIsSaving] = useState(false)
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error"
    text: string
  } | null>(null)

  const startSelectId = useId()
  const endSelectId = useId()
  const sessionHelpId = useId()

  useEffect(() => {
    if (shouldReduceMotion) {
      setIntroDone(true)
      return
    }
    const timer = setTimeout(() => {
      setIntroDone(true)
    }, 1700)
    return () => clearTimeout(timer)
  }, [shouldReduceMotion])

  useEffect(() => {
    setStartYear(session.startYear)
    setEndYear(session.endYear)
  }, [session.startYear, session.endYear])

  const availableStartYears = Array.from(
    new Set([...startYears, startYear])
  ).sort((a, b) => a - b)

  const availableEndYears = Array.from(
    new Set([...endYears, endYear])
  )
    .filter((yr) => yr > startYear)
    .sort((a, b) => a - b)

  const previewLabel = formatAcademicSession(startYear, endYear)
  const hasUnsavedChanges =
    startYear !== session.startYear || endYear !== session.endYear

  const handleStartYearChange = (nextStart: number) => {
    setStartYear(nextStart)
    setStatusMessage(null)
    if (endYear <= nextStart) {
      setEndYear(nextStart + 1)
    }
  }

  const handleEndYearChange = (nextEnd: number) => {
    setEndYear(nextEnd)
    setStatusMessage(null)
  }

  const handleSaveSession = async (e: React.FormEvent) => {
    e.preventDefault()
    if (endYear <= startYear) {
      setStatusMessage({
        type: "error",
        text: "End session year must be after start session year.",
      })
      return
    }

    setIsSaving(true)
    setStatusMessage(null)

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startYear, endYear }),
      })

      const data = await res.json()
      if (!res.ok) {
        setStatusMessage({
          type: "error",
          text: data.error || "Failed to update academic session.",
        })
        return
      }

      setSession(data)
      setStatusMessage({
        type: "success",
        text: `Academic session updated to ${data.sessionLabel}. All session references across the website now reflect ${data.sessionLabel}.`,
      })
      router.refresh()
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while saving academic session. Please try again.",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const sections = [
    {
      icon: Home,
      label: "Home Page",
      href: "/",
      description: "Edit hero text, headings, and parent/student testimonials inline.",
      iconClass: "bg-sky-500/15 text-sky-400 border border-sky-400/25",
    },
    {
      icon: Users,
      label: "About & Faculty",
      href: "/about",
      description: "Add, edit, or remove Principal, Vice Principal, and faculty members.",
      iconClass: "bg-amber-500/15 text-amber-400 border border-amber-400/25",
    },
    {
      icon: FileText,
      label: "Contact Page",
      href: "/contact",
      description: "Edit school address, phone numbers, email, and timings.",
      iconClass: "bg-emerald-500/15 text-emerald-400 border border-emerald-400/25",
    },
    {
      icon: ImageIcon,
      label: "Gallery Management",
      href: "/admin/gallery",
      description: "Upload, organize, edit, or delete gallery photos and videos.",
      iconClass: "bg-gradient-premium text-white shadow-md",
      highlight: true,
    },
    {
      icon: Calendar,
      label: "Events & Announcements",
      href: "/events",
      description: "Add, edit, or delete published school events and announcements.",
      iconClass: "bg-indigo-500/20 text-indigo-300 border border-indigo-400/25",
    },
  ]

  return (
    <div className="min-h-screen relative bg-linear-to-br from-slate-900 via-slate-800 to-indigo-900 text-white pt-28 pb-20">
      {/* Lightweight Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none" />

      {/* Centered Logo Intro: starts small & straight, grows large with ease-out, spins horizontally in 3D, then settles into final position */}
      {!introDone && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-indigo-900"
          style={{ perspective: "900px" }}
        >
          <motion.div
            layoutId="admin-hero-logo"
            initial={{ opacity: 0, scale: 0.35, rotateY: 0 }}
            animate={{
              opacity: [0, 1, 1, 1],
              scale: [0.35, 1.35, 1.35, 1],
              rotateY: [0, 0, 360, 360],
            }}
            transition={{
              duration: 1.65,
              times: [0, 0.4, 0.85, 1],
              ease: "easeOut",
            }}
            className="w-44 h-44 md:w-52 md:h-52 rounded-3xl bg-slate-950 border border-sky-400/35 shadow-2xl p-5 flex items-center justify-center"
          >
            <Image
              src={dpsLogo}
              alt="Decent Public School Logo"
              width={180}
              height={180}
              className="w-full h-full object-contain"
              priority
            />
          </motion.div>
        </div>
      )}

      {/* Main Dashboard Content */}
      {introDone && (
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl space-y-10 relative z-10">
          {/* Centered Big Squared School Logo */}
          <div className="flex justify-center">
            <motion.div
              layoutId="admin-hero-logo"
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="w-36 h-36 md:w-44 md:h-44 rounded-3xl bg-slate-950 border border-sky-400/35 shadow-2xl p-4 flex items-center justify-center"
            >
              <Image
                src={dpsLogo}
                alt="Decent Public School Logo"
                width={160}
                height={160}
                className="w-full h-full object-contain"
                priority
              />
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
            className="space-y-10"
          >
            {/* Header Bar */}
            <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">
                  <span className="text-sky-400">School Content</span>{" "}
                  <span className="text-white">&amp; Session Control</span>
                </h1>
                <p className="text-slate-300 mt-1.5 text-sm md:text-base max-w-2xl leading-relaxed">
                  <span className="text-amber-400 font-medium">Decent Public School</span> — Manage the active academic session across the website and jump to any page to add, edit, or remove content.
                </p>
              </div>

              <Link
                href="/"
                className="inline-flex items-center justify-center whitespace-nowrap shrink-0 h-10 px-5 rounded-full bg-white text-slate-900 text-sm font-semibold shadow-md hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 transition-colors self-start sm:self-end"
              >
                View Live Site
                <ExternalLink className="w-4 h-4 ml-2 shrink-0" aria-hidden="true" />
              </Link>
            </header>

            {/* Academic Session Management Card */}
            <section
              aria-labelledby="session-management-heading"
              className="bg-slate-950 border border-slate-800 text-white rounded-3xl p-6 md:p-8 shadow-2xl"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div>
                  <h2
                    id="session-management-heading"
                    className="font-serif text-2xl font-bold text-white flex items-center gap-2.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-slate-900 border border-sky-400/25 text-sky-400 flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5" aria-hidden="true" />
                    </span>
                    Academic Admission Session
                  </h2>
                  <p id={sessionHelpId} className="text-sm text-slate-300 mt-1.5">
                    Select the start and end years. This updates all {session.sessionLabel} session references across the entire website.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-4 py-2 rounded-full bg-slate-900 border border-amber-400/30 text-amber-300 text-sm font-medium self-start md:self-center">
                  <Calendar className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>Active Session:</span>
                  <strong className="font-bold text-white">{session.sessionLabel}</strong>
                </div>
              </div>

              <form
                onSubmit={handleSaveSession}
                aria-describedby={sessionHelpId}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
                  {/* Start Session */}
                  <div className="space-y-2 w-full">
                    <label
                      htmlFor={startSelectId}
                      className="block text-sm font-medium text-slate-200"
                    >
                      Start Session Year
                    </label>
                    <select
                      id={startSelectId}
                      value={startYear}
                      onChange={(e) => handleStartYearChange(Number(e.target.value))}
                      className="w-full min-h-[46px] rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-base text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      {availableStartYears.map((yr) => (
                        <option key={yr} value={yr} className="bg-slate-900 text-white">
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* End Session */}
                  <div className="space-y-2 w-full">
                    <label
                      htmlFor={endSelectId}
                      className="block text-sm font-medium text-slate-200"
                    >
                      End Session Year
                    </label>
                    <select
                      id={endSelectId}
                      value={endYear}
                      onChange={(e) => handleEndYearChange(Number(e.target.value))}
                      className="w-full min-h-[46px] rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-base text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      {availableEndYears.map((yr) => (
                        <option key={yr} value={yr} className="bg-slate-900 text-white">
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Live Preview & Apply Button */}
                <div className="rounded-2xl bg-slate-900 border border-slate-800 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-slate-300">Applies site-wide:</span>
                    <span className="font-semibold text-amber-300">
                      Session {previewLabel} (banners, badges, hero &amp; metadata)
                    </span>
                  </div>
                  <Button
                    type="submit"
                    variant="gradient"
                    disabled={isSaving || !hasUnsavedChanges}
                    className="whitespace-nowrap shrink-0 min-h-[44px] px-6 rounded-xl font-medium cursor-pointer disabled:opacity-50"
                  >
                    {isSaving ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" aria-hidden="true" />
                    )}
                    {isSaving ? "Saving..." : "Apply Session"}
                  </Button>
                </div>

                {/* Accessible Status Announcement */}
                <div aria-live="polite" aria-atomic="true">
                  {statusMessage && (
                    <div
                      role={statusMessage.type === "error" ? "alert" : "status"}
                      className={`flex items-start gap-3 rounded-2xl p-4 text-sm border ${
                        statusMessage.type === "success"
                          ? "bg-emerald-950 border-emerald-500/40 text-emerald-200"
                          : "bg-red-950 border-red-500/40 text-red-200"
                      }`}
                    >
                      {statusMessage.type === "success" ? (
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="w-5 h-5 text-red-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span>{statusMessage.text}</span>
                    </div>
                  )}
                </div>
              </form>
            </section>

            {/* Content & Media Navigation */}
            <section aria-labelledby="content-sections-heading" className="space-y-5">
              <div>
                <h2
                  id="content-sections-heading"
                  className="font-serif text-2xl font-bold text-white"
                >
                  Pages &amp; <span className="text-sky-400">Media Management</span>
                </h2>
                <p className="text-sm text-slate-300 mt-1">
                  Navigate to any page to edit text inline, manage faculty or events, or open Gallery Management to upload media.
                </p>
              </div>

              <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sections.map((section) => (
                  <li key={section.label}>
                    <Link
                      href={section.href}
                      className={`flex flex-col justify-between h-full bg-slate-950 border rounded-3xl p-6 transition-colors duration-150 group shadow-xl hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                        section.highlight
                          ? "border-sky-500/50 hover:border-sky-400"
                          : "border-slate-800 hover:border-sky-400/50"
                      }`}
                    >
                      <div>
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${section.iconClass}`}
                        >
                          <section.icon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-white mb-2 flex items-center justify-between gap-2">
                          <span>{section.label}</span>
                          <ArrowRight
                            className="w-4 h-4 text-slate-400 group-hover:text-sky-400 shrink-0"
                            aria-hidden="true"
                          />
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {section.description}
                        </p>
                      </div>

                      {section.highlight && (
                        <div className="mt-5 pt-3 border-t border-slate-800 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                          <span>Cloudinary Powered</span>
                        </div>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* System Status Banner */}
            <aside
              aria-label="Media storage status"
              className="p-6 bg-slate-950 border border-emerald-500/35 text-emerald-100 rounded-3xl shadow-lg"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-serif text-lg font-bold text-emerald-300 mb-1">
                    Cloudinary Integration Active
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Gallery images, videos, and faculty portraits are stored in Cloudinary. Use Gallery Management or the About &amp; Faculty page to add, update, or remove items.
                  </p>
                </div>
              </div>
            </aside>
          </motion.div>
        </div>
      )}
    </div>
  )
}
