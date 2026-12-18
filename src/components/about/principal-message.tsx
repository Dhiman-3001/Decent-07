import { Quote } from "lucide-react"
import Image from "next/image"
import facultyData from "@/data/faculty.json"

interface FacultyMember {
  id: string
  name: string
  role: string
  quote: string
  cloudinary_url: string
}

function optimizeCloudinary(url: string): string {
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url
  if (url.includes("/upload/f_auto") || url.includes("/upload/q_")) return url
  return url.replace("/upload/", "/upload/f_auto,q_auto:best/")
}

export function PrincipalMessage() {
  const member = (facultyData as FacultyMember[]).find((m) => m.id === "principal")

  if (!member) return null

  // Split quote by newlines to get segments
  const messageParagraphs = member.quote.split('\n').filter((p: string) => p.trim() !== '')

  return (
    <section id="principal" className="py-24 bg-linear-to-b from-white via-blue-200 to-white relative scroll-mt-24">

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            {/* Mobile Header */}
            <div className="lg:hidden text-center mb-8">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Principal&apos;s Message
              </span>
              <h2 className="font-serif text-3xl font-bold text-blue-900">
                A Message from Our Principal
              </h2>
            </div>

            {/* Image */}
            <div className="lg:col-span-2">
              <div className="relative">
                <div className="aspect-[3/4] rounded-3xl bg-linear-to-br from-indigo-100 to-white overflow-hidden shadow-2xl border border-border/50 relative">
                  {member.cloudinary_url ? (
                    <Image
                      src={optimizeCloudinary(member.cloudinary_url)}
                      alt={`${member.name} - ${member.role}`}
                      fill
                      sizes="(max-width: 768px) 92vw, 400px"
                      quality={90}
                      className="object-cover object-top hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 gap-2">
                      <p className="text-xs">Photo Coming Soon</p>
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/5 rounded-3xl -z-10 blur-2xl" />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/5 rounded-3xl -z-10 blur-2xl" />
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <div className="hidden lg:block">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Principal&apos;s Message
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-blue-900 mb-6">
                  A Message from Our Principal
                </h2>
              </div>

              <div className="relative group">
                <Quote className="absolute -top-4 -left-6 w-12 h-12 text-primary/10 transition-colors group-hover:text-primary/20" />
                <div className="space-y-6 text-muted-foreground leading-relaxed pl-8 border-l-2 border-primary/10 whitespace-pre-wrap">
                  {messageParagraphs.map((para: string, i: number) => (
                    <p key={i} className={i === 0 ? "text-lg font-medium text-foreground/90" : ""}>
                      {para.includes('Decent Public School') ? (
                        <>
                          {para.split('Decent Public School')[0]}
                          <span className="text-orange-500 font-medium">Decent Public School</span>
                          {para.split('Decent Public School')[1]}
                        </>
                      ) : para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t text-right lg:text-left">
                <p className="font-serif text-xl font-semibold text-foreground">
                  {member.name}
                </p>
                <p className="text-muted-foreground">
                  {member.role}, <span className="text-orange-500">Decent Public School</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
