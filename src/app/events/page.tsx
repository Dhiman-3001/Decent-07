import { Metadata } from "next"
import { EventsHero } from "@/components/events/events-hero"
import { EventsGrid } from "@/components/events/events-grid"
import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Events & News",
  description:
    "Stay updated with the latest events, celebrations, news, and announcements at Decent Public School, Guwahati.",
  path: "/events",
})

export default function EventsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Events & News", path: "/events" },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <EventsHero />
      <EventsGrid />
    </>
  )
}
