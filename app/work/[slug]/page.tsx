import { getProjects, getProject } from "@/lib/fetch"
import Link from 'next/link'
import { ArrowLeft, ExternalLink, Github, Terminal, LucideIcon, Layout, Cpu, Shield } from 'lucide-react'
import { notFound } from 'next/navigation'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ContentRenderer } from "@/components/ui/content-renderer"

// Import custom templates to restore the rich legacy designs
import FuelShield from "@/components/projects-templates/fuelshield"
import Sanjivani from "@/components/projects-templates/sanjivani"
import SanjivaniV2 from "@/components/projects-templates/sanjivani-v2"
import IoTSecurity from "@/components/projects-templates/iot-security"
import SmartCRM from "@/components/projects-templates/smart-crm"
import UgamCampus from "@/components/projects-templates/ugam-campus"
import WireFlow from "@/components/projects-templates/wireflow"
import LocalMD from "@/components/projects-templates/localmd"
import SmartGarbage from "@/components/projects-templates/smart-garbage"
import ESPCar from "@/components/projects-templates/esp-car"
// import Backstage from "@/components/projects-templates/backstage"
import AuthoSec from "@/components/projects-templates/authosec"
import NeonBeats from "@/components/projects-templates/neon-beats"
import CampusCast from "@/components/projects-templates/campuscast"
import PiyushWani from "@/components/projects-templates/piyush-wani"
import MixtapeClub from "@/components/projects-templates/mixtape-club"
import TheCreativeUnit from "@/components/projects-templates/the-creative-unit"

const templates: Record<string, React.ComponentType> = {
    "the-creative-unit": TheCreativeUnit,
    "mixtape-club": MixtapeClub,
    "campuscast": CampusCast,
    "piyush-wani": PiyushWani,
    "fuelshield": FuelShield,
    "sanjivani": Sanjivani,
    "sanjivani-v2": SanjivaniV2,
    "iot-security": IoTSecurity,
    "smart-crm": SmartCRM,
    "ugam-campus": UgamCampus,
    "wireflow": WireFlow,
    "localmd": LocalMD,
    "smart-garbage": SmartGarbage,
    "esp-car": ESPCar,
    // "backstage": Backstage,
    "authosec": AuthoSec,
    "neon-beats": NeonBeats
}

const iconMap: Record<string, LucideIcon> = {
    "Layout": Layout,
    "Cpu": Cpu,
    "Terminal": Terminal,
    "Shield": Shield
}

export async function generateStaticParams() {
    const projects = await getProjects()
    return projects.map((project) => ({
        slug: project.slug,
    }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const project = await getProject(slug)
    if (!project) return

    const { title, description, image, tech } = project

    return {
        title,
        description: description,
        keywords: tech ? [...tech, "Yash Ghodele", "IoT Engineering", "Full Stack Development"] : ["Yash Ghodele", "IoT Engineering"],
        authors: [{ name: "Yash Ghodele" }],
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        openGraph: {
            title,
            description,
            url: `https://yash-ghodele.pages.dev/work/${slug}`,
            siteName: "Yash Ghodele Portfolio",
            images: [{ url: image || "/placeholder.jpg", width: 1200, height: 630, alt: title }],
            locale: "en_US",
            type: "article",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image || "/placeholder.jpg"],
            creator: "@why_be_yashhh",
        },
        alternates: {
            canonical: `https://yash-ghodele.pages.dev/work/${slug}`,
        },
    }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const project = await getProject(slug)

    if (!project) notFound()

    const imageUrl = project.image ? `https://yash-ghodele.pages.dev${project.image}` : undefined

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            ...(imageUrl ? [{
                "@type": "ImageObject",
                "@id": `https://yash-ghodele.pages.dev/work/${slug}#primaryimage`,
                "contentUrl": imageUrl,
                "url": imageUrl,
                "name": project.title,
                "caption": project.description,
                "description": `${project.title} — ${project.subtitle}`,
                "representativeOfPage": true,
                "creator": { "@type": "Person", "name": "Yash Ghodele", "url": "https://yash-ghodele.pages.dev" }
            }] : []),
            {
                "@type": "SoftwareApplication",
                "@id": `https://yash-ghodele.pages.dev/work/${slug}#software`,
                "name": project.title,
                "description": project.description,
                "image": imageUrl ? { "@id": `https://yash-ghodele.pages.dev/work/${slug}#primaryimage` } : undefined,
                "applicationCategory": "EngineeringApplication",
                "operatingSystem": "Web, Embedded, Microcontrollers",
                "keywords": project.tech ? project.tech.join(", ") : undefined,
                "author": {
                    "@type": "Person",
                    "name": "Yash Ghodele",
                    "url": "https://yash-ghodele.pages.dev"
                },
                "publisher": {
                    "@type": "Person",
                    "name": "Yash Ghodele",
                    "url": "https://yash-ghodele.pages.dev"
                },
                "isPartOf": {
                    "@type": "WebSite",
                    "@id": "https://yash-ghodele.pages.dev/#website"
                },
                "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "USD"
                }
            },
            {
                "@type": "WebPage",
                "@id": `https://yash-ghodele.pages.dev/work/${slug}`,
                "url": `https://yash-ghodele.pages.dev/work/${slug}`,
                "name": project.title,
                "description": project.description,
                ...(imageUrl ? { "primaryImageOfPage": { "@id": `https://yash-ghodele.pages.dev/work/${slug}#primaryimage` } } : {}),
                "isPartOf": { "@id": "https://yash-ghodele.pages.dev/#website" }
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://yash-ghodele.pages.dev" },
                    { "@type": "ListItem", "position": 2, "name": "Work", "item": "https://yash-ghodele.pages.dev/work" },
                    { "@type": "ListItem", "position": 3, "name": project.title, "item": `https://yash-ghodele.pages.dev/work/${slug}` }
                ]
            }
        ]
    }

    // Render custom high-fidelity template if available
    const Template = templates[slug]

    const { title, subtitle, image, iconName, description, stats, tech, demoLink, codeLink, color, content } = project
    const IconComponent = iconMap[iconName] || Terminal

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {Template ? (
                <Template />
            ) : (
                <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 pt-20">
            {/* 1. Hero Section */}
            <section className="relative h-[85vh] w-full flex flex-col justify-center items-center px-6 overflow-hidden">
                <div className={`absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] ${color || "from-purple-900/40 via-black to-black"} opacity-60`}></div>
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-40"></div>

                <div className="relative z-10 text-center max-w-4xl space-y-8 animate-in fade-in zoom-in-95 duration-1000">
                    <Badge variant="outline" className="border-white/10 text-white/80 px-4 py-1.5 text-sm uppercase tracking-widest bg-white/5 backdrop-blur-md">
                        {subtitle}
                    </Badge>

                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-stone-200 to-stone-500">
                        {title}
                    </h1>

                    <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                        {description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        {demoLink && (
                            <Button asChild size="lg" className="bg-white text-black hover:bg-zinc-200 rounded-full h-14 px-10 text-lg shadow-lg">
                                <Link href={demoLink} target="_blank" className="flex items-center gap-2">
                                    View Live <ExternalLink className="w-5 h-5" />
                                </Link>
                            </Button>
                        )}
                        {codeLink && (
                            <Button asChild variant="outline" size="lg" className="border-white/10 text-white hover:bg-white/5 rounded-full h-14 px-10 text-lg">
                                <Link href={codeLink} target="_blank" className="flex items-center gap-2">
                                    <Github className="w-5 h-5" /> Source Code
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>
            </section>

            {/* 2. Stats & Tech */}
            <section className="container px-6 py-12 mx-auto border-t border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 rounded-2xl bg-zinc-900/30 border border-white/5">
                        <h3 className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-4">Key Impact</h3>
                        <p className="text-3xl md:text-4xl font-bold text-white">{stats}</p>
                    </div>
                    <div className="p-8 rounded-2xl bg-zinc-900/30 border border-white/5">
                        <h3 className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-4">Technologies</h3>
                        <div className="flex flex-wrap gap-2">
                            {tech && tech.map((t: string) => (
                                <Badge key={t} variant="secondary" className="bg-white/5 hover:bg-white/10 text-zinc-300 border-white/5 px-3 py-1">
                                    {t}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Main Content */}
            <section className="container px-6 py-24 mx-auto max-w-4xl">
                <div className="prose prose-invert prose-lg max-w-none 
                            prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-white
                            prose-p:text-zinc-400 prose-p:leading-relaxed
                            prose-strong:text-white
                            prose-a:text-purple-400 prose-a:no-underline hover:prose-a:text-purple-300
                            prose-img:rounded-xl prose-img:shadow-2xl prose-img:border prose-img:border-white/10
                        ">
                    <ContentRenderer content={content || []} />
                </div>
            </section>

            {/* Footer */}
            <section className="border-t border-white/5 py-12 bg-zinc-900/30">
                <div className="container px-6 mx-auto flex justify-between items-center text-sm text-zinc-500">
                    <Link href="/work" className="flex items-center hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Work
                    </Link>
                </div>
            </section>
        </div>
      )}
    </>
  )
}
