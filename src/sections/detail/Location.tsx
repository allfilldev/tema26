import { anchorStyle } from './anchors'
import { KenariMap } from './KenariMap'
import { GeoMap } from '@/components/map/GeoMap'
import { kenariMap } from '@/content/geo'
import { Button } from '@/components/Button'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { kenariCopy } from '@/content/kenari'
import type { ProjectDetail } from '@/content/types'

/** 04 Lokasi dan akses: peta Leaflet dengan rute, 6 tujuan (hover menyorot rute), tautan Google Maps. */
export function Location({ detail }: { detail: ProjectDetail }) {
  return (
    <Section id="lokasi" tone="light" style={anchorStyle} className="wrap pt-24 lg:pt-[176px]">
      <h2 data-rv className="mask t-h2 m-0">
        <SplitLines lines={['Lokasi', 'dan akses']} />
      </h2>
      <div data-rv className="mt-14 grid items-start gap-10 lg:mt-[72px] lg:grid-cols-2">
        <div className="clip relative aspect-square bg-map">
          <div className="zm absolute inset-0">
            <GeoMap config={kenariMap} fallback={<KenariMap className="block h-full w-full" />} />
          </div>
        </div>
        <div>
          <p className="rv m-0 text-lg leading-[1.45] text-body md:text-xl">{kenariCopy.locationLead}</p>
          <ul className="mt-8 list-none p-0">
            {detail.places.map((p, i) => (
              <li key={p.name} className="rv border-t border-line" style={{ transitionDelay: `${0.1 + i * 0.06}s` }}>
                <button
                  type="button"
                  data-map-target={`kenari:${p.name}`}
                  aria-label={`${p.name}, ${p.minutes} menit. Sorot rute di peta`}
                  className="group grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-baseline gap-4 py-5 text-left md:gap-6"
                >
                  <span className="t-label text-muted transition-colors group-hover:text-ink group-focus-visible:text-ink">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-lg transition-transform duration-500 group-hover:translate-x-1.5 md:text-xl">{p.name}</span>
                  <span className="text-4xl leading-none tracking-[-0.04em] md:text-[44px]">
                    {p.minutes}
                    <span className="text-[15px] tracking-normal text-muted"> menit</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="rv mt-8" style={{ transitionDelay: '.6s' }}>
            <Button href={detail.mapsUrl} variant="outline" ariaLabel="Buka lokasi Graha Kenari di Google Maps (tab baru)">
              Buka di Google Maps
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
