import type { Metadata } from "next"
import Hero from "@/components/hero"
import BentoGateway from "@/components/bento-gateway"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Navbar from "@/components/navbar"

export const metadata: Metadata = {
  title: {
    absolute: "Yash Ghodele | Portfolio",
  },
  description:
    "Full Stack Developer & Event Head at The Creative Unit (TCU), Founder of Mixtape Club, and ECE undergraduate from Chhatrapati Sambhajinagar specializing in IoT telemetry, Next.js platforms, and national hackathons (InnoHack 2.0).",

  keywords: [
    "Yash Ghodele",
    "The Creative Unit",
    "TCU",
    "Mixtape Club",
    "InnoHack 2.0",
    "Electronics & Computer Engineering",
    "Full Stack Developer",
    "IoT Systems Engineer",
    "Project Management",
    "Embedded Systems",
    "ESP32",
    "Next.js",
    "React",
    "Firebase",
    "MQTT",
    "CampusCast",
    "FuelShield",
    "MIT College of Engineering",
    "Chhatrapati Sambhajinagar",
    "Chh. Sambhajinagar",
    "InnoHack",
    "BotBuddies",
  ],

  openGraph: {
    title: "Yash Ghodele | Full Stack Developer, IoT Engineer & Event Head",
    description:
      "Full Stack Developer & Event Head at The Creative Unit (TCU) and Founder of Mixtape Club. Bridging hardware, IoT telemetry, production web platforms, and large-scale events.",
    url: "https://yash-ghodele.pages.dev",
    siteName: "Yash Ghodele Portfolio",
    images: [
      {
        url: "/images/hero/yash-ghodele.jpg",
        width: 600,
        height: 800,
        alt: "Yash Ghodele – Full Stack Developer & IoT Engineer",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Yash Ghodele | Portfolio",
    description:
      "Electronics & Computer Engineering developer and project lead from Chhatrapati Sambhajinagar. Bridging hardware sensors and cloud platforms.",
    images: ["/images/hero/yash-ghodele.jpg"],
    creator: "@why_be_yashhh",
  },

  alternates: {
    canonical: "https://yash-ghodele.pages.dev",
  },
}

export default async function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <BentoGateway />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
