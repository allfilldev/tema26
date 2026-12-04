/** Konten halaman Tentang Kami. Copy persis dari mockup Tentang. Angka dan nama orang adalah mock (PRD 7). */

const img = (name: string) => `/images/graha/${name}.webp`

export interface CompanyStat {
  value: number
  prefix?: string
  suffix?: string
  /** Pemisah ribuan id-ID (2012 tidak dikelompokkan). */
  grouped?: boolean
  label: string
}

export interface HistoryItem {
  year: string
  title: string
  body: string
  image: string
}

export interface ValueItem {
  name: string
  body: string
}

export interface Person {
  name: string
  role: string
  image: string
  alt: string
}

export interface LegalDoc {
  name: string
  status: string
}

export interface CsrProgram {
  meta: string
  title: string
  body: string
  image: string
}

export const company = {
  hero: {
    title: ['Tentang', 'Graha'],
    lead: 'Pengembang perumahan subsidi dan menengah di Semarang sejak 2012.',
    image: img('tentang-hero'),
    alt: 'Tim Graha meninjau lokasi proyek bersama pengawas lapangan, pagi hari',
  },
  profile: {
    label: '01 · Profil',
    statement:
      'Kami percaya rumah yang baik dimulai jauh sebelum pondasi pertama, dari lahan yang legal, perencanaan yang jujur, dan janji yang bisa ditepati.',
    paragraphs: [
      'PT Graha Karya Lestari berdiri di Semarang pada 2012. Proyek pertama kami, Graha Asri di Pudakpayung, selesai dan diserahterimakan pada 2019. Sejak itu kami mengembangkan lima kawasan untuk keluarga muda dan pembeli rumah pertama.',
      'Tim kami kecil dan dekat dengan lapangan. Direksi meninjau lokasi setiap minggu, dan pembeli bisa bertemu langsung dengan tim teknik saat pemeriksaan unit sebelum serah terima.',
    ],
  },
  stats: [
    { value: 2012, grouped: false, label: 'Tahun berdiri' },
    { value: 5, label: 'Proyek perumahan' },
    { value: 1200, suffix: '+', label: 'Unit diserahterimakan' },
    { value: 40, suffix: ' ha', label: 'Lahan dikembangkan' },
  ] satisfies CompanyStat[],
  historyIntro: {
    title: ['Perjalanan', 'kami'],
    lead: 'Empat belas tahun, lima kawasan, dan satu cara kerja yang tidak berubah.',
  },
  history: [
    {
      year: '2012',
      title: 'Graha berdiri',
      body: 'PT Graha Karya Lestari didirikan di Semarang dan memulai proyek pertama, Graha Asri di Pudakpayung.',
      image: img('sejarah-2012'),
    },
    {
      year: '2016',
      title: 'Townhouse pertama',
      body: 'Bukit Laras Townhouse diluncurkan di Banyumanik untuk keluarga yang butuh ruang lebih.',
      image: img('sejarah-2016'),
    },
    {
      year: '2019',
      title: 'Graha Asri selesai',
      body: 'Seluruh unit Graha Asri diserahterimakan, dan pengelolaan kawasan diserahkan kepada warga.',
      image: img('sejarah-2019'),
    },
    {
      year: '2021',
      title: 'Rumah subsidi pertama',
      body: 'Taman Sembada di Ungaran dibuka untuk pembeli rumah pertama dengan KPR subsidi.',
      image: img('sejarah-2021'),
    },
    {
      year: '2024',
      title: 'Graha Kenari dimulai',
      body: 'Bukit Laras terjual habis, dan pembangunan Graha Kenari Residence dimulai di Tembalang.',
      image: img('sejarah-2024'),
    },
    {
      year: '2026',
      title: 'Swarna Hills',
      body: 'Groundbreaking Swarna Hills di Mijen, kawasan kelima kami.',
      image: img('sejarah-2026'),
    },
  ] satisfies HistoryItem[],
  vision: {
    label: '02 · Visi',
    text: 'Menjadi pengembang perumahan yang paling bisa dipercaya di Semarang, untuk keluarga dari berbagai kemampuan.',
  },
  mission: {
    label: '03 · Misi',
    items: [
      'Memasarkan proyek hanya setelah legalitasnya tuntas.',
      'Melaporkan progres pembangunan secara rutin dan apa adanya.',
      'Memakai standar bangunan yang sama untuk rumah subsidi maupun menengah.',
      'Menyelesaikan setiap keluhan dalam masa pemeliharaan.',
    ],
  },
  valuesIntro: {
    title: ['Nilai yang', 'kami pegang'],
    lead: 'Empat kata yang kami pakai untuk memutuskan apa pun, dari memilih lahan sampai menjawab keluhan.',
  },
  values: [
    { name: 'Jelas', body: 'Dokumen, harga, dan jadwal kami sampaikan apa adanya sejak pertemuan pertama.' },
    { name: 'Teliti', body: 'Setiap tahap diperiksa sebelum lanjut, dari pondasi sampai cat akhir.' },
    { name: 'Terbuka', body: 'Progres dilaporkan rutin, termasuk saat ada keterlambatan dan alasannya.' },
    { name: 'Tuntas', body: 'Catatan setelah serah terima kami selesaikan dalam masa pemeliharaan.' },
  ] satisfies ValueItem[],
  teamIntro: {
    title: ['Orang di', 'balik Graha'],
    lead: 'Direksi dan tim inti yang bertanggung jawab atas setiap proyek.',
  },
  team: [
    { name: 'Hendra Wibisono', role: 'Direktur Utama', image: img('tim-01'), alt: 'Potret Hendra Wibisono, Direktur Utama' },
    { name: 'Ratna Kusumawati', role: 'Direktur Keuangan', image: img('tim-02'), alt: 'Potret Ratna Kusumawati, Direktur Keuangan' },
    { name: 'Bagus Santoso', role: 'Direktur Teknik', image: img('tim-03'), alt: 'Potret Bagus Santoso, Direktur Teknik' },
    { name: 'Maya Pratiwi', role: 'Kepala Pemasaran', image: img('tim-04'), alt: 'Potret Maya Pratiwi, Kepala Pemasaran' },
  ] satisfies Person[],
  quote: {
    label: 'Catatan dari pendiri',
    text: 'Pembeli rumah pertama menitipkan tabungan terbesar mereka kepada kami. Karena itu kami tidak memasarkan apa pun sebelum dokumennya siap.',
    author: 'Hendra Wibisono, Direktur Utama',
  },
  legal: {
    label: '04 · Legalitas perusahaan',
    lead: 'Salinan dokumen perusahaan dan setiap proyek bisa Anda periksa langsung di kantor pemasaran.',
    docs: [
      { name: 'Akta pendirian dan pengesahan badan hukum', status: 'Tersedia' },
      { name: 'Nomor Induk Berusaha (NIB)', status: 'Terdaftar' },
      { name: 'NPWP badan usaha', status: 'Terdaftar' },
      { name: 'Keanggotaan asosiasi pengembang', status: 'Aktif' },
      { name: 'Sertifikat dan PBG setiap proyek', status: 'Di halaman proyek' },
    ] satisfies LegalDoc[],
  },
  csrIntro: {
    title: ['Kepedulian'],
    lead: 'Program kecil yang kami jalankan bersama warga di sekitar proyek.',
  },
  csr: [
    {
      meta: 'Komunitas · 2025',
      title: 'Renovasi musala warga di Tembalang',
      body: 'Atap dan tempat wudu musala di samping lokasi Graha Kenari diperbaiki bersama pengurus RW.',
      image: img('peduli-01'),
    },
    {
      meta: 'Lingkungan · 2026',
      title: 'Pohon peneduh di jalan akses Mijen',
      body: 'Penanaman pohon di sepanjang jalan menuju Swarna Hills bersama karang taruna setempat.',
      image: img('peduli-02'),
    },
    {
      meta: 'Pendidikan · 2024',
      title: 'Beasiswa untuk anak pekerja proyek',
      body: 'Bantuan biaya sekolah tahunan untuk anak tukang dan mandor yang bekerja di proyek kami.',
      image: img('peduli-03'),
    },
  ] satisfies CsrProgram[],
  cta: {
    title: 'Lihat sendiri cara kami membangun',
    image: img('tentang-cta'),
    primary: { label: 'Jadwalkan kunjungan', href: '/kontak' },
    secondary: { label: 'Lihat proyek', href: '/proyek' },
  },
}
