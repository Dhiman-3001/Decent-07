import Link from "next/link"
import {
  ClipboardList,
  BookOpen,
  Users,
  PhoneCall,
  CalendarDays,
  Images,
  ArrowUpRight,
} from "lucide-react"
import { SectionHeader } from "@/components/shared/section-header"

const schoolLinks = [
  {
    href: "/admissions",
    title: "Admission Procedure & Offers",
    description:
      "5-step admission process, age eligibility, required documents, and Nursery–VIII fee benefit.",
    icon: ClipboardList,
    iconClass: "bg-blue-100 text-blue-700",
  },
  {
    href: "/academics",
    title: "Academics & Curriculum",
    description:
      "CBSE-based curriculum across Primary, Middle, and Secondary sections with modern pedagogy.",
    icon: BookOpen,
    iconClass: "bg-indigo-100 text-indigo-700",
  },
  {
    href: "/about",
    title: "About Us & Educators",
    description:
      "Explore our vision since 2007, Principal's message, and dedicated teaching faculty.",
    icon: Users,
    iconClass: "bg-emerald-100 text-emerald-700",
  },
  {
    href: "/contact",
    title: "Contact & Parent Support",
    description:
      "Reach our admission office for enquiries, school timings, campus address, and directions.",
    icon: PhoneCall,
    iconClass: "bg-amber-100 text-amber-700",
  },
  {
    href: "/events",
    title: "Events & Announcements",
    description:
      "Stay updated with cultural celebrations, student activities, and school notices.",
    icon: CalendarDays,
    iconClass: "bg-rose-100 text-rose-700",
  },
  {
    href: "/gallery",
    title: "Campus Gallery",
    description:
      "View photos and videos of our classrooms, events, and vibrant student life.",
    icon: Images,
    iconClass: "bg-sky-100 text-sky-700",
  },
]

export function QuickLinksSection() {
  return (
    <section
      aria-label="Explore Decent Public School"
      className="py-20 bg-white relative cv-auto"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Quick Navigation"
          title="Explore Decent Public School"
          description="Jump directly to admissions, academics, educators, events, or parent support."
        />

        <nav
          aria-label="Important school pages"
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12 max-w-6xl mx-auto"
        >
          {schoolLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 hover:bg-white hover:border-blue-300 hover:shadow-lg hover:shadow-slate-200/60 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-h-[140px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.iconClass}`}
                  >
                    <item.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
