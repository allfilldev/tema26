import { Section } from '@/components/Section'
import { cn } from '@/lib/cn'
import { projects } from '@/content/projects'
import { MapArt } from './MapArt'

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
 * Peta sebaran lima kawasan dengan pin berdenyut. Pin adalah tautan jangkar biasa (tanpa JS).
 * Di mobile label pin diringkas jadi nomor, daftar nama ada di bawah peta.
 */
export function ProjectMap() {
  return (
    <Section tone="light" className="wrap pt-16 lg:pt-24" aria-label="Peta sebaran proyek">
      <div data-rv className="clip relative aspect-[4/3] bg-map md:aspect-[16/9] lg:aspect-[16/7]">
        <div className="zm absolute inset-0">
          <MapArt />
        </div>
        <ul className="pins absolute inset-0 m-0 list-none p-0">
          {projects.map((p, i) => {
            const done = p.status === 'Terjual habis'
            return (
              <li key={p.slug}>
                <a
                  href={pinHref(p.slug, done)}
                  aria-label={`${p.no} ${p.name}, ${done ? 'sudah dihuni' : p.status.toLowerCase()}`}
                  className="pinw absolute -ml-[7px] flex h-11 items-center gap-2 md:gap-2.5"
                  style={{ left: `${p.map.x}%`, top: `calc(${p.map.y}% - 22px)`, transitionDelay: `${0.4 + i * 0.1}s` }}
                >
                  <span aria-hidden="true" className={cn('pin block size-3.5 border border-ink', done ? 'bg-paper' : 'bg-ink')} />
                  <span aria-hidden="true" className="bg-paper px-2 py-1.5 text-[13px] whitespace-nowrap md:px-2.5 md:py-2">
                    <span className="font-mono text-muted">{p.no}</span>
                    <span className="hidden md:inline"> {p.shortName}</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
        <Legend className="absolute top-5 right-5 hidden md:flex" />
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
