import { Section } from '@/components/Section'
import { partnerTypes as d } from '@/content/partners'
import { SectionHead } from './SectionHead'

/** Empat bentuk kerja sama dengan nomor besar dan poin. */
export function KemitraanTypes() {
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-44">
      <SectionHead heading={d.heading} lead={d.lead} />
      <div className="mt-16 lg:mt-[88px]">
        {d.items.map((t, i) => (
          <div key={t.title} data-rv className="grow pb-12">
            <span className="bar block h-px bg-line-strong" />
            <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-2 lg:gap-10">
              <div className="mask flex flex-col justify-between gap-6 lg:min-h-[260px] lg:gap-10">
                <h3 className="m-0 text-[30px] font-normal tracking-[-0.03em] md:text-4xl">
                  <span className="ln">
                    <span>{t.title}</span>
                  </span>
                </h3>
                <span aria-hidden="true" className="ln text-[96px] leading-[0.8] tracking-[-0.06em] text-line lg:text-[160px]">
                  <span style={{ transitionDelay: '.15s' }}>{i + 1}</span>
                </span>
              </div>
              <div className="rv" style={{ transitionDelay: '.15s' }}>
                <p className="m-0 max-w-[560px] text-xl leading-[1.35] lg:text-[22px]">{t.body}</p>
                <ul className="m-0 mt-7 max-w-[560px] list-none p-0">
                  {t.points.map((p, j) => (
                    <li key={p} className="flex gap-3.5 border-t border-line py-3.5 text-[17px]">
                      <span className="t-label pt-[3px] text-xs text-muted">{`0${j + 1}`}</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
