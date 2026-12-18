"use client"

import { useEffect, useState, type ComponentType } from "react"

export function AdmissionOfferPopupLoader({ sessionLabel }: { sessionLabel: string }) {
  const [PopupComp, setPopupComp] = useState<ComponentType<{ sessionLabel: string }> | null>(null)

  useEffect(() => {
    let mounted = true
    let loaded = false
    const trigger = () => {
      if (!mounted || loaded) return
      loaded = true
      import("./admission-offer-popup").then((m) => {
        if (mounted) setPopupComp(() => m.AdmissionOfferPopup)
      })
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

  if (!PopupComp) return null

  return <PopupComp sessionLabel={sessionLabel} />
}
