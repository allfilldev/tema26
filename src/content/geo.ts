import routes from '../../public/geo/kenari-routes.json'
import points from './geo-points.json'
import { kenariDetail } from './kenari'
import { getProject, projects } from './projects'
import { site } from './site'
import type { LatLng, MapConfig, MapMarker } from '@/components/map/types'

/**
 * Konfigurasi tiga peta Leaflet (Proyek, Detail Graha Kenari, Kontak).
 * Koordinat di `geo-points.json`; batas wilayah, tol, dan rute di `public/geo` (dibuat ulang dengan `pnpm geo`).
 */

// JSON hanya mengenal number[]; koordinat selalu [lat, lng].
const P = points.projects as unknown as Record<string, LatLng>
const places = points.kenariPlaces as unknown as Record<string, LatLng>
const office = points.office as unknown as LatLng
const kenari = P['graha-kenari']

/** Jarak rute jalan (km) per tujuan, dari data OSRM di public/geo. */
const routeKm = Object.fromEntries(routes.features.map((f) => [f.properties.name, f.properties.km])) as Record<string, number>
const km = (n: number | undefined) => (n ? `${String(n).replace('.', ',')} km` : '')

const done = (slug: string) => getProject(slug)?.status === 'Terjual habis'

function projectMarker(slug: string, opts: { label?: boolean; hrefMode: 'anchor' | 'page' }): MapMarker {
  const p = getProject(slug)!
  const isDone = done(slug)
  // Proyek berhalaman detail → halaman detail. Lainnya → kartu di halaman Proyek (jangkar lokal bila sudah di sana).
  const anchor = isDone ? 'selesai' : slug
  const href = p.detail ? `/proyek/${slug}` : opts.hrefMode === 'anchor' ? `#${anchor}` : `/proyek#${anchor}`
  return {
    id: slug,
    position: P[slug],
    label: opts.label ? p.shortName : undefined,
    no: p.no,
    variant: isDone ? 'outline' : 'solid',
    ariaLabel: `${p.no} ${p.name}, ${isDone ? 'sudah dihuni' : p.status.toLowerCase()}`,
    popup: {
      title: p.name,
      body: p.location,
      image: p.image,
      chips: [
        { label: isDone ? 'Sudah dihuni' : p.status },
        ...(p.stock ? [{ label: p.stock, dark: true }] : p.completed ? [{ label: p.completed.units, dark: true }] : []),
      ],
      facts: [
        { label: 'Tipe', value: p.type },
        { label: isDone ? 'Periode' : 'Harga', value: isDone ? (p.completed?.years ?? '') : p.price },
      ],
      cta: { label: p.detail ? 'Lihat detail' : isDone ? 'Lihat proyek selesai' : 'Lihat kartu proyek', href },
    },
  }
}

/** Peta sebaran lima kawasan di halaman Proyek. */
export const projectsMap: MapConfig = {
  id: 'proyek',
  ariaLabel: 'Peta interaktif sebaran lima kawasan Graha di Semarang dan Kabupaten Semarang',
  bounds: [
    [-7.142, 110.298],
    [-7.036, 110.462],
  ],
  region: true,
  layerControl: true,
  markers: projects.map((p) => projectMarker(p.slug, { label: true, hrefMode: 'anchor' })),
}

/** Poligon kawasan Graha Kenari (ilustrasi, sekitar 2,4 ha). */
const kenariSite: LatLng[] = [
  [-7.05795, 110.4453],
  [-7.05788, 110.44705],
  [-7.05878, 110.44712],
  [-7.05906, 110.44612],
  [-7.05902, 110.44522],
]

/** Peta lokasi dan akses di halaman Detail Graha Kenari. */
export const kenariMap: MapConfig = {
  id: 'kenari',
  ariaLabel: 'Peta interaktif lokasi Graha Kenari Residence dengan rute ke enam tujuan terdekat',
  bounds: [
    [-7.071, 110.407],
    [-7.044, 110.452],
  ],
  region: true,
  layerControl: true,
  routesUrl: '/geo/kenari-routes.json',
  polygons: [{ id: 'site', coords: kenariSite, label: 'Kawasan Graha Kenari · 2,4 ha' }],
  circles: [
    { center: kenari, radiusM: 1000, label: '1 km' },
    { center: kenari, radiusM: 3000, label: '3 km' },
    { center: kenari, radiusM: 5000, label: '5 km' },
  ],
  markers: [
    {
      id: 'site',
      position: kenari,
      label: 'Graha Kenari',
      variant: 'site',
      ariaLabel: 'Graha Kenari Residence',
      popup: {
        title: 'Graha Kenari Residence',
        body: 'Tembalang, Semarang',
        image: '/images/graha/proyek-kenari.webp',
        chips: [{ label: 'Sedang dibangun' }, { label: 'Sisa 18 dari 120 unit', dark: true }],
        facts: [
          { label: 'Luas kawasan', value: '2,4 ha' },
          { label: 'Jumlah unit', value: '120 rumah' },
        ],
        cta: { label: 'Buka di Google Maps', href: kenariDetail.mapsUrl, external: true },
      },
    },
    ...kenariDetail.places.map<MapMarker>((pl, i) => ({
      id: pl.name,
      position: places[pl.name],
      no: String(i + 1).padStart(2, '0'),
      variant: 'place',
      ariaLabel: `${pl.name}, sekitar ${pl.minutes} menit`,
      popup: {
        meta: `Tujuan ${String(i + 1).padStart(2, '0')}`,
        title: pl.name,
        facts: [
          { label: 'Waktu tempuh', value: `${pl.minutes} menit` },
          { label: 'Jarak jalan', value: km(routeKm[pl.name]) },
        ],
      },
    })),
  ],
}

/** Peta kantor pemasaran di halaman Kontak, dengan proyek terdekat. */
export const officeMap: MapConfig = {
  id: 'kantor',
  ariaLabel: 'Peta interaktif kantor pemasaran Graha di Banyumanik dan proyek terdekat',
  bounds: [
    [-7.099, 110.404],
    [-7.049, 110.452],
  ],
  region: true,
  circles: [
    { center: office, radiusM: 1000, label: '1 km' },
    { center: office, radiusM: 3000, label: '3 km' },
  ],
  markers: [
    {
      id: 'kantor',
      position: office,
      label: 'Kantor pemasaran',
      variant: 'site',
      ariaLabel: 'Kantor pemasaran Graha',
      popup: {
        meta: 'Kantor pemasaran',
        title: 'Graha · Banyumanik',
        body: site.contact.address,
        cta: { label: 'Buka di Google Maps', href: site.contact.mapsUrl, external: true },
      },
    },
    ...['graha-kenari', 'bukit-laras', 'graha-asri'].map((slug) => projectMarker(slug, { label: true, hrefMode: 'page' })),
  ],
}
