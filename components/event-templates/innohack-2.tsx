import Link from 'next/link'
import Image from 'next/image'
import {
    ArrowLeft, Calendar, MapPin, CheckCircle2, Trophy, Target, BarChart3,
    Cpu, Users2, Zap, ShieldCheck, ExternalLink, FileText, Award, Layers
} from 'lucide-react'
import { EventClientFeatures } from '@/components/event-client-features'
import Footer from '@/components/footer'

const hue = 215

const event = {
    title: "InnoHack 2.0",
    subtitle: "National-Level Hackathon — Vishwakarma Institute of Technology (VIT), Pune",
    image: "/images/events/innohack-2.jpg",
    role: "Executive Head – BotBuddies Community | Event Coordinator",
    date: "30–31 July 2025",
    location: "VIT Pune, Maharashtra",
    verified: true,
    attendees: "1,000+ Participants (800+ Day 1)",
    summary: "National-level hackathon hosted at VIT Pune by BotBuddies Community in association with NexTech Minds, S2P Robotics Pvt. Ltd., VIT Pune, and MLSC VIT Pune — uniting 250+ competing teams across six technology domains.",
    metrics: [
        "250+ participating teams",
        "1,000+ overall participants",
        "800+ innovators (Day 1 report)",
        "Top 20 paid internships",
        "₹25,000 1st place (noCodeBroCode)"
    ],
    skills: [
        "National-Scale Operations",
        "Institutional Partnerships",
        "Judging Frameworks",
        "Mentor Onboarding",
        "Team Coordination",
        "Logistics & Registration Ops"
    ],
}

const TIMELINE = [
    {
        date: "24 July 2025",
        phase: "Registration Closure",
        detail: "Final deadline for team registrations (1–4 members per team; individual participation permitted).",
    },
    {
        date: "25–27 July 2025",
        phase: "Round 1 · Online Idea Screening",
        detail: "Teams submitted project ideas, domain selections, and team profiles for screening and shortlisting.",
    },
    {
        date: "30 July 2025",
        phase: "Day 1 · On-Ground Kickoff",
        detail: "Inauguration, participant onboarding, prototype development, and technical mentor guidance at VIT Pune.",
    },
    {
        date: "31 July 2025",
        phase: "Day 2 · Finale & Awards",
        detail: "Continued MVP development, final demonstrations, judge evaluation, winner announcements, and prize distribution.",
    },
]

const PARTNERS = [
    {
        name: "BotBuddies Community",
        role: "Primary Organizing Community",
        desc: "Led event execution under the Executive Head leadership role alongside student coordinators.",
    },
    {
        name: "Vishwakarma Institute of Technology (VIT), Pune",
        role: "Host Institution & Academic Partner",
        desc: "Hosted the national-level offline round on campus in Pune.",
    },
    {
        name: "Microsoft Learn Student Club (MLSC), VIT Pune",
        role: "Collaborating Technical Community",
        desc: "Campus technical community collaborator and official Day 1 / Day 2 reporting partner.",
    },
    {
        name: "NexTech Minds",
        role: "Industry & Technology Partner",
        desc: "Industry partner backing BotBuddies' flagship robotics and applied-tech initiatives.",
    },
    {
        name: "S2P Robotics Pvt. Ltd.",
        role: "Technology Partner",
        desc: "Robotics and embedded engineering partner supporting technical tracks and mentorship.",
    },
]

const DOMAINS = [
    {
        title: "Robotics & AI",
        desc: "Intelligent automation, autonomous robotics systems, and machine learning pipelines.",
    },
    {
        title: "IoT & Embedded Systems",
        desc: "Connected hardware devices, real-time sensor networks, and embedded engineering builds.",
    },
    {
        title: "Web Development",
        desc: "Full-stack web platforms, interactive dashboards, and scalable cloud applications.",
    },
    {
        title: "Mobile Development",
        desc: "Android and cross-platform mobile applications engineered for real-world utility.",
    },
    {
        title: "Cybersecurity & Blockchain",
        desc: "Security architectures, privacy-preserving tools, and decentralized applications.",
    },
    {
        title: "Open Innovation",
        desc: "Cross-disciplinary software and hardware prototypes solving practical real-world challenges.",
    },
]

const JUDGING_CRITERIA = [
    "Innovation and creativity",
    "Technical feasibility and complexity",
    "Functionality and execution",
    "UI/UX and presentation",
    "Real-world applicability and impact",
]

const PUBLIC_DOCS = [
    {
        label: "MLSC VIT Pune — InnoHack 2.0 Day 1 Report",
        source: "LinkedIn",
        href: "https://www.linkedin.com/posts/mlscvitpune_innohack2-hackathon-innovation-activity-7357385379055915009-rDfi",
    },
    {
        label: "MLSC VIT Pune — InnoHack 2.0 Day 2 Report",
        source: "LinkedIn",
        href: "https://www.linkedin.com/posts/mlscvitpune_innohack2-hackathon-innovation-activity-7357745941245804544-KIsy",
    },
    {
        label: "VIT Pune — CSE (AI & ML) Events & Highlights",
        source: "vit.edu",
        href: "https://www.vit.edu/CSE-AI-ML/event-highlights/",
    },
    {
        label: "VIT Pune Departmental Bulletin (Sept 2025, p. 3)",
        source: "vit.edu PDF",
        href: "https://www.vit.edu/AIDSC/wp-content/uploads/2026/01/ISSUE-2.1_AIDS-Monthly-Awareness-Bulletin-Spt-2025.pdf#page=3",
    },
    {
        label: "InnoHack 2.0 Published Guidelines",
        source: "Scribd",
        href: "https://www.scribd.com/document/887984473/InnoHack-2-0-Guidelines",
    },
]

export default function InnoHack2() {
    return (
        <div>
            <div
                className="event-page min-h-screen bg-zinc-950 text-white selection:bg-sky-500/30 font-sans antialiased pt-20"
                style={{ ['--accent-hue' as string]: hue } as React.CSSProperties}
            >
                <EventClientFeatures accentHue={hue} />
                <style>{`
                    .event-page {
                        --a-blob1: hsla(${hue}, 78%, 50%, 0.12);
                        --a-blob2: hsla(${hue - 25}, 72%, 45%, 0.08);
                        --a-blob3: hsla(${hue + 20}, 65%, 42%, 0.06);
                        --a-border: hsla(${hue}, 75%, 65%, 0.22);
                        --a-border-hover: hsla(${hue}, 80%, 70%, 0.42);
                        --a-fill: hsla(${hue}, 75%, 60%, 0.12);
                        --a-fill-hover: hsla(${hue}, 80%, 65%, 0.22);
                        --a-text: hsl(${hue}, 85%, 88%);
                        --a-text-muted: hsl(${hue}, 60%, 78%);
                        --a-text-subtle: hsla(${hue}, 65%, 72%, 0.78);
                        --a-glow: hsla(${hue}, 80%, 58%, 0.30);
                        --a-edge: hsla(${hue}, 75%, 65%, 0.35);
                    }
                    .metric-card { border: 1px solid rgba(56, 189, 248, 0.14); transition: all 0.3s ease; }
                    .metric-card:hover { border-color: var(--a-border-hover); transform: translateY(-2px); box-shadow: 0 8px 30px -10px var(--a-glow); }
                    .skill-badge { background: var(--a-fill); border: 1px solid var(--a-border); color: var(--a-text-muted); transition: all 0.3s; }
                    .skill-badge:hover { background: var(--a-fill-hover); border-color: var(--a-border-hover); color: var(--a-text); }
                    .sidebar-card .card-glow { opacity: 0; transition: opacity 0.5s; }
                    .sidebar-card:hover .card-glow { opacity: 1; }
                    .nav-circle { transition: all 0.3s; }
                    .nav-circle:hover { background: var(--a-fill); border-color: var(--a-border); }
                `}</style>

                {/* Ambient Background */}
                <div className="fixed inset-0 pointer-events-none z-0">
                    <div className="absolute top-[-25%] right-[-15%] w-[950px] h-[950px] rounded-full blur-[160px]"
                        style={{ backgroundColor: 'var(--a-blob1)' }} />
                    <div className="absolute bottom-[-20%] left-[-10%] w-[750px] h-[750px] rounded-full blur-[140px]"
                        style={{ backgroundColor: 'var(--a-blob2)' }} />
                    <div className="absolute top-[45%] left-[50%] w-[450px] h-[450px] rounded-full blur-[110px]"
                        style={{ backgroundColor: 'var(--a-blob3)' }} />
                </div>

                {/* Hero Section */}
                <section className="relative w-full min-h-[78vh] md:min-h-[82vh] flex flex-col justify-end overflow-hidden border-b border-sky-500/20">
                    <div className="absolute inset-0 overflow-hidden">
                        <Image
                            src={event.image}
                            alt="InnoHack 2.0 national-level hackathon at VIT Pune — BotBuddies, NexTech Minds, S2P Robotics, and Vishwakarma Institutes event poster banner"
                            fill
                            className="object-cover object-center opacity-50 scale-105 transition-transform duration-1000"
                            priority
                            sizes="100vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/65 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/60 via-transparent to-[#050508]/60" />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pb-16 md:pb-20">
                        <Link
                            href="/events"
                            scroll={true}
                            className="inline-flex items-center text-xs tracking-[0.2em] text-sky-200/75 hover:text-sky-100 mb-10 transition-all duration-300 group uppercase font-medium backdrop-blur-xl bg-sky-500/[0.08] px-5 py-2 rounded-full border border-sky-500/25 hover:border-sky-500/50"
                        >
                            <ArrowLeft className="w-3.5 h-3.5 mr-2.5 group-hover:-translate-x-1 transition-transform duration-300 text-sky-400" />
                            Community &amp; Hackathons
                        </Link>

                        <div className="max-w-5xl space-y-6">
                            <div className="flex flex-wrap items-center gap-3">
                                {event.verified && (
                                    <div className="inline-flex items-center gap-2 text-emerald-400 bg-emerald-500/[0.10] border border-emerald-500/25 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        Verified National Hackathon
                                    </div>
                                )}
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wider border backdrop-blur-md"
                                    style={{ color: 'var(--a-text)', backgroundColor: 'var(--a-fill)', borderColor: 'var(--a-border)' }}>
                                    <Users2 className="w-3.5 h-3.5 text-sky-400" />
                                    {event.attendees}
                                </div>
                            </div>

                            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-cyan-400 drop-shadow-sm">
                                {event.title}
                            </h1>

                            <p className="text-xl md:text-2xl text-sky-200/85 font-light max-w-3xl leading-relaxed border-l-2 border-sky-500/50 pl-4">
                                {event.subtitle}
                            </p>

                            <div className="flex flex-wrap items-center gap-6 pt-2">
                                <span className="flex items-center gap-2.5 text-sm text-stone-300 font-medium">
                                    <Calendar className="w-4 h-4 text-sky-400" />
                                    {event.date}
                                </span>
                                <span className="flex items-center gap-2.5 text-sm text-stone-400 font-medium">
                                    <MapPin className="w-4 h-4 text-sky-500/80" />
                                    {event.location}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-px"
                        style={{ background: `linear-gradient(to right, transparent, var(--a-edge), transparent)` }} />
                </section>

                {/* Main Content & Sidebar */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">

                    {/* Executive Overview Highlights */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
                        <div className="p-6 rounded-2xl bg-sky-500/[0.04] border border-sky-500/20 backdrop-blur-sm">
                            <div className="text-xs uppercase tracking-[0.2em] text-sky-400 font-semibold mb-2 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4" /> Designation
                            </div>
                            <div className="text-lg font-bold text-white leading-snug">
                                Executive Head – BotBuddies<br />
                                <span className="text-sm font-normal text-sky-200/80">Event Coordinator – InnoHack 2.0</span>
                            </div>
                        </div>
                        <div className="p-6 rounded-2xl bg-sky-500/[0.04] border border-sky-500/20 backdrop-blur-sm">
                            <div className="text-xs uppercase tracking-[0.2em] text-sky-400 font-semibold mb-2 flex items-center gap-2">
                                <Zap className="w-4 h-4" /> National Scale
                            </div>
                            <div className="text-lg font-bold text-white leading-snug">
                                250+ Teams · 1,000+ Participants<br />
                                <span className="text-sm font-normal text-sky-200/80">800+ innovators reported on Day 1</span>
                            </div>
                        </div>
                        <div className="p-6 rounded-2xl bg-sky-500/[0.04] border border-sky-500/20 backdrop-blur-sm">
                            <div className="text-xs uppercase tracking-[0.2em] text-sky-400 font-semibold mb-2 flex items-center gap-2">
                                <Cpu className="w-4 h-4" /> Venue &amp; Format
                            </div>
                            <div className="text-lg font-bold text-white leading-snug">
                                VIT Pune · 30–31 July 2025<br />
                                <span className="text-sm font-normal text-sky-200/80">Online screening + offline development</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

                        {/* Sidebar */}
                        <aside className="lg:col-span-4 order-2 lg:order-1">
                            <div className="lg:sticky lg:top-10 space-y-8">

                                {/* Role Card */}
                                <div className="sidebar-card relative group">
                                    <div className="card-glow absolute -inset-px rounded-2xl"
                                        style={{ background: `linear-gradient(to bottom, var(--a-glow), transparent)` }} />
                                    <div className="relative p-7 rounded-2xl bg-white/[0.025] border border-sky-500/20 backdrop-blur-sm">
                                        <label className="text-[11px] text-sky-400/80 uppercase tracking-[0.2em] font-semibold block mb-3">Role</label>
                                        <div className="text-xl md:text-2xl font-bold tracking-tight leading-snug text-white">
                                            {event.role}
                                        </div>
                                    </div>
                                </div>

                                {/* Summary Card */}
                                <div className="sidebar-card relative group">
                                    <div className="card-glow absolute -inset-px rounded-2xl"
                                        style={{ background: `linear-gradient(to bottom, var(--a-glow), transparent)` }} />
                                    <div className="relative p-7 rounded-2xl bg-white/[0.025] border border-white/[0.08] backdrop-blur-sm">
                                        <div className="flex items-center gap-2.5 mb-4">
                                            <Trophy className="w-4 h-4 text-sky-400" />
                                            <label className="text-[11px] text-sky-400/80 uppercase tracking-[0.2em] font-semibold">Summary</label>
                                        </div>
                                        <p className="text-[15px] text-stone-300 leading-relaxed font-light">{event.summary}</p>
                                    </div>
                                </div>

                                {/* Impact Metrics */}
                                <div>
                                    <div className="flex items-center gap-2.5 mb-5">
                                        <BarChart3 className="w-4 h-4 text-sky-400" />
                                        <span className="text-[11px] text-sky-400/80 uppercase tracking-[0.2em] font-semibold">Documented Outcomes</span>
                                    </div>
                                    <div className="space-y-2.5">
                                        {event.metrics.map((metric, i) => (
                                            <div key={i} className="metric-card flex items-center gap-4 p-4 rounded-xl bg-sky-500/[0.04] border border-sky-500/15">
                                                <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center bg-sky-500/20">
                                                    <span className="text-xs font-mono font-bold text-sky-300">
                                                        {String(i + 1).padStart(2, '0')}
                                                    </span>
                                                </div>
                                                <span className="text-[15px] text-stone-200 font-medium">{metric}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Skills */}
                                <div>
                                    <div className="flex items-center gap-2.5 mb-5">
                                        <Target className="w-4 h-4 text-sky-400" />
                                        <span className="text-[11px] text-sky-400/80 uppercase tracking-[0.2em] font-semibold">Skills &amp; Execution</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {event.skills.map((skill, i) => (
                                            <span key={i} className="skill-badge px-3.5 py-1.5 rounded-full text-xs tracking-wide font-medium cursor-default">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Main Profile Content */}
                        <div className="lg:col-span-8 order-1 lg:order-2 space-y-14">

                            {/* Overview & Leadership */}
                            <section className="space-y-5">
                                <h2 className="text-3xl font-bold tracking-tight text-white border-b border-sky-500/20 pb-4">
                                    Event Overview &amp; Leadership
                                </h2>
                                <p className="text-[17px] text-stone-300/90 leading-[1.85] font-light">
                                    Following our inaugural edition in Chhatrapati Sambhajinagar, <strong className="text-white font-semibold">InnoHack 2.0</strong> scaled <strong className="text-white font-semibold">BotBuddies Community&apos;s</strong> flagship hackathon into a national-level innovation platform hosted at <strong className="text-white font-semibold">Vishwakarma Institute of Technology (VIT), Pune</strong>. The event brought together <strong className="text-white font-semibold">250+ participating teams</strong> — with <strong className="text-white font-semibold">800+ innovators</strong> reported in MLSC VIT Pune&apos;s Day 1 update and <strong className="text-white font-semibold">1,000+ overall participants</strong> reported by the organizing team.
                                </p>
                                <p className="text-[17px] text-stone-300/90 leading-[1.85] font-light">
                                    Working under my role as <strong className="text-white font-semibold">Executive Head – BotBuddies Community</strong> and <strong className="text-white font-semibold">Event Coordinator – InnoHack 2.0</strong>, I contributed to organizing and executing this inter-institutional initiative in collaboration with <strong className="text-white font-semibold">NexTech Minds</strong>, <strong className="text-white font-semibold">S2P Robotics Pvt. Ltd.</strong>, <strong className="text-white font-semibold">VIT Pune</strong>, and <strong className="text-white font-semibold">Microsoft Learn Student Club (MLSC), VIT Pune</strong> — covering mentor onboarding, judging frameworks, registrations, team coordination, and event logistics.
                                </p>
                            </section>

                            {/* Timeline & Two-Stage Format */}
                            <section className="space-y-6">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-500/20 pb-4">
                                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                                        Two-Stage Format &amp; Timeline
                                    </h2>
                                    <span className="text-xs font-mono uppercase tracking-wider text-sky-300 bg-sky-500/10 border border-sky-500/25 px-3 py-1 rounded-full">
                                        Team Size: 1–4 Members
                                    </span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {TIMELINE.map((item, idx) => (
                                        <div key={item.phase} className="p-5 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-sky-500/35 transition-colors">
                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                <span className="font-mono text-xs text-sky-400 font-semibold">{item.date}</span>
                                                <span className="font-mono text-[11px] text-zinc-500">0{idx + 1}</span>
                                            </div>
                                            <h3 className="font-bold text-white text-base mb-1.5">{item.phase}</h3>
                                            <p className="text-sm text-stone-300/80 leading-relaxed font-light">{item.detail}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Organizers & Institutional Partners */}
                            <section className="space-y-6">
                                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white border-b border-sky-500/20 pb-4">
                                    Organizers &amp; Institutional Partners
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {PARTNERS.map((partner) => (
                                        <div key={partner.name} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-sky-500/30 transition-colors">
                                            <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400 mb-1">
                                                {partner.role}
                                            </p>
                                            <h3 className="font-bold text-white text-base mb-1.5">{partner.name}</h3>
                                            <p className="text-sm text-stone-400 leading-relaxed font-light">{partner.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* 6 Domains & Technology Tracks */}
                            <section className="space-y-6">
                                <div className="flex items-center gap-2.5 border-b border-sky-500/20 pb-4">
                                    <Layers className="w-5 h-5 text-sky-400" />
                                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                                        Domains &amp; Technology Tracks
                                    </h2>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                    {DOMAINS.map((domain) => (
                                        <div key={domain.title} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-sky-500/30 transition-colors">
                                            <h3 className="font-bold text-white text-base mb-2">{domain.title}</h3>
                                            <p className="text-xs text-stone-400 leading-relaxed">{domain.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Judging Parameters & Documented Outcomes */}
                            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 rounded-2xl bg-white/[0.025] border border-white/[0.08] space-y-4">
                                    <h3 className="font-bold text-white text-lg flex items-center gap-2">
                                        <Target className="w-4 h-4 text-sky-400" />
                                        Judging Parameters
                                    </h3>
                                    <ul className="space-y-2.5 text-sm text-stone-300">
                                        {JUDGING_CRITERIA.map((item) => (
                                            <li key={item} className="flex items-start gap-2.5">
                                                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 flex-shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="p-6 rounded-2xl bg-sky-500/[0.05] border border-sky-500/25 space-y-4">
                                    <h3 className="font-bold text-white text-lg flex items-center gap-2">
                                        <Award className="w-4 h-4 text-sky-400" />
                                        Prizes &amp; Post-Event Outcomes
                                    </h3>
                                    <ul className="space-y-2.5 text-sm text-stone-300">
                                        <li className="flex items-start gap-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                                            <span><strong className="text-white">1st Place Winner:</strong> Team <span className="font-mono text-sky-300">noCodeBroCode</span> secured first place and a <strong className="text-white">₹25,000</strong> cash prize (VIT Pune departmental bulletin).</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                                            <span><strong className="text-white">Top 20 Paid Internships:</strong> MLSC VIT Pune&apos;s post-event report confirmed exclusive paid internship opportunities for the top 20 teams.</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                                            <span>Cash prizes for the top three teams, technical mentorship, certificates, and industry networking.</span>
                                        </li>
                                    </ul>
                                </div>
                            </section>

                            {/* Public Event Documentation */}
                            <section className="space-y-5">
                                <div className="flex items-center gap-2.5 border-b border-sky-500/20 pb-4">
                                    <FileText className="w-5 h-5 text-sky-400" />
                                    <h2 className="text-2xl font-bold tracking-tight text-white">
                                        Public Event Documentation
                                    </h2>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {PUBLIC_DOCS.map((doc) => (
                                        <a
                                            key={doc.href}
                                            href={doc.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-center justify-between gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-sky-500/40 hover:bg-sky-500/[0.05] transition-all"
                                        >
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium text-white group-hover:text-sky-200 transition-colors truncate">
                                                    {doc.label}
                                                </p>
                                                <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider mt-0.5">
                                                    {doc.source}
                                                </p>
                                            </div>
                                            <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 flex-shrink-0 transition-colors" />
                                        </a>
                                    ))}
                                </div>
                            </section>

                            {/* Bottom Navigation */}
                            <div className="pt-10 border-t border-sky-500/20 flex flex-wrap items-center justify-between gap-6">
                                <Link href="/events" scroll={true} className="group inline-flex items-center gap-5 text-stone-400 hover:text-white transition-all duration-300">
                                    <div className="nav-circle w-14 h-14 rounded-full border border-sky-500/25 flex items-center justify-center group-hover:border-sky-500/60">
                                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform duration-300 text-sky-400" />
                                    </div>
                                    <div>
                                        <div className="text-[11px] uppercase tracking-[0.2em] text-sky-400/80 mb-1 font-medium">Return to</div>
                                        <div className="text-lg font-semibold tracking-tight text-white">Community &amp; Events</div>
                                    </div>
                                </Link>

                                <Link href="/events/innohack" scroll={true} className="text-xs font-mono uppercase tracking-wider text-sky-300/80 hover:text-sky-200 border border-sky-500/25 bg-sky-500/[0.06] px-4 py-2.5 rounded-full transition-colors">
                                    View Inaugural Edition: InnoHack 2025 &rarr;
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}
