import type { Metadata } from "next"
import Footer from "@/components/footer"
import WorkClient from "@/components/work-client"
import { getProjects } from "@/lib/fetch"
import { SITE_URL } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Work — Yash Ghodele",
  description:
    "Projects and case studies by Yash Ghodele: The Creative Unit (TCU), Mixtape Club, Piyush Wani Portfolio, CampusCast WhatsApp Signage OS, AuthoSec, FuelShield IoT, and Sanjivani AI.",
  alternates: { canonical: `${SITE_URL}/work` },
  openGraph: {
    title: "Work | Yash Ghodele",
    description:
      "Full-stack platforms, creative agency ecosystems, WhatsApp-driven digital signage, fintech protocols, and embedded IoT telemetry shipped from Chhatrapati Sambhajinagar.",
    url: `${SITE_URL}/work`,
    siteName: "Yash Ghodele Portfolio",
    images: [{ url: "/images/projects/the-creative-unit/01-home.png", width: 1440, height: 900, alt: "Yash Ghodele — Projects & Case Studies" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Work | Yash Ghodele",
    description:
      "Production Next.js platforms, full-stack systems, and embedded IoT engineering built by Yash Ghodele.",
    images: ["/images/projects/the-creative-unit/01-home.png"],
  },
}

export default async function WorkPage() {
  const projects = await getProjects()

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/work#collection`,
        "name": "Projects & Case Studies — Yash Ghodele",
        "url": `${SITE_URL}/work`,
        "description": metadata.description,
        "isPartOf": { "@id": `${SITE_URL}/#website` },
        "mainEntity": {
          "@type": "ItemList",
          "itemListElement": projects.map((project, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "url": `${SITE_URL}/work/${project.slug}`,
            "name": project.metadata.title,
            "image": project.metadata.image ? {
              "@type": "ImageObject",
              "contentUrl": `${SITE_URL}${project.metadata.image}`,
              "url": `${SITE_URL}${project.metadata.image}`,
              "name": project.metadata.title,
              "caption": project.metadata.description,
            } : undefined,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Work", "item": `${SITE_URL}/work` },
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
        <WorkClient projects={projects} />
      </main>
      <Footer />
    </div>
  )
}
