"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const AdmissionOfferPopup = dynamic(
  () => import("./admission-offer-popup").then((m) => m.AdmissionOfferPopup),
  { ssr: false }
)

export function AdmissionOfferPopupLoader({ sessionLabel }: { sessionLabel: string }) {
  const [shouldMount, setShouldMount] = useState(false)

  useEffect(() => {
    let mounted = true
    let shown = false
    const trigger = () => {
      if (!mounted || shown) return
      shown = true
      setShouldMount(true)
    }

    const onScroll = () => {
      if (window.scrollY > 150) {
        trigger()
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })

    // Defer auto-open until well after initial LCP and hydration settle
    const timer = setTimeout(() => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(trigger, { timeout: 1000 })
      } else {
        trigger()
      }
    }, 6500)

    return () => {
      mounted = false
      clearTimeout(timer)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  if (!shouldMount) return null

  return <AdmissionOfferPopup sessionLabel={sessionLabel} />
}
