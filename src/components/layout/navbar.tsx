"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ")
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [])

  const displayedLinks = navLinks
  const isLightHeader = scrolled || isOpen

  return (
    <>
      <div
        ref={sentinelRef}
        className="absolute top-0 left-0 h-5 w-px pointer-events-none"
        aria-hidden="true"
      />
      <header
        className={cx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
          isLightHeader ? "py-2 bg-transparent" : "py-4 md:py-2 bg-transparent"
        )}
      >
        <nav className={cx(
          "mx-auto transition-all duration-300 ease-in-out",
          isOpen
            ? "max-w-full rounded-2xl bg-white/95 border border-slate-200 shadow-lg px-5"
            : scrolled
              ? "max-w-6xl rounded-full bg-white/95 border border-slate-200/80 shadow-lg px-6"
              : "max-w-full px-6 md:px-12 bg-transparent border-transparent shadow-none"
        )}>
          <div
            className="flex items-center justify-between h-14 md:h-16 lg:cursor-auto cursor-pointer"
            onClick={() => {
              if (window.matchMedia("(max-width: 1023px)").matches) {
                setIsOpen((prev) => !prev)
              }
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              prefetch={false}
              className="flex items-center gap-3 group relative z-50 min-h-[44px]"
              onClick={(e) => e.stopPropagation()}
              title="Go to Home"
            >
              <div className="relative">
                <picture className="block w-12 h-12 sm:w-10 sm:h-10">
                  <source
                    type="image/webp"
                    srcSet="/School-app/dps-logo-48.webp 48w, /School-app/dps-logo-96.webp 96w"
                    sizes="(min-width: 640px) 40px, 48px"
                  />
                  <img
                    src="/School-app/dps-logo-48.webp"
                    alt="Decent Public School Logo"
                    width={48}
                    height={48}
                    loading="eager"
                    decoding="async"
                    className="w-12 h-12 sm:w-10 sm:h-10 object-contain"
                  />
                </picture>
              </div>
            <div className="hidden sm:block leading-tight">
              <span className={cx(
                "block font-serif text-lg font-bold transition-colors duration-300",
                isLightHeader ? "text-amber-700" : "text-amber-400"
              )}>
                Decent Public School
              </span>
              <p className={cx(
                "text-[10px] uppercase tracking-wider font-semibold transition-colors duration-300",
                isLightHeader
                  ? "text-slate-700"
                  : "text-slate-200"
              )}>
                Based on CBSE Board Pattern
              </p>
            </div>
          </Link>

          {/* Mobile Center Title */}
          <div className="absolute left-1/2 -translate-x-1/2 sm:hidden text-center z-40 w-fit pointer-events-auto">
            <Link
              href="/"
              prefetch={false}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center py-1"
            >
              <span className={cx(
                "font-serif text-xl font-bold transition-colors duration-300 whitespace-nowrap",
                isLightHeader ? "text-amber-700" : "text-amber-400"
              )}>
                Decent Public School
              </span>
              <p className={cx(
                "text-[10px] uppercase tracking-wider font-semibold transition-colors duration-300 whitespace-nowrap",
                isLightHeader ? "text-red-700" : "text-rose-200"
              )}>
                Based on CBSE Board Pattern
              </p>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {displayedLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className={cx(
                    "relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200",
                    isActive
                      ? scrolled
                        ? "bg-blue-50 text-blue-700 font-semibold"
                        : "bg-white/20 text-white font-semibold"
                      : scrolled
                        ? "text-slate-800 hover:text-blue-700 hover:bg-slate-100/80"
                        : "text-slate-100 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/admissions"
              prefetch={false}
              onClick={(e) => e.stopPropagation()}
              className="hidden sm:inline-flex items-center justify-center h-9 rounded-full px-6 ml-2 bg-gradient-premium text-white text-xs font-medium shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Enquire Now
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center rounded-full ml-1 min-w-[44px] min-h-[44px] h-10 w-10 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation()
                setIsOpen(!isOpen)
              }}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className={cx("h-5 w-5", isLightHeader ? "text-slate-900" : "text-white")} />
              ) : (
                <Menu className={cx("h-5 w-5", isLightHeader ? "text-slate-900" : "text-white")} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden overflow-hidden transition-all duration-150 ease-out">
            <div className="py-4 space-y-1.5 border-t border-slate-200 mt-2">
              {displayedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  onClick={() => setIsOpen(false)}
                  className={cx(
                    "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
                    pathname === link.href
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "text-slate-800 hover:text-blue-700 hover:bg-slate-100"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 px-2">
                <Link
                  href="/admissions"
                  prefetch={false}
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center w-full h-11 px-6 py-2 rounded-xl bg-gradient-premium text-white text-sm font-medium shadow-lg shadow-primary/25 hover:shadow-xl transition-all duration-300"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
    </>
  )
}
