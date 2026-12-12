import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/utils'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/studio', '/studio/', '/api/', '/private/', '/resume.pdf'],
            },
            {
                userAgent: 'Googlebot-Image',
                allow: ['/images/', '/icon.svg', '/logo.svg'],
                disallow: ['/resume.pdf'],
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    }
}
