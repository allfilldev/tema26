import type { WaField } from '@/components/WaForm'
import type { Faq } from './types'
import { site } from './site'
import { getProject } from './projects'
import { waLink } from '@/lib/wa'

/** Konten halaman Kontak (PRD 8). Data kontak dari `site.contact` (data showcase All Fill Dev). */

const c = site.contact

export interface ContactChannel {
  label: string
  value: string
  cta: string
  href: string
}

export const contactHero = {
  title: 'Kontak',
  lead: 'Pilih cara yang paling nyaman. Pada jam layanan, pesan WhatsApp biasanya kami balas dalam 30 menit.',
}

export const contactChannels: ContactChannel[] = [
  {
    label: 'WhatsApp',
    value: c.whatsappDisplay,
    cta: 'Chat sekarang',
    href: waLink('Halo Graha, saya ingin bertanya tentang proyek perumahan Anda.'),
  },
  { label: 'Email', value: c.email, cta: 'Kirim email', href: `mailto:${c.email}` },
  { label: 'Instagram', value: c.instagram, cta: 'Lihat profil', href: c.instagramUrl },
]

export const contactOffice = {
  heading: ['Kantor', 'pemasaran'],
  lead: 'Dokumen legalitas, maket, dan contoh material semua proyek bisa dilihat di sini.',
  mapLabel: 'Peta lokasi kantor pemasaran Graha di Banyumanik, Semarang',
  rows: [
    { label: 'Alamat', value: c.address },
    { label: 'Jam layanan', value: c.hours },
    { label: 'WhatsApp', value: c.whatsappDisplay },
    { label: 'Email', value: c.email },
  ],
  mapsUrl: c.mapsUrl,
  mapsCta: 'Buka di Google Maps',
  photo: '/images/graha/kantor.webp',
  photoAlt: 'Ruang tunggu kantor pemasaran dengan maket kawasan di meja tengah',
}

export interface SampleUnit {
  name: string
  location: string
  what: string
  time: string
  cta: string
  href: string
}

/** Unit contoh per proyek. Nama dan lokasi diambil dari data proyek. */
function unit(slug: string, what: string, time: string, interest = false): SampleUnit {
  const p = getProject(slug)
  const name = p?.name ?? slug
  return {
    name,
    location: p?.location ?? '',
    what,
    time,
    cta: interest ? 'Daftar minat' : 'Atur kunjungan',
    href: waLink(
      interest
        ? `Halo Graha, saya ingin mendaftar minat untuk ${name}.`
        : `Halo Graha, saya ingin mengatur kunjungan ke unit contoh ${name}.`,
    ),
  }
}

export const sampleUnits = {
  heading: ['Unit contoh', 'di lokasi'],
  lead: 'Kabari kami sehari sebelumnya agar unit contoh disiapkan dan tim kami menunggu di lokasi.',
  whatLabel: 'Yang bisa dilihat',
  timeLabel: 'Jadwal',
  items: [
    unit('graha-kenari', 'Unit contoh tipe 72, jalan utama, dan taman tahap 1', 'Sabtu dan Minggu, 09.00 sampai 16.00. Hari lain dengan janji.'),
    unit('taman-sembada', 'Unit siap huni tahap 2 dan lingkungan yang sudah dihuni', 'Senin sampai Sabtu dengan janji.'),
    unit('swarna-hills', 'Belum ada unit contoh. Presentasi dan maket di kantor pemasaran.', 'Sesuai jam layanan kantor.', true),
  ],
}

const TOPIC = 'topic'

export const contactForm = {
  heading: ['Kirim', 'pesan'],
  lead: 'Pesan Anda dikirim ke WhatsApp tim kami, lengkap dengan topik dan proyek yang dipilih, jadi Anda tidak perlu mengulang cerita.',
  title: 'Formulir pesan',
  intro: 'Halo Graha, saya {name} ingin menghubungi tim Graha.',
  fields: [
    {
      name: TOPIC,
      label: 'Topik',
      type: 'choice',
      options: ['Kunjungan unit contoh', 'Konsultasi KPR', 'Kemitraan', 'Lainnya'],
      defaultValue: 'Kunjungan unit contoh',
    },
    { name: 'name', label: 'Nama lengkap', type: 'text' },
    { name: 'phone', label: 'Nomor WhatsApp', type: 'tel' },
    {
      name: 'project',
      label: 'Proyek',
      type: 'select',
      options: ['Graha Kenari Residence', 'Taman Sembada', 'Swarna Hills', 'Belum tahu, minta saran'],
      defaultValue: 'Graha Kenari Residence',
    },
    {
      name: 'date',
      label: 'Waktu yang nyaman untuk dihubungi',
      labelWhen: { field: TOPIC, map: { 'Kunjungan unit contoh': 'Rencana tanggal kunjungan' } },
      type: 'date',
    },
    { name: 'message', label: 'Pesan', type: 'textarea' },
  ] satisfies WaField[],
}

export const contactFaq = {
  heading: ['Sebelum', 'menghubungi'],
  items: [
    {
      q: 'Berapa lama pesan WhatsApp dibalas?',
      a: 'Pada jam layanan biasanya dalam 30 menit. Pesan di luar jam layanan kami balas keesokan paginya.',
    },
    {
      q: 'Bisakah tur unit lewat video call?',
      a: 'Bisa. Jadwalkan lewat WhatsApp, tim kami akan menunjukkan unit contoh dan lingkungannya secara langsung.',
    },
    {
      q: 'Apakah konsultasi dan simulasi KPR berbayar?',
      a: 'Tidak. Konsultasi, simulasi cicilan, dan pengecekan berkas awal tidak dipungut biaya.',
    },
  ] satisfies Faq[],
}
