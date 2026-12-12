"use client"

import { useState } from "react"
import { motion, AnimatePresence, Variants } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Clock } from "lucide-react"
import { JOURNAL_POSTS, JournalPost } from "@/lib/journal"

const CATEGORIES = ["All", "Insights", "Technical", "Engineering", "Process"] as const
type Category = typeof CATEGORIES[number]

const CATEGORY_COLORS: Record<JournalPost["category"], string> = {
  Insights: "text-amber-300 border-amber-500/30 bg-amber-500/15",
  Technical: "text-blue-300 border-blue-500/30 bg-blue-500/15",
  Engineering: "text-emerald-300 border-emerald-500/30 bg-emerald-500/15",
  Process: "text-purple-300 border-purple-500/30 bg-purple-500/15",
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: "easeOut" },
  }),
}

export default function JournalClient() {
  const [active, setActive] = useState<Category>("All")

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
                className="group relative rounded-2xl border border-white/5 bg-[#111111] overflow-hidden
                           hover:border-primary/25 transition-all duration-500
                           hover:shadow-xl hover:shadow-primary/5 flex flex-col"
              >
                <Link href={`/blogs/${post.slug}`} scroll={true} className="flex flex-col h-full">
                  {/* Cover Thumbnail */}
                  <div className="relative h-52 w-full overflow-hidden bg-zinc-900">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent z-10" />
                    {post.image && (
                      <Image
                        src={post.image}
                        alt={`${post.title} — ${post.category} article by ${post.author}`}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        loading={i < 3 ? "eager" : "lazy"}
                      />
                    )}

                    {/* Category Badge */}
                    <div className="absolute bottom-4 left-4 z-20">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs border backdrop-blur-md font-medium ${CATEGORY_COLORS[post.category]}`}
                      >
                        {post.category}
                      </span>
                    </div>

                    {/* Read Time Badge */}
                    <div className="absolute top-4 right-4 z-20">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/60 backdrop-blur-md border border-white/10 text-white/80">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono text-muted-foreground/70 mb-2">
                        {post.date}
                      </p>
                      <h2 className="text-xl font-bold text-white leading-snug mb-3 group-hover:text-primary transition-colors duration-200 line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-5">
                        {post.excerpt}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:underline mt-auto">
                      Read article
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </span>
                  </div>
                </Link>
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
