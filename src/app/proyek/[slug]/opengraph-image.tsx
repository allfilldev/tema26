import { detailSlugs, getProject } from '@/content/projects'
import { ogSize, renderOg } from '@/lib/og'

export const alt = 'Detail proyek Graha'
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return detailSlugs.map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProject(slug)
  return renderOg({
    label: p ? `${p.status} · ${p.location}` : 'Proyek Graha',
    title: p?.name ?? 'Proyek Graha',
    image: slug === 'graha-kenari' ? '/images/graha/detail-hero.webp' : (p?.image ?? '/images/graha/hero-01.webp'),
  })
}
