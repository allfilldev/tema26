/** Konfigurasi situs dan kontak (PRD 13). Kontak memakai data All Fill Dev karena tema showcase. */
export const site = {
  name: 'Graha',
  company: 'PT Graha Karya Lestari',
  fullName: 'Graha · PT Graha Karya Lestari',
  tagline: 'Pengembang perumahan subsidi dan menengah di Semarang sejak 2012.',
  /** Nomor tema menyusul. */
  url: 'https://temaN.allfilldev.com',
  locale: 'id_ID',
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    mapsUrl: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    hours: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
    instagram: '@allfilldev',
    instagramUrl: 'https://www.instagram.com/allfilldev',
  },
  /** Pesan WhatsApp umum dari Header dan CTA tanpa konteks khusus. */
  waDefault: 'Halo Graha, saya ingin bertanya tentang proyek perumahan Graha.',
  nav: [
    { key: 'proyek', label: 'Proyek', href: '/proyek' },
    { key: 'tentang', label: 'Tentang', href: '/tentang' },
    { key: 'kemitraan', label: 'Kemitraan', href: '/kemitraan' },
  ],
  footerIndex: [
    { label: 'Beranda', href: '/' },
    { label: 'Proyek', href: '/proyek' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Kemitraan', href: '/kemitraan' },
    { label: 'Kontak', href: '/kontak' },
  ],
  /** CTA pesan tema All Fill Dev (ShowcaseCTA). */
  studio: {
    name: 'All Fill Dev',
    url: 'https://allfilldev.com',
    whatsapp: '62895326422692',
    message:
      'Halo All Fill Dev, saya sudah melihat katalog tema dan ingin konsultasi memilih tema yang cocok untuk usaha saya.',
    label: 'Chat WhatsApp Sekarang',
    ariaLabel: 'Pesan tema dari All Fill Dev',
  },
} as const
