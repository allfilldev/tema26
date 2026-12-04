import { anchorStyle } from './anchors'
import { KenariMap } from './KenariMap'
import { Button } from '@/components/Button'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { kenariCopy } from '@/content/kenari'
import type { ProjectDetail } from '@/content/types'

/** 04 Lokasi dan akses: peta SVG, 6 tujuan dengan waktu tempuh, tautan Google Maps. */
export function Location({ detail }: { detail: ProjectDetail }) {
  return (
    <Section id="lokasi" tone="light" style={anchorStyle} className="wrap pt-24 lg:pt-[176px]">
      <h2 data-rv className="mask t-h2 m-0">
        <SplitLines lines={['Lokasi', 'dan akses']} />
      </h2>
      <div data-rv className="mt-14 grid items-start gap-10 lg:mt-[72px] lg:grid-cols-2">
        <div className="clip aspect-square bg-map">
          <div className="zm h-full w-full">
            <KenariMap className="block h-full w-full" />
          </div>
        </div>
        <div>
          <p className="rv m-0 text-lg leading-[1.45] text-body md:text-xl">{kenariCopy.locationLead}</p>
          <ul className="mt-8 list-none p-0">
            {detail.places.map((p, i) => (
              <li
                key={p.name}
                className="rv grid grid-cols-[1fr_auto] items-baseline gap-6 border-t border-line py-5"
                style={{ transitionDelay: `${0.1 + i * 0.06}s` }}
              >
                <span className="text-lg md:text-xl">{p.name}</span>
                <span className="text-4xl leading-none tracking-[-0.04em] md:text-[44px]">
                  {p.minutes}
                  <span className="text-[15px] tracking-normal text-muted"> menit</span>
                </span>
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
