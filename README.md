# Graha · Tema Company Profile Developer Perumahan

Tema company profile untuk developer perumahan kecil sampai menengah, bagian dari katalog tema All Fill Dev. Brand, perusahaan (PT Graha Karya Lestari), proyek, angka, dan nama orang fiktif. Spesifikasi lengkap ada di [`docs/PRD.md`](docs/PRD.md).

## Stack

- Next.js 15.5 (App Router, semua halaman prerender statis), React 19, TypeScript 5.9
- Tailwind CSS 4 (token desain di blok `@theme` pada `src/app/globals.css`)
- Font self-host di `src/fonts` (Inter Tight dan JetBrains Mono, lisensi OFL)
- Lenis untuk smooth scroll (hanya desktop, mati saat reduced motion)
- Leaflet untuk peta interaktif dengan layer GIS (data OpenStreetMap)
- Vitest untuk uji unit fungsi di `src/lib` dan data siteplan
- Tanpa backend, database, CMS, atau analitik. Semua form dirakit di browser lalu dibuka di WhatsApp.

## Jalankan

```bash
pnpm i
pnpm dev        # http://localhost:3000
pnpm build      # build produksi
pnpm start      # menyajikan hasil build
pnpm test       # uji unit (WhatsApp, KPR, siteplan)
pnpm typecheck
pnpm lint
pnpm icons      # buat ulang favicon dari logo
pnpm geo        # ambil ulang data GIS ke public/geo (butuh internet)
```

## Halaman

| URL | Isi |
| --- | --- |
| `/` | Beranda: hero slider, tentang singkat dengan tile proyek, angka, proyek, cara membangun, legalitas, progres, alur pembelian, testimoni, kabar, FAQ, form kunjungan |
| `/tentang` | Profil, sejarah, visi misi, nilai, manajemen, legalitas, kepedulian |
| `/proyek` | Peta sebaran, proyek yang dipasarkan (filter status), proyek yang sudah dihuni |
| `/proyek/graha-kenari` | Detail proyek: tipe unit, fasilitas, lokasi, siteplan 120 kavling, progres, simulasi KPR, legalitas, FAQ |
| `/kemitraan` | Bentuk kerja sama, kriteria lahan, alur, form kemitraan |
| `/kontak` | Kanal kontak, kantor pemasaran, unit contoh, form, FAQ |

Halaman Kabar dan Karier belum termasuk fase ini.

## Ubah konten

Semua teks dan data ada di `src/content`. Komponen di `src/sections` dan `src/components` hanya mengatur tampilan.

| File | Yang diatur |
| --- | --- |
| `site.ts` | Nama, perusahaan, `url` situs, kontak (WhatsApp tanpa tanda plus), alamat, Google Maps, jam layanan, Instagram, navigasi, CTA All Fill Dev |
| `projects.ts` | Lima proyek: status, tipe, luas, harga, sisa unit, foto, posisi pin peta, CTA |
| `kenari.ts` | Detail Graha Kenari: fakta, tipe unit dan harga (dipakai simulasi KPR), fasilitas, lokasi, siteplan, progres, cara bayar, dokumen, FAQ |
| `home.ts` | Teks section Beranda, slide hero, angka, langkah, alur pembelian, FAQ, form kunjungan |
| `testimonials.ts`, `posts.ts` | Testimoni dan kartu kabar di Beranda |
| `company.ts` | Profil, sejarah, visi misi, nilai, tim, legalitas, kepedulian |
| `partners.ts` | Halaman Kemitraan dan form kemitraan |
| `contact.ts` | Halaman Kontak, topik form, FAQ |

Proyek yang punya data `detail` otomatis mendapat halaman `/proyek/<slug>`. Proyek lain mengarah ke WhatsApp atau `/kontak`.

**Siteplan**: setiap kavling ditulis eksplisit di `kenari.ts` (kode, tipe, status `Tersedia`, `Dipesan`, atau `Terjual`). Legenda dan jumlah dihitung dari data.

**Simulasi KPR**: bunga ilustrasi 7,5% per tahun di `src/lib/kpr.ts` (`KPR_RATE`).

## Peta (Leaflet dan GIS)

Tiga peta interaktif: sebaran proyek (`/proyek`), lokasi dan akses Graha Kenari (detail), dan kantor pemasaran (`/kontak`). Komponennya `src/components/map/GeoMap.tsx`, konfigurasinya `src/content/geo.ts`.

| Layer | Sumber | File |
| --- | --- | --- |
| Basemap | Tile OpenStreetMap, dibuat hitam putih dengan filter CSS | (online) |
| Batas Kota Semarang dan Kab. Semarang, jaringan jalan tol | OSM Nominatim dan Overpass | `public/geo/semarang.json` |
| Rute jalan Graha Kenari ke 6 tujuan | OSRM | `public/geo/kenari-routes.json` |
| Pin proyek, kantor, dan tujuan | Koordinat di `src/content/geo-points.json` | |
| Poligon kawasan dan cincin radius | `src/content/geo.ts` | |

- Leaflet baru dimuat saat peta mendekati layar, jadi tidak membebani halaman. Sebelum itu (dan saat JavaScript mati) tampil ilustrasi SVG.
- Hover atau fokus pada daftar tujuan di halaman detail menyorot rutenya di peta. Pin proyek membuka popup dengan foto dan tautan.
- Zoom dengan scroll aktif setelah peta diklik. Di layar sentuh peta tidak bisa digeser dengan satu jari agar halaman tetap bisa digulir; zoom lewat tombol atau pinch.
- Koordinat proyek adalah ilustrasi (proyek fiktif). Untuk klien asli, ganti `geo-points.json` lalu jalankan `pnpm geo` untuk membuat ulang rute.
- Tile OSM gratis untuk trafik rendah dengan atribusi (kebijakan tile.openstreetmap.org). Untuk trafik tinggi, ganti `TILE` di `GeoMap.tsx` ke penyedia tile berbayar atau self-host.

**Domain**: ganti `site.url` setelah nomor tema ditentukan. Sitemap, canonical, dan JSON-LD ikut berubah.

## Gambar

Semua foto webp ada di `public/images/graha/` (63 file dari `graha-assets.zip`, file mentah di `allfill-dev/Company-Profile/_assets/graha/`). Setelah mengganti gambar, hapus folder `.next` lalu build ulang.

| Kelompok | File | Ukuran |
| --- | --- | --- |
| Hero dan foto layar penuh | `hero-01` sampai `hero-04`, `statement`, `tentang-hero`, `tentang-cta`, `detail-hero`, `detail-cta`, `kemitraan-hero`, `kantor` | 1376 × 768 |
| Kartu proyek | `proyek-kenari`, `proyek-sembada`, `proyek-swarna`, `proyek-laras` | 1024 × 768 |
| Tipe unit, fasilitas, progres | `tipe-01` sampai `03`, `fasilitas-01` sampai `06`, `progres-08` sampai `11` | 1024 × 768 |
| Progres Beranda, proyek selesai | `progres-kenari`, `selesai-laras`, `selesai-asri` | 1228 × 768 |
| Cara kami membangun | `cara-legal`, `cara-progres`, `cara-serah` | 1152 × 768 |
| Sejarah | `sejarah-2012`, `2016`, `2019`, `2021`, `2024`, `2026` | 720 × 480 |
| Kabar, kepedulian, testimoni | `kabar-01` sampai `03`, `peduli-01` sampai `03`, `testimoni-01` sampai `03` | 1024 × 768 |
| Tile proyek | `tile-01` sampai `tile-07` | 800 × 600 |
| Avatar | `avatar-01` sampai `03` | 160 × 160 |
| Potret manajemen | `tim-01` sampai `tim-04` | 896 × 1200 |
| Peta dan denah | SVG peta sebaran, peta Graha Kenari, peta kantor, denah lantai 1 dan 2 tiap tipe | vektor |

Brosur contoh: `public/brosur-graha-kenari.pdf`. Gambar Open Graph per halaman dibangkitkan saat build oleh `opengraph-image.tsx` di tiap route. Favicon (`src/app/icon.png`, `apple-icon.png`) dibuat dari `public/brand/allfilldev-logo.png` dengan `pnpm icons`.

## Deploy

Pola sama dengan tema lain di VPS aaPanel (ganti `temaN` dan `<port>`):

1. Cari port kosong: `ss -ltnp | grep ':<port>'` (pola 30NN).
2. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
3. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p <port> -H 127.0.0.1`, lalu `pm2 save`, cek `curl -I http://127.0.0.1:<port>` (harus 200).
4. Backup conf Nginx domain, tambah `location /` dengan `proxy_pass http://127.0.0.1:<port>` (salin dari conf tema7), komentari blok cache statis aaPanel, lalu `nginx -t && nginx -s reload`.
5. Pasang SSL Let's Encrypt di aaPanel, cek header `x-powered-by: Next.js`.

Jangan menjalankan `pm2 update` atau me-restart app lain di VPS.
