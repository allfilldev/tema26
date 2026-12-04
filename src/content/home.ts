import { banks } from './banks'
import type { WaField } from '@/components/WaForm'
import type { Faq } from './types'
import { homeProjects } from './projects'

const img = (name: string) => `/images/graha/${name}.webp`

/** Satu slide hero Beranda. `lines` adalah baris copy persis seperti mockup. */
export interface HeroSlide {
  label: string
  cta: string
  href: string
  image: string
  lines: string[]
}

export const heroTitle = 'Graha, pengembang perumahan subsidi dan menengah di Semarang'

export const heroSlides: HeroSlide[] = [
  {
    label: '01 / 04 · Graha Kenari Residence, Tembalang',
    cta: 'Lihat Graha Kenari',
    href: '/proyek/graha-kenari',
    image: img('hero-01'),
    lines: ['Graha Kenari sedang kami bangun', 'di Tembalang. Setiap bulan, Anda', 'menerima foto dan progres', 'lapangannya tanpa perlu datang.'],
  },
  {
    label: '02 / 04 · Taman Sembada, Ungaran',
    cta: 'Lihat Taman Sembada',
    href: '/proyek',
    image: img('hero-02'),
    lines: ['Rumah pertama yang siap', 'ditempati di Ungaran. Proses', 'KPR subsidinya kami dampingi', 'dari berkas pertama sampai akad.'],
  },
  {
    label: '03 / 04 · Swarna Hills, Mijen',
    cta: 'Daftar minat',
    href: '#kontak',
    image: img('hero-03'),
    lines: ['Swarna Hills di Mijen baru kami', 'pasarkan setelah sertifikat dan', 'PBG-nya terbit. Daftar minat', 'untuk mendapat kabar pertama.'],
  },
  {
    label: '04 / 04 · Bukit Laras Townhouse, Banyumanik',
    cta: 'Baca kata penghuni',
    href: '#testimoni',
    image: img('hero-04'),
    lines: ['Bukit Laras kini sudah dihuni.', 'Setiap unit kami periksa', 'bersama pemiliknya sebelum', 'kunci diserahkan.'],
  },
]

export const about = {
  label: '01 · Tentang Graha',
  paragraphs: [
    'Sejak 2012 kami mengembangkan perumahan untuk keluarga muda di Semarang dan sekitarnya. Lokasinya kami pilih dekat sekolah, kantor, dan akses tol, lalu kami bangun dengan rapi.',
    'Dari rumah subsidi sampai hunian menengah, setiap proyek memakai standar yang sama: dokumen lengkap, jadwal yang jujur, dan serah terima yang diperiksa bersama.',
  ],
  hint: 'Arahkan dan klik untuk melihat proyek',
}

/** Tile melayang: indeks proyek di `homeProjects`, posisi, rotasi, kedalaman parallax, durasi melayang (dari mockup). */
export interface Tile {
  project: number
  image: string
  left: string
  top: string
  width: string
  rx: number
  ry: number
  rz: number
  depth: number
  duration: string
}

export const tiles: Tile[] = [
  { project: 0, image: img('tile-01'), left: '2%', top: '60px', width: '260px', rx: 18, ry: -22, rz: -6, depth: 30, duration: '7s' },
  { project: 1, image: img('tile-02'), left: '24%', top: '300px', width: '220px', rx: -12, ry: 16, rz: 8, depth: 50, duration: '9s' },
  { project: 2, image: img('tile-03'), left: '44%', top: '40px', width: '300px', rx: 22, ry: 12, rz: -4, depth: 20, duration: '8s' },
  { project: 3, image: img('tile-04'), left: '66%', top: '220px', width: '240px', rx: -16, ry: -18, rz: 10, depth: 60, duration: '10s' },
  { project: 0, image: img('tile-05'), left: '82%', top: '30px', width: '200px', rx: 10, ry: 24, rz: -10, depth: 35, duration: '7.5s' },
  { project: 1, image: img('tile-06'), left: '8%', top: '430px', width: '230px', rx: -20, ry: 10, rz: 6, depth: 45, duration: '8.5s' },
  { project: 2, image: img('tile-07'), left: '56%', top: '470px', width: '260px', rx: 14, ry: -14, rz: -8, depth: 25, duration: '9.5s' },
]

export const stats = [
  { value: 2012, label: 'Tahun berdiri', static: true },
  { value: 5, label: 'Proyek perumahan' },
  { value: 1200, suffix: '+', label: 'Unit diserahterimakan' },
  { value: 40, suffix: ' ha', label: 'Lahan dikembangkan' },
] as const

export const projectsIntro = {
  title: ['Proyek', 'kami'],
  body: 'Empat lokasi di Semarang dan Kabupaten Semarang. Pilih status untuk melihat proyek yang sedang dipasarkan, dibangun, atau sudah siap huni.',
}

export const steps = {
  title: ['Cara kami', 'membangun'],
  body: 'Tiga hal yang kami jaga di setiap proyek, dari tahap perizinan sampai kunci diserahkan.',
  items: [
    {
      no: '1',
      title: 'Legalitas tuntas lebih dulu',
      body: 'Setiap proyek kami pasarkan setelah sertifikat induk dan PBG terbit. Salinan dokumennya bisa Anda periksa di kantor pemasaran.',
      image: img('cara-legal'),
      alt: 'Map dokumen legalitas di meja kantor pemasaran',
    },
    {
      no: '2',
      title: 'Progres yang terbuka',
      body: 'Pembeli menerima laporan bulanan berisi foto lapangan dan persentase pekerjaan, jadi Anda tahu kapan rumah siap tanpa menebak.',
      image: img('cara-progres'),
      alt: 'Pengawas lapangan memotret progres pembangunan',
    },
    {
      no: '3',
      title: 'Serah terima yang rapi',
      body: 'Unit diperiksa bersama sebelum kunci diserahkan. Catatan perbaikan kami selesaikan dulu, lalu berlaku masa pemeliharaan.',
      image: img('cara-serah'),
      alt: 'Penyerahan kunci di depan pintu rumah baru',
    },
  ],
}

export const legal = {
  label: '02 · Legalitas dan pembiayaan',
  body: 'Dokumen setiap proyek terbuka untuk diperiksa. Pembelian bisa tunai bertahap atau KPR melalui bank mitra.',
  items: ['SHM dipecah per unit', 'PBG terbit sebelum pemasaran', 'Anggota asosiasi pengembang', 'Garansi struktur dan masa pemeliharaan'],
  banksLabel: 'Bank mitra KPR',
  banks,
}

export const statement = {
  text: 'Kami membangun lingkungan untuk ditinggali lama',
  image: img('statement'),
  cta: { label: 'Tentang Graha', href: '/tentang' },
}

export const progress = {
  label: '03 · Progres pembangunan',
  title: ['Dilaporkan', 'setiap bulan'],
  body: 'Pembeli unit inden menerima foto lapangan dan persentase pekerjaan setiap bulan. Ringkasannya kami tampilkan di sini.',
  cta: { label: 'Semua laporan progres', href: '/proyek/graha-kenari#progres' },
  image: img('progres-kenari'),
  alt: 'Pekerjaan atap blok B Graha Kenari, pekerja dengan helm, langit cerah',
  project: 'Graha Kenari Residence',
  month: 'November 2026',
  overall: 62,
  items: [
    { name: 'Struktur blok A', value: 'Selesai' },
    { name: 'Atap blok B', value: '80%' },
    { name: 'Jalan utama tahap 1', value: '45%' },
  ],
}

export const flow = {
  title: ['Lima langkah', 'sampai serah terima'],
  body: 'Prosesnya sama untuk rumah subsidi maupun komersial. Tim kami mendampingi dari konsultasi pertama.',
  items: [
    { no: '01', title: 'Konsultasi', body: 'Ceritakan kebutuhan dan anggaran lewat WhatsApp atau di kantor pemasaran.' },
    { no: '02', title: 'Survei lokasi', body: 'Lihat unit contoh dan lingkungan bersama tim kami, termasuk akhir pekan.' },
    { no: '03', title: 'Booking unit', body: 'Pilih kavling dan bayar tanda jadi untuk mengunci unit pilihan Anda.' },
    { no: '04', title: 'Proses KPR', body: 'Kami bantu siapkan berkas dan mengajukannya ke bank mitra.' },
    { no: '05', title: 'Akad dan serah terima', body: 'Akad di notaris, lalu unit diperiksa bersama sebelum kunci diserahkan.' },
  ],
}

export const testimonialsIntro = { label: '04 · Kata penghuni' }

export const kabarIntro = { title: ['Kabar dari', 'lapangan'] }

export const faqTitle = ['Pertanyaan', 'yang sering', 'muncul']

export const homeFaqs: Faq[] = [
  {
    q: 'Apakah tersedia rumah subsidi?',
    a: 'Ya. Taman Sembada di Ungaran melayani KPR subsidi untuk pembeli yang memenuhi syarat pemerintah, seperti batas penghasilan dan belum memiliki rumah.',
  },
  {
    q: 'Berapa uang muka rumah komersial?',
    a: 'Tergantung proyek dan ketentuan bank. Tim kami menghitung simulasi uang muka dan cicilan sesuai unit yang Anda pilih.',
  },
  {
    q: 'Sertifikat apa yang saya terima?',
    a: 'Setiap unit memakai SHM yang dipecah dari sertifikat induk. Salinan dokumen proyek bisa dilihat di kantor pemasaran.',
  },
  {
    q: 'Bisakah survei lokasi di akhir pekan?',
    a: 'Bisa. Kantor pemasaran buka Senin sampai Sabtu. Hubungi kami dulu agar unit contoh disiapkan.',
  },
  {
    q: 'Berapa lama proses KPR?',
    a: 'Umumnya beberapa minggu sejak berkas lengkap, tergantung bank. Kami membantu menyiapkan berkas dan memantau prosesnya.',
  },
]

export const visit = {
  title: ['Jadwalkan', 'kunjungan'],
  body: 'Ceritakan rumah yang Anda cari. Tim kami akan menghubungi Anda lewat WhatsApp untuk mengatur waktu survei.',
  waMessage: 'Halo Graha, saya ingin menjadwalkan kunjungan ke proyek Graha.',
  waLabel: 'Chat WhatsApp',
  form: {
    title: 'Formulir kunjungan',
    intro: 'Halo Graha, saya {name}, ingin menjadwalkan kunjungan.',
    submitLabel: 'Kirim lewat WhatsApp',
    fields: [
      { name: 'name', label: 'Nama lengkap', type: 'text', required: true },
      { name: 'phone', label: 'Nomor WhatsApp', type: 'tel', required: true },
      {
        name: 'projects',
        label: 'Proyek yang diminati',
        messageLabel: 'Proyek',
        type: 'checkboxes',
        options: homeProjects.map((p) => p.name),
      },
      { name: 'date', label: 'Rencana tanggal kunjungan', messageLabel: 'Rencana kunjungan', type: 'date' },
      { name: 'message', label: 'Pesan', type: 'textarea' },
    ] satisfies WaField[],
  },
}
