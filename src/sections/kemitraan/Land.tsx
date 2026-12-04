import { Section } from '@/components/Section'
import { landCriteria as d } from '@/content/partners'
import { SectionHead } from './SectionHead'

/** Kriteria lahan, section hitam dengan grid bergaris 1 px. */
export function KemitraanLand() {
  return (
    <Section tone="dark" className="section-y mt-24 lg:mt-32">
      <div className="wrap">
        <SectionHead heading={d.heading} lead={d.lead} tone="dark" />
        <div data-rv className="mt-16 grid grid-cols-1 gap-px border border-dark-2 bg-dark-2 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {d.items.map((l, i) => (
            <div
              key={l.title}
              className="rv flex min-h-[200px] flex-col justify-between gap-8 bg-ink p-6 md:min-h-[220px] md:p-8"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <span className="t-label text-dark-muted">{`0${i + 1}`}</span>
              <div>
                <h3 className="m-0 text-[26px] font-normal tracking-[-0.03em] md:text-[30px]">{l.title}</h3>
                <p className="m-0 mt-2 text-base leading-[1.45] text-dark-muted">{l.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
