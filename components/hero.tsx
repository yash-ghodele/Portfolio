"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Linkedin, Instagram, Mail, Users, MapPin } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import HeroNetwork from "@/components/ui/hero-network"

const AFFILIATIONS = [
  { label: "The Creative Unit (TCU)", href: "/work/the-creative-unit", external: false },
  { label: "Mixtape Club", href: "/work/mixtape-club", external: false },
  { label: "Ugam Digital Studio", href: "https://ugamdigitalstudio.tech", external: true },
] as const

const SOCIAL_LINKS = [
  { icon: Github, href: "https://github.com/yash-ghodele", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yash-ghodele", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/why_be_yashhh/", label: "Instagram" },
  { icon: Mail, href: "mailto:yashghodele.work@gmail.com", label: "Email" },
] as const

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950">
      {/* Hybrid Network/Aurora Background */}
      <div className="absolute inset-0 z-0">
        <HeroNetwork />
      </div>

      <div className="container mx-auto px-4 relative z-10 py-24 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 md:space-y-7"
          >
            <div className="space-y-5">
              {/* Location & Availability Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>Chhatrapati Sambhajinagar, IN</span>
              </motion.div>

              <motion.h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.04] tracking-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Yash <br />
                <span className="bg-gradient-to-r from-purple-400 via-primary to-blue-500 bg-clip-text text-transparent animate-gradient">
                  Ghodele
                </span>
              </motion.h1>

              <motion.h2
                className="text-xl sm:text-2xl lg:text-3xl font-semibold text-zinc-200 tracking-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Full Stack Developer, IoT Engineer &amp; Event Head
              </motion.h2>

              {/* Current Affiliations */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex flex-wrap items-center gap-2"
              >
                {AFFILIATIONS.map((item) =>
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 backdrop-blur-sm bg-background/50 text-xs sm:text-sm text-primary hover:bg-primary/10 hover:border-primary/60 transition-colors font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 backdrop-blur-sm bg-white/[0.04] text-xs sm:text-sm text-zinc-200 hover:text-primary hover:border-primary/40 transition-colors font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                      {item.label}
                    </Link>
                  )
                )}
              </motion.div>
            </div>

            <motion.p
              className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Shipping production Next.js platforms, hardware-to-cloud IoT telemetry, and large-scale technical &amp; cultural events — from{" "}
              <Link href="/work/the-creative-unit" className="text-zinc-200 hover:text-primary underline-offset-4 hover:underline transition-colors">
                The Creative Unit
              </Link>{" "}
              and{" "}
              <Link href="/work/mixtape-club" className="text-zinc-200 hover:text-primary underline-offset-4 hover:underline transition-colors">
                Mixtape Club
              </Link>{" "}
              to{" "}
              <Link href="/events/innohack-2" className="text-zinc-200 hover:text-primary underline-offset-4 hover:underline transition-colors">
                InnoHack 2.0
              </Link>
              .
            </motion.p>

            {/* Primary CTAs (rendered in initial SSR HTML for instant interaction & crawlability) */}
            <motion.div
              className="flex flex-col sm:flex-row flex-wrap gap-3.5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
            >
              <Button
                size="lg"
                className="group relative overflow-hidden bg-white text-black hover:bg-gray-200 transition-all duration-300 border-0 rounded-xl"
                asChild
              >
                <Link href="/work">
                  <span className="relative z-10 flex items-center font-semibold">
                    View Projects
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary/30 backdrop-blur-sm bg-background/50 hover:bg-primary/10 hover:border-primary hover:scale-[1.02] transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-primary/20 rounded-xl"
                asChild
              >
                <Link href="/events">
                  <Users className="mr-2 h-4 w-4" />
                  Events &amp; Hackathons
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/15 backdrop-blur-sm bg-background/50 hover:bg-white/5 hover:border-white/30 hover:scale-[1.02] transition-all duration-300 rounded-xl"
                onClick={() => scrollToSection("contact")}
              >
                Contact Me
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-3 pt-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.45, ease: "easeOut" }}
            >
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <Button
                  key={label}
                  variant="outline"
                  size="icon"
                  className="rounded-full border border-white/15 hover:bg-primary/10 hover:border-primary hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
                  asChild
                >
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4 hover:text-primary transition-colors" />
                  </a>
                </Button>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.25,
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            className="lg:col-span-5 relative w-auto max-w-full mx-auto inline-block"
          >
            <motion.div
              className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-3xl overflow-hidden shadow-2xl border border-white/10 group inline-block"
              whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(var(--primary-rgb), 0.3)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-zinc-950 rounded-3xl overflow-hidden -z-10">
                <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-purple-900/30 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: "8s" }} />
                <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: "10s", animationDelay: "1s" }} />
                <div className="absolute top-[40%] left-[50%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: "12s", animationDelay: "2s" }} />
              </div>

              <Image
                src="/images/hero/yash-ghodele.jpg"
                alt="Yash Ghodele — Full Stack Developer, IoT Engineer, and Event Head from Chhatrapati Sambhajinagar"
                width={572}
                height={1024}
                className="block object-cover group-hover:scale-105 transition-transform duration-500 relative z-10"
                style={{
                  height: "min(600px, 78vh)",
                  width: "auto",
                }}
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none z-10" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block z-20"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <motion.button
          onClick={() => scrollToSection("about")}
          className="p-2 rounded-full hover:bg-primary/10 transition-all duration-300 relative group"
          aria-label="Scroll to overview section"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowRight className="h-6 w-6 transform rotate-90 text-primary relative z-10" />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.button>
      </motion.div>
    </section>
  )
}
