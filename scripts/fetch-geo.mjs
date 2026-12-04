// Mengambil data GIS sekali lalu menyimpannya sebagai GeoJSON statis di public/geo (tidak ada fetch saat runtime).
// - Batas Kota Semarang dan Kabupaten Semarang: OSM Nominatim (polygon_geojson, sudah disederhanakan)
// - Jaringan jalan tol: OSM Overpass (highway=motorway)
// - Rute jalan dari Graha Kenari ke 6 tujuan: OSRM demo server
// Data © OpenStreetMap contributors (ODbL). Jalankan: pnpm geo
import { readFile, writeFile } from 'node:fs/promises'

const UA = 'graha-theme-build/1.0'
const points = JSON.parse(await readFile('src/content/geo-points.json', 'utf8'))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const round = (n) => Math.round(n * 1e5) / 1e5

async function getJson(url, init = {}) {
  const res = await fetch(url, { ...init, headers: { 'User-Agent': UA, ...(init.headers ?? {}) } })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.json()
}

/** Bulatkan koordinat ke 5 desimal (sekitar 1 m) supaya file kecil. */
function roundGeometry(g) {
  const walk = (c) => (typeof c[0] === 'number' ? [round(c[0]), round(c[1])] : c.map(walk))
  return { ...g, coordinates: walk(g.coordinates) }
}

/** Douglas-Peucker sederhana untuk garis [lng, lat]. */
function simplify(line, tol) {
  if (line.length < 3) return line
  const [a, b] = [line[0], line[line.length - 1]]
  let max = 0
  let idx = 0
  for (let i = 1; i < line.length - 1; i++) {
    const p = line[i]
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const d = Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / (Math.hypot(dx, dy) || 1)
    if (d > max) {
      max = d
      idx = i
    }
  }
  if (max <= tol) return [a, b]
  return [...simplify(line.slice(0, idx + 1), tol).slice(0, -1), ...simplify(line.slice(idx), tol)]
}

async function boundary(q, name) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&polygon_geojson=1&polygon_threshold=0.0015&q=${encodeURIComponent(q)}`
  const [hit] = await getJson(url)
  if (!hit?.geojson) throw new Error(`Batas tidak ditemukan: ${q}`)
  return { type: 'Feature', properties: { kind: 'boundary', name }, geometry: roundGeometry(hit.geojson) }
}

async function motorways() {
  const q = '[out:json][timeout:60];way["highway"="motorway"](-7.25,110.20,-6.92,110.60);out geom;'
  const data = await getJson('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `data=${encodeURIComponent(q)}`,
  })
  const lines = data.elements
    .filter((e) => e.geometry?.length > 1)
    .map((e) => simplify(e.geometry.map((p) => [p.lon, p.lat]), 0.00015).map(([x, y]) => [round(x), round(y)]))
  return { type: 'Feature', properties: { kind: 'toll', name: 'Jalan tol' }, geometry: { type: 'MultiLineString', coordinates: lines } }
}

async function route(from, to, name) {
  const url = `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`
  const data = await getJson(url)
  const r = data.routes?.[0]
  if (!r) throw new Error(`Rute tidak ditemukan: ${name}`)
  const coords = simplify(r.geometry.coordinates, 0.00004).map(([x, y]) => [round(x), round(y)])
  return {
    type: 'Feature',
    properties: { kind: 'route', name, km: Math.round(r.distance / 100) / 10 },
    geometry: { type: 'LineString', coordinates: coords },
  }
}

const region = { type: 'FeatureCollection', features: [] }
region.features.push(await boundary('Kota Semarang, Jawa Tengah', 'Kota Semarang'))
await sleep(1200)
region.features.push(await boundary('Kabupaten Semarang, Jawa Tengah', 'Kabupaten Semarang'))
await sleep(1200)
region.features.push(await motorways())
await writeFile('public/geo/semarang.json', JSON.stringify(region))
console.log('ok public/geo/semarang.json', region.features.map((f) => f.properties.name).join(', '))

const kenari = points.projects['graha-kenari']
const routes = { type: 'FeatureCollection', features: [] }
for (const [name, to] of Object.entries(points.kenariPlaces)) {
  routes.features.push(await route(kenari, to, name))
  await sleep(1100)
}
await writeFile('public/geo/kenari-routes.json', JSON.stringify(routes))
console.log('ok public/geo/kenari-routes.json', routes.features.map((f) => `${f.properties.name} ${f.properties.km} km`).join(' · '))
