"use client"

import { useState } from "react"
import { motion, AnimatePresence, Variants } from "framer-motion"
import { useRouter } from "next/navigation"
import ReadingMorphCard, { ReadingScene, ReadingStat } from "@/components/ui/reading-morph-card"
import { JOURNAL_POSTS, JournalPost } from "@/lib/journal"

const CATEGORIES = ["All", "Insights", "Technical", "Engineering", "Process"] as const
type Category = typeof CATEGORIES[number]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: "easeOut" },
  }),
}

const BLOG_SCENES: Record<string, ReadingScene[]> = {
  "shipping-campuscast-in-production": [
    { src: "/images/journal/shipping-campuscast.jpg", alt: "CampusCast running on a hallway Smart TV kiosk" },
    { src: "/images/projects/campuscast/02_admin_dashboard.png", alt: "CampusCast production admin dashboard" },
    { src: "/images/projects/campuscast/03_digital_notice_board_on_screen.png", alt: "Digital notice board display output" },
  ],
  "whatsapp-pipelines-research": [
    { src: "/images/journal/whatsapp-pipelines.jpg", alt: "WhatsApp to dashboard pipeline architecture" },
    { src: "/images/projects/campuscast/01_whatsapp_notice_submission.png", alt: "WhatsApp notice submission flow" },
    { src: "/images/projects/campuscast/04_department_wise_notice_display.png", alt: "Department-wise live display" },
  ],
  "we-are-all-intellectual-omnivores": [
    { src: "/images/journal/intellectual-omnivore-main.jpg", alt: "We Are All Intellectual Omnivores cover" },
    { src: "/images/journal/intellectual-omnivore-middle.png", alt: "Cross-disciplinary exploration notes" },
  ],
  "event-failure-patterns": [
    { src: "/images/journal/event-failure-patterns.png", alt: "Event failure patterns breakdown" },
    { src: "/images/events/innohack-2.jpg", alt: "InnoHack 2.0 operations floor" },
    { src: "/images/events/innohack.JPG", alt: "InnoHack event coordination" },
  ],
  "hardware-and-software-are-the-same-problem": [
    { src: "/images/journal/hardware-and-software-are-the-same-problem.jpg", alt: "Hardware and software systems cover" },
    { src: "/images/journal/hardware-to-web.jpg", alt: "From embedded circuits to web interfaces" },
  ],
  "fuelshield-case-study": [
    { src: "/images/journal/fuelshield.jpg", alt: "FuelShield field deployment in truck yards" },
    { src: "/images/projects/fuelshield.png", alt: "FuelShield IoT telemetry dashboard" },
  ],
  "manufacturing-dashboards-fail": [
    { src: "/images/journal/wireflow.jpg", alt: "WireFlow industrial floor dashboard" },
    { src: "/images/projects/wireflow.png", alt: "WireFlow operations interface" },
  ],
  "student-projects-at-scale": [
    { src: "/images/journal/ugam-campus.jpg", alt: "Ugam Campus engineering delivery" },
    { src: "/images/projects/ugam-campus-projects.jpg", alt: "Ugam Campus student project builds" },
  ],
}

function getPostScenes(post: JournalPost): ReadingScene[] {
  if (BLOG_SCENES[post.slug]) return BLOG_SCENES[post.slug]
  return [
    {
      src: post.image || "/images/journal/shipping-campuscast.jpg",
      alt: `${post.title} — ${post.category} article by ${post.author}`,
    },
  ]
}

function getPostStats(post: JournalPost): ReadingStat[] {
  const shortDate = post.date.replace(/,\s*\d{4}$/, "")
  const year = post.date.match(/\d{4}$/)?.[0] || "2026"
  return [
    { value: post.readTime, label: "Read Time" },
    { value: post.category, label: "Category" },
    { value: shortDate, label: year },
    { value: post.author.split(" ")[0] || "Yash", label: "Author", restOnly: true },
  ]
}

export default function JournalClient() {
  const [active, setActive] = useState<Category>("All")
  const router = useRouter()

  const filtered =
    active === "All"
      ? JOURNAL_POSTS
      : JOURNAL_POSTS.filter((p) => p.category === active)

  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-28 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-mono tracking-[0.25em] uppercase text-muted-foreground">
              {"// Blogs"}
            </span>
            <div className="h-px w-16 bg-white/10" />
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-5">
            Engineering <span className="text-primary">Deep Dives.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Technical writing on production campus signage, WhatsApp pipelines, IoT architecture,
            event failure modes, and software built from Chhatrapati Sambhajinagar.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? JOURNAL_POSTS.length
                : JOURNAL_POSTS.filter((p) => p.category === cat).length
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-300 inline-flex items-center gap-2 ${
                  active === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                    : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-white"
                }`}
              >
                <span>{cat}</span>
                <span className={`text-xs font-mono ${active === cat ? "opacity-80" : "opacity-50"}`}>
                  {count}
                </span>
              </button>
            )
          })}
        </motion.div>

        {/* Articles Tile Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filtered.map((post, i) => (
              <motion.div
                key={post.slug}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="w-full"
              >
                <ReadingMorphCard
                  title={post.title}
                  author={`${post.category} · by ${post.author}`}
                  synopsis={post.excerpt}
                  stats={getPostStats(post)}
                  scenes={getPostScenes(post)}
                  resumeLabel="Read Article"
                  onResume={() => router.push(`/blogs/${post.slug}`)}
                  width="100%"
                  height="500px"
                  fontHref={null}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No articles in this category yet.
          </div>
        )}

      </div>
    </div>
  )
}
