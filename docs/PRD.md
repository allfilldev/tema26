# PRD: Graha · Tema Company Profile Developer Perumahan

4 Desember 2026 · Alan

## 1. Ringkasan

Graha adalah tema showcase kategori Company Profile di allfilldev.com/tema. Website ini untuk developer perumahan kecil sampai menengah yang punya beberapa proyek dan butuh situs resmi untuk membangun kepercayaan calon pembeli, bank, dan mitra. Brand, perusahaan (PT Graha Karya Lestari), proyek, dan angkanya mock.

Gaya visualnya simple, minimalis, dan mewah dengan acuan storeyarchitecture.co.uk: hitam putih tanpa aksen warna, grotesk rapat, judul raksasa, foto besar, dan motion halus.

**Tujuan**
- Jadi contoh nyata untuk calon klien All Fill Dev di niche properti.
- Menunjukkan pola yang jarang ada di situs developer lain: status dan progres proyek yang transparan, legalitas yang jelas, siteplan ketersediaan kavling, simulasi KPR, dan WhatsApp kontekstual.
- Live di `temaN.allfilldev.com` (nomor tema belum ditentukan).

**Ukuran berhasil**
- `pnpm build` lolos tanpa error dan peringatan tipe.
- Lighthouse mobile: Performance 90 ke atas, Accessibility 95 ke atas, SEO 100.
- LCP di bawah 2,5 detik di 4G, CLS di bawah 0,1.
- Semua tombol WhatsApp membuka `wa.me/62895326422692` dengan pesan yang sesuai konteks.
- Tampilan benar di lebar 375, 768, 1280, dan 1440 px.

## 2. Sumber acuan

| Sumber | Lokasi |
| --- | --- |
| Mockup lengkap (desktop, dengan motion dan foto) | Canvas Graha, page `graha`: https://claude.ai/artifact/WUSHvocDdx4fAaX3ac5MeD |
| Riset referensi dan keputusan | Project Menyala: `graha/Riset-Referensi-Graha.md` |
| Prompt aset | Project Menyala: `graha/Prompt-Generate-Gambar-Graha.md` |
| Aset final (63 webp) | `graha-assets.zip`, file mentah di `Company-Profile/_assets/graha/` |
| Pola build | `E-Commerce/karsa-kriya` (struktur), `E-Commerce/kirana-parfum` (Logo), `E-Commerce/bingkis-hampers` (ShowcaseCTA) |

Mockup adalah sumber kebenaran untuk layout, copy, dan motion. Kalau ada yang tidak jelas di PRD ini, ikuti mockup.

## 3. Ruang lingkup

**Termasuk**
- 6 halaman sesuai mockup: Beranda, Tentang Kami, Proyek, Detail Proyek (Graha Kenari Residence), Kemitraan, Kontak.
- 2 halaman tambahan tanpa mockup, mengikuti pola yang sama: Kabar (daftar dan detail) dan Karier (satu halaman sederhana).
- Halaman 404.
- Versi responsif untuk semua halaman (aturan di bagian 9, karena mockup mobile belum ada).
- Motion system ala Storey, dengan dukungan reduced motion.
- Semua form dan CTA lewat WhatsApp prefill.
- SEO dasar, sitemap, robots, dan JSON-LD.
- ShowcaseCTA All Fill Dev dan deploy ke VPS lewat pm2.

**Tidak termasuk**
- CMS atau admin panel. Semua konten ada di file TypeScript.
- Backend, database, dan pengiriman form ke server atau email.
- Multi bahasa.
- Peta interaktif berbasis Google Maps. Peta digambar sebagai SVG statis dengan link ke Google Maps.
- Halaman detail untuk proyek selain Graha Kenari.
- Analitik dan pixel iklan (bisa ditambah nanti).

## 4. Arsitektur

### Stack

| Bagian | Pilihan |
| --- | --- |
| Framework | Next.js 15.5, App Router |
| UI | React 19, Server Components sebagai default |
| Bahasa | TypeScript ~5.9 (TypeScript 7 belum kompatibel) |
| Styling | Tailwind CSS 4, token di blok `@theme` pada `globals.css` |
| Package manager | pnpm 10 |
| Font | Inter Tight (400, 500) dan JetBrains Mono (400), self-host lewat `next/font/local` dari `src/fonts` |
| Smooth scroll | `lenis` |
| Gambar | `next/image`, file webp di `public/images/graha/` |
| Runtime produksi | `next start` di belakang Nginx, dikelola pm2 |

Tidak memakai GSAP, Framer Motion, atau library slider. Semua animasi cukup dengan CSS, IntersectionObserver, dan sedikit state React, sama seperti di mockup.

### Prinsip

- Semua halaman dirender statis saat build (SSG). Tidak ada fetch data saat runtime.
- Server Component untuk semua section statis. Client Component hanya untuk bagian yang butuh state, event, atau API browser.
- Konten terpisah dari komponen: data di `src/content`, tampilan di `src/sections` dan `src/components`.
- Satu sistem motion yang dipakai ulang di semua halaman, bukan animasi per section.

### Struktur folder

```text
graha/
  public/
    brand/allfilldev-logo.png
    images/graha/            63 file webp dari graha-assets.zip
    og/                      gambar Open Graph per halaman
  src/
    app/
      layout.tsx             font, Header, Footer, ShowcaseCTA, SmoothScroll
      page.tsx               Beranda
      tentang/page.tsx
      proyek/page.tsx
      proyek/[slug]/page.tsx
      kemitraan/page.tsx
      kontak/page.tsx
      kabar/page.tsx
      kabar/[slug]/page.tsx
      karier/page.tsx
      not-found.tsx
      sitemap.ts
      robots.ts
      globals.css
    components/              komponen umum dan primitive motion
    sections/                section per halaman (home/, tentang/, proyek/, detail/, ...)
    content/
      site.ts                kontak, url, navigasi
      company.ts             profil, angka, sejarah, visi misi, nilai, tim, legalitas, kepedulian
      projects.ts            proyek, tipe unit, fasilitas, lokasi, siteplan, progres, legalitas proyek
      home.ts                slide hero, langkah, alur pembelian
      testimonials.ts
      posts.ts               kabar dan artikel
      faqs.ts
      partners.ts            jenis kemitraan, kriteria lahan, alur, logo mitra
      careers.ts
    lib/
      wa.ts                  pembuat link WhatsApp
      kpr.ts                 rumus cicilan anuitas
      format.ts              format Rupiah dan angka
      seo.ts                 helper metadata dan JSON-LD
    fonts/
```

### Route

| Route | Halaman | Render |
| --- | --- | --- |
| `/` | Beranda | SSG |
| `/tentang` | Tentang Kami | SSG |
| `/proyek` | Daftar proyek | SSG |
| `/proyek/[slug]` | Detail proyek, saat ini hanya `graha-kenari` | SSG lewat `generateStaticParams`, `dynamicParams = false` |
| `/kemitraan` | Kemitraan | SSG |
| `/kontak` | Kontak | SSG |
| `/kabar` | Daftar kabar dan artikel | SSG |
| `/kabar/[slug]` | Detail kabar | SSG |
| `/karier` | Karier | SSG |

Proyek tanpa data `detail` tidak punya halaman detail. Kartunya mengarah ke WhatsApp atau `/kontak`, sama seperti di mockup.

### Client Component

| Komponen | Dipakai di | Tugas |
| --- | --- | --- |
| `SmoothScroll` | layout | Inisialisasi Lenis, mati saat reduced motion |
| `Header` | layout | Warna mengikuti section di bawahnya (`data-tone`), menu mobile |
| `Reveal`, `RevealGroup` | semua halaman | Menambah kelas `in` saat elemen masuk viewport (sekali) |
| `HeroSlider` | Beranda | 4 slide, 6 detik, segmen progres, copy dan CTA ikut berganti |
| `ProjectTiles` | Beranda | Tile proyek melayang 3D dengan parallax kursor |
| `Counter` | Beranda, Tentang | Angka naik saat terlihat |
| `ProjectFilter` | Beranda, Proyek | Filter status proyek |
| `TestimonialSlider` | Beranda | 3 testimoni, 8 detik, tombol sebelumnya dan berikutnya |
| `Accordion` | FAQ di beberapa halaman | Buka tutup dengan animasi tinggi |
| `UnitTypeTabs` | Detail | Tab 3 tipe unit |
| `Siteplan` | Detail | 120 kavling, pilih kavling, panel info, WA prefill |
| `KprSimulator` | Detail | Pilih tipe, DP, tenor, hitung cicilan |
| `StickySubnav` | Detail | Navigasi bagian halaman yang menempel |
| `MapPins` | Proyek | Pin berdenyut di atas peta SVG |
| `WaForm` | Beranda, Kemitraan, Kontak | Form dengan validasi ringan, membuka WhatsApp |

Section lain (teks, kartu statis, grid foto) tetap Server Component dan dibungkus `Reveal` bila perlu animasi.

## 5. Motion system

Semua motion di-port dari mockup. Durasi dan easing dijadikan token supaya konsisten.

| Token | Nilai |
| --- | --- |
| `--ease-out` | `cubic-bezier(.2,.7,.2,1)` |
| `--ease-expo` | `cubic-bezier(.19,1,.22,1)` |
| `--ease-clip` | `cubic-bezier(.77,0,.18,1)` |
| Reveal teks dan blok | opacity dan translateY 40 px, 1 sampai 1,1 detik |
| Mask per baris atau kata | translateY 112% ke 0, 1,25 detik, jeda 0,06 sampai 0,08 detik |
| Clip foto | `clip-path inset(100% 0 0 0)` ke 0, 1,4 detik, foto zoom 1,2 ke 1 |
| Garis | scaleX 0 ke 1, 1,8 detik |

**Pola yang dipakai**

| Pola | Implementasi |
| --- | --- |
| Smooth scroll | Lenis, `lerp` sekitar 0,1, mati di reduced motion |
| Reveal sekali | IntersectionObserver dengan `rootMargin: 0px 0px -10% 0px`, lalu unobserve |
| Judul per baris | Komponen `SplitLines` menerima array baris, bukan memecah teks otomatis |
| Judul per kata | Komponen `SplitWords` untuk judul statement dan kutipan |
| Parallax foto | CSS `animation-timeline: view()` dengan `@supports`. Di browser tanpa dukungan, foto diam |
| Header berganti warna | Setiap section punya `data-tone="dark"` atau `"light"`, Header membaca section di posisi 48 px dari atas |
| Slider hero dan testimoni | `setInterval`, segmen progres memakai animasi CSS yang di-restart per slide |
| Tile 3D | `perspective`, `transform` per tile, variabel `--mx` dan `--my` dari posisi kursor, animasi melayang di properti `translate` |
| Hover | Panah tombol geser 5 px, foto zoom 1,04, garis bawah menu |

**Aturan**
- Dengan `prefers-reduced-motion: reduce`, semua animasi dan transisi mati dan semua konten langsung terlihat. Lenis tidak diinisialisasi.
- Konten harus tetap terlihat kalau JavaScript gagal. Kelas penyembunyi hanya aktif setelah komponen mount (pola `armed` di mockup).
- Animasi hanya memakai `transform`, `opacity`, dan `clip-path`. Jangan animasikan `width`, `height`, atau `top`.
- Hero slider berhenti saat tab tidak aktif (`document.visibilityState`).

## 6. Design token

### Warna

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--color-ink` | `#0A0A0A` | Teks utama, tombol, section gelap |
| `--color-paper` | `#FFFFFF` | Latar utama |
| `--color-surface` | `#F3F4F5` | Panel form, simulasi KPR, siteplan |
| `--color-line` | `#E4E4E6` | Garis pemisah |
| `--color-line-strong` | `#D4D5D8` | Border tombol sekunder |
| `--color-muted` | `#6B6E73` | Label, teks sekunder |
| `--color-body` | `#3D3F43` | Paragraf panjang |
| `--color-dark-2` | `#26282C` | Garis dan placeholder di section gelap |
| `--color-dark-muted` | `#9A9DA2` | Teks sekunder di section gelap |
| `--color-booked` | `#B5B7BB` | Kavling dipesan |
| `--color-logo` | `#0A0A0A` | Logo di header terang |
| `--color-logo-light` | `#FFFFFF` | Logo di header gelap dan footer |

Tidak ada warna aksen. Status kavling dibedakan dengan isi dan border (putih bergaris, abu, hitam), bukan warna saja.

### Tipografi

| Peran | Font | Ukuran desktop | Catatan |
| --- | --- | --- | --- |
| Display H1 halaman | Inter Tight 400 | `clamp(80px, 11vw, 168px)` | line-height 0,9, tracking -0,055em |
| H2 section besar | Inter Tight 400 | `clamp(56px, 8vw, 112px)` | line-height 0,94, tracking -0,05em |
| H2 section kecil | Inter Tight 400 | `clamp(48px, 6vw, 88px)` | line-height 0,95 |
| Pernyataan | Inter Tight 400 | `clamp(32px, 3.6vw, 52px)` | line-height 1,12 |
| Hero slider | Inter Tight 400 | 36 px | line-height 1,14 |
| Body besar | Inter Tight 400 | 20 sampai 24 px | line-height 1,3 sampai 1,45 |
| Body | Inter Tight 400 | 16 sampai 17 px | line-height 1,5 |
| Label | JetBrains Mono 400 | 12 sampai 13 px | penomoran section, status, tanggal |

Tracking body -0,01em. Semua halaman hanya punya satu H1. Di Beranda, H1 tetap tersembunyi secara visual dan hero slider memakai elemen `p`.

### Layout dan komponen

- Lebar maksimum 1440 px, gutter 40 px desktop, 20 px mobile.
- Jarak antar section 160 sampai 176 px desktop, 96 px mobile.
- Radius 0 di semua komponen.
- Tombol: kotak, padding 14 sampai 18 px, teks kiri dan ikon panah kanan. Varian hitam, putih, putih buram (`backdrop-filter`) di atas foto, dan bergaris.
- Grid foto: 4:3 untuk kartu, 3:2 untuk langkah dan sejarah, 16:10 untuk progres dan proyek selesai, 3:4 untuk potret.
- Logo: salin `Logo.tsx` dan blok `.afd-logo-mark` dari `kirana-parfum`. Logo adalah mask dari `/brand/allfilldev-logo.png` dengan warna `currentColor`, jadi ikut warna Header.

## 7. Model konten

Semua tipe ada di `src/content/types.ts`. Contoh inti:

```ts
type ProjectStatus = 'Sedang dibangun' | 'Siap huni' | 'Segera hadir' | 'Terjual habis'

interface Project {
  slug: string
  name: string
  location: string
  status: ProjectStatus
  type: string             // "Rumah 2 lantai, 3 KT"
  size: string             // "LT 90 sampai 120 m²"
  price: string            // "Mulai Rp 785 jt" atau teks status
  stock?: string           // "Sisa 18 dari 120 unit"
  description: string
  image: string            // /images/graha/proyek-kenari.webp
  tile?: string
  completed?: { years: string; units: string }
  cta: { label: string; href: string }
  detail?: ProjectDetail   // hanya Graha Kenari
}

interface ProjectDetail {
  summary: string
  facts: { label: string; value: string }[]
  unitTypes: UnitType[]
  facilities: { name: string; body: string; image: string }[]
  places: { name: string; minutes: number }[]
  siteplan: { blocks: { name: string; lots: Lot[] }[] }
  progress: { overall: number; month: string; items: { name: string; value: string }[]; reports: ProgressReport[] }
  payment: { name: string; body: string }[]
  documents: { name: string; status: string }[]
  faqs: Faq[]
}

interface UnitType {
  name: string             // "Kenari 72"
  price: number            // dalam juta, untuk simulasi KPR
  priceLabel: string
  stock: string
  specs: { label: string; value: string }[]
  image: string
  plans: [string, string]  // denah lantai 1 dan 2 (SVG)
}

interface Lot { code: string; type: string; status: 'Tersedia' | 'Dipesan' | 'Terjual' }
```

Data siteplan memakai pola yang sama dengan mockup (blok A, B, C masing-masing 40 kavling, 18 tersedia, 14 dipesan, 88 terjual). Tulis datanya sebagai array eksplisit, jangan dihitung acak, supaya hasil build stabil.

Angka di Beranda dan Tentang (2012, 5 proyek, 1.200+ unit, 40 ha) dan semua nama orang adalah mock. Copy diambil persis dari mockup.

## 8. Spesifikasi halaman

### Beranda `/`

| Section | Isi | Komponen |
| --- | --- | --- |
| Hero | 4 slide foto, copy dan CTA per slide, segmen progres, label proyek | `HeroSlider` |
| Tentang singkat | Section hitam, dua paragraf, tile proyek melayang dengan petunjuk "Arahkan dan klik" | `ProjectTiles` |
| Angka | 2012, 5, 1.200+, 40 ha | `Counter` |
| Proyek kami | Judul per baris, filter status, kartu 2 kolom zig-zag | `ProjectFilter` |
| Cara kami membangun | 3 baris bernomor besar dengan foto | `Reveal` |
| Legalitas dan pembiayaan | Daftar legalitas, 6 logo bank placeholder | `Reveal` |
| Statement | Foto parallax, judul per kata, tombol ke `/tentang` | `SplitWords` |
| Progres pembangunan | Section hitam, foto, bar 62%, daftar pekerjaan | `Counter` |
| Alur pembelian | 5 langkah dengan garis yang tergambar | `Reveal` |
| Testimoni | Foto, kutipan, avatar, segmen progres | `TestimonialSlider` |
| Kabar | 3 kartu zig-zag, link ke `/kabar` | `Reveal` |
| FAQ | 5 pertanyaan | `Accordion` |
| Jadwalkan kunjungan | Kontak dan form bernomor 01 sampai 05 | `WaForm` |

### Tentang Kami `/tentang`

Hero foto dengan judul per baris, profil dan angka, sejarah 6 tahun (2012 sampai 2026), visi dan 4 misi (section hitam), 4 nilai (Jelas, Teliti, Terbuka, Tuntas), 4 potret manajemen, kutipan pendiri per kata, legalitas perusahaan, 3 program kepedulian, CTA penutup dengan foto parallax.

### Proyek `/proyek`

Judul besar, peta SVG dengan 5 pin berdenyut (klik untuk lompat ke kartu), proyek yang sedang dipasarkan dengan filter status dan label sisa unit, proyek yang sudah dihuni (section hitam), CTA "Belum menemukan yang cocok?".

### Detail Proyek `/proyek/graha-kenari`

| Section | Isi | Interaksi |
| --- | --- | --- |
| Hero | Breadcrumb, status, judul, fakta singkat, CTA kunjungan dan WA | WA prefill nama proyek |
| Subnav | 8 tautan bagian | Menempel di bawah Header saat scroll |
| Ringkasan | Pernyataan dan 8 fakta | Reveal |
| Tipe unit | 3 tab, foto, 8 spesifikasi, harga, estimasi cicilan, 2 denah | Tab, WA prefill per tipe |
| Fasilitas | 6 kartu foto (section hitam) | Clip reveal |
| Lokasi dan akses | Peta SVG, 6 tujuan dengan waktu tempuh | Link Google Maps |
| Siteplan | 120 kavling, legenda dan jumlah, panel kavling terpilih | Pilih kavling, WA prefill kode kavling, CTA berubah sesuai status |
| Progres | 62% besar, bar, 4 laporan bulanan | Counter |
| Simulasi cicilan | Cara bayar dan panel simulasi | `KprSimulator` |
| Legalitas | Dokumen proyek dan tombol unduh brosur | Brosur PDF di `public/` |
| FAQ proyek | 3 pertanyaan | Accordion |
| CTA penutup | Foto parallax dan 2 tombol | WA prefill |

Rumus simulasi: anuitas, bunga ilustrasi 7,5% per tahun, `cicilan = P × r / (1 - (1 + r)^-n)`. Tampilkan catatan bahwa angka final mengikuti bank.

### Kemitraan `/kemitraan`

Hero, pernyataan dan 3 angka, 4 bentuk kerja sama dengan poin, kriteria lahan (section hitam), alur kerja sama 4 langkah, logo mitra placeholder, form kemitraan. Kolom "Lokasi dan luas lahan" hanya muncul saat jenis kerja sama "Pemilik lahan" dipilih.

### Kontak `/kontak`

Judul besar, 3 kanal kontak sebagai baris besar (WhatsApp, email, Instagram), kantor pemasaran dengan peta SVG dan foto, unit contoh per proyek (section hitam), form dengan pilihan topik (label tanggal berubah sesuai topik), FAQ.

### Kabar `/kabar` dan `/kabar/[slug]`

Belum ada mockup. Daftar memakai kartu kabar dari Beranda dalam grid 3 kolom dengan filter kategori (Proyek, Serah terima, Panduan). Detail memakai judul per baris, foto utama clip reveal, isi artikel 680 px, dan 3 kabar lain di bawah. Isi awal: 3 kabar dari Beranda.

### Karier `/karier`

Belum ada mockup. Satu halaman: pernyataan tentang tim, 3 nilai kerja, 3 lowongan contoh (judul, lokasi, jenis) yang masing-masing membuka WA prefill, dan alur lamaran 3 langkah.

## 9. Responsif dan mobile

Mockup mobile belum dibuat, jadi aturan ini menjadi acuan sampai ada mockup.

| Breakpoint | Lebar |
| --- | --- |
| Mobile | di bawah 768 px |
| Tablet | 768 sampai 1023 px |
| Desktop | 1024 px ke atas |

| Bagian | Desktop | Mobile |
| --- | --- | --- |
| Header | Menu teks dan tombol "Hubungi kami" | Logo dan tombol menu, menu layar penuh berwarna hitam dengan tautan besar yang muncul per baris |
| Hero | 880 px, teks kiri bawah, CTA kanan bawah | `100svh`, minimal 640 px, teks dan CTA bertumpuk di bawah |
| Judul besar | `clamp` desktop | Minimal 48 sampai 64 px, tetap per baris |
| Grid 2 sampai 4 kolom | Sesuai mockup | 1 kolom, offset zig-zag dimatikan |
| Tile proyek melayang | 3D dengan parallax kursor | Strip geser horizontal tanpa efek 3D |
| Siteplan | 20 kolom per blok | 10 kolom per baris, panel info di bawah grid |
| Subnav Detail | Satu baris | Geser horizontal |
| Slider | Otomatis | Otomatis dan bisa di-swipe |
| Form | Panel abu bernomor | Lebar penuh, padding 24 px |
| Footer | 4 kolom, wordmark besar | 1 kolom, wordmark mengecil |

Target sentuh minimal 44 px. Tes di 375 px (iPhone SE) dan 390 px.

## 10. Gambar

Semua file dari `graha-assets.zip` ditaruh di `public/images/graha/` dengan nama yang sama.

| Kelompok | File | Ukuran |
| --- | --- | --- |
| Hero dan foto layar penuh | hero-01 sampai hero-04, statement, tentang-hero, tentang-cta, detail-hero, detail-cta, kemitraan-hero | 1376 × 768 |
| Kantor | kantor | 1376 × 768 |
| Kartu proyek | proyek-kenari, proyek-sembada, proyek-swarna, proyek-laras | 1024 × 768 |
| Tipe unit | tipe-01 sampai tipe-03 | 1024 × 768 |
| Fasilitas | fasilitas-01 sampai fasilitas-06 | 1024 × 768 |
| Progres | progres-08 sampai progres-11 | 1024 × 768 |
| Progres Beranda, proyek selesai | progres-kenari, selesai-laras, selesai-asri | 1228 × 768 |
| Cara kami membangun | cara-legal, cara-progres, cara-serah | 1152 × 768 |
| Sejarah | sejarah-2012, 2016, 2019, 2021, 2024, 2026 | 720 × 480 |
| Kabar, kepedulian, testimoni | kabar-01 sampai 03, peduli-01 sampai 03, testimoni-01 sampai 03 | 1024 × 768 |
| Tile proyek | tile-01 sampai tile-07 | 800 × 600 |
| Avatar | avatar-01 sampai avatar-03 | 160 × 160 |
| Potret manajemen | tim-01 sampai tim-04 | 896 × 1200 |

**Aturan `next/image`**
- Hanya slide hero pertama yang memakai `priority`. Slide lain dimuat lazy.
- Selalu isi `sizes` sesuai lebar tampil, misalnya `(max-width: 768px) 100vw, 50vw` untuk kartu 2 kolom.
- Foto di atas teks memakai lapisan gelap seperti di mockup supaya teks putih terbaca.

**Masih perlu dibuat saat build**
- Peta SVG: peta sebaran proyek, peta Graha Kenari, peta kantor. Gaya garis tipis abu, tanpa label merek.
- Denah SVG lantai 1 dan 2 untuk ketiga tipe (6 file).
- Brosur PDF contoh Graha Kenari.
- Gambar Open Graph 1200 × 630 per halaman.
- Opsional: foto hero versi upscale supaya lebih tajam di layar lebar, dan interior Graha Kenari untuk CTA Detail (sekarang memakai foto eksterior).

## 11. WhatsApp dan form

- `lib/wa.ts` menyediakan `waLink(message: string)` yang mengembalikan `https://wa.me/62895326422692?text=` plus `encodeURIComponent(message)`.
- Setiap CTA punya pesan sendiri, misalnya "Halo Graha, saya tertarik tipe Kenari 72 di Graha Kenari Residence." atau "Halo Graha, saya ingin mengunci kavling A-04 (Kenari 72) di Graha Kenari Residence.".
- Form tidak mengirim ke server. Setelah validasi ringan (nama dan nomor WhatsApp wajib, nomor 9 sampai 15 digit), isi form disusun menjadi pesan lalu dibuka di tab baru.
- Tidak ada data yang disimpan di browser.

## 12. SEO dan aksesibilitas

**SEO**
- `metadata` per halaman: title, description, canonical, Open Graph.
- `sitemap.ts` dan `robots.ts`.
- JSON-LD: `Organization` di layout, `BreadcrumbList` di halaman dalam, `Residence` atau `Place` di Detail Proyek, `FAQPage` di halaman yang punya FAQ.
- Satu H1 per halaman, heading berurutan.

**Aksesibilitas (WCAG 2.1 AA)**
- Kontras teks minimal 4,5:1. Hati-hati dengan teks abu di section gelap.
- Semua kontrol berupa `button`, `a`, atau `input` dengan label. Tab, filter, dan accordion memakai `aria-pressed`, `aria-expanded`, dan `aria-current`.
- Kavling di siteplan bisa difokus dengan keyboard dan punya `aria-label` (kode, tipe, status).
- Slider punya tombol jeda dan berhenti saat fokus ada di dalamnya.
- Menu mobile mengunci scroll, bisa ditutup dengan Escape, dan fokus kembali ke tombol menu.
- Foto dekoratif `alt=""`, foto bermakna diberi alt yang jelas.

## 13. Konfigurasi showcase

- `site.ts`: `url: 'https://temaN.allfilldev.com'` (nomor menyusul) dan blok kontak All Fill Dev: WhatsApp `62895326422692` (tampilan `+62 895-3264-22692`), email `info@allfilldev.com`, alamat `Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang`, maps `https://maps.app.goo.gl/rhZBkKp7CNydwZQh7`, jam `Senin sampai Sabtu, 07.00 sampai 22.00 WIB`, Instagram `@allfilldev`.
- ShowcaseCTA: salin dari `bingkis-hampers`, render setelah `<Footer />`, tambahkan keyframes `wa-ring`, pesan prefill sama dengan allfilldev.com. Tidak ada tombol WA melayang lain.
- README: Stack, Jalankan, Halaman, Ubah konten, Gambar (tabel folder, file, ukuran), Deploy.

## 14. Deploy

1. Cari port kosong dengan `ss -ltnp | grep ':<port>'`. Pola temaN memakai port 30NN.
2. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
3. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p <port> -H 127.0.0.1`, lalu `pm2 save`, lalu cek `curl -I http://127.0.0.1:<port>` (harus 200).
4. Backup conf Nginx domain, tambah blok `location /` dengan `proxy_pass` ke port tersebut (salin dari conf tema7), komentari blok cache statis aaPanel, lalu `nginx -t && nginx -s reload`.
5. Pasang SSL Let's Encrypt di aaPanel dan cek header `x-powered-by: Next.js`.

Jangan menjalankan `pm2 update` atau restart app lain di VPS.

## 15. QA sebelum serah

- `pnpm build` lolos, tidak ada error di console browser.
- Semua tautan internal dan tombol WhatsApp diuji satu per satu.
- Motion: reveal hanya sekali, slider berjalan, Header berganti warna di setiap section, parallax tidak membuat layout bergeser.
- Reduced motion diuji dari setelan OS: semua konten langsung terlihat.
- Keyboard: tab, filter, accordion, siteplan, slider, dan menu mobile bisa dipakai tanpa mouse.
- Screenshot desktop (1440) dan mobile (390) untuk setiap halaman. Kalau screenshot halaman penuh kosong karena lazy-load, cek ulang dengan screenshot per viewport.
- Lighthouse mobile untuk Beranda dan Detail Proyek sesuai target di bagian 1.

## 16. Tahapan kerja

Perkiraan untuk satu developer.

| No | Pekerjaan | Perkiraan |
| --- | --- | --- |
| 1 | Setup project, token, font, Logo, layout, Header (termasuk menu mobile), Footer, ShowcaseCTA, primitive motion | 0,5 hari |
| 2 | Beranda lengkap dengan hero slider, tile 3D, testimoni, form | 1,5 hari |
| 3 | Tentang, Proyek, Kemitraan, Kontak | 1,5 hari |
| 4 | Detail Proyek dengan tab tipe, siteplan, simulasi KPR | 1 hari |
| 5 | Kabar, Karier, 404, SEO, sitemap, JSON-LD | 0,5 hari |
| 6 | SVG peta dan denah, gambar OG, pasang aset, README | 0,5 hari |
| 7 | QA responsif dan aksesibilitas, perbaikan | 0,5 hari |
| 8 | Deploy dan cek produksi | 0,5 hari |

Total sekitar 6,5 hari kerja.

## 17. Pertanyaan terbuka

1. Nomor tema dan port berapa?
2. Mockup mobile dibuat dulu di canvas, atau langsung build dengan aturan di bagian 9?
3. Kabar dan Karier tetap ikut fase ini, atau ditunda?
4. Foto hero perlu di-upscale, dan interior Graha Kenari untuk CTA Detail perlu di-generate ulang?
5. Brosur PDF cukup satu halaman contoh, atau perlu desain lengkap?
6. Smooth scroll Lenis aktif di semua perangkat, atau hanya desktop?