"use client"

import Link from "next/link"
import { Home, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-linear-to-b from-slate-900 from-15% via-slate-800 to-indigo-900 text-white">
      <div className="text-center">
        <h1 className="font-serif text-8xl font-bold text-transparent bg-clip-text bg-linear-to-r from-sky-300 to-indigo-300 mb-4">
          404
        </h1>
        <h2 className="font-serif text-2xl font-semibold text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-slate-300 mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/">
            <Button variant="gradient">
              <Home className="w-5 h-5" />
              Go Home
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
