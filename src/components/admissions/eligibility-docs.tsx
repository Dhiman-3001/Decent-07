"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { CheckCircle, FileCheck, Edit2 } from "lucide-react"
import { SectionHeader } from "@/components/shared/section-header"
import { useAdminStatus, EditableText } from "@/components/admin/inline-edit"

interface EligibilityItem {
  class: string
  age: string
}

interface EligibilityData {
  eligibility: EligibilityItem[]
  documents: string[]
}

const defaultData: EligibilityData = {
  eligibility: [
    { class: "Nursery", age: "3+ years as on 31st March" },
    { class: "LKG", age: "4+ years as on 31st March" },
    { class: "UKG", age: "5+ years as on 31st March" },
    { class: "Class 1", age: "6+ years as on 31st March" },
    { class: "Class 2-8", age: "Age appropriate + Previous class passed" },
    { class: "Class 9-10", age: "Age appropriate + Previous class passed" },
  ],
  documents: [
    "Completed admission form",
    "Birth certificate (original + photocopy)",
    "Aadhaar card of student (photocopy)",
    "Aadhaar card of both parents (photocopy)",
    "4 recent passport-size photographs",
    "Transfer Certificate (for Class 2 onwards)",
    "Report card of previous class",
    "Caste certificate (if applicable)",
    "Address proof (Electricity bill/Ration card)",
    "APAAR ID of the student",
  ],
}

export function EligibilityDocs() {
  const { isAdmin } = useAdminStatus()
  const [data, setData] = useState<EligibilityData>(defaultData)

  useEffect(() => {
    fetch('/api/admin/content?section=admissions&subsection=eligibility', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((loaded) => {
        if (loaded?.eligibility && loaded?.documents) {
          setData(loaded)
        }
      })
      .catch(() => {})
  }, [])

  const saveData = async (next: EligibilityData) => {
    setData(next)
    await fetch('/api/admin/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        section: 'admissions',
        subsection: 'eligibility',
        data: next,
      }),
    })
  }

  return (
    <section className="py-24 bg-linear-to-b from-white via-blue-50 to-white relative">
      {isAdmin && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600 text-white text-xs font-medium shadow">
          <Edit2 className="w-3 h-3" />
          Editing Eligibility &amp; Documents
        </div>
      )}

      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Requirements"
          title="Eligibility & Documents"
          description="Check the eligibility criteria and prepare the required documents for admission."
        />

        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          {/* Eligibility */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-200 rounded-2xl px-6 py-8 sm:p-10 shadow-lg shadow-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-blue-900">
                Age Eligibility
              </h3>
            </div>

            {isAdmin ? (
              <EditableText
                value={data.eligibility.map((e) => `${e.class}: ${e.age}`).join('\n')}
                onSave={(v) => {
                  const parsed = v
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line) => {
                      const [cls, ...rest] = line.split(':')
                      return {
                        class: cls?.trim() || '',
                        age: rest.join(':').trim(),
                      }
                    })
                    .filter((item) => item.class)
                  return saveData({ ...data, eligibility: parsed })
                }}
                multiline
                inputClassName="text-sm"
              >
                <div className="space-y-4">
                  {data.eligibility.map((item) => (
                    <div
                      key={item.class}
                      className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0"
                    >
                      <span className="font-medium text-slate-900">{item.class}</span>
                      <span className="text-sm text-slate-600 text-right pl-4">{item.age}</span>
                    </div>
                  ))}
                </div>
              </EditableText>
            ) : (
              <div className="space-y-4">
                {data.eligibility.map((item) => (
                  <div
                    key={item.class}
                    className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0"
                  >
                    <span className="font-medium text-slate-900">{item.class}</span>
                    <span className="text-sm text-slate-600 text-right pl-4">{item.age}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Documents */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-200 rounded-2xl px-6 py-8 sm:p-10 shadow-lg shadow-slate-200/50"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                <FileCheck className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-blue-900">
                Required Documents
              </h3>
            </div>

            {isAdmin ? (
              <EditableText
                value={data.documents.join('\n')}
                onSave={(v) =>
                  saveData({
                    ...data,
                    documents: v
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                multiline
                inputClassName="text-sm"
              >
                <ul className="space-y-4">
                  {data.documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-slate-700">{doc}</span>
                    </li>
                  ))}
                </ul>
              </EditableText>
            ) : (
              <ul className="space-y-4">
                {data.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{doc}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
