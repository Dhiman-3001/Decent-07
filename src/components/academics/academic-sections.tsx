"use client"

import { motion } from "framer-motion"
import { Baby, BookOpen, GraduationCap, Info } from "lucide-react"
import { SectionHeader } from "@/components/shared/section-header"
import { cn } from "@/lib/utils"

const sections = [
  {
    id: "primary",
    icon: Baby,
    title: "Primary Section",
    grades: "Nursery – Class 5",
    description:
      "Play-based learning, phonics, storytelling, and foundational numeracy to spark curiosity and confidence.",
    subjects: [
      "English & Hindi",
      "Mathematics",
      "Environmental Studies",
      "General Knowledge",
      "Art, Craft & PE",
    ],
    accentBar: "bg-emerald-500",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconClass: "bg-emerald-100 text-emerald-700",
    dotClass: "bg-emerald-500",
  },
  {
    id: "middle",
    icon: BookOpen,
    title: "Middle School",
    grades: "Class 6 – Class 8",
    description:
      "Structured subject learning focused on conceptual clarity, scientific inquiry, and digital literacy.",
    subjects: [
      "English & Hindi",
      "Mathematics & Science",
      "Social Science",
      "Sanskrit / Assamese",
      "Computer Science & Art",
    ],
    accentBar: "bg-blue-600",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    iconClass: "bg-blue-100 text-blue-700",
    dotClass: "bg-blue-600",
  },
  {
    id: "secondary",
    icon: GraduationCap,
    title: "Secondary School",
    grades: "Class 9 – Class 10",
    description:
      "Focused CBSE board preparation with lab practicals, analytical problem-solving, and career guidance.",
    subjects: [
      "English & Hindi",
      "Mathematics",
      "Physics, Chemistry & Biology",
      "Social Science",
      "Information Technology & PE",
    ],
    accentBar: "bg-indigo-600",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    iconClass: "bg-indigo-100 text-indigo-700",
    dotClass: "bg-indigo-600",
  },
]

export function AcademicSections() {
  return (
    <section className="pt-20 pb-28 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Academic Structure"
          title="Our Academic Sections"
          description="Structured learning pathways designed for each stage of student development."
        />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-md shadow-slate-200/50 overflow-hidden flex flex-col min-h-[380px] cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:border-blue-300 transition-all duration-200"
            >
              <div className="px-8 py-9 sm:px-9 sm:py-10 flex flex-col flex-1 justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", section.iconClass)}>
                      <section.icon className="w-5 h-5" />
                    </div>
                    <span className={cn("px-3 py-1 rounded-full text-xs font-semibold border", section.badgeClass)}>
                      {section.grades}
                    </span>
                  </div>

                  <h3 className="font-sans text-xl font-bold text-slate-900">
                    {section.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {section.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="font-sans text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Key Learning Areas
                  </div>
                  <ul className="space-y-1.5">
                    {section.subjects.map((subject) => (
                      <li key={subject} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                        <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", section.dotClass)} />
                        <span>{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-600 text-center">
          <Info className="w-4 h-4 text-blue-600 shrink-0" />
          <span>
            Note: Curriculum subjects are subject to change or availability as per academic session guidelines.
          </span>
        </div>
      </div>
    </section>
  )
}
