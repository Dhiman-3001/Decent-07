"use client"
import { motion } from "framer-motion"
import { MapPin, Navigation, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MapSection() {
  const whatsappNumber = "916002717101"

  return (
    <section className="py-24 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">

          {/* WhatsApp Support Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group bg-green-600 dark:bg-green-700 rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col justify-between text-white overflow-hidden relative"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl -mr-32 -mt-32" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-black rounded-full blur-3xl -ml-32 -mb-32" />
            </div>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Quick Response on WhatsApp
              </h3>

              <p className="text-green-50/90 text-lg leading-relaxed mb-8 max-w-sm">
                Get instant answers regarding admissions, school timings, or any other queries directly from our helpdesk.
              </p>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 border border-white/30">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-green-200 font-medium uppercase tracking-wider">Available Now</div>
                    <div className="font-bold text-white">+91 60027 17101</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-10">
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hello! I would like to inquire about admissions at Decent Public School.`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button className="w-full h-12 rounded-xl text-base bg-white text-green-600 hover:bg-green-50 shadow-xl">
                  <MessageCircle className="w-5 h-5" />
                  Start Conversation
                </Button>
              </a>
              <p className="mt-4 text-center text-xs text-green-100/70">
                Typically responds within minutes
              </p>
            </div>
          </motion.div>

          {/* Our Location Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Our Location
              </h3>

              <div className="space-y-4 text-slate-600 dark:text-slate-400 mb-8">
                <p className="font-semibold text-orange-600 dark:text-orange-400">Decent Public School</p>
                <div className="space-y-1">
                  <p>Bikrampur Path, Krishna Nagar</p>
                  <p>Japorigog, Guwahati</p>
                  <p>Assam - 781005</p>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-3">Key Landmarks</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Near Krishna Nagar Main Road</li>
                    <li>• 5 mins from Japorigog Chariali</li>
                    <li>• Opposite to Community Hall</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-3 mt-6">
              <a
                href="https://www.google.com/maps/dir/Decent+Public+School,+CBSE/Guwahati,+Assam,+5Q6H%2BHFQ,+Sree+Nagar,+Guwahati,+Assam+781005/@26.1580453,91.7929874,18.67z"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button variant="gradient" className="w-full h-12 rounded-xl text-base shadow-lg shadow-blue-500/20">
                  <Navigation className="w-5 h-5" />
                  Get Navigation Directions
                </Button>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
