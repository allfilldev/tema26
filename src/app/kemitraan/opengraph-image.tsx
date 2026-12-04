import { ogSize, renderOg } from '@/lib/og'

export const alt = 'Kemitraan dengan Graha'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return renderOg({ label: 'Kemitraan', title: 'Kerja sama lahan dan pembiayaan', image: '/images/graha/kemitraan-hero.webp' })
}
