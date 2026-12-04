import Image from 'next/image'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { contactOffice as d } from '@/content/contact'
import { SectionHead } from '@/sections/kemitraan/SectionHead'
import { OfficeMap } from './OfficeMap'
import { GeoMap } from '@/components/map/GeoMap'
import { officeMap } from '@/content/geo'

/** Kantor pemasaran: peta Leaflet, rincian kontak, tautan Google Maps, dan foto kantor. */
export function KontakOffice() {
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-44">
      <SectionHead heading={d.heading} lead={d.lead} />
      <div data-rv className="mt-14 grid grid-cols-1 items-start gap-10 lg:mt-[72px] lg:grid-cols-2">
        <div className="clip relative aspect-[4/3] bg-map">
          <div className="zm absolute inset-0">
            <GeoMap config={officeMap} fallback={<OfficeMap label={d.mapLabel} />} />
          </div>
        </div>
        <div>
          <div className="rv" style={{ transitionDelay: '.2s' }}>
            <dl className="m-0 border-t border-line text-[17px] md:text-lg">
              {d.rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[104px_1fr] gap-4 border-b border-line py-5 md:grid-cols-[160px_1fr] md:gap-6">
                  <dt className="pt-[3px] text-sm text-muted">{r.label}</dt>
                  <dd className="m-0 leading-[1.45] break-words">{r.value}</dd>
                </div>
              ))}
            </dl>
            <Button href={d.mapsUrl} size="lg" className="mt-8">
              {d.mapsCta}
            </Button>
          </div>
          <div className="clip relative mt-10 aspect-video bg-placeholder" style={{ transitionDelay: '.3s' }}>
            <div className="zm absolute inset-0">
              <Image src={d.photo} alt={d.photoAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
