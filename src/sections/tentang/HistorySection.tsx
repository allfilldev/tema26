import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { company } from '@/content/company'
import { SectionHead } from './SectionHead'

/** Perjalanan 2012 sampai 2026: garis tergambar, tahun naik per baris, foto clip. */
export function HistorySection() {
  const { historyIntro, history } = company
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-44">
      <SectionHead title={historyIntro.title} lead={historyIntro.lead} />
      <ol className="mt-16 list-none p-0 lg:mt-[88px]">
        {history.map((h) => (
          <li key={h.year} data-rv className="grow">
            <span aria-hidden="true" className="bar block h-px bg-line-strong" />
            <div className="grid grid-cols-1 items-start gap-6 pt-8 pb-10 md:grid-cols-[120px_minmax(0,1fr)_200px] md:gap-8 lg:grid-cols-[200px_minmax(0,1fr)_240px] lg:gap-10">
              <div className="mask">
                <span className="ln text-[48px] leading-[0.9] tracking-[-0.05em] lg:text-[64px]">
                  <span>{h.year}</span>
                </span>
              </div>
              <div className="rv" style={{ transitionDelay: '.15s' }}>
                <h3 className="m-0 text-2xl font-normal tracking-[-0.03em] lg:text-[28px]">{h.title}</h3>
                <p className="mt-3 max-w-[560px] text-[17px] leading-[1.45] text-body lg:text-lg">{h.body}</p>
              </div>
              <Photo src={h.image} sizes="(max-width: 767px) 100vw, 240px" ratio="3/2" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
