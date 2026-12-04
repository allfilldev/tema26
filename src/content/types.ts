/** Tipe konten Graha (PRD 7). Semua konten statis, dirender saat build. */

export type ProjectStatus = 'Sedang dibangun' | 'Siap huni' | 'Segera hadir' | 'Terjual habis'

export interface Faq {
  q: string
  a: string
}

export interface Link {
  label: string
  href: string
}

export interface Project {
  slug: string
  /** Nomor urut di peta dan daftar, "01" sampai "05". */
  no: string
  name: string
  /** Nama pendek untuk pin peta dan tile, "Graha Kenari". */
  shortName: string
  location: string
  status: ProjectStatus
  type: string
  size: string
  /** Versi luas ringkas untuk kartu Beranda, "LT 90 · LB 72 m²". */
  sizeShort?: string
  price: string
  stock?: string
  description: string
  image: string
  /** Pesan WhatsApp default untuk proyek ini. */
  waMessage: string
  completed?: { years: string; units: string; description: string; image: string }
  /** Posisi pin di peta sebaran, persen. */
  map: { x: number; y: number }
  cta: Link
  detail?: ProjectDetail
}

export interface ProjectDetail {
  /** Fakta singkat di hero detail. */
  heroFacts: { label: string; value: string }[]
  summary: string
  facts: { label: string; value: string }[]
  unitTypes: UnitType[]
  facilities: { name: string; body: string; image: string }[]
  places: { name: string; minutes: number; note?: string }[]
  mapsUrl: string
  siteplan: { blocks: { name: string; lots: Lot[] }[] }
  progress: { overall: number; month: string; items: { name: string; value: string }[]; reports: ProgressReport[] }
  payment: { name: string; body: string }[]
  documents: { name: string; status: string }[]
  brochure: string
  faqs: Faq[]
}

export interface UnitType {
  name: string
  /** Harga dalam juta rupiah, untuk simulasi KPR. */
  price: number
  priceLabel: string
  stock: string
  specs: { label: string; value: string }[]
  image: string
  /** Denah lantai 1 dan 2 (SVG). */
  plans: [string, string]
}

export type LotStatus = 'Tersedia' | 'Dipesan' | 'Terjual'

export interface Lot {
  code: string
  type: string
  status: LotStatus
}

export interface ProgressReport {
  month: string
  value: number
  title: string
  body: string
  image: string
}

export interface Testimonial {
  text: string
  name: string
  project: string
  image: string
  avatar: string
}

export interface Post {
  slug: string
  category: 'Proyek' | 'Serah terima' | 'Panduan'
  date: string
  title: string
  image: string
}
