/**
 * Bank penyalur KPR yang tampil sebagai mitra. Logo SVG dari Wikimedia Commons, ditampilkan hitam putih.
 * Merek dagang milik masing-masing bank; untuk klien asli, tampilkan hanya bank yang benar-benar bekerja sama.
 */
export type Bank = {
  name: string
  logo: string
  /** Lebar relatif agar bobot visual logo seimbang. */
  scale?: number
  /** Kecerahan setelah grayscale; logo berwarna terang dibuat lebih gelap. */
  brightness?: number
}

const logo = (file: string) => `/images/graha/bank/${file}.svg`

export const banks: Bank[] = [
  { name: 'Bank BTN', logo: logo('btn'), scale: 0.62 },
  { name: 'BRI', logo: logo('bri'), scale: 0.72 },
  { name: 'Bank Mandiri', logo: logo('mandiri'), scale: 0.8 },
  { name: 'BNI', logo: logo('bni'), scale: 0.74 },
  { name: 'BCA', logo: logo('bca'), scale: 0.66 },
  { name: 'Bank Syariah Indonesia', logo: logo('bsi'), scale: 0.84, brightness: 0.6 },
]
