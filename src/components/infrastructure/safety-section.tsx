import { Shield, Camera, UserCheck, AlertTriangle, Heart, Lock } from "lucide-react"
import { SectionHeader } from "@/components/shared/section-header"

const safetyFeatures = [
  {
    icon: Camera,
    title: "CCTV Surveillance",
    description: "24/7 CCTV monitoring across the campus for complete security.",
  },
  {
    icon: UserCheck,
    title: "Verified Staff",
    description: "All staff members undergo thorough background verification.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Protocols",
    description: "Well-defined emergency procedures and regular safety drills.",
  },
  {
    icon: Heart,
    title: "First Aid",
    description: "Trained first-aid personnel and medical room on campus.",
  },
  {
    icon: Lock,
    title: "Secure Entry",
    description: "Controlled access with visitor management system.",
  },
  {
    icon: Shield,
    title: "Child Safety Policy",
    description: "Strict child protection policies and anti-bullying measures.",
  },
]

export function SafetySection() {
  return (
    <section className="py-24 bg-linear-to-b from-amber-50/30 via-orange-50/20 to-white border-y border-amber-200/30">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Safety First"
          title="A Safe Learning Environment"
          description="Your child's safety is our top priority. We maintain strict security measures throughout the campus."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {safetyFeatures.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-border/50 rounded-2xl p-6 shadow-lg text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-green-100 flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-blue-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
