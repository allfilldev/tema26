import { Section } from '@/components/Section'
import { company } from '@/content/company'
import { SectionHead } from './SectionHead'

/** Empat nilai: Jelas, Teliti, Terbuka, Tuntas. */
export function ValuesSection() {
  const { valuesIntro, values } = company
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-40">
      <SectionHead title={valuesIntro.title} lead={valuesIntro.lead} />
      <ul data-rv className="mt-14 grid list-none grid-cols-1 gap-10 p-0 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {values.map((v, i) => (
          <li key={v.name} className="rv border-t border-ink pt-6" style={{ transitionDelay: `${i * 0.1}s` }}>
            <span className="t-label text-muted">{`0${i + 1}`}</span>
            <h3 className="mt-8 text-[48px] leading-none font-normal tracking-[-0.05em] lg:mt-12 lg:text-[56px]">{v.name}</h3>
            <p className="mt-5 text-[17px] leading-normal text-body">{v.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
