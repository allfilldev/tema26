import { kenariDetail } from './kenari'
import type { Project, ProjectStatus } from './types'
import { waLink } from '@/lib/wa'

const img = (name: string) => `/images/graha/${name}.webp`

/** Lima kawasan Graha. Copy dari mockup Proyek dan Beranda. Hanya Graha Kenari yang punya halaman detail. */
export const projects: Project[] = [
  {
    slug: 'graha-kenari',
    no: '01',
    name: 'Graha Kenari Residence',
    shortName: 'Graha Kenari',
    location: 'Tembalang, Semarang',
    status: 'Sedang dibangun',
    type: 'Rumah 2 lantai, 3 KT',
    size: 'LT 90 sampai 120 m²',
    sizeShort: 'LT 90 · LB 72 m²',
    price: 'Mulai Rp 785 jt',
    stock: 'Sisa 18 dari 120 unit',
    description:
      'Kawasan 2,4 ha dengan satu gerbang, dekat gerbang tol dan kampus Tembalang. Progres 62% per November 2026.',
    image: img('proyek-kenari'),
    waMessage: 'Halo Graha, saya tertarik dengan Graha Kenari Residence di Tembalang.',
    map: { x: 66, y: 42 },
    cta: { label: 'Lihat detail', href: '/proyek/graha-kenari' },
    detail: kenariDetail,
  },
  {
    slug: 'taman-sembada',
    no: '02',
    name: 'Taman Sembada',
    shortName: 'Taman Sembada',
    location: 'Ungaran, Kab. Semarang',
    status: 'Siap huni',
    type: 'Rumah subsidi, 2 KT',
    size: 'LT 60 · LB 30 m²',
    sizeShort: 'LT 60 · LB 30 m²',
    price: 'Sesuai ketentuan subsidi',
    stock: 'Sisa 9 unit tahap 2',
    description:
      'Rumah subsidi siap huni untuk pembeli rumah pertama, dengan pendampingan KPR dari berkas sampai akad.',
    image: img('proyek-sembada'),
    waMessage: 'Halo Graha, saya ingin menanyakan unit tersedia di Taman Sembada, Ungaran.',
    map: { x: 48, y: 82 },
    cta: {
      label: 'Tanya unit',
      href: waLink('Halo Graha, saya ingin menanyakan unit tersedia di Taman Sembada, Ungaran.'),
    },
  },
  {
    slug: 'swarna-hills',
    no: '03',
    name: 'Swarna Hills',
    shortName: 'Swarna Hills',
    location: 'Mijen, Semarang',
    status: 'Segera hadir',
    type: 'Rumah 1 dan 2 lantai',
    size: 'LT 84 m² ke atas',
    sizeShort: 'LT 84 · LB 45 sampai 70 m²',
    price: 'Segera diumumkan',
    stock: 'Daftar minat dibuka',
    description: 'Kawasan baru di perbukitan Mijen. Pemasaran dimulai setelah sertifikat dan PBG terbit.',
    image: img('proyek-swarna'),
    waMessage: 'Halo Graha, saya ingin mendaftar minat untuk Swarna Hills di Mijen.',
    map: { x: 20, y: 52 },
    cta: { label: 'Daftar minat', href: '/kontak#form' },
  },
  {
    slug: 'bukit-laras',
    no: '04',
    name: 'Bukit Laras Townhouse',
    shortName: 'Bukit Laras',
    location: 'Banyumanik, Semarang',
    status: 'Terjual habis',
    type: 'Townhouse 2 lantai, 3 KT',
    size: 'LT 72 · LB 85 m²',
    sizeShort: 'LT 72 · LB 85 m²',
    price: 'Seluruh unit terjual',
    description: 'Townhouse tiga kamar dengan taman belakang kecil. Unit terakhir diserahterimakan pada 2024.',
    image: img('proyek-laras'),
    waMessage: 'Halo Graha, saya ingin bertanya tentang Bukit Laras Townhouse.',
    map: { x: 54, y: 56 },
    completed: {
      years: '2016 sampai 2024',
      units: '86 unit',
      description: 'Townhouse tiga kamar dengan taman belakang kecil. Unit terakhir diserahterimakan pada 2024.',
      image: img('selesai-laras'),
    },
    cta: { label: 'Lihat proyek', href: '/proyek#selesai' },
  },
  {
    slug: 'graha-asri',
    no: '05',
    name: 'Graha Asri',
    shortName: 'Graha Asri',
    location: 'Pudakpayung, Banyumanik',
    status: 'Terjual habis',
    type: 'Rumah 1 lantai',
    size: 'LT 72 m²',
    price: 'Seluruh unit terjual',
    description: 'Proyek pertama kami. Kawasan kecil yang tenang, kini dikelola paguyuban warga.',
    image: img('selesai-asri'),
    waMessage: 'Halo Graha, saya ingin bertanya tentang Graha Asri.',
    map: { x: 59, y: 66 },
    completed: {
      years: '2012 sampai 2019',
      units: '64 unit',
      description: 'Proyek pertama kami. Kawasan kecil yang tenang, kini dikelola paguyuban warga.',
      image: img('selesai-asri'),
    },
    cta: { label: 'Lihat proyek', href: '/proyek#selesai' },
  },
]

export const projectStatuses: ProjectStatus[] = ['Sedang dibangun', 'Siap huni', 'Segera hadir', 'Terjual habis']

/** Proyek yang sedang dipasarkan (belum terjual habis). */
export const activeProjects = projects.filter((p) => p.status !== 'Terjual habis')

/** Proyek yang sudah dihuni. */
export const completedProjects = projects.filter((p) => p.completed)

/** Proyek yang tampil di Beranda (4 kartu, sesuai mockup). */
export const homeProjects = projects.filter((p) => p.slug !== 'graha-asri')

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

/** Proyek yang punya halaman detail. */
export const detailSlugs = projects.filter((p) => p.detail).map((p) => p.slug)
