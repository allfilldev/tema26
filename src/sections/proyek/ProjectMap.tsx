import { Section } from '@/components/Section'
import { cn } from '@/lib/cn'
import { projects } from '@/content/projects'
import { MapArt } from './MapArt'
import { GeoMap } from '@/components/map/GeoMap'
import { projectsMap } from '@/content/geo'

/** Tujuan klik pin: kartu proyek aktif, atau section "Sudah dihuni" untuk proyek selesai. */
const pinHref = (slug: string, done: boolean) => (done ? '#selesai' : `#${slug}`)

function Legend({ boxed = true, className }: { boxed?: boolean; className?: string }) {
  return (
    <div className={cn('flex gap-5 text-[13px]', boxed && 'bg-paper px-3.5 py-3', className)}>
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="block size-2.5 bg-ink" />
        Dipasarkan
      </span>
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="block size-2.5 border border-ink" />
        Sudah dihuni
      </span>
    </div>
  )
}

/**
 * Peta sebaran lima kawasan (Leaflet): batas wilayah, jalan tol, pin berdenyut dengan popup.
 * Ilustrasi SVG tampil sebelum peta dimuat. Di mobile label pin disembunyikan, daftar nama ada di bawah peta.
 */
export function ProjectMap() {
  return (
    <Section tone="light" className="wrap pt-16 lg:pt-24" aria-label="Peta sebaran proyek">
      <div data-rv className="clip relative aspect-square bg-map md:aspect-[16/9] lg:aspect-[16/7]">
        <div className="zm absolute inset-0">
          <GeoMap config={projectsMap} fallback={<MapArt />} />
        </div>
        <Legend className="pointer-events-none absolute top-4 left-4 z-[650] hidden md:flex" />
      </div>

      {/* Mobile: daftar nomor pin dan status */}
      <div className="md:hidden">
        <Legend boxed={false} className="mt-4" />
        <ol className="mt-4 list-none border-t border-line p-0">
          {projects.map((p) => {
            const done = p.status === 'Terjual habis'
            return (
              <li key={p.slug} className="border-b border-line">
                <a href={pinHref(p.slug, done)} className="flex min-h-11 items-center gap-3 py-2 text-[15px]">
                  <span className="t-label w-6 text-muted">{p.no}</span>
                  <span className="flex-1">{p.shortName}</span>
                  <span className="text-[13px] text-muted">{done ? 'Sudah dihuni' : p.status}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
