import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { getAcademicSession } from "@/lib/academic-session.server"
import { SITE_NAME, SITE_URL, serializeJsonLd } from "@/lib/seo"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
})

export async function generateMetadata(): Promise<Metadata> {
  const session = await getAcademicSession()

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "Decent Public School | CBSE School in Japorigog, Guwahati",
      template: "%s | Decent Public School, Guwahati",
    },
    description:
      `Decent Public School (DPS), a premier CBSE-based school in Japorigog, Guwahati, Assam. Admissions open for ${session.sessionLabel} (Nursery to Class IX) with zero April fee & free books offer for Nursery–VIII.`,
    keywords: [
      "Decent Public School",
      "DPS Guwahati",
      "Decent Public School Guwahati",
      "CBSE school Guwahati",
      "Guwahati schools",
      "best CBSE school in Japorigog",
      "CBSE based curriculum school Guwahati",
      "school admission Guwahati",
      "admission offer school Guwahati",
      "Nursery to Class 9 admission Guwahati",
    ],
    authors: [{ name: "Decent Public School" }],
    creator: "Decent Public School",
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      title: "Decent Public School | CBSE Based Curriculum in Japorigog, Guwahati",
      description:
        "Premier school in Guwahati offering quality education with academic excellence and holistic development.",
      images: [
        {
          url: "/School-app/dps_logo.png",
          width: 1200,
          height: 630,
          alt: "Decent Public School Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Decent Public School | CBSE Based Curriculum in Guwahati",
      description:
        "Premier school in Guwahati offering high-quality education with academic excellence and holistic development.",
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const schoolJsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    "@id": `${SITE_URL}/#school`,
    name: SITE_NAME,
    alternateName: ["DPS Guwahati", "Decent Public School, Guwahati"],
    url: SITE_URL,
    logo: `${SITE_URL}/School-app/dps_logo.png`,
    image: `${SITE_URL}/School-app/dps_logo.png`,
    telephone: ["+91-6002717101", "+91-8638722144"],
    email: "decentpublicschool2007@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bikrampur Path, Krishna Nagar, Japorigog",
      addressLocality: "Guwahati",
      addressRegion: "Assam",
      postalCode: "781005",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.facebook.com/profile.php?id=61585434036869",
      "https://www.instagram.com/dps_ghy_2007/",
      "https://www.youtube.com/@decentpublicschoolguwahati2915",
    ],
  }

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(schoolJsonLd) }}
        />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
