import { Metadata } from "next"
import { GalleryHero } from "@/components/gallery/gallery-hero"
import { GalleryGrid } from "@/components/shared/gallery-grid"
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
    title: "School Gallery",
    description:
        "Explore campus life, classrooms, and student activities through the Decent Public School, Guwahati image and video gallery.",
    path: "/gallery",
})

export default function GalleryPage() {
    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "School Gallery", path: "/gallery" },
    ])

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
            />
            <GalleryHero />
            <GalleryGrid />
        </>
    )
}
