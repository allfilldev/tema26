import type { Testimonial } from './types'

/** Kata penghuni di Beranda. Nama orang adalah mock (PRD 7). */
export const testimonials: Testimonial[] = [
  {
    text: 'Kami bisa melihat progres rumah setiap bulan tanpa harus datang ke lokasi. Saat serah terima, semua catatan kami diperbaiki lebih dulu.',
    name: 'Rina dan Bayu',
    project: 'Penghuni Bukit Laras Townhouse sejak 2024',
    image: '/images/graha/testimoni-01.webp',
    avatar: '/images/graha/avatar-01.webp',
  },
  {
    text: 'Proses KPR subsidi dibantu dari awal. Berkas kami dicek dulu sebelum diajukan ke bank, jadi tidak bolak balik.',
    name: 'Dimas Prakoso',
    project: 'Penghuni Taman Sembada sejak 2025',
    image: '/images/graha/testimoni-02.webp',
    avatar: '/images/graha/avatar-02.webp',
  },
  {
    text: 'Ada dua catatan kecil waktu pemeriksaan unit, dan keduanya sudah diperbaiki sebelum kunci diserahkan.',
    name: 'Sari Wulandari',
    project: 'Penghuni Bukit Laras Townhouse sejak 2023',
    image: '/images/graha/testimoni-03.webp',
    avatar: '/images/graha/avatar-03.webp',
  },
]
