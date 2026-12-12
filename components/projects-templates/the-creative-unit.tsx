'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
    ArrowLeft, ExternalLink, Github, Globe, Layers, ShieldCheck,
    CheckCircle2, Palette, Code2, Copy, Check, Type, Workflow, Sparkles, Play
} from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Footer from "@/components/footer"

type ShowcaseTabId = 'live' | 'home' | 'work' | 'services' | 'divisions' | 'about'

const SHOWCASE_SLIDES: {
    id: ShowcaseTabId
    label: string
    path: string
    badge: string
    src?: string
    alt?: string
}[] = [
    {
        id: 'live',
        label: 'Live Preview',
        path: 'thecreativeunit.in',
        badge: 'CLOUDFLARE WORKERS · LIVE',
        src: '/images/projects/the-creative-unit/01-home.png',
        alt: 'The Creative Unit live website home hero',
    },
    {
        id: 'home',
        label: 'Home',
        path: 'thecreativeunit.in',
        badge: '01 · BRAND EXPERIENCES',
        src: '/images/projects/the-creative-unit/01-home.png',
        alt: 'The Creative Unit home page featuring dark editorial typography and 5-colour stack spectrum bar',
    },
    {
        id: 'work',
        label: 'Work & Cases',
        path: 'thecreativeunit.in/work',
        badge: '02 · 6 CASE STUDIES · 19 BRANDS',
        src: '/images/projects/the-creative-unit/02-work.png',
        alt: 'The Creative Unit filterable case study and client retainer showcase',
    },
    {
        id: 'services',
        label: 'Services',
        path: 'thecreativeunit.in/services',
        badge: '03 · 8 CORE CAPABILITIES',
        src: '/images/projects/the-creative-unit/03-services.png',
        alt: 'The Creative Unit 8 core agency capabilities directory',
    },
    {
        id: 'divisions',
        label: 'Divisions',
        path: 'thecreativeunit.in/divisions',
        badge: '04 · 4 CREATIVE DIVISIONS',
        src: '/images/projects/the-creative-unit/04-divisions.png',
        alt: 'The Creative Unit divisions including Inside TCU, Unfiltered TCU, and TCU AI Productions',
    },
    {
        id: 'about',
        label: 'About',
        path: 'thecreativeunit.in/about',
        badge: '05 · CHH. SAMBHAJINAGAR STUDIO',
        src: '/images/projects/the-creative-unit/05-about.png',
        alt: 'The Creative Unit about page highlighting studio philosophy and leadership',
    },
]

type Swatch = {
    name: string
    token: string
    hex: string
    role: string
}

const PALETTE_GROUPS: { group: string; items: Swatch[] }[] = [
    {
        group: "Dark Obsidian & Navy Surfaces",
        items: [
            { name: "Obsidian Canvas", token: "--color-bg", hex: "#070709", role: "Primary page canvas & hero backdrop" },
            { name: "Editorial Surface", token: "--color-surface", hex: "#0E1016", role: "Cards, sections & footer deck" },
            { name: "Elevated Surface", token: "--color-surface-elevated", hex: "#141720", role: "Interactive cards & raised modules" },
            { name: "TCU Deep Navy", token: "--color-navy", hex: "#002157", role: "Collaborator band & secondary contrast" },
        ],
    },
    {
        group: "Editorial Ink Hierarchy",
        items: [
            { name: "Warm Off-White", token: "--color-ink", hex: "#F5F5F0", role: "Primary display & body ink" },
            { name: "Muted Slate", token: "--color-ink-muted", hex: "#B0B6C6", role: "Secondary summaries & captions" },
            { name: "Mist Blue-Grey", token: "--color-mist", hex: "#B8C2D9", role: "Eyebrow labels & subtle metadata" },
        ],
    },
    {
        group: "5-Colour TCU Logo Stack",
        items: [
            { name: "Stack Orange", token: "--color-stack-orange", hex: "#F06522", role: "Primary CTAs, eyebrows & step 05" },
            { name: "Stack Red", token: "--color-stack-red", hex: "#FF0000", role: "Spectrum edge & performance cues" },
            { name: "Stack Teal", token: "--color-stack-teal", hex: "#7DCDCB", role: "Capabilities, AI studio & accents" },
            { name: "Stack Yellow", token: "--color-stack-yellow", hex: "#EAD51B", role: "Editorial serif italic & focus ring" },
            { name: "Stack Magenta", token: "--color-stack-magenta", hex: "#C600EE", role: "Divisions, sectors & spectrum bar" },
        ],
    },
]

const TYPOGRAPHY = [
    {
        role: "Display Headlines",
        family: "Anton",
        variable: "--font-anton",
        sample: "WE DON'T JUST CREATE CONTENT.",
        sampleClass: "font-black uppercase tracking-tight text-2xl sm:text-3xl text-[#F5F5F0]",
    },
    {
        role: "Editorial Accent",
        family: "Instrument Serif",
        variable: "--font-instrument-serif",
        sample: "We create brand experiences.",
        sampleClass: "font-serif italic text-2xl sm:text-3xl text-[#EAD51B]",
    },
    {
        role: "Body & UI System",
        family: "Manrope",
        variable: "--font-manrope",
        sample: "Creative, brand management, digital marketing, and production studio across Chhatrapati Sambhajinagar, Pune, Mumbai, and Nashik.",
        sampleClass: "text-sm text-[#B0B6C6] leading-relaxed",
    },
]

const DIVISIONS = [
    {
        num: "01",
        name: "The Creative Unit",
        handle: "@thecreativeunit.in",
        color: "#F06522",
        desc: "Core agency showcase for monthly brand retainers, commercial reels, and campaign visual systems.",
    },
    {
        num: "02",
        name: "Inside TCU",
        handle: "@inside.tcu",
        color: "#EAD51B",
        desc: "Behind-the-scenes window into shoot days, editing desks, and studio crew culture.",
    },
    {
        num: "03",
        name: "Unfiltered TCU",
        handle: "@unfiltered.tcu",
        color: "#C600EE",
        desc: "City culture, wedding and event vertical coverage, and local creator collaborations.",
    },
    {
        num: "04",
        name: "TCU AI Productions",
        handle: "@Thecreativeunit.In01",
        color: "#7DCDCB",
        desc: "Generative AI films and ad concepts — including the 45-second Marathi historical film on Chhatrapati Sambhajinagar.",
    },
]

const MODULES = [
    {
        title: "OpenNext on Cloudflare Workers",
        desc: "Built with @opennextjs/cloudflare and wrangler.jsonc (nodejs_compat) serving static pre-rendered routes and Server Actions at the Cloudflare edge on thecreativeunit.in."
    },
    {
        title: "Fail-Safe n8n + WhatsApp Pipeline",
        desc: "Enquiry and collaborator Server Actions validate via Zod, trap honeypots, enforce per-IP rate limits (5 req / 10 min), post to n8n webhooks with x-webhook-secret, and always return a prefilled WhatsApp URL."
    },
    {
        title: "Typed Content Architecture",
        desc: "Strongly typed TypeScript data modules under content/ driving 8 core services, 6 full case studies, 19 client retainer brands across sectors, 4 divisions, and 8 collaborator roles."
    },
    {
        title: "Centralized Analytics Dispatcher",
        desc: "Unified lib/tracking.ts wrapper emitting GA4 events (generate_lead, collaborator_signup, whatsapp_click, phone_click, view_case) paired with Meta Pixel Lead & CompleteRegistration tracking."
    },
    {
        title: "Dynamic Section OG & JSON-LD",
        desc: "Programmatic opengraph-image.tsx PNG generators for every primary route alongside dynamic sitemap.ts, robots.ts, and structured LocalBusiness JSON-LD metadata."
    },
    {
        title: "Kinetic Spectrum & Reduced Motion",
        desc: "Global MotionProvider (reducedMotion='user'), first-visit spectrum loader, scroll-progress spectrum bar, CSS dual client marquees, and WCAG focus-visible outlines."
    },
]

export default function TheCreativeUnit() {
    const [activeTab, setActiveTab] = useState<ShowcaseTabId>('live')
    const [iframeLoaded, setIframeLoaded] = useState(false)
    const [isAutoPlay, setIsAutoPlay] = useState(false)
    const [copiedHex, setCopiedHex] = useState<string | null>(null)

    const currentSlide = SHOWCASE_SLIDES.find((s) => s.id === activeTab) ?? SHOWCASE_SLIDES[0]

    useEffect(() => {
        if (!isAutoPlay) return
        const slideTabs = SHOWCASE_SLIDES.filter((s) => s.id !== 'live')
        const timer = setInterval(() => {
            setActiveTab((prev) => {
                const idx = slideTabs.findIndex((s) => s.id === prev)
                return slideTabs[(idx + 1) % slideTabs.length].id
            })
        }, 5000)
        return () => clearInterval(timer)
    }, [activeTab, isAutoPlay])

    const copyHex = (hex: string) => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(hex)
            setCopiedHex(hex)
            setTimeout(() => setCopiedHex((prev) => (prev === hex ? null : prev)), 1500)
        }
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white selection:bg-[#EAD51B]/30 font-sans antialiased">

            {/* 1. Hero Section */}
            <section className="relative w-full flex flex-col justify-center items-center px-6 overflow-hidden pt-28 pb-20 border-b border-orange-500/15">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-900/20 via-zinc-950 to-zinc-950 opacity-90 pointer-events-none" />
                <div className="absolute top-[-25%] right-[-10%] w-[900px] h-[900px] rounded-full blur-[180px] bg-[#F06522]/10 pointer-events-none" />
                <div className="absolute bottom-[-15%] left-[-10%] w-[700px] h-[700px] rounded-full blur-[160px] bg-[#C600EE]/10 pointer-events-none" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-25 pointer-events-none" />

                <div className="relative z-10 text-center max-w-5xl space-y-8 animate-in fade-in zoom-in-95 duration-1000">
                    <div>
                        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                            <Badge variant="outline" className="border-orange-500/30 text-orange-300 px-4 py-1.5 text-xs font-mono uppercase tracking-widest bg-orange-500/10 backdrop-blur-md inline-flex items-center gap-2">
                                <Globe className="w-3.5 h-3.5 text-[#F06522]" />
                                Creative Agency &amp; Production Platform
                            </Badge>
                            <Badge variant="outline" className="border-cyan-500/30 text-cyan-300 px-4 py-1.5 text-xs font-mono uppercase tracking-widest bg-cyan-500/10 backdrop-blur-md inline-flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-[#7DCDCB]" />
                                Next.js 16 + Cloudflare Workers
                            </Badge>
                        </div>

                        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#F5F5F0] via-[#EAD51B] to-[#F06522] drop-shadow-2xl">
                            The Creative Unit
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base font-mono text-[#7DCDCB] tracking-widest uppercase font-semibold mt-4">
                            Creative | Brand Management | Digital Marketing | Production
                        </p>
                    </div>

                    <p className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed font-light">
                        Engineered the official production website for <span className="text-[#EAD51B] font-medium">The Creative Unit (TCU)</span> — a creative, brand management, digital marketing, and production studio operating across Chhatrapati Sambhajinagar, Pune, Mumbai, and Nashik. Built with <span className="text-[#F06522] font-medium">Next.js 16</span>, <span className="text-[#7DCDCB] font-medium">Tailwind CSS v4</span>, fail-safe <span className="text-white font-medium">n8n + WhatsApp</span> lead pipelines, and deployed at the edge via <span className="text-white font-medium">OpenNext Cloudflare Workers</span>.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 pt-4">
                        <Button asChild size="lg" className="bg-[#F06522] hover:bg-[#EAD51B] text-black font-bold rounded-full h-12 px-7 shadow-xl shadow-orange-950/30 transition-colors">
                            <a href="https://thecreativeunit.in/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                <ExternalLink className="w-4 h-4" /> Visit Live Website
                            </a>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="border-white/15 hover:bg-white/5 text-white font-semibold rounded-full h-12 px-7 backdrop-blur-md">
                            <a href="https://github.com/thecreativeunitinfo-cmd/TCU" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                <Github className="w-4 h-4" /> GitHub Repository
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Showcase Interactive Frame */}
                <div className="max-w-6xl w-full px-2 sm:px-6 mt-16 relative z-20">
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                        {SHOWCASE_SLIDES.map((tab) => {
                            const active = activeTab === tab.id
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => {
                                        if (tab.id === 'live') setIsAutoPlay(false)
                                        setActiveTab(tab.id)
                                    }}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                                        active
                                            ? 'bg-[#F06522]/20 border-[#F06522]/60 text-[#EAD51B] shadow-lg shadow-orange-950/40'
                                            : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                                    }`}
                                >
                                    {tab.id === 'live' && <Play className="w-3 h-3" />}
                                    {tab.label}
                                </button>
                            )
                        })}
                        <button
                            type="button"
                            onClick={() => {
                                setIsAutoPlay((prev) => {
                                    const next = !prev
                                    if (next && activeTab === 'live') setActiveTab('home')
                                    return next
                                })
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/20 transition-all"
                            aria-label={isAutoPlay ? 'Pause 5s slideshow' : 'Start 5s route slideshow'}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full ${isAutoPlay ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-500'}`} />
                            {isAutoPlay ? '5s Auto' : 'Slideshow'}
                        </button>
                    </div>

                    <div className="rounded-3xl overflow-hidden border border-white/15 bg-zinc-900/90 shadow-2xl p-3 backdrop-blur-2xl">
                        {/* 5-color TCU spectrum bar */}
                        <div className="grid h-1 w-full grid-cols-5 rounded-t-2xl overflow-hidden">
                            <div className="bg-[#F06522]" />
                            <div className="bg-[#FF0000]" />
                            <div className="bg-[#7DCDCB]" />
                            <div className="bg-[#EAD51B]" />
                            <div className="bg-[#C600EE]" />
                        </div>

                        <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-950/90 border-b border-white/5 font-mono text-xs text-zinc-400">
                            <div className="flex items-center gap-2.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                <a
                                    href={`https://${currentSlide.path}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ml-2 text-zinc-200 hover:text-[#EAD51B] font-semibold tracking-wide truncate transition-colors"
                                >
                                    {currentSlide.path}
                                </a>
                            </div>
                            <div className="hidden sm:flex items-center gap-2.5">
                                <span className="w-2 h-2 rounded-full bg-[#F06522] animate-pulse" />
                                <span className="text-[#EAD51B] font-semibold tracking-wider uppercase">
                                    {activeTab === 'live'
                                        ? (iframeLoaded ? 'LIVE INTERACTIVE PREVIEW' : 'LOADING LIVE SITE...')
                                        : currentSlide.badge}
                                </span>
                            </div>
                        </div>

                        <div className="relative aspect-[16/10] w-full rounded-b-2xl overflow-hidden bg-[#070709]">
                            {/* Live Iframe Preview (kept mounted for instant tab switching) */}
                            <div
                                className={`absolute inset-0 transition-opacity duration-500 ${
                                    activeTab === 'live' ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                                }`}
                            >
                                <Image
                                    src="/images/projects/the-creative-unit/01-home.png"
                                    alt="The Creative Unit live website fallback preview"
                                    fill
                                    className="object-cover object-top"
                                    priority
                                />
                                <iframe
                                    src="https://thecreativeunit.in/"
                                    title="The Creative Unit Live Website"
                                    onLoad={() => setIframeLoaded(true)}
                                    className={`relative z-10 h-full w-full border-0 transition-opacity duration-500 ${
                                        iframeLoaded ? 'opacity-100' : 'opacity-0'
                                    }`}
                                    loading="eager"
                                />
                            </div>

                            {/* Captured Route Snapshots */}
                            {SHOWCASE_SLIDES.filter((s) => s.id !== 'live' && s.src).map((slide) => (
                                <a
                                    key={slide.id}
                                    href={`https://${slide.path}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Open ${slide.path}`}
                                    className={`group/preview absolute inset-0 transition-opacity duration-500 ${
                                        activeTab === slide.id ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                                    }`}
                                >
                                    <Image
                                        src={slide.src!}
                                        alt={slide.alt!}
                                        fill
                                        className="object-cover object-top"
                                    />
                                    <div className="pointer-events-none absolute bottom-4 right-4 z-20 opacity-0 group-hover/preview:opacity-100 transition-opacity">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/90 border border-[#F06522]/50 text-[#EAD51B] text-xs font-mono uppercase tracking-wider shadow-lg backdrop-blur-md">
                                            Open {slide.path} <ExternalLink className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Key Architecture Metrics */}
            <section className="max-w-7xl px-6 py-20 mx-auto border-b border-white/10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: "Framework", val: "Next.js 16", desc: "App Router, React 19, TypeScript & static SSG routes", icon: Code2, color: "text-[#F06522]" },
                        { label: "Edge Runtime", val: "CF Workers", desc: "OpenNext Cloudflare deployment via wrangler.jsonc", icon: Layers, color: "text-[#7DCDCB]" },
                        { label: "Lead Capture", val: "n8n + WA", desc: "Server Actions, Zod, rate limits & WhatsApp fail-safe", icon: Workflow, color: "text-[#EAD51B]" },
                        { label: "Coverage", val: "8 × 6 × 4", desc: "8 services, 6 full cases (19 brands) & 4 creative divisions", icon: ShieldCheck, color: "text-[#C600EE]" },
                    ].map((stat, i) => {
                        const Icon = stat.icon
                        return (
                            <div key={i} className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] hover:border-[#F06522]/40 transition-all backdrop-blur-sm group">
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

            {/* 3. Brand Kit, Spectrum Tokens & Divisions */}
            <section className="max-w-7xl px-6 py-20 mx-auto space-y-12 border-b border-white/10">
                <div className="space-y-3 max-w-3xl">
                    <Badge variant="outline" className="border-orange-500/30 text-orange-300 font-mono text-xs uppercase tracking-widest bg-orange-500/10">
                        Design System &amp; Brand Architecture
                    </Badge>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
                        Dark Obsidian × 5-Colour TCU Stack
                    </h2>
                    <p className="text-zinc-400 leading-relaxed">
                        Built around a flat dark editorial palette (`#070709` / `#0E1016` / `#002157`), rounded-rectangle cards, pill controls, and the five signature TCU spectrum accents (`#F06522`, `#FF0000`, `#7DCDCB`, `#EAD51B`, `#C600EE`).
                    </p>
                </div>

                {/* Official Logo Card + Typography */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 rounded-3xl bg-[#0E1016] border border-white/15 p-8 flex flex-col justify-between gap-8 shadow-xl">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8C2D9]">
                                Official Brand Mark
                            </span>
                            <span className="font-mono text-[11px] text-[#EAD51B]">EST. 2026</span>
                        </div>

                        <div className="space-y-5">
                            <div className="relative h-14 w-48">
                                <Image
                                    src="/images/projects/the-creative-unit/tcu-logo.png"
                                    alt="The Creative Unit (TCU) official logo"
                                    fill
                                    className="object-contain object-left"
                                />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-[#F5F5F0]">
                                    &ldquo;We don&apos;t just create content. We create brand experiences.&rdquo;
                                </p>
                                <p className="text-xs text-[#B0B6C6] mt-1.5">
                                    8th Floor Tridal Apartment, Naralibag, Chhatrapati Sambhajinagar 431001
                                </p>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                            <div>
                                <p className="font-mono uppercase tracking-wider text-[#B8C2D9] mb-1">Leadership</p>
                                <p className="text-[#F5F5F0] leading-relaxed">
                                    Shubham S. Toke, Founder &amp; Head of Operations
                                </p>
                            </div>
                            <div>
                                <p className="font-mono uppercase tracking-wider text-[#B8C2D9] mb-1">Markets Served</p>
                                <p className="text-[#F5F5F0] leading-relaxed">
                                    Chh. Sambhajinagar, Pune, Mumbai &amp; Nashik
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 rounded-3xl bg-[#0E1016] border border-white/15 p-8 space-y-5 shadow-xl">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div className="flex items-center gap-2 text-[#F5F5F0]">
                                <Type className="w-4 h-4 text-[#F06522]" />
                                <span className="font-mono text-xs uppercase tracking-[0.18em] font-semibold">
                                    Typography System
                                </span>
                            </div>
                            <span className="font-mono text-[11px] text-[#B8C2D9]">Anton · Instrument Serif · Manrope</span>
                        </div>

                        <div className="space-y-4">
                            {TYPOGRAPHY.map((t) => (
                                <div key={t.family} className="space-y-1 pb-3.5 last:pb-0 border-b last:border-b-0 border-white/10">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-semibold text-[#F5F5F0]">{t.role} — {t.family}</span>
                                        <code className="text-[11px] font-mono text-[#7DCDCB] bg-[#070709] px-2 py-0.5 rounded border border-white/10">{t.variable}</code>
                                    </div>
                                    <p className={t.sampleClass}>{t.sample}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Click-to-copy Color Palette */}
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Palette className="w-4 h-4 text-[#F06522]" />
                            Color Palette &amp; Spectrum Tokens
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
                                                    <span className="font-mono text-[11px] text-[#EAD51B]">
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

                {/* 4 Creative Divisions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                    {DIVISIONS.map((div) => (
                        <div key={div.num} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-mono text-xs font-bold" style={{ color: div.color }}>
                                    DIVISION {div.num}
                                </span>
                                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: div.color }} />
                            </div>
                            <h4 className="font-bold text-white text-base">{div.name}</h4>
                            <p className="font-mono text-[11px] text-zinc-400 mb-2">{div.handle}</p>
                            <p className="text-xs text-zinc-400 leading-relaxed">{div.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Engineering Modules */}
            <section className="max-w-7xl px-6 py-20 mx-auto space-y-10">
                <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#7DCDCB]">Architecture</span>
                    <h2 className="text-3xl font-black tracking-tight text-white">Key Engineering Modules</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {MODULES.map((mod) => (
                        <div key={mod.title} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-[#F06522]/30 transition-colors">
                            <div className="flex items-center gap-2 text-[#F06522] mb-3">
                                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                                <h3 className="font-bold text-white text-base">{mod.title}</h3>
                            </div>
                            <p className="text-sm text-zinc-400 leading-relaxed">{mod.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. Navigation Footer Strip */}
            <section className="border-t border-white/5 py-12 bg-zinc-900/30">
                <div className="max-w-7xl px-6 mx-auto flex flex-wrap justify-between items-center gap-4 text-sm text-zinc-400">
                    <Link href="/work" className="flex items-center hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Work
                    </Link>
                    <div className="flex items-center gap-4">
                        <a href="https://thecreativeunit.in/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#EAD51B] hover:text-[#F06522] transition-colors">
                            Visit Live Site <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <a href="https://github.com/thecreativeunitinfo-cmd/TCU" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                            <Github className="w-4 h-4" /> Source
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
