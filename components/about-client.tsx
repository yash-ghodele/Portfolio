"use client"

import { motion, Variants } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight, Zap, MapPin, GraduationCap, Briefcase, Users, ExternalLink, Music, Sparkles, Factory, Cpu, Compass } from "lucide-react"

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
}

import HeroNetwork from "@/components/ui/hero-network"

const TIMELINE = [
  {
    year: "12/2026 →",
    title: "Full Stack Developer & Event Head",
    subtitle: "The Creative Unit (TCU) · Chh. Sambhajinagar, MH",
    desc: "Dual-capacity role combining agency full-stack web engineering with independent leadership of the event wing.",
    points: [
      "Joined in a dual-capacity role handling full-stack development and event management operations.",
      "Design, develop, and maintain websites and digital solutions for brands managed and marketed by the agency.",
      "Collaborate with marketing and creative teams to translate brand requirements into functional digital experiences.",
      "Lead the event wing independently, overseeing event planning, coordination, production, and execution.",
      "Manage event-related teams, stakeholders, vendors, and operational requirements.",
      "Work directly with the Director on development initiatives and event operations.",
    ],
    icon: Briefcase,
    highlight: true,
  },
  {
    year: "10/2026 →",
    title: "Founder & Event Organiser",
    subtitle: "Mixtape Club · Chh. Sambhajinagar, MH",
    desc: "Independent music and community event initiative focused on live performances and artist collaboration.",
    points: [
      "Founded an independent music and community event initiative focused on live music and artist collaboration.",
      "Conceptualised and organised the inaugural Diwali Jam Night.",
      "Led performer coordination, artist scheduling, event logistics, and on-ground execution.",
      "Managed venue arrangements, sound and lighting requirements, and event-day operations.",
      "Developed external partnerships and collaborated with The Creative Unit as the marketing partner.",
    ],
    icon: Music,
    highlight: true,
  },
  {
    year: "2025 →",
    // title: "Founder — Ugam Digital Studio",
    title: "Ugam Digital Studio",
    subtitle: "Chh. Sambhajinagar, MH",
    desc: "Building IoT fleet management, manufacturing dashboards, and engineering education at scale.",
    points: [
      "Delivered 200+ vehicle telemetry deployments and 50+ engineering projects.",
      "Engineered IoT fleet monitoring and industrial manufacturing dashboards.",
      "Built offline-first, hardware-resilient web platforms tailored for regional operations.",
    ],
    icon: Briefcase,
    highlight: true,
  },
  {
    year: "03/2025 – 08/2025",
    title: "Executive Head",
    subtitle: "BotBuddies Community · Under Nextech Minds Pvt. Ltd.",
    desc: "Leading robotics initiatives, team operations, and flagship national hackathons (InnoHack 2025 & InnoHack 2.0) across AI, IoT, robotics, and full-stack tracks.",
    points: [
      "Led a multidisciplinary student community focused on robotics, IoT, and applied engineering.",
      "Organised technical workshops, project showcases, and collaborative learning initiatives.",
      "Served as Executive Head for BotBuddies' flagship hackathons — InnoHack 2025 at CSMSS Chh. Shahu College of Engineering (50+ teams, 250+ participants) and InnoHack 2.0 at Vishwakarma Institute of Technology (VIT), Pune (250+ teams, 1,000+ participants).",
      "Managed mentor onboarding, judging frameworks, registrations, team coordination, and event logistics.",
      "Directed cross-functional student teams, technical mentors, and institutional partnerships.",
    ],
    icon: Zap,
    highlight: false,
  },
  {
    year: "02/2025 – 03/2025",
    title: "Coordinator — Kalavihangam",
    subtitle: "MIT College of Engineering, Chh. Sambhajinagar",
    desc: "Coordinated backstage and stage execution for the institution's flagship cultural festival.",
    points: [
      "Managed backstage operations and artist coordination.",
      "Oversaw performance schedules, stage transitions, and technical readiness.",
      "Coordinated performers, technical teams, and volunteers to maintain smooth event execution.",
    ],
    icon: Sparkles,
    highlight: false,
  },
  {
    year: "2023 - 2024",
    title: "Event Head",
    subtitle: "ECESA (Electronics & Computer Engineering Students Association)",
    desc: "Organized and managed technical events, workshops, and project showcases for the engineering community.",
    points: [
      "Led the end-to-end planning and execution of TechnoSpark 2.0, a technical project presentation event involving 60+ teams.",
      "Managed event structuring, scheduling, resource allocation, logistics, and stage operations.",
      "Developed judging rubrics, evaluation sheets, and reviewer guidelines.",
      "Coordinated faculty judges, volunteers, and participating teams.",
      "Managed on-ground execution and post-event evaluation.",
    ],
    icon: Users,
    highlight: false,
  },
  {
    year: "2023 - 2024",
    title: "Cultural Secretary",
    subtitle: "IETE Students Forum",
    desc: "Coordinated technical and cultural programmes, fostering community engagement and interdisciplinary learning.",
    points: [
      "Organised 5+ technical and interdisciplinary programmes.",
      "Coordinated Drone & Robotics Training, IoT & VLSI Fundamentals Bootcamp, and Raspberry Pi workshops.",
      "Collaborated with student forums and academic departments to drive participation.",
      "Managed programme planning, logistics, coordination, and budgeting.",
    ],
    icon: Zap,
    highlight: false,
  },
  {
    year: "02/2024",
    title: "Head of Hospitality & Audience Management",
    subtitle: "SPIC MACAY – Virasat 2024 (Pt. Ronu Majumdar)",
    desc: "Managed hospitality and audience operations across multiple concert venues in Maharashtra.",
    points: [
      "Managed hospitality and audience operations across Ahmednagar, Chh. Sambhajinagar, and Nashik concert venues.",
      "Coordinated artist logistics, including intercity transportation, accommodation, scheduling, and venue transitions.",
      "Oversaw audience reception, seating, and movement for concerts attended by 1,600+ people.",
      "Coordinated artists, volunteers, and venue teams to ensure smooth event operations.",
    ],
    icon: Users,
    highlight: false,
  },
  {
    year: "2022 →",
    title: "B.Tech Electronics & Computer Engineering",
    subtitle: "MIT College of Engineering, Chh. Sambhajinagar",
    desc: "Undergraduate engineering studies focused on hardware-software integration and systems.",
    points: [
      "Pursuing Bachelor of Technology (B.Tech) in Electronics & Computer Engineering (08/2022 – 2027).",
      "Core focus on Digital Signal Processing, Embedded Systems, and Communication Networks.",
      "Active in technical clubs, SPIC MACAY cultural leadership, and IEEE initiatives.",
    ],
    icon: GraduationCap,
    highlight: false,
  },
]

const PRINCIPLES = [
  {
    icon: Zap,
    title: "Hardware Thinking, Software Execution",
    desc: "Signal integrity, power budgets, and reliability are the same problems in circuits as in distributed systems — just at different abstraction levels.",
  },
  {
    icon: Factory,
    title: "Regional First",
    desc: "Chhatrapati Sambhajinagar has 500+ manufacturing units underserved by enterprise software. Local context — power outages, Marathi, intermittent 4G — matters enormously.",
  },
  {
    icon: Cpu,
    title: "Edge Before Cloud",
    desc: "Critical decisions should never wait for a round-trip. Detection logic lives on the microcontroller. The cloud gets alerts, not raw data.",
  },
  {
    icon: Compass,
    title: "Signal Over Noise",
    desc: "Every visible metric must be actionable within 5 minutes. Everything else is a drill-down. This principle applies to dashboards, codebases, and conversations.",
  },
]

export default function AboutClient() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-28 pb-32 relative overflow-hidden">
      {/* Background Grid/Network */}
      <div className="absolute inset-0 z-0">
        <HeroNetwork showParticles={false} />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-10 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-mono tracking-[0.25em] uppercase text-muted-foreground">{"// About"}</span>
            <div className="h-px w-16 bg-white/10" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            Systems, Software &amp;{" "}
            <span className="text-primary">Execution.</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
            I&apos;m Yash Ghodele — an Electronics &amp; Computer Engineering undergraduate at MIT College of Engineering, Chhatrapati Sambhajinagar. Currently Full Stack Developer &amp; Event Head at{" "}
            <Link href="/work/the-creative-unit" className="text-primary hover:underline font-medium">
              The Creative Unit (TCU)
            </Link>{" "}
            and Founder of{" "}
            <Link href="/work/mixtape-club" className="text-primary hover:underline font-medium">
              Mixtape Club
            </Link>
            , alongside building IoT &amp; web products at{" "}
            <a href="https://ugamdigitalstudio.tech" target="_blank" rel="noopener noreferrer"
              className="text-primary hover:underline font-medium">
              Ugam Digital Studio
            </a>
            .
          </p>
        </motion.div>

        {/* Location pill */}
        <motion.div
          custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="flex items-center gap-3 mb-16 p-4 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-sm w-fit"
        >
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-sm text-white font-medium">Chhatrapati Sambhajinagar, Maharashtra → Global delivery</span>
        </motion.div>

        {/* Timeline */}
        <motion.div
          custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="mb-24"
        >
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Zap className="w-5 h-5 text-primary" />
            Journey
          </h2>
          <div className="space-y-6">
            {TIMELINE.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={i}
                  custom={Math.min(i + 2, 6)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className={`flex gap-6 p-6 rounded-2xl border transition-colors duration-300 backdrop-blur-sm
                    ${item.highlight
                      ? "border-primary/25 bg-primary/5 hover:border-primary/40"
                      : "border-white/5 bg-white/[0.02] hover:border-white/10"
                    }`}
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
                    ${item.highlight ? "bg-primary/15 text-primary" : "bg-white/5 text-muted-foreground"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground">{item.year}</span>
                      <h3 className={`font-bold ${item.highlight ? "text-primary" : "text-white"}`}>
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{item.subtitle}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{item.desc}</p>
                    {item.points && item.points.length > 0 && (
                      <ul className="space-y-1.5 text-sm text-muted-foreground leading-relaxed">
                        {item.points.map((point, j) => (
                          <li key={j} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 flex-shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* How I Work / Features */}
        <motion.div
          custom={6} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="mb-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-16">
            <div className="md:col-span-7 space-y-8">
              <h2 className="text-3xl font-bold text-white">How I work</h2>
              <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
                <p>
                  I design systems that have to work in the real world — not just demos. My work lives where embedded hardware, software platforms, and execution collide.
                </p>
                <p>
                  Leading teams and events taught me what textbooks don&apos;t: assumptions fail, coordination breaks, and clarity beats speed when pressure hits.
                </p>
                <p className="pt-3 text-foreground font-semibold">
                  My work converges around three areas:
                </p>
                <ul className="space-y-4 pl-1">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span><span className="text-foreground font-semibold">IoT & Embedded Systems</span> — devices built for unpredictable environments</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span><span className="text-foreground font-semibold">Full Stack Platforms</span> — software that makes hardware usable</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span><span className="text-foreground font-semibold">Execution & Systems</span> — people, processes, and timelines that actually ship</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col justify-center space-y-10">
              {[
                {
                  icon: Zap,
                  title: "Hardware Resilience",
                  desc: "Building IoT solutions with ESP32 and sensors that operate in unpredictable real-world conditions.",
                  boxClass: "bg-primary/10 border-primary/20 group-hover:border-primary/50",
                  iconClass: "text-primary"
                },
                {
                  icon: Users,
                  title: "Team Orchestration",
                  desc: "Leading teams through execution pressure — InnoHack 2.0, InnoHack, BotBuddies, and ECESA.",
                  boxClass: "bg-purple-500/10 border-purple-500/20 group-hover:border-purple-500/50",
                  iconClass: "text-purple-400"
                },
                {
                  icon: ArrowUpRight,
                  title: "Tradeoff Analysis",
                  desc: "Balancing scope, timelines, and coordination when assumptions break during production.",
                  boxClass: "bg-blue-500/10 border-blue-500/20 group-hover:border-blue-500/50",
                  iconClass: "text-blue-400"
                }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  className="group flex items-start gap-6 relative"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                >
                  <div className={`relative p-4 rounded-2xl border backdrop-blur-sm transition-colors ${feature.boxClass}`}>
                    <feature.icon className={`h-6 w-6 ${feature.iconClass}`} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Principles */}
        <motion.div
          custom={10} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="mb-24"
        >
          <h2 className="text-2xl font-bold text-white mb-8">Engineering Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRINCIPLES.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.div
                  key={i}
                  custom={i + 11}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-primary/20 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA row */}
        <motion.div
          custom={10} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="https://ugamdigitalstudio.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            <ExternalLink className="w-4 h-4" />
            Visit Ugam Digital Studio
          </a>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-white font-medium hover:border-white/20 hover:bg-white/5 transition-all duration-300"
          >
            See My Work
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-white font-medium hover:border-white/20 hover:bg-white/5 transition-all duration-300"
          >
            Events &amp; Hackathons
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </div>
  )
}
