import type { Metadata } from "next"

export const SITE_URL = "https://decentedu.co.in"
export const SITE_NAME = "Decent Public School"

export interface BreadcrumbItem {
  name: string
  path: string
}

/**
 * Builds consistent page-level Metadata with a self-referencing canonical URL,
 * Open Graph tags, and Twitter card so inner pages are indexed independently.
 */
export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}, Guwahati`

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: "/School-app/dps_logo.png",
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} Logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  }
}

/**
 * Safely serializes JSON-LD for inline script tags, escaping `<` to prevent
 * script-tag breakout per Next.js structured data guidance.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

/**
 * Builds schema.org BreadcrumbList JSON-LD for inner pages so search engines
 * understand site hierarchy and surface clean navigation trails.
 */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_NAME,
        item: SITE_URL,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: `${SITE_URL}${item.path}`,
      })),
    ],
  }
}
