/** Konfigurasi peta Leaflet. Semua data biasa agar bisa dikirim dari Server Component. */

export type LatLng = [number, number]

export type MarkerVariant = 'solid' | 'outline' | 'site' | 'place'

export interface MapMarker {
  id: string
  position: LatLng
  /** Label permanen di samping pin (desktop). */
  label?: string
  /** Nomor kecil mono di label atau di dalam pin `place`. */
  no?: string
  variant: MarkerVariant
  /** Nama untuk pembaca layar. */
  ariaLabel: string
  popup?: MapPopup
}

/** Isi popup bergaya kartu proyek: foto dengan chip, judul, lokasi, baris fakta, tombol. */
export interface MapPopup {
  title: string
  /** Label mono kecil di atas judul (tanpa foto) atau chip di atas foto. */
  meta?: string
  /** Teks abu di bawah judul, misal lokasi. */
  body?: string
  image?: string
  /** Chip di atas foto. `dark`: chip hitam (sisa unit). */
  chips?: { label: string; dark?: boolean }[]
  /** Baris fakta bergaris atas, maksimal 2 agar muat. */
  facts?: { label: string; value: string }[]
  cta?: { label: string; href: string; external?: boolean }
}

export interface MapCircle {
  center: LatLng
  radiusM: number
  label: string
}

export interface MapPolygon {
  id: string
  coords: LatLng[]
  label: string
}

export interface MapConfig {
  /** Id unik peta, dipakai `data-map-target="<id>:<featureId>"` untuk sorotan dari luar peta. */
  id: string
  ariaLabel: string
  /** Batas awal tampilan. */
  bounds: [LatLng, LatLng]
  markers: MapMarker[]
  circles?: MapCircle[]
  polygons?: MapPolygon[]
  /** Tampilkan batas wilayah dan jalan tol dari /geo/semarang.json. */
  region?: boolean
  /** URL GeoJSON rute (properti `name`, `km`). Nama rute dicocokkan dengan id sorotan. */
  routesUrl?: string
  /** Kontrol layer (batas wilayah, tol, radius, rute). */
  layerControl?: boolean
}
