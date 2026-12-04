import type { Post } from './types'

/** Kabar dari lapangan. Halaman Kabar menyusul, jadi untuk sekarang hanya tampil sebagai kartu di Beranda. */
export const posts: Post[] = [
  {
    slug: 'groundbreaking-swarna-hills',
    category: 'Proyek',
    date: '2026-11-18',
    title: 'Groundbreaking Swarna Hills di Mijen dimulai bulan ini',
    image: '/images/graha/kabar-01.webp',
  },
  {
    slug: 'serah-terima-taman-sembada-tahap-2',
    category: 'Serah terima',
    date: '2026-11-02',
    title: 'Empat puluh unit Taman Sembada tahap 2 diserahterimakan',
    image: '/images/graha/kabar-02.webp',
  },
  {
    slug: 'cara-menghitung-cicilan-kpr',
    category: 'Panduan',
    date: '2026-10-20',
    title: 'Cara menghitung cicilan KPR sebelum membeli rumah pertama',
    image: '/images/graha/kabar-03.webp',
  },
]

/** "2026-11-18" → "18 Nov 2026". */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(Date.UTC(y, m - 1, d))
    .replace('.', '')
}
