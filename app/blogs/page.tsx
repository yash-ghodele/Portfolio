import type { Metadata } from "next"
import Footer from "@/components/footer"
import JournalClient from "./JournalClient"
import { JOURNAL_POSTS } from "@/lib/journal"
import { SITE_URL } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Blogs — Yash Ghodele",
  description:
    "Engineering deep dives by Yash Ghodele on CampusCast WhatsApp-to-TV signage, IoT architecture, manufacturing software, latency engineering, and event operations.",
  alternates: { canonical: `${SITE_URL}/blogs` },
  openGraph: {
    title: "Blogs | Yash Ghodele",
    description:
      "Technical essays on production web systems, IoT telemetry, event operations, and engineering from Chhatrapati Sambhajinagar.",
    url: `${SITE_URL}/blogs`,
    siteName: "Yash Ghodele Portfolio",
    images: [{ url: "/images/journal/shipping-campuscast.jpg", width: 1200, height: 630, alt: "Engineering Blogs — Yash Ghodele" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs | Yash Ghodele",
    description:
      "Technical essays on CampusCast, IoT architecture, latency engineering, and event operations.",
    images: ["/images/journal/shipping-campuscast.jpg"],
  },
}

export default function JournalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/blogs#collection`,
        "name": "Engineering Blogs — Yash Ghodele",
        "url": `${SITE_URL}/blogs`,
        "description": metadata.description,
        "isPartOf": { "@id": `${SITE_URL}/#website` },
        "mainEntity": {
          "@type": "ItemList",
          "itemListElement": JOURNAL_POSTS.map((post, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "url": `${SITE_URL}/blogs/${post.slug}`,
            "name": post.title,
            "image": post.image ? {
              "@type": "ImageObject",
              "contentUrl": `${SITE_URL}${post.image}`,
              "url": `${SITE_URL}${post.image}`,
              "name": post.title,
              "caption": post.excerpt,
            } : undefined,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Blogs", "item": `${SITE_URL}/blogs` },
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
      <main>
        <JournalClient />
      </main>
      <Footer />
    </div>
  )
}
