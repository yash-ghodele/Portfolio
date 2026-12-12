'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
    ArrowLeft, ExternalLink, Github, Globe, Layers, Sparkles,
    Accessibility, CheckCircle2, Palette, Code2, Play, Camera, Orbit,
    Copy, Check, Type, ShieldAlert, Award
} from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Footer from "@/components/footer"

type Swatch = {
    name: string
    token: string
    hex: string
    specHex?: string
    role: string
    darkText?: boolean
}

const PALETTE_GROUPS: { group: string; items: Swatch[] }[] = [
    {
        group: "Surfaces & Canvas",
        items: [
            { name: "Warm Ivory", token: "--bg-ivory", hex: "#F6F1E7", specHex: "#F5F3EE", role: "Primary page canvas & selection ink", darkText: true },
            { name: "Paper White", token: "--surface-white", hex: "#FCF9F2", specHex: "#FFFFFF", role: "Cards, dossier & elevated popovers", darkText: true },
            { name: "Quiet Stone", token: "--surface-quiet", hex: "#EFE7D8", role: "Secondary surfaces & subtle pills", darkText: true },
            { name: "Border Stone", token: "--border-stone", hex: "#DDD2C1", specHex: "#D8D2C7", role: "Editorial hairlines & card rules", darkText: true },
        ],
    },
    {
        group: "Ink & Typography",
        items: [
            { name: "Deep Navy", token: "--ink-navy", hex: "#172B38", specHex: "#142B3A", role: "Display headings, primary CTA & PW mark" },
            { name: "Ink Charcoal", token: "--ink-charcoal", hex: "#2B2723", specHex: "#252A2D", role: "Long-form prose & readable body copy" },
            { name: "Muted Ink", token: "--ink-muted", hex: "#5E564C", role: "Captions, timestamps & quiet labels" },
        ],
    },
    {
        group: "Accents & Semantic",
        items: [
            { name: "Muted Teal", token: "--accent-teal", hex: "#5C8580", role: "Orbital reticles, ambient glow & focus" },
            { name: "Accessible Teal", token: "--accent-teal-accessible", hex: "#365B57", role: "WCAG AA small mono labels & eyebrows" },
            { name: "Warm Ochre", token: "--accent-warm", hex: "#B88454", role: "Interactive spotlight wash & warmth" },
            { name: "Alert Crimson", token: "--destructive", hex: "#9E2A2B", role: "Destructive & error feedback" },
        ],
    },
]

const TYPOGRAPHY = [
    {
        role: "Display Headings",
        family: "Playfair Display",
        variable: "--font-serif",
        usage: "Hero headlines, section titles, and the PW monogram mark.",
        sample: "Exploring pharmaceutical science. Building a future in research and innovation.",
        sampleClass: "font-serif text-xl sm:text-2xl text-[#172B38] leading-snug",
    },
    {
        role: "Body & Interface",
        family: "Inter",
        variable: "--font-sans",
        usage: "65ch editorial measure (.prose-measure), navigation, and cards.",
        sample: "Connecting B.Pharm coursework with industry quality assurance exposure, scientific review writing, and sustainability initiatives.",
        sampleClass: "font-sans text-sm text-[#2B2723] leading-relaxed",
    },
    {
        role: "Technical Metadata",
        family: "IBM Plex Mono",
        variable: "--font-mono",
        usage: "Eyebrow markers, dates, status tags, and institutional codes.",
        sample: "PHARMACEUTICAL SCIENCES · RESEARCH · INNOVATION · 2023–2027",
        sampleClass: "font-mono text-xs uppercase tracking-[0.16em] text-[#365B57]",
    },
]

const BRAND_PILLARS = [
    {
        num: "01",
        title: "Pharmaceutical Sciences",
        desc: "Academic B.Pharm foundation paired with Quality Management System (QMS) and QA documentation exposure."
    },
    {
        num: "02",
        title: "Research & Scientific Communication",
        desc: "Literature review writing and accurate peer-review representation (CRISPR-Cas9 review under Bentham Science)."
    },
    {
        num: "03",
        title: "Healthcare Innovation",
        desc: "Curiosity-led space exploring emerging pharmaceutical technologies and sustainable healthcare systems."
    },
    {
        num: "04",
        title: "Leadership & Wider Impact",
        desc: "International summits (WBGYS26), national conferences, SDG Action Lab initiatives, and UN volunteering."
    },
]

const MODULES = [
    {
        title: "Hero & Academic Dossier",
        desc: "Contour video backdrop paired with an interactive Academic Dossier card highlighting B.Pharm credentials at UDPS, MGM University."
    },
    {
        title: "Research & Industry Routes",
        desc: "Statically prerendered /research/[slug] and /experience/[slug] pages covering CRISPR-Cas9 review work and QMS/QA industry exposure."
    },
    {
        title: "Interactive Milestone Timeline",
        desc: "Category-tabbed timeline spanning summits, conferences, certifications, and SDG volunteering with accessible Radix Tabs."
    },
    {
        title: "Typed Content Architecture",
        desc: "Strongly typed TypeScript modules under src/content/ separating profile, research, experience, milestones, education, and skills."
    },
    {
        title: "Dynamic Metadata & OG Cards",
        desc: "Generated PW monogram icon, dynamic Next.js ImageResponse Open Graph card, Person JSON-LD, sitemap.xml, and robots.txt."
    },
    {
        title: "Accessible Motion & Navigation",
        desc: "MotionConfig reducedMotion='user', requestAnimationFrame scrollspy active-nav indicator, focus-trapped mobile drawer, and copy tooltips."
    },
]

type PreviewMode = 'live' | 'motion' | 'snapshot'

const PREVIEW_TABS: { id: PreviewMode; label: string; icon: typeof Play }[] = [
    { id: 'live', label: 'Live Interactive Preview', icon: Play },
    { id: 'motion', label: 'Motion Reticle (SVG)', icon: Orbit },
    { id: 'snapshot', label: 'Static Snapshot', icon: Camera },
]

function ScientificReticleShowcase() {
    return (
        <div className="relative h-full w-full overflow-hidden bg-[#F5F3EE] text-[#142B3A] flex items-center justify-center p-6 sm:p-10">
            {/* Soft ambient Warm Ivory / Teal motion wash */}
            <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#5C8580]/20 blur-3xl pointer-events-none"
            />
            <motion.div
                aria-hidden="true"
                animate={{ scale: [1.05, 0.95, 1.05], opacity: [0.35, 0.6, 0.35] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#B88454]/20 blur-3xl pointer-events-none"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl w-full">
                <div className="space-y-4 text-left">
                    <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-[#365B57]">
                        ScientificReticle · Framer Motion
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#142B3A]">
                        Concentric Orbital Precision &amp; Ambient Telemetry
                    </h3>
                    <p className="text-sm text-[#252A2D]/80 leading-relaxed">
                        Layered SVG vector geometry combining a 24s dashed outer ring, 10s radial sweep arc, 16s counter-rotating inner orbital, and a breathing center node — paired with pointer-tracked radial light washes and an MP4 contour backdrop.
                    </p>
                </div>

                {/* Live Animated SVG Reticle */}
                <div className="relative mx-auto w-56 h-56 sm:w-72 sm:h-72 rounded-2xl border border-[#D8D2C7] bg-[#F5F3EE]/90 shadow-lg p-4 flex items-center justify-center">
                    <svg viewBox="0 0 360 360" className="h-full w-full" fill="none">
                        <motion.g
                            style={{ transformOrigin: "180px 180px" }}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                            className="text-[#142B3A]/25"
                        >
                            <circle cx="180" cy="180" r="148" stroke="currentColor" strokeWidth="1.25" strokeDasharray="4 8" />
                            <circle cx="180" cy="32" r="4.5" fill="#365B57" />
                            <circle cx="328" cy="180" r="3.5" fill="#5C8580" />
                        </motion.g>

                        <motion.g
                            style={{ transformOrigin: "180px 180px" }}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="text-[#5C8580]/65"
                        >
                            <circle cx="180" cy="180" r="126" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeDasharray="78 720" />
                        </motion.g>

                        <motion.g
                            style={{ transformOrigin: "180px 180px" }}
                            animate={{ rotate: -360 }}
                            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                            className="text-[#142B3A]/25"
                        >
                            <circle cx="180" cy="180" r="102" stroke="currentColor" strokeWidth="1.15" />
                            <circle cx="180" cy="78" r="4.5" fill="#365B57" />
                            <circle cx="92" cy="231" r="3.5" fill="#5C8580" />
                        </motion.g>

                        <g className="text-[#142B3A]/20">
                            <circle cx="180" cy="180" r="60" stroke="currentColor" strokeWidth="1" strokeDasharray="2 5" />
                            <line x1="20" y1="180" x2="340" y2="180" stroke="currentColor" strokeWidth="0.75" />
                            <line x1="180" y1="20" x2="180" y2="340" stroke="currentColor" strokeWidth="0.75" />
                        </g>

                        <motion.circle
                            cx="180"
                            cy="180"
                            r="10"
                            stroke="#5C8580"
                            strokeWidth="1.25"
                            animate={{ scale: [0.8, 1.85, 0.8], opacity: [0.75, 0, 0.75] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                            style={{ transformOrigin: "180px 180px" }}
                        />
                        <motion.circle
                            cx="180"
                            cy="180"
                            r="5"
                            fill="#365B57"
                            animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            style={{ transformOrigin: "180px 180px" }}
                        />
                    </svg>
                </div>
            </div>
        </div>
    )
}

export default function PiyushWani() {
    const [previewMode, setPreviewMode] = useState<PreviewMode>('live')
    const [iframeLoaded, setIframeLoaded] = useState(false)
    const [isAutoPlay, setIsAutoPlay] = useState(true)
    const [copiedHex, setCopiedHex] = useState<string | null>(null)
    const iframeRef = useRef<HTMLIFrameElement>(null)
    const isHoveringFrameRef = useRef(false)

    const redirectToLiveSite = () => {
        window.location.href = 'https://piyush-wani.vercel.app/'
    }

    useEffect(() => {
        const handleWindowBlur = () => {
            setTimeout(() => {
                if (
                    isHoveringFrameRef.current &&
                    document.activeElement === iframeRef.current
                ) {
                    redirectToLiveSite()
                }
            }, 0)
        }
        window.addEventListener('blur', handleWindowBlur)
        return () => window.removeEventListener('blur', handleWindowBlur)
    }, [])

    useEffect(() => {
        if (!isAutoPlay) return
        const timer = setInterval(() => {
            setPreviewMode((prev) => {
                const idx = PREVIEW_TABS.findIndex((t) => t.id === prev)
                return PREVIEW_TABS[(idx + 1) % PREVIEW_TABS.length].id
            })
        }, 5000)
        return () => clearInterval(timer)
    }, [previewMode, isAutoPlay])

    const copyHex = (hex: string) => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(hex)
            setCopiedHex(hex)
            setTimeout(() => setCopiedHex((prev) => (prev === hex ? null : prev)), 1500)
        }
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white selection:bg-teal-500/30 font-sans antialiased">

            {/* 1. Hero Section */}
            <section className="relative w-full flex flex-col justify-center items-center px-6 overflow-hidden pt-28 pb-20 border-b border-teal-500/15">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-900/25 via-zinc-950 to-zinc-950 opacity-90 pointer-events-none" />
                <div className="absolute top-[-25%] right-[-10%] w-[900px] h-[900px] rounded-full blur-[180px] bg-teal-600/15 pointer-events-none" />
                <div className="absolute bottom-[-15%] left-[-10%] w-[700px] h-[700px] rounded-full blur-[160px] bg-cyan-600/10 pointer-events-none" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-25 pointer-events-none" />

                <div className="relative z-10 text-center max-w-5xl space-y-8 animate-in fade-in zoom-in-95 duration-1000">
                    <div>
                        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                            <Badge variant="outline" className="border-teal-500/30 text-teal-300 px-4 py-1.5 text-xs font-mono uppercase tracking-widest bg-teal-500/10 backdrop-blur-md inline-flex items-center gap-2">
                                <Globe className="w-3.5 h-3.5 text-teal-400" />
                                Client Portfolio · Editorial Web
                            </Badge>
                            <Badge variant="outline" className="border-white/15 text-zinc-300 px-4 py-1.5 text-xs font-mono uppercase tracking-widest bg-white/5 backdrop-blur-md inline-flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                                Next.js 16 + Tailwind CSS v4
                            </Badge>
                        </div>

                        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-teal-100 to-teal-400 drop-shadow-2xl">
                            Piyush Wani
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base font-mono text-teal-400/90 tracking-widest uppercase font-semibold mt-4">
                            The Scientific Editorial — Academic &amp; Pharmaceutical Portfolio
                        </p>
                    </div>

                    <p className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed font-light">
                        Designed and engineered a bespoke academic and professional portfolio for <span className="text-teal-300 font-medium">Piyush Wani</span> (B.Pharm, UDPS, MGM University), combining warm scientific editorial typography, contour motion backdrops, statically prerendered research and internship detail routes, and accessible Framer Motion interactions.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 pt-4">
                        <Button asChild size="lg" className="bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-2xl h-12 px-6 shadow-xl shadow-teal-950/40">
                            <a href="https://piyush-wani.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                <ExternalLink className="w-4 h-4" /> Live Website
                            </a>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="border-white/10 hover:bg-white/5 text-white font-semibold rounded-2xl h-12 px-6 backdrop-blur-md">
                            <a href="https://github.com/yash-ghodele/Piyush-Wani" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                <Github className="w-4 h-4" /> GitHub Repository
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Showcase Interactive Preview Container */}
                <div className="max-w-6xl w-full px-2 sm:px-6 mt-16 relative z-20">
                    {/* Preview Mode Switcher */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                        {PREVIEW_TABS.map((tab) => {
                            const Icon = tab.icon
                            const active = previewMode === tab.id
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setPreviewMode(tab.id)}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                                        active
                                            ? 'bg-teal-500/20 border-teal-400/50 text-teal-200 shadow-lg shadow-teal-950/40'
                                            : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                                    }`}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    {tab.label}
                                </button>
                            )
                        })}
                        <button
                            type="button"
                            onClick={() => setIsAutoPlay((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/20 transition-all"
                            aria-label={isAutoPlay ? 'Pause 5s slideshow' : 'Resume 5s slideshow'}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full ${isAutoPlay ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-500'}`} />
                            {isAutoPlay ? '5s Auto' : 'Paused'}
                        </button>
                    </div>

                    <div className="rounded-3xl overflow-hidden border border-teal-500/25 bg-zinc-900/90 shadow-2xl shadow-teal-950/50 p-3 backdrop-blur-2xl">
                        <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-950/90 rounded-t-2xl border-b border-white/5 font-mono text-xs text-zinc-400">
                            <div className="flex items-center gap-2.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                <a
                                    href="https://piyush-wani.vercel.app/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ml-2 text-zinc-200 hover:text-teal-300 font-semibold tracking-wide truncate transition-colors"
                                >
                                    piyush-wani.vercel.app
                                </a>
                            </div>
                            <div className="hidden sm:flex items-center gap-2.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-teal-400 font-semibold tracking-wider uppercase">
                                    {previewMode === 'live'
                                        ? (iframeLoaded ? 'LIVE INTERACTIVE + VIDEO' : 'LOADING LIVE PREVIEW...')
                                        : previewMode === 'motion'
                                        ? 'FRAMER MOTION RETICLE'
                                        : 'STATIC SNAPSHOT'}
                                </span>
                            </div>
                        </div>

                        <div
                            className="group/preview relative aspect-[16/10] w-full rounded-b-2xl overflow-hidden bg-zinc-950 cursor-pointer"
                            onMouseEnter={() => { isHoveringFrameRef.current = true }}
                            onMouseLeave={() => { isHoveringFrameRef.current = false }}
                            onTouchStart={() => { isHoveringFrameRef.current = true }}
                            onClick={redirectToLiveSite}
                        >
                            {/* Slide 1: Live Interactive Preview (kept mounted to prevent iframe reload flicker) */}
                            <div
                                className={`absolute inset-0 transition-opacity duration-500 ${
                                    previewMode === 'live' ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                                }`}
                            >
                                <Image
                                    src="/images/projects/piyush-wani.png"
                                    alt="Piyush Wani Scientific Editorial Portfolio Screenshot"
                                    fill
                                    className="object-cover object-top"
                                    priority
                                />
                                <iframe
                                    ref={iframeRef}
                                    src="https://piyush-wani.vercel.app/"
                                    title="Piyush Wani Live Portfolio Preview"
                                    onLoad={() => setIframeLoaded(true)}
                                    className={`relative z-10 h-full w-[calc(100%+18px)] border-0 transition-opacity duration-500 ${
                                        iframeLoaded ? 'opacity-100' : 'opacity-0'
                                    }`}
                                    loading="eager"
                                />
                            </div>

                            {/* Slide 2: Motion Reticle (SVG) */}
                            <div
                                className={`absolute inset-0 transition-opacity duration-500 ${
                                    previewMode === 'motion' ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                                }`}
                            >
                                <ScientificReticleShowcase />
                            </div>

                            {/* Slide 3: Static Snapshot */}
                            <div
                                className={`absolute inset-0 transition-opacity duration-500 ${
                                    previewMode === 'snapshot' ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                                }`}
                            >
                                <Image
                                    src="/images/projects/piyush-wani.png"
                                    alt="Piyush Wani Scientific Editorial Portfolio Screenshot"
                                    fill
                                    className="object-cover object-top"
                                    priority
                                />
                            </div>

                            {/* Non-blocking hover hint */}
                            <div className="pointer-events-none absolute bottom-4 right-4 z-20 opacity-0 group-hover/preview:opacity-100 transition-opacity">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/85 border border-teal-400/40 text-teal-200 text-xs font-mono uppercase tracking-wider shadow-lg backdrop-blur-md">
                                    Click preview to visit piyush-wani.vercel.app <ExternalLink className="w-3.5 h-3.5" />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Key Architecture Metrics */}
            <section className="max-w-7xl px-6 py-20 mx-auto border-b border-teal-500/15">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: "Framework", val: "Next.js 16", desc: "App Router with static research & experience routes", icon: Code2, color: "text-teal-400" },
                        { label: "Styling System", val: "Tailwind v4", desc: "Warm Ivory, Deep Navy & Muted Teal editorial tokens", icon: Palette, color: "text-cyan-400" },
                        { label: "Content Layer", val: "7 Modules", desc: "Typed TypeScript data modules under src/content/", icon: Layers, color: "text-emerald-400" },
                        { label: "Accessibility", val: "MotionConfig", desc: "Reduced-motion support, scrollspy & focus-trapped nav", icon: Accessibility, color: "text-amber-400" },
                    ].map((stat, i) => {
                        const Icon = stat.icon
                        return (
                            <div key={i} className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] hover:border-teal-500/30 transition-all backdrop-blur-sm group">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">{stat.label}</span>
                                    <Icon className={`w-5 h-5 ${stat.color} group-hover:scale-110 transition-transform`} />
                                </div>
                                <div className="text-2xl sm:text-3xl font-black tracking-tight mb-2 text-white">
                                    {stat.val}
                                </div>
                                <div className="text-xs font-light text-zinc-400 leading-relaxed">
                                    {stat.desc}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* 3. Complete Brand Kit & Color Palette */}
            <section className="max-w-7xl px-6 py-20 mx-auto space-y-16 border-b border-teal-500/15">
                <div className="space-y-4 max-w-3xl">
                    <Badge variant="outline" className="border-teal-500/30 text-teal-300 font-mono text-xs uppercase tracking-widest bg-teal-500/10">
                        Complete Brand Kit
                    </Badge>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
                        The Scientific Editorial Identity
                    </h2>
                    <p className="text-zinc-400 leading-relaxed">
                        Crafted to read like a contemporary scientific publication rather than a clinical hospital template — uniting typographic restraint, warm archival paper tones, and verifiable academic credentials.
                    </p>
                </div>

                {/* Identity Marks, Wordmark & Essence */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 rounded-3xl bg-[#F6F1E7] text-[#172B38] border border-[#DDD2C1] p-8 flex flex-col justify-between gap-8 shadow-xl">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#365B57]">
                                Identity Mark &amp; Wordmark
                            </span>
                            <span className="font-mono text-[11px] text-[#5E564C]">32×32 Icon · OG</span>
                        </div>

                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 rounded-xl bg-[#142B3A] text-[#F5F3EE] flex items-center justify-center font-serif text-2xl font-semibold tracking-[0.06em] shadow-md flex-shrink-0">
                                PW
                            </div>
                            <div className="min-w-0">
                                <p className="font-mono text-sm tracking-[0.22em] uppercase text-[#172B38] font-semibold">
                                    PIYUSH WANI <span className="text-[#5E564C] font-normal">· B.Pharm</span>
                                </p>
                                <p className="text-xs text-[#365B57] mt-1 font-medium">
                                    Pharmaceutical Sciences | Research | Healthcare Innovation
                                </p>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-[#DDD2C1] grid grid-cols-2 gap-4 text-xs">
                            <div>
                                <p className="font-mono uppercase tracking-wider text-[#5E564C] mb-1">Brand Essence</p>
                                <p className="text-[#2B2723] leading-relaxed">
                                    Curiosity grounded in science, supported by learning and practical exposure.
                                </p>
                            </div>
                            <div>
                                <p className="font-mono uppercase tracking-wider text-[#5E564C] mb-1">Mark Rules</p>
                                <p className="text-[#2B2723] leading-relaxed">
                                    Clean typographic wordmark &amp; PW monogram; zero medical crosses or clinical clichés.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Typography System */}
                    <div className="lg:col-span-7 rounded-3xl bg-[#FCF9F2] text-[#2B2723] border border-[#DDD2C1] p-8 space-y-6 shadow-xl">
                        <div className="flex items-center justify-between border-b border-[#DDD2C1] pb-4">
                            <div className="flex items-center gap-2 text-[#172B38]">
                                <Type className="w-4 h-4 text-[#365B57]" />
                                <span className="font-mono text-xs uppercase tracking-[0.18em] font-semibold">
                                    Typography System
                                </span>
                            </div>
                            <span className="font-mono text-[11px] text-[#5E564C]">Playfair · Inter · IBM Plex Mono</span>
                        </div>

                        <div className="space-y-5">
                            {TYPOGRAPHY.map((t) => (
                                <div key={t.family} className="space-y-1.5 pb-4 last:pb-0 border-b last:border-b-0 border-[#DDD2C1]/70">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-semibold text-[#172B38]">{t.role} — {t.family}</span>
                                        <code className="text-[11px] font-mono text-[#365B57] bg-[#EFE7D8] px-2 py-0.5 rounded">{t.variable}</code>
                                    </div>
                                    <p className={t.sampleClass}>{t.sample}</p>
                                    <p className="text-[11px] text-[#5E564C]">{t.usage}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Compact 11-Token Color Palette */}
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Palette className="w-4 h-4 text-teal-400" />
                            Color Palette
                        </h3>
                        <p className="text-xs font-mono text-zinc-500">
                            Click any swatch to copy hex
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        {PALETTE_GROUPS.map((group) => (
                            <div key={group.group} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-2.5">
                                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500 pb-1 border-b border-white/5">
                                    {group.group}
                                </p>
                                <div className="space-y-2">
                                    {group.items.map((swatch) => {
                                        const isCopied = copiedHex === swatch.hex
                                        return (
                                            <button
                                                key={swatch.token}
                                                type="button"
                                                onClick={() => copyHex(swatch.hex)}
                                                title={`${swatch.token} · ${swatch.role}`}
                                                className="group w-full flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-white/[0.04] transition-colors text-left"
                                            >
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <span
                                                        className="w-9 h-9 rounded-lg border border-white/15 flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform"
                                                        style={{ backgroundColor: swatch.hex }}
                                                    />
                                                    <div className="min-w-0">
                                                        <p className="text-xs font-semibold text-white truncate">{swatch.name}</p>
                                                        <p className="text-[11px] text-zinc-500 truncate">{swatch.role}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                                    <span className="font-mono text-[11px] text-teal-300">
                                                        {isCopied ? 'Copied' : swatch.hex}
                                                    </span>
                                                    {isCopied
                                                        ? <Check className="w-3 h-3 text-emerald-400" />
                                                        : <Copy className="w-3 h-3 text-zinc-500 group-hover:text-zinc-300" />
                                                    }
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Brand Pillars & Messaging Rules */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {BRAND_PILLARS.map((pillar) => (
                            <div key={pillar.num} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-teal-500/30 transition-colors">
                                <span className="font-mono text-xs text-teal-400">{pillar.num}</span>
                                <h4 className="font-bold text-white mt-1 mb-2">{pillar.title}</h4>
                                <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-5 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-4">
                        <div className="flex items-center gap-2 text-teal-300">
                            <ShieldAlert className="w-4 h-4" />
                            <h4 className="font-bold text-white text-sm uppercase tracking-wider font-mono">
                                Voice &amp; Accuracy Guardrails
                            </h4>
                        </div>
                        <div className="space-y-3 text-xs leading-relaxed">
                            <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                                <p className="font-mono uppercase text-emerald-300 mb-1 flex items-center gap-1.5">
                                    <Award className="w-3.5 h-3.5" /> Prefer (Verified)
                                </p>
                                <p className="text-zinc-300">
                                    &ldquo;B.Pharm student&rdquo; · &ldquo;Aspiring pharmaceutical professional&rdquo; · &ldquo;Manuscript listed as under peer review&rdquo; · &ldquo;Participated in&rdquo;
                                </p>
                            </div>
                            <div className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/20">
                                <p className="font-mono uppercase text-rose-300 mb-1">Avoid (Unverified)</p>
                                <p className="text-zinc-400">
                                    Unqualified titles (&ldquo;Doctor&rdquo;, &ldquo;Clinical expert&rdquo;, &ldquo;Published researcher&rdquo;), inflated impact claims, or generic hospital stock imagery.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Engineering Modules */}
            <section className="max-w-7xl px-6 py-20 mx-auto space-y-10">
                <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-teal-400">Architecture</span>
                    <h2 className="text-3xl font-black tracking-tight text-white">Key Engineering Modules</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {MODULES.map((mod) => (
                        <div key={mod.title} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-teal-500/30 transition-colors">
                            <div className="flex items-center gap-2 text-teal-400 mb-3">
                                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                                <h3 className="font-bold text-white text-base">{mod.title}</h3>
                            </div>
                            <p className="text-sm text-zinc-400 leading-relaxed">{mod.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Navigation Footer Strip */}
            <section className="border-t border-white/5 py-12 bg-zinc-900/30">
                <div className="max-w-7xl px-6 mx-auto flex flex-wrap justify-between items-center gap-4 text-sm text-zinc-400">
                    <Link href="/work" className="flex items-center hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Work
                    </Link>
                    <div className="flex items-center gap-4">
                        <a href="https://piyush-wani.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 transition-colors">
                            Visit Live Site <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <a href="https://github.com/yash-ghodele/Piyush-Wani" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                            <Github className="w-4 h-4" /> Source
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
