import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { SessionProvider } from "@/components/providers/session-provider"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { getAcademicSession } from "@/lib/academic-session.server"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

export async function generateMetadata(): Promise<Metadata> {
  const session = await getAcademicSession()

  return {
    metadataBase: new URL("https://decentedu.co.in"),
    alternates: {
      canonical: "/",
    },
    title: {
      default: "Decent Public School (DPS) | CBSE School in Japorigog, Guwahati",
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
      // url: "https://decentpublicschool.com", // Commented out to allow scraping of current deployment URL
      siteName: "Decent Public School",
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const initialSession = await getAcademicSession()

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "School",
        "@id": "https://decentedu.co.in/#school",
        name: "Decent Public School",
        alternateName: ["DPS Guwahati", "Decent Public School Guwahati"],
        url: "https://decentedu.co.in",
        logo: "https://decentedu.co.in/School-app/dps_logo.png",
        telephone: "+91-8638722144",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Krishnanagar Main Rd, Japorigog",
          addressLocality: "Guwahati",
          addressRegion: "Assam",
          postalCode: "781005",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://decentedu.co.in/#website",
        url: "https://decentedu.co.in",
        name: "Decent Public School, Guwahati",
        publisher: { "@id": "https://decentedu.co.in/#school" },
      },
    ],
  }

  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <SessionProvider initialSession={initialSession}>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WhatsAppButton />
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
