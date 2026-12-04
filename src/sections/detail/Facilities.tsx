import { anchorStyle } from './anchors'
import { ClipImage } from './ClipImage'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { kenariCopy } from '@/content/kenari'
import type { ProjectDetail } from '@/content/types'

/** 03 Fasilitas: 6 kartu foto di section hitam, clip reveal. */
export function Facilities({ detail }: { detail: ProjectDetail }) {
  return (
    <Section id="fasilitas" tone="dark" style={anchorStyle} className="section-y mt-24 lg:mt-[176px]">
      <div className="wrap">
        <div data-rv className="flex flex-wrap items-end justify-between gap-8 lg:gap-10">
          <h2 className="mask t-h2 m-0">
            <SplitLines lines={['Fasilitas']} />
          </h2>
          <p className="rv m-0 max-w-[420px] text-lg leading-[1.4] text-dark-soft md:text-xl" style={{ transitionDelay: '.2s' }}>
            {kenariCopy.facilitiesLead}
          </p>
        </div>
        <ul className="mt-14 grid list-none grid-cols-1 gap-x-6 gap-y-10 p-0 md:grid-cols-2 lg:mt-[72px] lg:grid-cols-3">
          {detail.facilities.map((f, i) => (
            <li key={f.name} data-rv className="hz">
              <ClipImage
                src={f.image}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                delay={(i % 3) * 0.1}
                className="bg-dark-2"
              />
              <div className="rv" style={{ transitionDelay: '.3s' }}>
                <h3 className="mt-5 text-[22px] font-normal tracking-[-0.02em]">{f.name}</h3>
                <p className="mt-2 text-base leading-normal text-dark-muted">{f.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
