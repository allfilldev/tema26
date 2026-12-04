import { banks } from './banks'
import type { WaField } from '@/components/WaForm'

/** Konten halaman Kemitraan (PRD 8). Copy persis dari mockup. */

export interface PartnerType {
  title: string
  body: string
  points: string[]
}

export interface NumberedItem {
  title: string
  body: string
}

export const partnersHero = {
  title: 'Kemitraan',
  image: '/images/graha/kemitraan-hero.webp',
  alt: 'Tim teknik Graha dan kontraktor membahas gambar kerja di lokasi proyek, helm dan rompi proyek',
  lead: 'Kami membuka kerja sama dengan pemilik lahan, kontraktor, agen, dan bank di Semarang dan sekitarnya.',
  cta: 'Ajukan kerja sama',
}

export const partnersIntro = {
  label: '01 · Bekerja bersama',
  statement:
    'Setiap kawasan Graha lahir dari kerja sama. Kami mencari mitra yang ingin bekerja dengan dokumen jelas, jadwal realistis, dan pembayaran tepat waktu.',
  stats: [
    { value: '5', label: 'Bank mitra KPR' },
    { value: '30+', label: 'Kontraktor dan vendor aktif' },
    { value: '14 hari', label: 'Rata-rata pembayaran termin' },
  ],
}

export const partnerTypes = {
  heading: ['Bentuk', 'kerja sama'],
  lead: 'Empat jenis mitra yang membuat setiap proyek berjalan, dari lahan sampai akad.',
  items: [
    {
      title: 'Pemilik lahan',
      body: 'Kami membeli lahan atau mengembangkannya bersama pemilik dengan skema yang disepakati di awal.',
      points: ['Jual putus dengan pembayaran bertahap yang jelas', 'Kerja sama bagi hasil dari penjualan unit', 'Kajian kelayakan gratis sebelum penawaran'],
    },
    {
      title: 'Kontraktor dan vendor',
      body: 'Paket pekerjaan struktur, arsitektur, mekanikal elektrikal, dan lanskap untuk setiap tahap proyek.',
      points: ['Kontrak per paket dengan termin tertulis', 'Gambar kerja dan jadwal dibagikan sejak awal', 'Standar K3 wajib di setiap lokasi'],
    },
    {
      title: 'Agen properti',
      body: 'Agen independen dan kantor agen bisa memasarkan unit kami dengan komisi per unit terjual.',
      points: ['Materi pemasaran dan foto disediakan', 'Data ketersediaan unit diperbarui setiap minggu', 'Komisi dibayar setelah akad'],
    },
    {
      title: 'Bank dan pembiayaan',
      body: 'Kerja sama KPR subsidi, KPR komersial, dan kredit konstruksi untuk proyek berjalan.',
      points: ['Data proyek dan legalitas lengkap', 'Kunjungan lokasi bisa dijadwalkan kapan saja', 'Laporan progres bulanan untuk setiap proyek'],
    },
  ] satisfies PartnerType[],
}

export const landCriteria = {
  heading: ['Lahan yang', 'kami cari'],
  lead: 'Untuk pemilik lahan. Lahan yang belum memenuhi semua kriteria tetap boleh diajukan, kami kaji satu per satu.',
  items: [
    { title: 'Luas 1 sampai 10 ha', body: 'Cukup untuk satu kawasan berpagar dengan fasilitas.' },
    { title: 'Semarang dan sekitarnya', body: 'Kota Semarang, Ungaran, Kendal, dan Demak.' },
    { title: 'Akses jalan minimal 6 m', body: 'Bisa dilalui truk material dan dua mobil berpapasan.' },
    { title: 'SHM atau HGB', body: 'Atas nama pemilik atau ahli waris yang lengkap.' },
    { title: 'Bebas sengketa', body: 'Tidak dalam jaminan dan tidak ada klaim pihak lain.' },
    { title: 'Peruntukan permukiman', body: 'Sesuai rencana tata ruang wilayah setempat.' },
  ] satisfies NumberedItem[],
}

export const partnerFlow = {
  heading: ['Alur', 'kerja sama'],
  lead: 'Dari data pertama sampai perjanjian, setiap tahap kami kabarkan lewat satu kontak tetap.',
  steps: [
    { title: 'Kirim data', body: 'Isi formulir atau kirim dokumen awal lewat WhatsApp.' },
    { title: 'Kajian dan survei', body: 'Tim kami mengkaji data dan meninjau lokasi dalam dua minggu.' },
    { title: 'Penawaran', body: 'Kami ajukan skema dan angka tertulis untuk dibahas bersama.' },
    { title: 'Perjanjian', body: 'Kesepakatan dituangkan di notaris, lalu pekerjaan dimulai.' },
  ] satisfies NumberedItem[],
}

export const partnerLogos = {
  label: 'Mitra kami saat ini',
  note: 'Logo kontraktor dan asosiasi memakai placeholder',
  /** Lima bank pertama dari daftar bank mitra KPR. */
  banks: banks.slice(0, 5),
  items: ['Logo kontraktor 1', 'Logo kontraktor 2', 'Logo asosiasi'],
}

const KIND = 'kind'

export const partnerForm = {
  heading: ['Ajukan', 'kerja sama'],
  lead: 'Isi data singkat di samping. Tim kemitraan kami membalas dalam dua hari kerja lewat WhatsApp atau email.',
  title: 'Formulir kemitraan',
  intro: 'Halo Graha, saya {name} ingin mengajukan kerja sama kemitraan.',
  fields: [
    { name: 'name', label: 'Nama lengkap', type: 'text' },
    { name: 'company', label: 'Perusahaan (opsional)', messageLabel: 'Perusahaan', type: 'text', autoComplete: 'organization' },
    {
      name: KIND,
      label: 'Jenis kerja sama',
      type: 'choice',
      options: ['Pemilik lahan', 'Kontraktor atau vendor', 'Agen properti', 'Bank atau pembiayaan'],
      defaultValue: 'Pemilik lahan',
    },
    {
      name: 'land',
      label: 'Lokasi dan luas lahan',
      type: 'text',
      no: '03a',
      placeholder: 'Contoh: Mijen, sekitar 2 ha',
      showWhen: { field: KIND, equals: 'Pemilik lahan' },
    },
    { name: 'phone', label: 'Nomor WhatsApp', type: 'tel' },
    { name: 'message', label: 'Pesan singkat', type: 'textarea' },
  ] satisfies WaField[],
}
