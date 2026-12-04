import { BankLogo } from '@/components/BankLogo'
import { Section } from '@/components/Section'
import { legal } from '@/content/home'

/** Legalitas dan pembiayaan: daftar legalitas dan 6 logo bank mitra KPR. */
export function Legal() {
  return (
    <Section tone="light" id="legalitas" className="wrap pt-24 lg:pt-32">
      <div data-rv className="grow">
        <span className="bar block h-px bg-ink" />
        <div className="grid grid-cols-1 gap-10 pt-7 md:grid-cols-2 lg:grid-cols-3">
          <div className="rv">
            <h2 className="t-label m-0 font-normal text-muted">{legal.label}</h2>
            <p className="mt-5 mb-0 text-xl leading-[1.3] tracking-[-0.02em] md:text-2xl">{legal.body}</p>
          </div>
          <ul className="rv m-0 list-none p-0 text-[17px]" style={{ transitionDelay: '.12s' }}>
            {legal.items.map((it) => (
              <li key={it} className="border-b border-line py-4">
                {it}
              </li>
            ))}
          </ul>
          <div className="md:col-span-2 lg:col-span-1">
            <span className="rv block text-[13px] text-muted" style={{ transitionDelay: '.2s' }}>
              {legal.banksLabel}
            </span>
            <ul className="m-0 mt-4 grid list-none grid-cols-3 gap-2 p-0">
              {legal.banks.map((b, i) => (
                <li
                  key={b.name}
                  className="rv group flex aspect-[3/2] items-center justify-center border border-line"
                  style={{ transitionDelay: `${0.25 + i * 0.05}s` }}
                >
                  <BankLogo bank={b} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
