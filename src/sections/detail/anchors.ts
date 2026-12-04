/** Bagian halaman detail untuk subnav (mockup Detail). Id dipakai sebagai anchor section. */
export const detailSections = [
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'tipe', label: 'Tipe unit' },
  { id: 'fasilitas', label: 'Fasilitas' },
  { id: 'lokasi', label: 'Lokasi' },
  { id: 'siteplan', label: 'Siteplan' },
  { id: 'progres', label: 'Progres' },
  { id: 'simulasi', label: 'Simulasi' },
  { id: 'legalitas', label: 'Legalitas' },
] as const

/** Jarak anchor: tinggi Header (76/88 px) ditambah subnav (sekitar 60 px). */
export const ANCHOR_OFFSET = 150

/** Style section beranchor agar judul tidak tertutup Header dan subnav. */
export const anchorStyle = { scrollMarginTop: ANCHOR_OFFSET } as const
