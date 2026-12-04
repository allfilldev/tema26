import { ogSize, renderOg } from '@/lib/og'

export const alt = 'Kontak Graha'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return renderOg({ label: 'Kontak', title: 'Hubungi kantor pemasaran Graha', image: '/images/graha/kantor.webp' })
}
