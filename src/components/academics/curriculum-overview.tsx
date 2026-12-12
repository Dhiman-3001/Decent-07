"use client"

import { motion } from "framer-motion"
import { CheckCircle, Award } from "lucide-react"
import { SectionHeader } from "@/components/shared/section-header"

const highlights = [
  "CBSE Based Curriculum",
  "Comprehensive curriculum from Nursery to Class 10",
  "Focus on conceptual understanding over rote learning",
  "Regular assessments and progress tracking",
  "Remedial classes for students needing extra support",
  "Career guidance and counseling",
  "Integration of technology in teaching",
  "Activity-based learning approach",
]

export function CurriculumOverview() {
  return (
    <section className="py-20 bg-white" id="curriculum">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Curriculum"
          title="CBSE Based Curriculum"
          description="A comprehensive educational framework fostering academic excellence and holistic growth."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mt-14">
          {/* Left Content (Larger & Organized) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              Our CBSE curriculum is thoughtfully designed to provide a strong academic foundation while encouraging creativity and critical thinking. We follow the latest NCERT guidelines and continuously update our teaching methods to meet evolving educational standards.
            </p>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {highlights.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5"
                >
                  <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Compact Card (Smaller & Balanced) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-linear-to-br from-slate-900 via-slate-800 to-indigo-900 shadow-xl border border-slate-700/60 p-7 sm:p-9 text-white space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-gradient-premium flex items-center justify-center shadow-md">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-500/15 text-sky-300 border border-sky-400/25 text-xs font-semibold">
                  NCERT Aligned
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-sans text-2xl font-bold text-white">
                  CBSE Based <span className="text-sky-400">Curriculum</span>
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Structured progression from Nursery to Class X focusing on conceptual clarity, STEM readiness, and value-based education.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
                <div className="rounded-xl bg-white/5 px-3 py-2.5">
                  <div className="text-amber-400 font-bold">Nursery – X</div>
                  <div className="text-slate-300">Complete Track</div>
                </div>
                <div className="rounded-xl bg-white/5 px-3 py-2.5">
                  <div className="text-sky-400 font-bold">Activity-Led</div>
                  <div className="text-slate-300">Modern Pedagogy</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
