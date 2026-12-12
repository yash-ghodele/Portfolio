"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, Variants } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Cpu, Globe, Shield, Terminal, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ProjectMetadata } from "@/lib/types"

const FILTER_TABS = ["All", "IoT / Embedded", "Web / Full-Stack"] as const
type FilterTab = typeof FILTER_TABS[number]

interface WorkClientProps {
  projects: { slug: string; metadata: ProjectMetadata }[]
}

const categoryMap: Record<string, FilterTab> = {
  IoT: "IoT / Embedded",
  Embedded: "IoT / Embedded",
  "Web App": "Web / Full-Stack",
  "Full Stack": "Web / Full-Stack",
}

function getCategory(metadata: ProjectMetadata): FilterTab {
  if (metadata.subtitle) {
    for (const [key, val] of Object.entries(categoryMap)) {
      if (metadata.subtitle.includes(key)) return val
    }
  }
  return "Web / Full-Stack"
}

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Globe,
  Shield,
  Terminal,
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.07, ease: "easeOut" },
  }),
}

const CAMPUSCAST_CARD_IMAGES = [
  "/images/projects/campuscast-hero.jpg",
  "/images/projects/campuscast/02_admin_dashboard.png",
  "/images/projects/campuscast/01_whatsapp_notice_submission.png",
  "/images/projects/campuscast/04_department_wise_notice_display.png",
  "/images/projects/campuscast/03_digital_notice_board_on_screen.png",
  "/images/projects/campuscast/05_notice_management_interface.png",
]

function CampusCastRotatingImage({ title }: { title: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % CAMPUSCAST_CARD_IMAGES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      {CAMPUSCAST_CARD_IMAGES.map((src, idx) => (
        <Image
          key={src}
          src={src}
          alt={title}
          fill
          className={`object-cover group-hover:scale-105 transition-all duration-700 ${
            idx === index ? "opacity-100" : "opacity-0"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          loading={idx === 0 ? "eager" : "lazy"}
        />
      ))}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10">
        {CAMPUSCAST_CARD_IMAGES.map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === index ? "w-3 bg-primary" : "w-1.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </>
  )
}

export default function WorkClient({ projects }: WorkClientProps) {
  const [active, setActive] = useState<FilterTab>("All")

  const filtered =
    active === "All" ? projects : projects.filter((p) => getCategory(p.metadata) === active)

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
              {"// Work"}
            </span>
            <div className="h-px w-16 bg-white/10" />
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-5 leading-none">
            Projects &amp;{" "}
            <span className="text-primary">Case Studies</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Agency &amp; community platforms, WhatsApp-driven campus signage, fintech protocols, and embedded
            IoT telemetry — shipped in production from Chhatrapati Sambhajinagar.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {FILTER_TABS.map((tab) => {
            const count =
              tab === "All"
                ? projects.length
                : projects.filter((p) => getCategory(p.metadata) === tab).length
            return (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 inline-flex items-center gap-2 ${
                  active === tab
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                    : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-white bg-transparent"
                }`}
              >
                <span>{tab}</span>
                <span className={`text-xs font-mono ${active === tab ? "opacity-80" : "opacity-50"}`}>
                  {count}
                </span>
              </button>
            )
          })}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => {
              const Icon = iconMap[project.metadata.iconName] || Terminal
              return (
                <motion.div
                  key={project.slug}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  className="group relative rounded-2xl border border-white/5 bg-[#111111] overflow-hidden
                             hover:border-primary/25 transition-all duration-500
                             hover:shadow-xl hover:shadow-primary/5 cursor-pointer"
                >
                  <Link href={`/work/${project.slug}`} scroll={true} className="block h-full">
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${
                          project.metadata.color || "from-primary/30 to-purple-800/30"
                        } opacity-30 z-10`}
                      />
                      {project.slug === "campuscast" ? (
                        <CampusCastRotatingImage title={project.metadata.title} />
                      ) : (
                        <Image
                          src={project.metadata.image || "/placeholder.jpg"}
                          alt={project.metadata.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          loading={i < 3 ? "eager" : "lazy"}
                        />
                      )}
                      {/* Top-right icon */}
                      <div className="absolute top-4 left-4 z-20 p-2.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/10">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      {/* Category badge */}
                      <div className="absolute bottom-4 left-4 z-20">
                        <Badge className="text-xs border border-white/10 bg-black/60 backdrop-blur-md text-white/80 font-medium">
                          {project.metadata.subtitle}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors duration-200">
                        {project.metadata.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                        {project.metadata.description}
                      </p>

                      {/* Impact stat */}
                      {project.metadata.stats && (
                        <div className="mb-5 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                          <p className="text-xs text-muted-foreground mb-0.5">Key Impact</p>
                          <p className="text-sm font-semibold text-primary truncate">
                            {project.metadata.stats}
                          </p>
                        </div>
                      )}

                      {/* Tech pills */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.metadata.tech?.slice(0, 4).map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-0.5 rounded-full text-xs border border-white/8 bg-white/4 text-white/60"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <span
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:underline group/link"
                      >
                        View case study
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No projects in this category yet.
          </div>
        )}

        {/* Ugam CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-24 p-8 md:p-12 rounded-3xl border border-primary/20 bg-primary/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <p className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-2">
              Looking to build something?
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              We build at{" "}
              <a
                href="https://ugamdigitalstudio.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Ugam Digital Studio
              </a>
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              IoT systems, manufacturing dashboards, full-stack platforms. From sensor to screen.
            </p>
          </div>
          <a
            href="https://ugamdigitalstudio.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/40 bg-primary/10 text-primary font-semibold hover:bg-primary/20 hover:border-primary/60 transition-all duration-300"
          >
            Initialize a Project
            <ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </div>
  )
}
