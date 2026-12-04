'use client'

import 'leaflet/dist/leaflet.css'
import './map.css'
import type * as Leaflet from 'leaflet'
import { useEffect, useRef, useState } from 'react'
import type { MapConfig, MapMarker, MapPopup } from './types'
import { cn } from '@/lib/cn'

type GeoMapProps = {
  config: MapConfig
  /** Ilustrasi statis yang tampil sebelum Leaflet dimuat dan saat JavaScript mati. */
  fallback?: React.ReactNode
  className?: string
}

/** Tile OSM standar (tanpa API key), dibuat hitam putih lewat filter CSS pada `.gm-tiles`. */
const TILE = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

/** Rute diam: titik-titik hitam tipis. Rute tersorot: garis hitam tebal. */
const ROUTE_IDLE = { color: '#0A0A0A', weight: 2.5, opacity: 0.7, dashArray: '2 6' }
const ROUTE_ACTIVE = { color: '#0A0A0A', weight: 4.5, opacity: 1, dashArray: '' }

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** Foto kecil lewat optimizer Next agar popup tidak memuat webp ukuran penuh. */
const thumb = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=384&q=70`

function markerHtml(m: MapMarker) {
  if (m.variant === 'place') return `<span class="gm-pin gm-pin--place">${esc(m.no ?? '')}</span>`
  return `<span class="gm-pin gm-pin--${m.variant}"></span>`
}

const ARROW = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg>'

/** Popup bergaya kartu proyek (foto 4:3 dengan chip, judul, lokasi, fakta bergaris, tombol hitam). */
function popupHtml(p: MapPopup) {
  const chips = (p.chips ?? []).map((c) => `<span class="gm-chip${c.dark ? ' gm-chip--dark' : ''}">${esc(c.label)}</span>`).join('')
  const facts = (p.facts ?? []).filter((f) => f.value)
  const cta = p.cta
    ? `<a class="gm-card__cta btn" href="${esc(p.cta.href)}"${p.cta.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(p.cta.label)}${ARROW}</a>`
    : ''
  return [
    `<div class="gm-card${p.image ? '' : ' gm-card--plain'}">`,
    p.image ? `<div class="gm-card__media"><img src="${thumb(p.image)}" alt="" loading="lazy" width="384" height="288"><div class="gm-card__chips">${chips}</div></div>` : '',
    '<div class="gm-card__body">',
    p.meta ? `<span class="gm-card__meta">${esc(p.meta)}</span>` : '',
    // Chip versi ringkas (tampil saat foto disembunyikan di peta pendek).
    p.image && chips ? `<div class="gm-card__chips gm-card__chips--inline">${chips}</div>` : '',
    `<strong class="gm-card__title">${esc(p.title)}</strong>`,
    p.body ? `<span class="gm-card__loc">${esc(p.body)}</span>` : '',
    facts.length ? `<dl class="gm-card__facts">${facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}</dl>` : '',
    cta,
    '</div></div>',
  ].join('')
}

/**
 * Peta Leaflet bergaya hitam putih dengan layer GIS (batas wilayah, jalan tol, rute, radius, poligon kawasan).
 * - Leaflet dimuat saat peta mendekati viewport (tidak membebani LCP).
 * - Basemap OSM yang dibuat hitam putih terang (filter CSS) agar layer GIS hitam menonjol.
 * - Scroll wheel zoom aktif setelah peta diklik, drag mati di layar sentuh agar halaman tetap bisa digulir.
 * - Elemen di luar peta dengan `data-map-target="<id>:<featureId>"` menyorot rute atau pin saat hover/fokus.
 */
export function GeoMap({ config, fallback, className }: GeoMapProps) {
  const el = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [hint, setHint] = useState(false)

  useEffect(() => {
    const node = el.current
    if (!node) return
    let map: Leaflet.Map | undefined
    let cancelled = false
    const cleanups: (() => void)[] = []

    const init = async () => {
      const L = (await import('leaflet')).default
      if (cancelled || !node) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const touch = window.matchMedia('(pointer: coarse)').matches

      map = L.map(node, {
        zoomControl: false,
        attributionControl: true,
        scrollWheelZoom: false,
        dragging: !touch,
        tapHold: false,
        zoomSnap: 0.25,
        zoomAnimation: !reduce,
        fadeAnimation: !reduce,
        markerZoomAnimation: !reduce,
        keyboard: true,
      })
      map.attributionControl.setPrefix(false)
      map.fitBounds(config.bounds, { padding: [24, 24] })
      L.control.zoom({ position: 'bottomright', zoomInTitle: 'Perbesar', zoomOutTitle: 'Perkecil' }).addTo(map)
      L.control.scale({ position: 'bottomleft', imperial: false, maxWidth: 120 }).addTo(map)

      L.tileLayer(TILE, { attribution: ATTRIBUTION, maxZoom: 19, className: 'gm-tiles' }).addTo(map)

      const overlays: Record<string, Leaflet.Layer> = {}
      const routeLayers = new Map<string, Leaflet.Polyline>()
      const markerLayers = new Map<string, Leaflet.Marker>()

      // Batas wilayah dan jalan tol.
      if (config.region) {
        const res = await fetch('/geo/semarang.json')
        const geo = await res.json()
        if (cancelled) return
        const boundaries = L.geoJSON(geo, {
          filter: (f) => f.properties?.kind === 'boundary',
          style: (f) =>
            f?.properties?.name === 'Kota Semarang'
              ? { color: '#0A0A0A', weight: 1.2, dashArray: '4 4', fillColor: '#0A0A0A', fillOpacity: 0.035 }
              : { color: '#6B6E73', weight: 1, dashArray: '2 5', fillColor: '#0A0A0A', fillOpacity: 0.015 },
          interactive: false,
        })
        const toll = L.geoJSON(geo, {
          filter: (f) => f.properties?.kind === 'toll',
          style: { color: '#0A0A0A', weight: 2.5, opacity: 0.55, lineCap: 'round' },
          interactive: false,
        })
        boundaries.addTo(map)
        toll.addTo(map)
        overlays['Batas wilayah'] = boundaries
        overlays['Jalan tol'] = toll
      }

      // Cincin radius.
      if (config.circles?.length) {
        const group = L.layerGroup()
        for (const c of config.circles) {
          L.circle(c.center, { radius: c.radiusM, color: '#0A0A0A', weight: 1, opacity: 0.5, dashArray: '3 5', fill: false, interactive: false }).addTo(group)
          // Label di sisi utara lingkaran.
          const north = L.latLng(c.center[0] + c.radiusM / 110574, c.center[1])
          L.marker(north, { icon: L.divIcon({ className: 'gm-ring-label', html: `<span>${esc(c.label)}</span>`, iconSize: [0, 0] }), interactive: false, keyboard: false }).addTo(group)
        }
        group.addTo(map)
        overlays['Radius'] = group
      }

      // Poligon kawasan.
      for (const p of config.polygons ?? []) {
        L.polygon(p.coords, { color: '#0A0A0A', weight: 1.5, fillColor: '#0A0A0A', fillOpacity: 0.22 })
          .bindTooltip(esc(p.label), { className: 'gm-tip', direction: 'top', sticky: true })
          .addTo(map)
      }

      // Rute jalan.
      if (config.routesUrl) {
        const res = await fetch(config.routesUrl)
        const geo = await res.json()
        if (cancelled) return
        const group = L.layerGroup()
        for (const f of geo.features as GeoJSON.Feature<GeoJSON.LineString, { name: string; km: number }>[]) {
          const line = L.polyline(
            f.geometry.coordinates.map(([lng, lat]) => [lat, lng] as [number, number]),
            { ...ROUTE_IDLE, lineCap: 'round', lineJoin: 'round' },
          ).bindTooltip(`${esc(f.properties.name)} · ${String(f.properties.km).replace('.', ',')} km`, { className: 'gm-tip', sticky: true })
          line.addTo(group)
          routeLayers.set(f.properties.name, line)
        }
        group.addTo(map)
        overlays['Rute'] = group
      }

      // Pin.
      for (const m of config.markers) {
        const size = m.variant === 'site' ? 20 : m.variant === 'place' ? 24 : 14
        const marker = L.marker(m.position, {
          icon: L.divIcon({ className: 'gm-marker', html: markerHtml(m), iconSize: [size, size], iconAnchor: [size / 2, size / 2] }),
          title: m.ariaLabel,
          alt: m.ariaLabel,
          riseOnHover: true,
        })
        if (m.label) {
          marker.bindTooltip(`${m.no ? `<span class="gm-label__no">${esc(m.no)}</span> ` : ''}${esc(m.label)}`, {
            permanent: true,
            direction: 'right',
            offset: [size / 2 + 4, 0],
            className: 'gm-label',
          })
        }
        if (m.popup)
          marker.bindPopup(popupHtml(m.popup), {
            className: 'gm-popup',
            maxWidth: 288,
            minWidth: 288,
            offset: [0, -size / 2 + 8],
            autoPanPadding: [24, 24],
            closeButton: true,
          })
        marker.on('popupopen', () => marker.getTooltip()?.setOpacity(0))
        marker.on('popupclose', () => marker.getTooltip()?.setOpacity(1))
        marker.addTo(map)
        markerLayers.set(m.id, marker)
      }

      if (config.layerControl && Object.keys(overlays).length) {
        L.control.layers(undefined, overlays, { position: 'topright', collapsed: true }).addTo(map)
      }

      // Kontrol disembunyikan selama popup terbuka di peta pendek (lihat map.css) agar tidak menimpa popup.
      map.on('popupopen', () => node.classList.add('gm-has-popup'))
      map.on('popupclose', () => node.classList.remove('gm-has-popup'))

      // Scroll wheel zoom hanya setelah peta diklik.
      map.on('click focus', () => {
        map?.scrollWheelZoom.enable()
        setHint(false)
      })
      map.on('mouseout blur', () => map?.scrollWheelZoom.disable())
      const onWheel = () => {
        if (!map?.scrollWheelZoom.enabled()) {
          setHint(true)
          window.clearTimeout(hintT)
          hintT = window.setTimeout(() => setHint(false), 1400)
        }
      }
      let hintT = 0
      node.addEventListener('wheel', onWheel, { passive: true })
      cleanups.push(() => {
        node.removeEventListener('wheel', onWheel)
        window.clearTimeout(hintT)
      })

      // Sorotan dari luar peta (daftar tujuan).
      let active: string | null = null
      const highlight = (id: string | null) => {
        if (id === active) return
        if (active) {
          routeLayers.get(active)?.setStyle(ROUTE_IDLE).closeTooltip()
          markerLayers.get(active)?.getElement()?.classList.remove('is-active')
        }
        active = id
        if (!id) return
        const line = routeLayers.get(id)
        if (line) {
          line.setStyle(ROUTE_ACTIVE).bringToFront()
          const mid = line.getLatLngs()[Math.floor(line.getLatLngs().length / 2)] as Leaflet.LatLng
          line.openTooltip(mid)
          if (!map!.getBounds().contains(line.getBounds())) map!.fitBounds(line.getBounds(), { padding: [40, 40], animate: !reduce })
        }
        markerLayers.get(id)?.getElement()?.classList.add('is-active')
      }
      const prefix = `${config.id}:`
      const targetOf = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>(`[data-map-target^="${prefix}"]`)
      const onEnter = (e: Event) => {
        const t = targetOf(e)
        if (t) highlight(t.dataset.mapTarget!.slice(prefix.length))
      }
      const onLeave = (e: Event) => {
        const t = targetOf(e)
        if (t && !t.contains((e as MouseEvent).relatedTarget as Node | null)) highlight(null)
      }
      document.addEventListener('mouseover', onEnter)
      document.addEventListener('focusin', onEnter)
      document.addEventListener('mouseout', onLeave)
      document.addEventListener('focusout', onLeave)
      cleanups.push(() => {
        document.removeEventListener('mouseover', onEnter)
        document.removeEventListener('focusin', onEnter)
        document.removeEventListener('mouseout', onLeave)
        document.removeEventListener('focusout', onLeave)
      })
      // Pin tujuan ikut menyorot rutenya.
      for (const [id, marker] of markerLayers) {
        if (!routeLayers.has(id)) continue
        marker
          .on('mouseover popupopen', () => highlight(id))
          .on('mouseout', () => !marker.isPopupOpen() && highlight(null))
          .on('popupclose', () => highlight(null))
      }

      // Ukuran berubah (responsif, transisi clip) → hitung ulang.
      const ro = new ResizeObserver(() => map?.invalidateSize())
      ro.observe(node)
      cleanups.push(() => ro.disconnect())

      setReady(true)
    }

    // Muat Leaflet saat peta mendekati viewport.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          init().catch((err) => console.error('[GeoMap]', err))
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(node)

    return () => {
      cancelled = true
      io.disconnect()
      cleanups.forEach((fn) => fn())
      map?.remove()
    }
  }, [config])

  return (
    <div className={cn('gm absolute inset-0', className)}>
      {fallback && (
        <div aria-hidden={ready || undefined} className={cn('absolute inset-0 transition-opacity duration-700', ready && 'pointer-events-none opacity-0')}>
          {fallback}
        </div>
      )}
      {/* Div peta berkelas statis: Leaflet menambah kelasnya sendiri, jadi React tidak boleh menulis ulang className-nya. */}
      <div className={cn('absolute inset-0 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}>
        <div ref={el} role="region" aria-label={config.ariaLabel} data-lenis-prevent className="absolute inset-0" />
      </div>
      <div aria-hidden="true" className={cn('gm-hint pointer-events-none absolute inset-x-0 top-1/2 z-[1000] mx-auto w-fit -translate-y-1/2 bg-ink px-4 py-2.5 text-sm text-paper transition-opacity duration-300', hint ? 'opacity-100' : 'opacity-0')}>
        Klik peta untuk zoom dengan scroll
      </div>
    </div>
  )
}
