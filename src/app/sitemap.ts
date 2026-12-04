import type { MetadataRoute } from 'next'
import { detailSlugs } from '@/content/projects'
import { site } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-12-04')
  const routes = ['/', '/proyek', ...detailSlugs.map((s) => `/proyek/${s}`), '/tentang', '/kemitraan', '/kontak']
  return routes.map((r) => ({
    url: `${site.url}${r === '/' ? '' : r}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: r === '/' ? 1 : r.startsWith('/proyek') ? 0.9 : 0.7,
  }))
}
