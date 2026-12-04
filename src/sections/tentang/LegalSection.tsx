import { Section } from '@/components/Section'
import { company } from '@/content/company'

/** Legalitas perusahaan: daftar dokumen dan statusnya. */
export function LegalSection() {
  const { legal } = company
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-44">
      <div data-rv className="grow">
        <span aria-hidden="true" className="bar block h-px bg-ink" />
        <div className="grid grid-cols-1 gap-10 pt-7 lg:grid-cols-2">
          <div className="rv">
            <h2 className="t-label m-0 font-normal text-muted">{legal.label}</h2>
            <p className="mt-5 max-w-[460px] text-[22px] leading-[1.3] tracking-[-0.02em] md:text-2xl">{legal.lead}</p>
          </div>
          <ul className="m-0 list-none p-0 text-base md:text-[17px]">
            {legal.docs.map((d, i) => (
              <li key={d.name} className="rv flex justify-between gap-6 border-b border-line py-[18px]" style={{ transitionDelay: `${0.1 + i * 0.06}s` }}>
                <span>{d.name}</span>
                <span className="text-right text-muted">{d.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
