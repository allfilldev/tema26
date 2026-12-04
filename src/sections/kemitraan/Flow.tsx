import { BankLogo } from '@/components/BankLogo'
import { Section } from '@/components/Section'
import { partnerFlow as d, partnerLogos as logos } from '@/content/partners'
import { SectionHead } from './SectionHead'

/** Alur kerja sama 4 langkah. */
export function KemitraanFlow() {
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-40">
      <SectionHead heading={d.heading} lead={d.lead} size="sm" />
      <div data-rv className="grow mt-14 lg:mt-[72px]">
        <span className="bar block h-px bg-line-strong" />
        <ol className="m-0 grid list-none grid-cols-1 gap-y-6 p-0 md:grid-cols-2 lg:grid-cols-4">
          {d.steps.map((s, i) => (
            <li key={s.title} className="rv pt-6 pr-6" style={{ transitionDelay: `${0.3 + i * 0.1}s` }}>
              <span className="t-label text-muted">{`0${i + 1}`}</span>
              <h3 className="m-0 mt-6 text-2xl font-normal tracking-[-0.02em] lg:mt-10">{s.title}</h3>
              <p className="m-0 mt-3 text-base leading-[1.45] text-[#5C5F64]">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/** Deretan logo mitra (placeholder). */
export function KemitraanLogos() {
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-40">
      <div data-rv className="grow">
        <span className="bar block h-px bg-ink" />
        <div className="flex flex-wrap justify-between gap-6 pt-7">
          <h2 className="rv t-label m-0 font-normal text-muted">{logos.label}</h2>
          <span className="rv text-[15px] text-muted">{logos.note}</span>
        </div>
        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-4 lg:grid-cols-8">
          {logos.banks.map((b, i) => (
            <li
              key={b.name}
              className="rv group flex h-24 items-center justify-center border border-line"
              style={{ transitionDelay: `${0.1 + i * 0.05}s` }}
            >
              <BankLogo bank={b} />
            </li>
          ))}
          {logos.items.map((t, i) => (
            <li
              key={t}
              className="rv flex h-24 items-center justify-center border border-line text-[13px] text-muted"
              style={{ transitionDelay: `${0.1 + (logos.banks.length + i) * 0.05}s` }}
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
