import { ogSize, renderOg } from '@/lib/og'

export const alt = 'Proyek perumahan Graha'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return renderOg({ label: 'Proyek · 5 kawasan', title: 'Proyek Graha di Semarang', image: '/images/graha/proyek-kenari.webp' })
}
