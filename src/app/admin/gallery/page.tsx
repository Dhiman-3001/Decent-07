"use client"

import { AdminGalleryGrid } from "@/components/admin/admin-gallery-grid"
import { GalleryHero } from "@/components/gallery/gallery-hero"
import { useAdminStatus } from "@/components/admin/inline-edit"

export default function AdminGalleryPage() {
    const { credentials } = useAdminStatus()

    return (
        <main className="min-h-screen bg-background">
            <GalleryHero />
            <AdminGalleryGrid credentials={credentials} />
        </main>
    )
}
