import { ogSize, renderOg } from '@/lib/og'

export const alt = 'Graha, pengembang perumahan di Semarang'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return renderOg({ label: 'PT Graha Karya Lestari · Semarang sejak 2012', title: 'Perumahan dengan legalitas tuntas dan progres terbuka', image: '/images/graha/hero-01.webp' })
}
