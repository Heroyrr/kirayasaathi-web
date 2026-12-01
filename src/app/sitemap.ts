import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/config'
import { fetchAllListings, fetchLocalities } from '@/lib/data'
import { cityPath, localityPath, propertyPath } from '@/lib/format'
import { getPosts } from '@/lib/posts'

// rebuilt every hour: new live properties appear in the sitemap by themselves
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [props, locs] = await Promise.all([fetchAllListings(), fetchLocalities()])
  const now = new Date()
  const cities = [...new Set(locs.map((l) => l.city))]
  return [
    { url: SITE.url, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE.url}/for-owners`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE.url}/free-trial`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE.url}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE.url}/download`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    ...cities.map((c) => ({ url: SITE.url + cityPath(c), lastModified: now, changeFrequency: 'daily' as const, priority: 0.9 })),
    ...locs.map((l) => ({ url: SITE.url + localityPath(l.city, l.locality), lastModified: now, changeFrequency: 'daily' as const, priority: 0.8 })),
    ...props.map((p) => ({ url: SITE.url + propertyPath(p), lastModified: p.live_at ? new Date(p.live_at) : now, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...getPosts().map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'monthly' as const, priority: 0.6 })),
  ]
}
