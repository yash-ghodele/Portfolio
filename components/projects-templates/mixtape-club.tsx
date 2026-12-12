'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
    ArrowLeft, ExternalLink, Github, Music, Disc3, ShieldCheck,
    Layers, CheckCircle2, Palette, Code2, Copy, Check, Type, Mail
} from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Footer from "@/components/footer"

const SHOWCASE_SLIDES = [
    {
        id: 'home',
        label: 'Home · Press Play',
        path: 'mixtapeclub.pages.dev',
        badge: 'SIDE A · LIVE COLLECTIVE',
        src: '/images/projects/mixtape-club/01-home.png',
        alt: 'Mixtape Club hero with cassette-guitar emblem, 6 plucked strings, and Play It. Sing It. Feel It. display typography',
        objectPos: 'object-top',
    },
    {
        id: 'collective',
        label: 'Collective',
        path: 'mixtapeclub.pages.dev/collective',
        badge: 'SIDE B · LINER NOTES',
        src: '/images/projects/mixtape-club/03-collective.png',
        alt: 'Mixtape Club Collective story, team philosophy, and community jam photography',
        objectPos: 'object-top',
    },
    {
        id: 'finale',
        label: 'Diwali Jam · Full House',
        path: 'mixtapeclub.pages.dev/experiences/diwali-jamming-night-2026',
        badge: 'EVENT ARCHIVE · 92+ ATTENDEES',
        src: '/images/projects/mixtape-club/full-house-finale.webp',
        alt: 'Full-room crowd and artists gathered together at Diwali Jamming Night finale',
        objectPos: 'object-center',
    },
    {
        id: 'stage',
        label: 'Acoustic Ensemble',
        path: 'mixtapeclub.pages.dev/culture',
        badge: 'LIVE STAGE · BANSURI & TABLA',
        src: '/images/projects/mixtape-club/stage-ensemble-wide.webp',
        alt: 'Bansuri, tabla, cajon, and acoustic guitarists performing live under fairy lights',
        objectPos: 'object-center',
    },
    {
        id: 'circle',
        label: 'Open Jam Circle',
        path: 'mixtapeclub.pages.dev/culture',
        badge: 'OPEN MIC · AUDIENCE JAM',
        src: '/images/projects/mixtape-club/jam-circle-wide.webp',
        alt: 'Full audience circle singing together around acoustic performers at Diwali Jam Night',
        objectPos: 'object-center',
    },
    {
        id: 'rehearsal',
        label: 'Rooftop Rehearsal',
        path: 'mixtapeclub.pages.dev/culture',
        badge: 'BTS · SOUNDCHECK',
        src: '/images/projects/mixtape-club/rooftop-rehearsal-circle.webp',
        alt: 'Musicians seated in a rooftop circle rehearsing with tabla, cajon, and acoustic guitars',
        objectPos: 'object-center',
    },
] as const

type Swatch = {
    name: string
    token: string
    hex: string
    role: string
}

const PALETTE_GROUPS: { group: string; items: Swatch[] }[] = [
    {
        group: "Dark Surfaces",
        items: [
            { name: "Almost Slate", token: "--bg-slate", hex: "#15191A", role: "Primary page canvas & ink" },
            { name: "Deck Elevated", token: "--bg-deck", hex: "#1C2124", role: "Alternating sections & sticky nav" },
            { name: "Card Surface", token: "--bg-card", hex: "#272D30", role: "Cards, drawers & form inputs" },
            { name: "Border Slate", token: "--border-slate", hex: "#343B3F", role: "Hairline rules & liner dividers" },
        ],
    },
    {
        group: "Editorial Cream & Ink",
        items: [
            { name: "Warm Cream", token: "--text-cream", hex: "#FFF7EE", role: "Headlines & logo outer keyline" },
            { name: "Paper Cream", token: "--text-paper", hex: "#F9E8D6", role: "Warm editorial highlight surfaces" },
            { name: "Body Warm", token: "--text-body-light", hex: "#D9D3CA", role: "Long-form readable body copy" },
            { name: "Muted Slate", token: "--text-muted", hex: "#A3A9AD", role: "Mono metadata, dates & captions" },
        ],
    },
    {
        group: "Cassette & Signal Accents",
        items: [
            { name: "Cassette Yellow", token: "--accent-yellow", hex: "#F6C83B", role: "Primary CTAs, ring & selection" },
            { name: "Rec Orange", token: "--accent-rec", hex: "#F15B36", role: "Live REC status & marquee signals" },
            { name: "Tape Lavender", token: "--accent-lavender", hex: "#9C99C4", role: "Cassette window & rewind tags" },
            { name: "Tape Indigo", token: "--accent-indigo", hex: "#635E94", role: "Deep gradient tape shadow wave" },
        ],
    },
]

const TYPOGRAPHY = [
    {
        role: "Hero & Display",
        family: "Big Shoulders",
        variable: "--font-display",
        sample: "PLAY IT. SING IT. FEEL IT.",
        sampleClass: "font-black uppercase tracking-tight text-2xl sm:text-3xl text-[#FFF7EE]",
    },
    {
        role: "Wordmark Stencil",
        family: "Big Shoulders Stencil",
        variable: "--font-stencil",
        sample: "MIXTAPE CLUB · SIDE A",
        sampleClass: "font-bold uppercase tracking-[0.14em] text-base text-[#F6C83B]",
    },
    {
        role: "Body Copy",
        family: "Instrument Sans",
        variable: "--font-sans",
        sample: "Open jams, acoustic nights and gigs where the audience is half the band.",
        sampleClass: "text-sm text-[#D9D3CA]",
    },
    {
        role: "Liner Notes & Specs",
        family: "DM Mono",
        variable: "--font-mono",
        sample: "EST. OCT 2026 // FIRST PRESSING: DIWALI JAM NIGHT",
        sampleClass: "font-mono text-xs uppercase tracking-[0.12em] text-[#A3A9AD]",
    },
]

const MODULES = [
    {
        title: "Public Editorial Experience",
        desc: "Multi-route Next.js 16 App Router storefront spanning Home, Experiences, Collective, Culture Masonry Archive, and Get Involved."
    },
    {
        title: "RSVP & Community Forms",
        desc: "Zod-validated Cloudflare Pages Functions & API handlers for event RSVPs, waitlist, artist pitches, partnerships, and unsubscribes."
    },
    {
        title: "Protected Admin CMS (/admin)",
        desc: "Full operations console for managing events, artists, gallery uploads (Firebase Storage), artist applications, and site announcement strip."
    },
    {
        title: "RBAC & Edge Security",
        desc: "Firebase Auth custom claims (admin, editor, scanner), Cloudflare Turnstile verification, IP rate limiting, and immutable audit_logs."
    },
    {
        title: "Resend Transactional Mail",
        desc: "Automated confirmation emails for event passes, artist submissions, and partnership inquiries paired with GA4 event tracking."
    },
    {
        title: "Seed + Live Firestore Fallback",
        desc: "Curated Diwali Jamming Night seed data renders immediately out of the box and seamlessly switches to live Cloud Firestore."
    },
]

export default function MixtapeClub() {
    const [activeSlideId, setActiveSlideId] = useState<string>('home')
    const [isAutoPlay, setIsAutoPlay] = useState(true)
    const [copiedHex, setCopiedHex] = useState<string | null>(null)

    const activeSlide = SHOWCASE_SLIDES.find((s) => s.id === activeSlideId) ?? SHOWCASE_SLIDES[0]

    useEffect(() => {
        if (!isAutoPlay) return
        const timer = setInterval(() => {
            setActiveSlideId((prev) => {
                const idx = SHOWCASE_SLIDES.findIndex((s) => s.id === prev)
                return SHOWCASE_SLIDES[(idx + 1) % SHOWCASE_SLIDES.length].id
            })
        }, 5000)
        return () => clearInterval(timer)
    }, [activeSlideId, isAutoPlay])

    const copyHex = (hex: string) => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(hex)
            setCopiedHex(hex)
            setTimeout(() => setCopiedHex((prev) => (prev === hex ? null : prev)), 1500)
        }
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white selection:bg-amber-400/30 font-sans antialiased">

            {/* 1. Hero Section */}
            <section className="relative w-full flex flex-col justify-center items-center px-6 overflow-hidden pt-28 pb-20 border-b border-amber-500/15">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-zinc-950 to-zinc-950 opacity-90 pointer-events-none" />
                <div className="absolute top-[-25%] right-[-10%] w-[900px] h-[900px] rounded-full blur-[180px] bg-amber-500/10 pointer-events-none" />
                <div className="absolute bottom-[-15%] left-[-10%] w-[700px] h-[700px] rounded-full blur-[160px] bg-orange-600/10 pointer-events-none" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-25 pointer-events-none" />

                <div className="relative z-10 text-center max-w-5xl space-y-8 animate-in fade-in zoom-in-95 duration-1000">
                    <div>
                        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                            <Badge variant="outline" className="border-amber-400/30 text-amber-300 px-4 py-1.5 text-xs font-mono uppercase tracking-widest bg-amber-500/10 backdrop-blur-md inline-flex items-center gap-2">
                                <Music className="w-3.5 h-3.5 text-amber-400" />
                                Live Music &amp; Culture Collective
                            </Badge>
                            <Badge variant="outline" className="border-orange-500/30 text-orange-300 px-4 py-1.5 text-xs font-mono uppercase tracking-widest bg-orange-500/10 backdrop-blur-md inline-flex items-center gap-2">
                                <Disc3 className="w-3.5 h-3.5 text-orange-400" />
                                Next.js 16 + Firebase RBAC
                            </Badge>
                        </div>

                        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#FFF7EE] via-[#F6C83B] to-[#F15B36] drop-shadow-2xl">
                            MIXTAPE CLUB
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base font-mono text-amber-400/90 tracking-widest uppercase font-semibold mt-4">
                            Your soundtrack. Our playground. — Underground Editorial Web Platform
                        </p>
                    </div>

                    <p className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed font-light">
                        Founded in Chhatrapati Sambhajinagar in October 2026. Engineered the complete digital ecosystem for <span className="text-amber-300 font-medium">MIXTAPE CLUB</span> — spanning public event discovery, RSVP ticketing, artist onboarding, a photography archive, and an RBAC-protected <span className="text-orange-300 font-medium">Firebase Admin CMS</span> deployed on Cloudflare Pages.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 pt-4">
                        <Button asChild size="lg" className="bg-[#F6C83B] hover:bg-[#e6b82e] text-[#15191A] font-bold rounded-2xl h-12 px-6 shadow-xl shadow-amber-950/30">
                            <a href="https://mixtapeclub.pages.dev/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                <ExternalLink className="w-4 h-4" /> Live Website
                            </a>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="border-white/10 hover:bg-white/5 text-white font-semibold rounded-2xl h-12 px-6 backdrop-blur-md">
                            <a href="https://github.com/yash-ghodele/MixtapeClub" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                <Github className="w-4 h-4" /> GitHub Repository
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Showcase 5s Slideshow Frame */}
                <div className="max-w-6xl w-full px-2 sm:px-6 mt-16 relative z-20">
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                        {SHOWCASE_SLIDES.map((slide) => {
                            const active = activeSlideId === slide.id
                            return (
                                <button
                                    key={slide.id}
                                    type="button"
                                    onClick={() => setActiveSlideId(slide.id)}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                                        active
                                            ? 'bg-amber-400/20 border-amber-400/50 text-amber-200 shadow-lg shadow-amber-950/40'
                                            : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                                    }`}
                                >
                                    {slide.label}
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

                    <div className="rounded-3xl overflow-hidden border border-amber-400/25 bg-zinc-900/90 shadow-2xl shadow-amber-950/40 p-3 backdrop-blur-2xl">
                        <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-950/90 rounded-t-2xl border-b border-white/5 font-mono text-xs text-zinc-400">
                            <div className="flex items-center gap-2.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                <a
                                    href="https://mixtapeclub.pages.dev/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ml-2 text-zinc-200 hover:text-amber-300 font-semibold tracking-wide truncate transition-colors"
                                >
                                    {activeSlide.path}
                                </a>
                            </div>
                            <div className="hidden sm:flex items-center gap-2.5">
                                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                                <span className="text-amber-300 font-semibold tracking-wider uppercase">{activeSlide.badge}</span>
                            </div>
                        </div>

                        <a
                            href="https://mixtapeclub.pages.dev/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open Mixtape Club live website"
                            className="group/preview block relative aspect-[16/10] w-full rounded-b-2xl overflow-hidden bg-[#15191A]"
                        >
                            {SHOWCASE_SLIDES.map((slide) => (
                                <Image
                                    key={slide.id}
                                    src={slide.src}
                                    alt={slide.alt}
                                    fill
                                    className={`object-cover ${slide.objectPos} transition-opacity duration-500 ${
                                        slide.id === activeSlideId ? 'opacity-100' : 'opacity-0'
                                    }`}
                                    priority={slide.id === 'home'}
                                />
                            ))}
                            <div className="pointer-events-none absolute bottom-4 right-4 z-20 opacity-0 group-hover/preview:opacity-100 transition-opacity">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/90 border border-amber-400/40 text-amber-200 text-xs font-mono uppercase tracking-wider shadow-lg backdrop-blur-md">
                                    Visit mixtapeclub.pages.dev <ExternalLink className="w-3.5 h-3.5" />
                                </span>
                            </div>
                        </a>
                    </div>
                </div>
            </section>

            {/* 2. Key Architecture Metrics */}
            <section className="max-w-7xl px-6 py-20 mx-auto border-b border-amber-500/15">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { label: "Frontend", val: "Next.js 16", desc: "React 19, Tailwind CSS v4 & Framer Motion", icon: Code2, color: "text-amber-400" },
                        { label: "Backend & CMS", val: "Firebase", desc: "RBAC custom claims (admin / editor / scanner)", icon: Layers, color: "text-orange-400" },
                        { label: "Security", val: "Turnstile", desc: "Zod schemas, IP rate limits & audit_logs", icon: ShieldCheck, color: "text-emerald-400" },
                        { label: "Email & Edge", val: "Resend + CF", desc: "Pages Functions + transactional pass emails", icon: Mail, color: "text-violet-400" },
                    ].map((stat, i) => {
                        const Icon = stat.icon
                        return (
                            <div key={i} className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] hover:border-amber-400/30 transition-all backdrop-blur-sm group">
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

            {/* 3. Brand Kit & Compact Color Palette */}
            <section className="max-w-7xl px-6 py-20 mx-auto space-y-12 border-b border-amber-500/15">
                <div className="space-y-3 max-w-3xl">
                    <Badge variant="outline" className="border-amber-400/30 text-amber-300 font-mono text-xs uppercase tracking-widest bg-amber-500/10">
                        Brand Kit &amp; Design Tokens
                    </Badge>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
                        Underground Editorial × Cassette Nostalgia
                    </h2>
                    <p className="text-zinc-400 leading-relaxed">
                        Blends condensed gig-poster typography with dark slate surfaces (`70%` dark, `20%` candid live photography, `10%` high-voltage cassette yellow &amp; orange signals).
                    </p>
                </div>

                {/* Brand Mark + Typography */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 rounded-3xl bg-[#15191A] border border-[#343B3F] p-8 flex flex-col justify-between gap-8 shadow-xl">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A9AD]">
                                Official Cassette Emblem
                            </span>
                            <span className="font-mono text-[11px] text-[#F6C83B]">EST. OCT 2026</span>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="relative w-28 h-20 flex-shrink-0">
                                <Image
                                    src="/images/projects/mixtape-club/logo-transparent.png"
                                    alt="Mixtape Club cassette tape and acoustic guitar emblem"
                                    fill
                                    className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                                />
                            </div>
                            <div className="min-w-0">
                                <p className="text-lg font-black tracking-wider uppercase text-[#FFF7EE]">
                                    MIXTAPE CLUB
                                </p>
                                <p className="text-xs text-[#F6C83B] font-mono uppercase tracking-wider mt-1">
                                    Play it. Sing it. Feel it.
                                </p>
                                <p className="text-xs text-[#A3A9AD] mt-1">
                                    Your soundtrack. Our playground.
                                </p>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-[#343B3F] grid grid-cols-2 gap-4 text-xs">
                            <div>
                                <p className="font-mono uppercase tracking-wider text-[#A3A9AD] mb-1">Emblem Anatomy</p>
                                <p className="text-[#D9D3CA] leading-relaxed">
                                    Cassette tape merged with acoustic soundhole &amp; 6 plucked strings.
                                </p>
                            </div>
                            <div>
                                <p className="font-mono uppercase tracking-wider text-[#A3A9AD] mb-1">First Pressing</p>
                                <p className="text-[#D9D3CA] leading-relaxed">
                                    Diwali Jamming Night — live open jam in Chh. Sambhajinagar.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 rounded-3xl bg-[#1C2124] border border-[#343B3F] p-8 space-y-5 shadow-xl">
                        <div className="flex items-center justify-between border-b border-[#343B3F] pb-4">
                            <div className="flex items-center gap-2 text-[#FFF7EE]">
                                <Type className="w-4 h-4 text-[#F6C83B]" />
                                <span className="font-mono text-xs uppercase tracking-[0.18em] font-semibold">
                                    Typography System
                                </span>
                            </div>
                            <span className="font-mono text-[11px] text-[#A3A9AD]">Big Shoulders · Instrument Sans · DM Mono</span>
                        </div>

                        <div className="space-y-4">
                            {TYPOGRAPHY.map((t) => (
                                <div key={t.family} className="space-y-1 pb-3.5 last:pb-0 border-b last:border-b-0 border-[#343B3F]/70">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-semibold text-[#FFF7EE]">{t.role} — {t.family}</span>
                                        <code className="text-[11px] font-mono text-[#F6C83B] bg-[#15191A] px-2 py-0.5 rounded border border-[#343B3F]">{t.variable}</code>
                                    </div>
                                    <p className={t.sampleClass}>{t.sample}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Compact Color Palette */}
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Palette className="w-4 h-4 text-amber-400" />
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
                                                    <span className="font-mono text-[11px] text-amber-300">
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
            </section>

            {/* 4. Engineering Modules */}
            <section className="max-w-7xl px-6 py-20 mx-auto space-y-10">
                <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400">Architecture</span>
                    <h2 className="text-3xl font-black tracking-tight text-white">Key Engineering Modules</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {MODULES.map((mod) => (
                        <div key={mod.title} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-amber-400/30 transition-colors">
                            <div className="flex items-center gap-2 text-amber-400 mb-3">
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
                        <a href="https://mixtapeclub.pages.dev/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors">
                            Visit Live Site <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <a href="https://github.com/yash-ghodele/MixtapeClub" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                            <Github className="w-4 h-4" /> Source
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
