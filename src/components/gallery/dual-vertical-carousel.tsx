"use client"

import NextImage from "next/image"
import { useRef, useState, useCallback, useEffect } from "react"
import { Image as ImageIcon, Video, Volume2, VolumeX } from "lucide-react"
import galleryData from "@/data/gallery.json"

type GalleryItem = {
    id: string
    type: "image" | "video"
    cloudinary_url: string
    title: string
    category: string
    createdAt?: string
}

const allItems = galleryData as GalleryItem[]
const imageSlides = allItems.filter((i) => i.type === "image").slice(0, 16)
const videoSlides = allItems.filter((i) => i.type === "video").slice(0, 10)

function optimizeCloudinaryUrl(url: string): string {
    if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url
    if (url.includes("/upload/f_auto") || url.includes("/upload/q_")) return url
    return url.replace("/upload/", "/upload/f_auto,q_auto:best/")
}

function getVideoPosterUrl(url: string): string {
    return optimizeCloudinaryUrl(url).replace(/\.(mp4|webm|mov|quicktime)(\?.*)?$/i, ".jpg$2")
}

interface VerticalTrackProps {
    title: string
    subtitle: string
    icon: "image" | "video"
    items: GalleryItem[]
    ariaLabel: string
    intervalMs: number
    isVisible: boolean
}

function VerticalTrack({
    title,
    subtitle,
    icon,
    items,
    ariaLabel,
    intervalMs,
    isVisible,
}: VerticalTrackProps) {
    const trackRef = useRef<HTMLDivElement>(null)
    const [activeIndex, setActiveIndex] = useState(0)
    const [isMuted, setIsMuted] = useState(true)
    const [statusText, setStatusText] = useState("")

    const scrollToSlide = useCallback(
        (index: number) => {
            const track = trackRef.current
            if (!track || items.length === 0) return
            const wrapped = (index + items.length) % items.length
            const slide = track.children[wrapped] as HTMLElement | undefined
            if (slide) {
                track.scrollTo({ top: slide.offsetTop, behavior: "smooth" })
                setActiveIndex(wrapped)
                setStatusText(`Slide ${wrapped + 1} of ${items.length}`)
            }
        },
        [items.length]
    )

    // Auto-advance when visible in viewport
    useEffect(() => {
        if (!isVisible || items.length <= 1) return
        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (prefersReduced) return

        const timer = setInterval(() => {
            setActiveIndex((prev) => {
                const next = (prev + 1) % items.length
                const track = trackRef.current
                const slide = track?.children[next] as HTMLElement | undefined
                if (track && slide) {
                    track.scrollTo({ top: slide.offsetTop, behavior: "smooth" })
                }
                return next
            })
        }, intervalMs)

        return () => clearInterval(timer)
    }, [isVisible, items.length, intervalMs])

    // Sync activeIndex on manual scroll
    useEffect(() => {
        const track = trackRef.current
        if (!track) return

        let timeoutId: ReturnType<typeof setTimeout>
        const handleScroll = () => {
            clearTimeout(timeoutId)
            timeoutId = setTimeout(() => {
                const slideHeight = track.clientHeight
                if (slideHeight <= 0) return
                const idx = Math.round(track.scrollTop / slideHeight)
                const clamped = Math.max(0, Math.min(idx, items.length - 1))
                setActiveIndex((prev) => {
                    if (prev !== clamped) {
                        setStatusText(`Slide ${clamped + 1} of ${items.length}`)
                    }
                    return clamped
                })
            }, 80)
        }

        track.addEventListener("scroll", handleScroll, { passive: true })
        return () => {
            clearTimeout(timeoutId)
            track.removeEventListener("scroll", handleScroll)
        }
    }, [items.length])

    if (items.length === 0) return null

    return (
        <section
            className="flex flex-col rounded-2xl border border-border/60 bg-card shadow-sm overflow-hidden"
            aria-roledescription="carousel"
            aria-label={ariaLabel}
        >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border/50 bg-muted/30">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        {icon === "image" ? <ImageIcon className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                    </span>
                    <div className="min-w-0">
                        <h3 className="text-base font-semibold text-foreground truncate">{title}</h3>
                        <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-mono tabular-nums text-muted-foreground mr-1">
                        {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                    </span>
                    <button
                        type="button"
                        onClick={() => scrollToSlide(activeIndex - 1)}
                        aria-label={`Previous ${icon}`}
                        className="inline-flex h-9 px-3 items-center justify-center rounded-full border border-border bg-background text-xs font-medium text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary touch-manipulation"
                    >
                        Prev
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollToSlide(activeIndex + 1)}
                        aria-label={`Next ${icon}`}
                        className="inline-flex h-9 px-3 items-center justify-center rounded-full border border-border bg-background text-xs font-medium text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary touch-manipulation"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Vertical scroll-snap track + side markers */}
            <div className="relative flex">
                <div
                    ref={trackRef}
                    tabIndex={0}
                    role="group"
                    aria-label={`${title} slides`}
                    className="w-full h-[420px] sm:h-[500px] overflow-y-auto snap-y snap-mandatory overscroll-y-contain scroll-smooth motion-reduce:scroll-auto focus-visible:outline-2 focus-visible:outline-primary"
                    style={{ scrollbarWidth: "none" }}
                >
                    {items.map((item, idx) => (
                        <div
                            key={item.id}
                            role="group"
                            aria-roledescription="slide"
                            aria-label={`${idx + 1} of ${items.length}`}
                            className="relative w-full h-[420px] sm:h-[500px] snap-center shrink-0 bg-neutral-950"
                        >
                            {item.type === "image" ? (
                                <NextImage
                                    src={optimizeCloudinaryUrl(item.cloudinary_url)}
                                    alt={item.title}
                                    fill
                                    quality={95}
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    loading={idx === 0 ? "eager" : "lazy"}
                                    decoding="async"
                                    className="object-cover"
                                />
                            ) : idx === activeIndex && isVisible ? (
                                <video
                                    key={item.id}
                                    src={optimizeCloudinaryUrl(item.cloudinary_url)}
                                    autoPlay
                                    muted={isMuted}
                                    playsInline
                                    preload="metadata"
                                    className="w-full h-full object-cover bg-black"
                                />
                            ) : (
                                <NextImage
                                    src={getVideoPosterUrl(item.cloudinary_url)}
                                    alt={item.title}
                                    fill
                                    quality={95}
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    loading="lazy"
                                    decoding="async"
                                    className="object-cover"
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* Bottom-right mute toggle for video track */}
                {icon === "video" && (
                    <button
                        type="button"
                        onClick={() => setIsMuted((m) => !m)}
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                        className="absolute bottom-4 right-12 sm:right-14 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-white touch-manipulation"
                    >
                        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                )}

                {/* Vertical marker dots */}
                <nav
                    aria-label={`Choose ${icon} slide`}
                    className="hidden sm:flex flex-col items-center justify-center gap-1 px-2 py-3 bg-muted/20 border-l border-border/40"
                >
                    {items.map((_, idx) => {
                        const isActive = idx === activeIndex
                        return (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => scrollToSlide(idx)}
                                aria-label={`Go to slide ${idx + 1}`}
                                aria-current={isActive ? "true" : undefined}
                                className="group flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-primary touch-manipulation"
                            >
                                <span
                                    className={
                                        isActive
                                            ? "h-3 w-1.5 rounded-full bg-primary ring-2 ring-primary/30 transition-all"
                                            : "h-1.5 w-1.5 rounded-full bg-muted-foreground/40 group-hover:bg-muted-foreground/80 transition-all"
                                    }
                                />
                            </button>
                        )
                    })}
                </nav>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
                {statusText}
            </p>
        </section>
    )
}

export function DualVerticalCarousel() {
    const sectionRef = useRef<HTMLElement>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const el = sectionRef.current
        if (!el) return
        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0.15 }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
        <section ref={sectionRef} className="py-20 bg-background">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
                        School Gallery
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
                        Life at Decent Public School
                    </h2>
                    <p className="text-muted-foreground">
                        Explore our vibrant campus life through recent photographs and event highlights.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <VerticalTrack
                        title="Campus Photographs"
                        subtitle="16 recent moments"
                        icon="image"
                        items={imageSlides}
                        ariaLabel="Campus photographs vertical carousel"
                        intervalMs={2000}
                        isVisible={isVisible}
                    />
                    <VerticalTrack
                        title="Campus Videos"
                        subtitle="10 event highlights"
                        icon="video"
                        items={videoSlides}
                        ariaLabel="Campus videos vertical carousel"
                        intervalMs={20000}
                        isVisible={isVisible}
                    />
                </div>
            </div>
        </section>
    )
}
