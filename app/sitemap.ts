import { MetadataRoute } from 'next'
import { getProjects, getEvents } from '@/lib/fetch'
import { JOURNAL_POSTS } from '@/lib/journal'
import { ProjectMetadata, EventMetadata } from '@/lib/types'
import { SITE_URL, parseHumanDate } from '@/lib/utils'

export const dynamic = 'force-static'

const PROJECT_EXTRA_IMAGES: Record<string, string[]> = {
    "the-creative-unit": [
        "/images/projects/the-creative-unit/01-home.png",
        "/images/projects/the-creative-unit/02-work.png",
        "/images/projects/the-creative-unit/03-services.png",
        "/images/projects/the-creative-unit/04-divisions.png",
        "/images/projects/the-creative-unit/05-about.png",
    ],
    "mixtape-club": [
        "/images/projects/mixtape-club/01-home.png",
        "/images/projects/mixtape-club/03-collective.png",
        "/images/projects/mixtape-club/full-house-finale.webp",
        "/images/projects/mixtape-club/stage-ensemble-wide.webp",
    ],
    "campuscast": [
        "/images/projects/campuscast-hero.jpg",
        "/images/projects/campuscast/01_whatsapp_notice_submission.png",
        "/images/projects/campuscast/02_admin_dashboard.png",
        "/images/projects/campuscast/03_digital_notice_board_on_screen.png",
        "/images/projects/campuscast/04_department_wise_notice_display.png",
        "/images/projects/campuscast/05_notice_management_interface.png",
    ],
}

function toAbsoluteUrl(pathOrUrl: string): string {
    return pathOrUrl.startsWith("http") ? pathOrUrl : `${SITE_URL}${pathOrUrl}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const projects = await getProjects()
    const events = await getEvents()

    const projectUrls = projects.map((project: { slug: string; metadata: ProjectMetadata }) => {
        const extra = PROJECT_EXTRA_IMAGES[project.slug] ?? []
        const imageList = Array.from(
            new Set([project.metadata.image, ...extra].filter(Boolean))
        ).map(toAbsoluteUrl)

        return {
            url: `${SITE_URL}/work/${project.slug}`,
            lastModified: parseHumanDate(project.metadata.publishedAt),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
            ...(imageList.length > 0 ? { images: imageList } : {}),
        }
    })

    const eventUrls = events.map((event: { slug: string; metadata: EventMetadata }) => {
        const dateSource = event.metadata.isoEndDate || event.metadata.isoStartDate || event.metadata.date
        return {
            url: `${SITE_URL}/events/${event.slug}`,
            lastModified: parseHumanDate(dateSource),
            changeFrequency: 'monthly' as const,
            priority: 0.75,
            ...(event.metadata.image ? { images: [toAbsoluteUrl(event.metadata.image)] } : {}),
        }
    })

    const journalUrls = JOURNAL_POSTS.map((post) => ({
        url: `${SITE_URL}/blogs/${post.slug}`,
        lastModified: parseHumanDate(post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        ...(post.image ? { images: [toAbsoluteUrl(post.image)] } : {}),
    }))

    const allEventImages = events
        .map((e: { metadata: EventMetadata }) => e.metadata.image)
        .filter(Boolean)
        .map(toAbsoluteUrl)

    const allProjectImages = projects
        .map((p: { metadata: ProjectMetadata }) => p.metadata.image)
        .filter(Boolean)
        .map(toAbsoluteUrl)

    const allBlogImages = JOURNAL_POSTS
        .map((p) => p.image)
        .filter(Boolean)
        .map(toAbsoluteUrl)

    return [
        {
            url: SITE_URL,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
            images: [toAbsoluteUrl('/images/hero/yash-ghodele.jpg')],
        },
        {
            url: `${SITE_URL}/work`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
            images: allProjectImages,
        },
        {
            url: `${SITE_URL}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
            images: [toAbsoluteUrl('/images/hero/yash-ghodele.jpg')],
        },
        {
            url: `${SITE_URL}/stack`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${SITE_URL}/blogs`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.85,
            images: allBlogImages,
        },
        {
            url: `${SITE_URL}/events`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.85,
            images: allEventImages,
        },
        ...projectUrls,
        ...eventUrls,
        ...journalUrls,
    ]
}
