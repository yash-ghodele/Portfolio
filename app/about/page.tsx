import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import AboutClient from "@/components/about-client"
import { SITE_URL } from "@/lib/utils"

export const metadata: Metadata = {
  title: "About — Yash Ghodele",
  description:
    "Full Stack Developer & Event Head at The Creative Unit (TCU), Founder of Mixtape Club, and Electronics & Computer Engineering student at MIT College of Engineering, Chhatrapati Sambhajinagar.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About | Yash Ghodele",
    description:
      "Full Stack Developer & Event Head at The Creative Unit (TCU) and Founder of Mixtape Club. Bridging ECE circuits, embedded systems, web platforms, and event operations.",
    url: `${SITE_URL}/about`,
    siteName: "Yash Ghodele Portfolio",
    images: [{ url: "/images/hero/yash-ghodele.jpg", width: 572, height: 1024, alt: "Yash Ghodele — Full Stack Developer, IoT Engineer & Event Head" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Yash Ghodele",
    description:
      "Full Stack Developer & Event Head at The Creative Unit (TCU), Founder of Mixtape Club, and ECE undergraduate based in Chhatrapati Sambhajinagar.",
    images: ["/images/hero/yash-ghodele.jpg"],
  },
}

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about#profile`,
        "url": `${SITE_URL}/about`,
        "name": "About — Yash Ghodele",
        "description": metadata.description,
        "mainEntity": { "@id": `${SITE_URL}/#person` },
        "isPartOf": { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "About", "item": `${SITE_URL}/about` },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <AboutClient />
      </main>
      <Footer />
    </div>
  )
}
